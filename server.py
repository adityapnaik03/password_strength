"""Built-in Python Web Server for Password Strength Checker.

Run with:
    python server.py
    python server.py --no-browser
    python server.py --port 8080

Uses only the Python standard library (no external dependencies).
"""
import argparse
import json
import os
import sys
import threading
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler
from pathlib import Path

try:
    from http.server import ThreadingHTTPServer as HTTPServerClass
except ImportError:
    from http.server import HTTPServer as HTTPServerClass

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
VAULT_FILE = BASE_DIR / "vault_data.json"
VAULT_LOCK = threading.Lock()

# Ensure local word lists next to password_checker.py are found even if launched from elsewhere.
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))
os.chdir(BASE_DIR)

import password_checker  # noqa: E402

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
}

MAX_BODY_BYTES = 16 * 1024
MAX_VAULT_BYTES = 512 * 1024


class PasswordCheckerHandler(BaseHTTPRequestHandler):
    """Serves static frontend assets and JSON API endpoints."""

    server_version = "PasswordCheckerHTTP/1.0"

    def log_message(self, format, *args):
        # Clean concise request log without cluttering terminal output
        sys.stdout.write(f"[web] {self.address_string()} - {format % args}\n")

    def _send_bytes(self, status, body, content_type):
        try:
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self._send_bytes(status, body, CONTENT_TYPES[".json"])

    def _serve_static(self, filename):
        target = (STATIC_DIR / filename).resolve()
        if not str(target).startswith(str(STATIC_DIR.resolve())) or not target.is_file():
            self._send_json(404, {"error": "File not found."})
            return
        ext = target.suffix.lower()
        content_type = CONTENT_TYPES.get(ext, "application/octet-stream")
        self._send_bytes(200, target.read_bytes(), content_type)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/":
            self._serve_static("index.html")
            return

        if path in ("/styles.css", "/app.js"):
            self._serve_static(path.lstrip("/"))
            return

        if path == "/api/generate":
            params = urllib.parse.parse_qs(parsed.query)
            raw_len = params.get("length", ["16"])[0]
            try:
                length = max(12, min(int(raw_len), password_checker.MAX_LENGTH))
            except ValueError:
                length = 16
            password = password_checker.generate_password(length=length)
            analysis = password_checker.analyze_password(password, check_breach=False)
            self._send_json(200, {"password": password, "analysis": analysis})
            return

        if path == "/api/health":
            self._send_json(200, {"status": "ok"})
            return

        if path == "/api/vault":
            with VAULT_LOCK:
                if not VAULT_FILE.is_file():
                    self._send_json(200, {"exists": False, "vault": None})
                    return
                try:
                    vault_data = json.loads(VAULT_FILE.read_text(encoding="utf-8"))
                except (OSError, ValueError):
                    self._send_json(500, {"error": "Vault file is unreadable."})
                    return
            self._send_json(200, {"exists": True, "vault": vault_data})
            return

        self._send_json(404, {"error": "Not found."})

    def _read_json_body(self, max_bytes):
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid Content-Length header."})
            return None

        if content_length < 0 or content_length > max_bytes:
            self._send_json(413, {"error": "Request body too large."})
            return None

        raw_body = self.rfile.read(content_length) if content_length else b"{}"
        try:
            data = json.loads(raw_body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"error": "Invalid JSON payload."})
            return None

        if not isinstance(data, dict):
            self._send_json(400, {"error": "JSON body must be an object."})
            return None

        return data

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/vault":
            data = self._read_json_body(MAX_VAULT_BYTES)
            if data is None:
                return
            for field in ("salt", "iv", "ciphertext"):
                val = data.get(field)
                if not isinstance(val, str) or not val:
                    self._send_json(400, {"error": f"Field '{field}' must be a non-empty string."})
                    return
            payload = {
                "version": 1,
                "salt": data["salt"],
                "iv": data["iv"],
                "ciphertext": data["ciphertext"],
            }
            with VAULT_LOCK:
                tmp_file = VAULT_FILE.with_suffix(".tmp")
                tmp_file.write_text(json.dumps(payload), encoding="utf-8")
                tmp_file.replace(VAULT_FILE)
            self._send_json(200, {"status": "ok"})
            return

        if parsed.path == "/api/vault/reset":
            with VAULT_LOCK:
                try:
                    if VAULT_FILE.is_file():
                        VAULT_FILE.unlink()
                except OSError:
                    self._send_json(500, {"error": "Could not reset vault."})
                    return
            self._send_json(200, {"status": "reset"})
            return

        if parsed.path != "/api/analyze":
            self._send_json(404, {"error": "Not found."})
            return

        data = self._read_json_body(MAX_BODY_BYTES)
        if data is None:
            return

        password = data.get("password", "")
        if not isinstance(password, str):
            self._send_json(400, {"error": "Field 'password' must be a string."})
            return

        check_breach = bool(data.get("check_breach", True))
        result = password_checker.analyze_password(password, check_breach=check_breach)
        self._send_json(200, result)


def bind_server(host, preferred_port):
    """Bind to preferred_port, or fall back to the next open port in range."""
    for offset in range(11):
        port = preferred_port + offset
        try:
            return HTTPServerClass((host, port), PasswordCheckerHandler), port
        except OSError:
            continue
    return HTTPServerClass((host, 0), PasswordCheckerHandler), None


def main():
    parser = argparse.ArgumentParser(description="Run the Password Strength Checker Web UI.")
    parser.add_argument("--host", default="127.0.0.1", help="Host interface to bind (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port to listen on (default: 8000)")
    parser.add_argument("--no-browser", action="store_true", help="Do not automatically open the browser")
    args = parser.parse_args()

    httpd, bound_port = bind_server(args.host, args.port)
    actual_port = bound_port if bound_port is not None else httpd.server_address[1]
    url = f"http://{args.host}:{actual_port}"

    print("=" * 52)
    print("  Password Strength Checker - Web Interface")
    print(f"  Running at: {url}")
    print("  Press Ctrl+C to stop the server.")
    print("=" * 52)

    if not args.no_browser:
        try:
            webbrowser.open(url)
        except Exception:
            pass

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
