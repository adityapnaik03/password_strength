# Password Strength Checker

A zero-dependency Python mini project with a built-in web server and dark analytics dashboard for evaluating password strength, detecting weak patterns, checking Have I Been Pwned (HIBP) breaches, generating 10/10 passwords, and storing checked passwords in a password-protected encrypted vault.

## Features

- **Real-Time Strength Analysis**: Scores passwords out of 10 across 7 criteria (uppercase, lowercase, numbers, special characters, 8+ unique characters, 12+ length, 60+ bits entropy) plus a continuous 0–100% strength percentage.
- **Pattern & Dictionary Detection**: Flags common passwords, dictionary words, sequential runs (`abc`, `123`), repeated characters (`aaa`), and keyboard patterns (`qwer`).
- **Have I Been Pwned (HIBP) Lookup**: Uses k-anonymity (only the first 5 characters of the SHA-1 hash are sent).
- **10/10 Password Generator**: Generates strong 12–32 character passwords using `secrets`.
- **Protected Checked-Password Vault**: Dedicated vault page encrypted client-side with PBKDF2 (250,000 SHA-256 rounds) + AES-256-GCM before saving.
- **CLI & Web Modes**: Works both as a standalone terminal script and as a local web app using only Python's standard library.

## Quick Start

### Web Interface
```bash
python server.py
```
Opens automatically at `http://127.0.0.1:8000`.

### Terminal (CLI)
```bash
python password_checker.py
```
