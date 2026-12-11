(() => {
  const sidebar = document.getElementById("sidebar");
  const mobileMenuOpenBtns = Array.from(document.querySelectorAll("[data-open-menu]"));
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const navItems = Array.from(document.querySelectorAll(".nav-item"));
  const dashboardPage = document.getElementById("dashboardPage");
  const vaultPage = document.getElementById("vaultPage");
  const backToDashboardBtn = document.getElementById("backToDashboardBtn");

  const passwordInput = document.getElementById("passwordInput");
  const topInputShell = passwordInput.closest(".top-input-shell");
  const toggleVisibilityBtn = document.getElementById("toggleVisibilityBtn");
  const eyeOpenIcon = document.getElementById("eyeOpenIcon");
  const eyeClosedIcon = document.getElementById("eyeClosedIcon");
  const copyInputBtn = document.getElementById("copyInputBtn");
  const clearInputBtn = document.getElementById("clearInputBtn");
  const autoBreachToggle = document.getElementById("autoBreachToggle");
  const checkBreachNowBtn = document.getElementById("checkBreachNowBtn");
  const saveCurrentTopBtn = document.getElementById("saveCurrentTopBtn");
  const headerGenerateBtn = document.getElementById("headerGenerateBtn");
  const charCounter = document.getElementById("charCounter");
  const validationErrors = document.getElementById("validationErrors");

  const vaultStatusBadge = document.getElementById("vaultStatusBadge");
  const autoSaveVaultToggle = document.getElementById("autoSaveVaultToggle");
  const vaultChangePwToggleBtn = document.getElementById("vaultChangePwToggleBtn");
  const vaultClearBtn = document.getElementById("vaultClearBtn");
  const vaultLockBtn = document.getElementById("vaultLockBtn");
  const vaultSearchInput = document.getElementById("vaultSearchInput");
  const vaultStatTotal = document.getElementById("vaultStatTotal");
  const vaultStatStrong = document.getElementById("vaultStatStrong");
  const vaultStatRisk = document.getElementById("vaultStatRisk");
  const vaultStatAuto = document.getElementById("vaultStatAuto");

  const vaultSetupView = document.getElementById("vaultSetupView");
  const vaultSetupForm = document.getElementById("vaultSetupForm");
  const vaultSetupPw = document.getElementById("vaultSetupPw");
  const vaultSetupConfirm = document.getElementById("vaultSetupConfirm");
  const vaultSetupError = document.getElementById("vaultSetupError");

  const vaultLockedView = document.getElementById("vaultLockedView");
  const vaultUnlockForm = document.getElementById("vaultUnlockForm");
  const vaultUnlockPw = document.getElementById("vaultUnlockPw");
  const vaultUnlockError = document.getElementById("vaultUnlockError");

  const vaultUnlockedView = document.getElementById("vaultUnlockedView");
  const vaultChangePwForm = document.getElementById("vaultChangePwForm");
  const vaultNewPw = document.getElementById("vaultNewPw");
  const vaultNewPwConfirm = document.getElementById("vaultNewPwConfirm");
  const vaultChangeCancelBtn = document.getElementById("vaultChangeCancelBtn");
  const vaultChangeError = document.getElementById("vaultChangeError");
  const vaultTableBody = document.getElementById("vaultTableBody");
  const vaultEmptyHint = document.getElementById("vaultEmptyHint");

  const scoreCard = document.getElementById("scoreCard");
  const scoreValue = document.getElementById("scoreValue");
  const ratingBadge = document.getElementById("ratingBadge");
  const pointsSummary = document.getElementById("pointsSummary");
  const entropyValue = document.getElementById("entropyValue");
  const entropyNote = document.getElementById("entropyNote");
  const crackTimeValue = document.getElementById("crackTimeValue");
  const lengthValue = document.getElementById("lengthValue");
  const uniqueValue = document.getElementById("uniqueValue");
  const summaryPctValue = document.getElementById("summaryPctValue");
  const summaryPctNote = document.getElementById("summaryPctNote");

  const penaltyValue = document.getElementById("penaltyValue");
  const capsuleChart = document.getElementById("capsuleChart");
  const rulesTableBody = document.getElementById("rulesTableBody");

  const breachChip = document.getElementById("breachChip");
  const breachBanner = document.getElementById("breachBanner");
  const breachIcon = document.getElementById("breachIcon");
  const breachTitle = document.getElementById("breachTitle");
  const breachSubtitle = document.getElementById("breachSubtitle");
  const problemsList = document.getElementById("problemsList");

  const verdictText = document.getElementById("verdictText");
  const gaugeBigScore = document.getElementById("gaugeBigScore");
  const gaugeCaption = document.getElementById("gaugeCaption");
  const gaugeArc = document.getElementById("gaugeArc");
  const gaugePct = document.getElementById("gaugePct");

  const genLengthSlider = document.getElementById("genLengthSlider");
  const genLengthLabel = document.getElementById("genLengthLabel");
  const generateBtn = document.getElementById("generateBtn");
  const generatedOutput = document.getElementById("generatedOutput");
  const copyGeneratedBtn = document.getElementById("copyGeneratedBtn");
  const useGeneratedBtn = document.getElementById("useGeneratedBtn");
  const tipsContainer = document.getElementById("tipsContainer");

  const toastEl = document.getElementById("toast");

  const MAX_LENGTH = 32;
  const GAUGE_CIRCUMFERENCE = 276.46;
  const CAPSULE_LABELS = ["Upper", "Lower", "Num", "Spec", "8+Unq", "12+Len", "Ent60+"];
  const ROW_ACCENTS = [
    { color: "#feb95a", soft: "rgba(254, 185, 90, 0.15)", border: "rgba(254, 185, 90, 0.45)" },
    { color: "#a9dfd8", soft: "rgba(169, 223, 216, 0.14)", border: "rgba(169, 223, 216, 0.45)" },
    { color: "#20aef3", soft: "rgba(32, 174, 243, 0.15)", border: "rgba(32, 174, 243, 0.45)" },
    { color: "#f2c8ed", soft: "rgba(242, 200, 237, 0.15)", border: "rgba(242, 200, 237, 0.45)" },
    { color: "#a9dfd8", soft: "rgba(169, 223, 216, 0.14)", border: "rgba(169, 223, 216, 0.45)" },
    { color: "#feb95a", soft: "rgba(254, 185, 90, 0.15)", border: "rgba(254, 185, 90, 0.45)" },
    { color: "#20aef3", soft: "rgba(32, 174, 243, 0.15)", border: "rgba(32, 174, 243, 0.45)" },
  ];

  const DEFAULT_RULES = [
    { name: "Uppercase letter", earned: 0, maximum: 1, passed: false },
    { name: "Lowercase letter", earned: 0, maximum: 1, passed: false },
    { name: "Number", earned: 0, maximum: 2, passed: false },
    { name: "Special character", earned: 0, maximum: 2, passed: false },
    { name: "8+ unique characters", earned: 0, maximum: 1, passed: false },
    { name: "12+ characters in length", earned: 0, maximum: 2, passed: false },
    { name: "High entropy (60+ bits)", earned: 0, maximum: 1, passed: false },
  ];

  let fastTimer = null;
  let breachTimer = null;
  let autoSaveTimer = null;
  let requestCounter = 0;
  let currentGenerated = "";
  let toastTimer = null;
  let lastValidAnalysis = null;

  const VAULT_CANARY = "PASSDARK_VAULT_V1";
  const VAULT_STORAGE_KEY = "passdark_vault_v1";
  const PBKDF2_ITERATIONS = 250000;
  let vaultExists = false;
  let vaultUnlocked = false;
  let vaultKey = null;
  let vaultSalt = null;
  let vaultEntries = [];
  let vaultEncryptedBlob = null;
  let vaultSaveChain = Promise.resolve();
  const revealedIds = new Set();

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2200);
  }

  async function copyText(text, successMsg) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(successMsg);
    }
  }

  function updateInputMeta(password) {
    const len = password.length;
    charCounter.textContent = `${len}/${MAX_LENGTH}`;
    charCounter.classList.toggle("over", len > MAX_LENGTH);
  }

  function renderValidationErrors(errors) {
    validationErrors.innerHTML = "";
    if (!errors || errors.length === 0) {
      validationErrors.classList.add("hidden");
      topInputShell.classList.remove("invalid");
      checkBreachNowBtn.disabled = false;
      return;
    }
    for (const msg of errors) {
      const li = document.createElement("li");
      li.textContent = msg;
      validationErrors.appendChild(li);
    }
    validationErrors.classList.remove("hidden");
    topInputShell.classList.add("invalid");
    checkBreachNowBtn.disabled = true;
  }

  function renderCharts(details, baseScore, penalty) {
    capsuleChart.innerHTML = "";
    rulesTableBody.innerHTML = "";

    details.forEach((rule, idx) => {
      const pct = rule.maximum > 0 ? Math.round((rule.earned / rule.maximum) * 100) : 0;
      const accent = ROW_ACCENTS[idx % ROW_ACCENTS.length];

      // Vertical Capsule Bar (Level card)
      const col = document.createElement("div");
      col.className = "capsule-col";
      col.title = `${rule.name}: ${rule.earned}/${rule.maximum}`;

      const track = document.createElement("div");
      track.className = "capsule-track";

      const fill = document.createElement("div");
      fill.className = "capsule-fill";
      fill.style.height = `${pct}%`;
      track.appendChild(fill);

      const lbl = document.createElement("span");
      lbl.className = "capsule-label";
      lbl.textContent = CAPSULE_LABELS[idx] || rule.short_name || rule.name;

      col.append(track, lbl);
      capsuleChart.appendChild(col);

      // Horizontal Table Row (Top Products style)
      const row = document.createElement("div");
      row.className = "table-row";

      const idxEl = document.createElement("span");
      idxEl.className = "row-idx";
      idxEl.textContent = String(idx + 1).padStart(2, "0");

      const nameEl = document.createElement("span");
      nameEl.className = "row-name";
      nameEl.textContent = rule.name;

      const barTrack = document.createElement("div");
      barTrack.className = "row-bar-track";

      const barFill = document.createElement("div");
      barFill.className = "row-bar-fill";
      barFill.style.width = `${pct}%`;
      barFill.style.background = rule.passed ? accent.color : "#474a5e";
      barTrack.appendChild(barFill);

      const badge = document.createElement("span");
      badge.className = "row-badge";
      badge.textContent = `${rule.earned}/${rule.maximum}`;
      if (rule.passed) {
        badge.style.color = accent.color;
        badge.style.background = accent.soft;
        badge.style.borderColor = accent.border;
      } else {
        badge.style.color = "#87888c";
        badge.style.background = "rgba(135, 136, 140, 0.1)";
        badge.style.borderColor = "#2b2d3c";
      }

      row.append(idxEl, nameEl, barTrack, badge);
      rulesTableBody.appendChild(row);
    });

    pointsSummary.textContent = `Base: ${baseScore}/10`;
    penaltyValue.textContent = penalty > 0 ? `Penalty: -${penalty}` : "Penalty: 0";
    penaltyValue.classList.toggle("has-penalty", penalty > 0);
  }

  function calculateStrengthPercentage(data) {
    if (!data || data.valid === false || !data.length) return 0;

    const entropyPart = Math.min(45, (Number(data.entropy || 0) / 85) * 45);
    const rulePart = (Number(data.base_score || 0) / 10) * 35;
    const lengthPart = Math.min(12, (Number(data.length || 0) / 16) * 12);
    const uniquePart = Math.min(8, (Number(data.unique_chars || 0) / 12) * 8);
    const penaltyDeduction = Number(data.penalty || 0) * 12;

    let pct = Math.round(entropyPart + rulePart + lengthPart + uniquePart - penaltyDeduction);

    const problems = Array.isArray(data.problems) ? data.problems : [];
    const hasBreach = Boolean(data.breaches && data.breaches > 0);
    const isCommon = problems.some((p) => p.includes("common password"));

    if (hasBreach || isCommon) {
      pct = Math.max(3, Math.min(pct, 18));
    } else if (data.rating === "WEAK") {
      pct = Math.max(4, Math.min(pct, 39));
    } else if (data.rating === "MEDIUM") {
      pct = Math.max(41, Math.min(pct, 74));
    } else if (data.rating === "STRONG") {
      pct = Math.max(76, Math.min(pct, 100));
    }

    return Math.max(0, Math.min(100, pct));
  }

  function updateGauge(score, pct, ratingText, verdict) {
    const safePct = Math.max(0, Math.min(100, Math.round(pct)));
    const offset = GAUGE_CIRCUMFERENCE * (1 - safePct / 100);
    gaugeArc.style.strokeDashoffset = String(offset);

    if (ratingText === "WEAK" || ratingText === "INVALID") {
      gaugeArc.style.stroke = "#ff6b6b";
      gaugeBigScore.style.color = "#ff6b6b";
    } else if (ratingText === "MEDIUM") {
      gaugeArc.style.stroke = "#feb95a";
      gaugeBigScore.style.color = "#feb95a";
    } else {
      gaugeArc.style.stroke = "#a9dfd8";
      gaugeBigScore.style.color = "#a9dfd8";
    }

    gaugeBigScore.textContent = `${score} / 10`;
    gaugePct.textContent = `${safePct}%`;
    verdictText.textContent = verdict;
  }

  function renderIdle() {
    updateInputMeta("");
    renderValidationErrors([]);

    scoreCard.dataset.rating = "IDLE";
    scoreValue.textContent = "0/10";
    ratingBadge.textContent = "READY";
    entropyValue.textContent = "0 bits";
    entropyNote.textContent = "Target: 60+ bits";
    crackTimeValue.textContent = "—";
    lengthValue.textContent = "0 / 32";
    uniqueValue.textContent = "0 unique chars";
    summaryPctValue.textContent = "0%";
    summaryPctNote.textContent = "Out of 100%";

    breachChip.textContent = "Idle";
    breachBanner.dataset.state = "idle";
    breachIcon.textContent = "i";
    breachTitle.textContent = "Data breach check pending";
    breachSubtitle.textContent = "Enter a password to check Have I Been Pwned.";

    problemsList.innerHTML = "";
    const li = document.createElement("li");
    li.className = "finding-neutral";
    li.textContent = "No password entered yet.";
    problemsList.appendChild(li);

    renderCharts(DEFAULT_RULES, 0, 0);
    updateGauge(0, 0, "IDLE", "Type a password above to evaluate.");
    gaugeCaption.textContent = "Enter 1–32 characters without spaces.";

    tipsContainer.innerHTML = "";
    const hint = document.createElement("p");
    hint.className = "empty-hint";
    hint.textContent = "Enter a password to see personalized recommendations.";
    tipsContainer.appendChild(hint);
  }

  function renderBreachState(data, pendingBreach) {
    if (pendingBreach) {
      breachChip.textContent = "Checking...";
      breachBanner.dataset.state = "idle";
      breachIcon.textContent = "...";
      breachTitle.textContent = "Checking Have I Been Pwned...";
      breachSubtitle.textContent =
        "Sending only the first 5 characters of the SHA-1 hash.";
      return;
    }

    if (!data.breach_checked) {
      breachChip.textContent = "Skipped";
      breachBanner.dataset.state = "idle";
      breachIcon.textContent = "i";
      breachTitle.textContent = "Data breach check skipped";
      breachSubtitle.textContent =
        'Enable Auto HIBP or click "Check Breaches" to query Have I Been Pwned.';
      return;
    }

    if (data.breaches === null) {
      breachChip.textContent = "Offline";
      breachBanner.dataset.state = "warn";
      breachIcon.textContent = "!";
      breachTitle.textContent = "Data breach check could not be done";
      breachSubtitle.textContent =
        "No internet connection or Have I Been Pwned could not be reached.";
      return;
    }

    if (data.breaches > 0) {
      breachChip.textContent = "Leaked";
      breachBanner.dataset.state = "breached";
      breachIcon.textContent = "x";
      breachTitle.textContent = `Found ${data.breaches.toLocaleString()} times in data breaches`;
      breachSubtitle.textContent =
        "This password has appeared in public leaks and is unsafe to use.";
      return;
    }

    breachChip.textContent = "Safe";
    breachBanner.dataset.state = "safe";
    breachIcon.textContent = "ok";
    breachTitle.textContent = "Not found in known data breaches";
    breachSubtitle.textContent =
      "Verified via k-anonymity SHA-1 prefix lookup (Have I Been Pwned).";
  }

  function createTipItem(type, tagText, messageText) {
    const div = document.createElement("div");
    div.className = `tip-item ${type}`;

    const tag = document.createElement("span");
    tag.className = "tip-tag";
    tag.textContent = tagText;

    const text = document.createElement("span");
    text.textContent = messageText;

    div.append(tag, text);
    return div;
  }

  function renderAnalysis(data, pendingBreach = false) {
    renderValidationErrors(data.valid === false ? data.validation_errors : []);

    scoreCard.dataset.rating = data.rating;
    scoreValue.textContent = `${data.score}/10`;
    ratingBadge.textContent = data.rating;

    const entRounded = Math.round(data.entropy);
    entropyValue.textContent = `${entRounded} bits`;
    entropyNote.textContent = entRounded >= 60 ? "60+ target met" : "Target: 60+ bits";
    crackTimeValue.textContent = data.crack_time;
    lengthValue.textContent = `${data.length} / ${MAX_LENGTH}`;
    uniqueValue.textContent = `${data.unique_chars} unique chars`;
    const scorePct = calculateStrengthPercentage(data);
    summaryPctValue.textContent = `${scorePct}%`;
    summaryPctNote.textContent =
      data.valid === false ? "Invalid input" : `${data.rating} strength`;

    updateGauge(data.score, scorePct, data.rating, data.verdict);
    gaugeCaption.textContent =
      data.valid === false
        ? "Fix input validation errors above."
        : `Rating: ${data.rating} • Penalty: -${data.penalty}`;

    if (data.valid === false) {
      breachChip.textContent = "Paused";
      breachBanner.dataset.state = "warn";
      breachIcon.textContent = "!";
      breachTitle.textContent = "Waiting for valid password input";
      breachSubtitle.textContent =
        "Remove spaces and stay within 32 characters to evaluate.";

      problemsList.innerHTML = "";
      const waitItem = document.createElement("li");
      waitItem.className = "finding-neutral";
      waitItem.textContent = "Evaluation paused until input validation rules pass.";
      problemsList.appendChild(waitItem);
    } else {
      renderBreachState(data, pendingBreach);

      problemsList.innerHTML = "";
      if (data.problems.length === 0) {
        const okItem = document.createElement("li");
        okItem.className = "finding-ok";
        okItem.textContent =
          "No common passwords, dictionary words, sequences, repeats, or keyboard patterns found.";
        problemsList.appendChild(okItem);
      } else {
        for (const problem of data.problems) {
          const li = document.createElement("li");
          li.className = "finding-bad";
          li.textContent = problem;
          problemsList.appendChild(li);
        }
      }
    }

    renderCharts(data.details, data.base_score, data.penalty);

    tipsContainer.innerHTML = "";
    for (const msg of data.tips.add) {
      tipsContainer.appendChild(createTipItem("tip-add", "+", msg));
    }
    for (const msg of data.tips.fix) {
      tipsContainer.appendChild(createTipItem("tip-fix", "-", msg));
    }

    if (data.tips.suggested_password) {
      const box = document.createElement("div");
      box.className = "suggested-box";

      const top = document.createElement("div");
      top.className = "suggested-top";
      const label = document.createElement("span");
      label.textContent = "Try this strong 10/10 password:";

      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.className = "btn btn-dark btn-sm";
      useBtn.textContent = "Use This";
      useBtn.addEventListener("click", () => {
        passwordInput.value = data.tips.suggested_password;
        updateInputMeta(passwordInput.value);
        runEvaluation(autoBreachToggle.checked);
      });

      top.append(label, useBtn);

      const code = document.createElement("code");
      code.className = "suggested-code";
      code.textContent = data.tips.suggested_password;

      box.append(top, code);
      tipsContainer.appendChild(box);
    } else if (data.valid !== false) {
      tipsContainer.appendChild(
        createTipItem("tip-general", "*", "Great job! Keep this password private.")
      );
    }

    for (const msg of data.tips.general) {
      tipsContainer.appendChild(createTipItem("tip-general", "*", msg));
    }
  }

  async function postAnalyze(password, checkBreach) {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, check_breach: checkBreach }),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  async function runEvaluation(forceBreach = false) {
    const password = passwordInput.value;
    updateInputMeta(password);
    clearTimeout(fastTimer);
    clearTimeout(breachTimer);
    clearTimeout(autoSaveTimer);

    if (!password) {
      requestCounter += 1;
      lastValidAnalysis = null;
      renderIdle();
      return;
    }

    const token = ++requestCounter;

    if (forceBreach) {
      try {
        const fastData = await postAnalyze(password, false);
        if (token !== requestCounter) return;
        if (fastData.valid === false) {
          lastValidAnalysis = null;
          renderAnalysis(fastData, false);
          return;
        }
        lastValidAnalysis = { password, data: fastData };
        renderAnalysis(fastData, true);

        const fullData = await postAnalyze(password, true);
        if (token !== requestCounter) return;
        lastValidAnalysis = { password, data: fullData };
        renderAnalysis(fullData, false);
        maybeAutoSaveChecked(password, fullData);
      } catch {
        if (token === requestCounter) {
          showToast("Could not connect to Python server.");
        }
      }
      return;
    }

    try {
      const wantAutoBreach = autoBreachToggle.checked;
      const fastData = await postAnalyze(password, false);
      if (token !== requestCounter) return;
      if (fastData.valid === false) {
        lastValidAnalysis = null;
        renderAnalysis(fastData, false);
        return;
      }
      lastValidAnalysis = { password, data: fastData };
      renderAnalysis(fastData, wantAutoBreach);

      if (wantAutoBreach) {
        breachTimer = setTimeout(async () => {
          try {
            const fullData = await postAnalyze(password, true);
            if (token !== requestCounter) return;
            lastValidAnalysis = { password, data: fullData };
            renderAnalysis(fullData, false);
            maybeAutoSaveChecked(password, fullData);
          } catch {
            maybeAutoSaveChecked(password, fastData);
          }
        }, 500);
      } else {
        autoSaveTimer = setTimeout(() => {
          if (token === requestCounter) {
            maybeAutoSaveChecked(password, fastData);
          }
        }, 650);
      }
    } catch {
      if (token === requestCounter) {
        showToast("Could not connect to Python server.");
      }
    }
  }

  async function generatePassword(applyToInput = false) {
    const length = Number(genLengthSlider.value) || 16;
    generateBtn.disabled = true;
    headerGenerateBtn.disabled = true;
    try {
      const response = await fetch(`/api/generate?length=${encodeURIComponent(length)}`);
      if (!response.ok) throw new Error("Failed");
      const data = await response.json();
      currentGenerated = data.password;
      generatedOutput.textContent = currentGenerated;
      copyGeneratedBtn.disabled = false;
      useGeneratedBtn.disabled = false;
      if (applyToInput) {
        passwordInput.value = currentGenerated;
        runEvaluation(autoBreachToggle.checked);
      }
    } catch {
      showToast("Failed to generate password.");
    } finally {
      generateBtn.disabled = false;
      headerGenerateBtn.disabled = false;
    }
  }

  // Page switching & sidebar navigation
  function switchPage(pageId) {
    dashboardPage.classList.toggle("hidden", pageId !== "dashboardPage");
    vaultPage.classList.toggle("hidden", pageId !== "vaultPage");
    navItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.page === pageId);
    });
    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage(btn.dataset.page || "dashboardPage");
    });
  });

  if (backToDashboardBtn) {
    backToDashboardBtn.addEventListener("click", () => switchPage("dashboardPage"));
  }

  mobileMenuOpenBtns.forEach((btn) => {
    btn.addEventListener("click", () => sidebar.classList.add("open"));
  });
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", () => sidebar.classList.remove("open"));
  }

  document.querySelectorAll(".vault-eye-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePw);
      if (!target) return;
      target.type = target.type === "password" ? "text" : "password";
    });
  });

  // Input listeners
  passwordInput.addEventListener("input", () => {
    clearTimeout(fastTimer);
    clearTimeout(breachTimer);
    clearTimeout(autoSaveTimer);
    updateInputMeta(passwordInput.value);
    if (!passwordInput.value) {
      requestCounter += 1;
      lastValidAnalysis = null;
      renderIdle();
      return;
    }
    fastTimer = setTimeout(() => runEvaluation(false), 60);
  });

  toggleVisibilityBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    eyeOpenIcon.classList.toggle("hidden", isHidden);
    eyeClosedIcon.classList.toggle("hidden", !isHidden);
    toggleVisibilityBtn.title = isHidden ? "Hide password" : "Show password";
    toggleVisibilityBtn.setAttribute("aria-label", toggleVisibilityBtn.title);
  });

  copyInputBtn.addEventListener("click", () => {
    if (!passwordInput.value) {
      showToast("Nothing to copy.");
      return;
    }
    copyText(passwordInput.value, "Password copied to clipboard.");
  });

  clearInputBtn.addEventListener("click", () => {
    passwordInput.value = "";
    requestCounter += 1;
    lastValidAnalysis = null;
    clearTimeout(fastTimer);
    clearTimeout(breachTimer);
    clearTimeout(autoSaveTimer);
    renderIdle();
    passwordInput.focus();
  });

  autoBreachToggle.addEventListener("change", () => {
    if (passwordInput.value) {
      runEvaluation(autoBreachToggle.checked);
    }
  });

  checkBreachNowBtn.addEventListener("click", () => {
    if (!passwordInput.value) {
      showToast("Enter a password first.");
      passwordInput.focus();
      return;
    }
    runEvaluation(true);
  });

  genLengthSlider.addEventListener("input", () => {
    genLengthLabel.textContent = `${genLengthSlider.value} chars`;
  });

  generateBtn.addEventListener("click", () => generatePassword(false));
  headerGenerateBtn.addEventListener("click", () => generatePassword(true));

  copyGeneratedBtn.addEventListener("click", () => {
    copyText(currentGenerated, "Generated password copied.");
  });

  useGeneratedBtn.addEventListener("click", () => {
    if (!currentGenerated) return;
    passwordInput.value = currentGenerated;
    runEvaluation(autoBreachToggle.checked);
    passwordInput.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // ---------- Protected Checked-Password Vault (Web Crypto PBKDF2 + AES-256-GCM) ----------
  function bytesToBase64(bytes) {
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function hasWebCrypto() {
    return Boolean(window.crypto && window.crypto.subtle);
  }

  function xorStreamCipher(bytes, keyStr, saltBytes) {
    const out = new Uint8Array(bytes.length);
    let h = 2166136261;
    for (let i = 0; i < keyStr.length; i++) {
      h ^= keyStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    for (let i = 0; i < saltBytes.length; i++) {
      h ^= saltBytes[i];
      h = Math.imul(h, 16777619);
    }
    let state = h >>> 0;
    for (let i = 0; i < bytes.length; i++) {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      out[i] = bytes[i] ^ (state & 0xff);
    }
    return out;
  }

  function randomBytes(len) {
    const arr = new Uint8Array(len);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < len; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return arr;
  }

  async function deriveVaultKey(masterPassword, saltBytes) {
    if (!hasWebCrypto()) {
      return { fallbackSecret: masterPassword };
    }
    const enc = new TextEncoder();
    const baseKey = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(masterPassword),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: PBKDF2_ITERATIONS,
        hash: "SHA-256",
      },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptVaultPayload(key, saltBytes, entries) {
    const iv = randomBytes(12);
    const plaintext = new TextEncoder().encode(
      JSON.stringify({ canary: VAULT_CANARY, entries })
    );
    if (!hasWebCrypto() || (key && key.fallbackSecret !== undefined)) {
      const comboSalt = new Uint8Array(saltBytes.length + iv.length);
      comboSalt.set(saltBytes, 0);
      comboSalt.set(iv, saltBytes.length);
      const cipher = xorStreamCipher(plaintext, key.fallbackSecret, comboSalt);
      return {
        mode: "fallback",
        salt: bytesToBase64(saltBytes),
        iv: bytesToBase64(iv),
        ciphertext: bytesToBase64(cipher),
      };
    }
    const cipherBuf = await window.crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      plaintext
    );
    return {
      mode: "aes-gcm",
      salt: bytesToBase64(saltBytes),
      iv: bytesToBase64(iv),
      ciphertext: bytesToBase64(new Uint8Array(cipherBuf)),
    };
  }

  async function decryptVaultPayload(masterPassword, blob) {
    const saltBytes = base64ToBytes(blob.salt);
    const ivBytes = base64ToBytes(blob.iv);
    const cipherBytes = base64ToBytes(blob.ciphertext);

    if (blob.mode === "fallback" || !hasWebCrypto()) {
      const comboSalt = new Uint8Array(saltBytes.length + ivBytes.length);
      comboSalt.set(saltBytes, 0);
      comboSalt.set(ivBytes, saltBytes.length);
      const plainBytes = xorStreamCipher(cipherBytes, masterPassword, comboSalt);
      const parsed = JSON.parse(new TextDecoder().decode(plainBytes));
      if (!parsed || parsed.canary !== VAULT_CANARY || !Array.isArray(parsed.entries)) {
        throw new Error("Invalid vault payload");
      }
      return { key: { fallbackSecret: masterPassword }, saltBytes, entries: parsed.entries };
    }

    const key = await deriveVaultKey(masterPassword, saltBytes);
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: ivBytes },
      key,
      cipherBytes
    );
    const parsed = JSON.parse(new TextDecoder().decode(plainBuf));
    if (!parsed || parsed.canary !== VAULT_CANARY || !Array.isArray(parsed.entries)) {
      throw new Error("Invalid vault payload");
    }
    return { key, saltBytes, entries: parsed.entries };
  }

  function showVaultError(el, message) {
    if (!message) {
      el.textContent = "";
      el.classList.add("hidden");
    } else {
      el.textContent = message;
      el.classList.remove("hidden");
    }
  }

  function formatTimestamp(isoString) {
    try {
      return new Date(isoString).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  }

  function formatBreachLabel(entry) {
    if (!entry.breachChecked) return { text: "Skipped", cls: "" };
    if (entry.breaches === null || entry.breaches === undefined) {
      return { text: "Offline", cls: "" };
    }
    if (entry.breaches > 0) {
      return { text: `${Number(entry.breaches).toLocaleString()} leaks`, cls: "leaked" };
    }
    return { text: "Safe", cls: "safe" };
  }

  function renderVault() {
    const featuresStrip = document.querySelector(".vault-features-strip");
    vaultSetupView.classList.add("hidden");
    vaultLockedView.classList.add("hidden");
    vaultUnlockedView.classList.add("hidden");
    if (featuresStrip) featuresStrip.classList.remove("hidden");

    if (!vaultExists) {
      vaultStatusBadge.textContent = "Not Set Up";
      vaultStatusBadge.dataset.state = "locked";
      vaultSetupView.classList.remove("hidden");
      return;
    }

    if (!vaultUnlocked) {
      vaultStatusBadge.textContent = "Locked";
      vaultStatusBadge.dataset.state = "locked";
      vaultLockedView.classList.remove("hidden");
      return;
    }

    if (featuresStrip) featuresStrip.classList.add("hidden");
    vaultStatusBadge.textContent = `Unlocked (${vaultEntries.length} saved)`;
    vaultStatusBadge.dataset.state = "unlocked";
    vaultUnlockedView.classList.remove("hidden");

    const strongCount = vaultEntries.filter((e) => e.rating === "STRONG").length;
    const riskCount = vaultEntries.filter(
      (e) => e.rating === "WEAK" || (e.breaches && e.breaches > 0)
    ).length;
    vaultStatTotal.textContent = String(vaultEntries.length);
    vaultStatStrong.textContent = String(strongCount);
    vaultStatRisk.textContent = String(riskCount);
    vaultStatAuto.textContent = autoSaveVaultToggle.checked ? "Active" : "Manual";

    const query = (vaultSearchInput ? vaultSearchInput.value : "").trim().toLowerCase();
    const visibleEntries = query
      ? vaultEntries.filter(
          (e) =>
            e.password.toLowerCase().includes(query) ||
            String(e.rating || "").toLowerCase().includes(query)
        )
      : vaultEntries;

    vaultTableBody.innerHTML = "";
    vaultEmptyHint.classList.toggle("hidden", visibleEntries.length > 0);
    if (visibleEntries.length === 0 && vaultEntries.length > 0) {
      vaultEmptyHint.textContent = "No saved passwords match your filter.";
    } else {
      vaultEmptyHint.textContent =
        "No passwords stored yet. Evaluate any valid password on the Dashboard and it will be saved here automatically.";
    }

    for (const entry of visibleEntries) {
      const tr = document.createElement("tr");
      const isRevealed = revealedIds.has(entry.id);

      const pwTd = document.createElement("td");
      pwTd.className = `vault-pw-cell${isRevealed ? "" : " masked"}`;
      pwTd.textContent = isRevealed ? entry.password : "•".repeat(Math.min(entry.password.length, 16));

      const scoreTd = document.createElement("td");
      scoreTd.className = "vault-score-cell";
      scoreTd.textContent = `${entry.score}/10`;

      const pctVal =
        typeof entry.percentage === "number"
          ? entry.percentage
          : Math.max(0, Math.min(100, Math.round((entry.score / 10) * 100)));
      const pctTd = document.createElement("td");
      pctTd.className = "vault-pct-cell";
      pctTd.textContent = `${pctVal}%`;

      const ratingTd = document.createElement("td");
      const rBadge = document.createElement("span");
      const rClass = String(entry.rating || "WEAK").toLowerCase();
      rBadge.className = `vault-rating-badge ${rClass}`;
      rBadge.textContent = entry.rating;
      ratingTd.appendChild(rBadge);

      const breachInfo = formatBreachLabel(entry);
      const breachTd = document.createElement("td");
      breachTd.className = `vault-breach-cell ${breachInfo.cls}`;
      breachTd.textContent = breachInfo.text;

      const timeTd = document.createElement("td");
      timeTd.className = "vault-time-cell";
      timeTd.textContent = formatTimestamp(entry.checkedAt);

      const actionTd = document.createElement("td");
      actionTd.className = "right";
      const actionWrap = document.createElement("div");
      actionWrap.className = "vault-row-actions";

      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "vault-action-btn";
      revealBtn.textContent = isRevealed ? "Hide" : "Reveal";
      revealBtn.addEventListener("click", () => {
        if (revealedIds.has(entry.id)) {
          revealedIds.delete(entry.id);
        } else {
          revealedIds.add(entry.id);
        }
        renderVault();
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "vault-action-btn";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", () => {
        copyText(entry.password, "Saved password copied.");
      });

      const recheckBtn = document.createElement("button");
      recheckBtn.type = "button";
      recheckBtn.className = "vault-action-btn";
      recheckBtn.textContent = "Check";
      recheckBtn.addEventListener("click", () => {
        switchPage("dashboardPage");
        passwordInput.value = entry.password;
        runEvaluation(autoBreachToggle.checked);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "vault-action-btn del";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        vaultEntries = vaultEntries.filter((item) => item.id !== entry.id);
        revealedIds.delete(entry.id);
        renderVault();
        persistVault().catch(() => showToast("Failed to update vault."));
      });

      actionWrap.append(revealBtn, copyBtn, recheckBtn, delBtn);
      actionTd.appendChild(actionWrap);
      tr.append(pwTd, scoreTd, pctTd, ratingTd, breachTd, timeTd, actionTd);
      vaultTableBody.appendChild(tr);
    }
  }

  function persistVault() {
    vaultSaveChain = vaultSaveChain.then(async () => {
      if (!vaultKey || !vaultSalt) return;
      const encrypted = await encryptVaultPayload(vaultKey, vaultSalt, vaultEntries);
      const blob = { version: 1, ...encrypted };
      try {
        localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(blob));
      } catch {
        // ignore storage quota errors
      }
      try {
        const response = await fetch("/api/vault", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(encrypted),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
      } catch {
        // localStorage fallback already persisted
      }
      vaultEncryptedBlob = blob;
      vaultExists = true;
    });
    return vaultSaveChain;
  }

  async function saveEntryToVault(password, data, notify = false) {
    if (!vaultUnlocked || !vaultKey || !password || !data || data.valid === false) {
      return false;
    }
    const existingIdx = vaultEntries.findIndex((item) => item.password === password);
    const id = existingIdx >= 0
      ? vaultEntries[existingIdx].id
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

    const entry = {
      id,
      password,
      score: data.score,
      percentage: calculateStrengthPercentage(data),
      rating: data.rating,
      entropy: data.entropy,
      breaches: data.breaches,
      breachChecked: Boolean(data.breach_checked),
      checkedAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      vaultEntries.splice(existingIdx, 1);
    }
    vaultEntries.unshift(entry);
    if (vaultEntries.length > 100) {
      vaultEntries.length = 100;
    }
    renderVault();

    try {
      await persistVault();
      if (notify) showToast("Saved to protected vault.");
      return true;
    } catch {
      showToast("Could not persist vault to server.");
      return false;
    }
  }

  function maybeAutoSaveChecked(password, data) {
    if (!vaultUnlocked || !autoSaveVaultToggle.checked) return;
    saveEntryToVault(password, data, false);
  }

  function lockVault() {
    vaultUnlocked = false;
    vaultKey = null;
    vaultSalt = null;
    vaultEntries = [];
    revealedIds.clear();
    vaultChangePwForm.classList.add("hidden");
    vaultNewPw.value = "";
    vaultNewPwConfirm.value = "";
    showVaultError(vaultChangeError, "");
    vaultUnlockPw.value = "";
    showVaultError(vaultUnlockError, "");
    renderVault();
  }

  async function initVault() {
    try {
      const response = await fetch("/api/vault");
      if (response.ok) {
        const res = await response.json();
        vaultExists = Boolean(res.exists && res.vault);
        vaultEncryptedBlob = res.vault || null;
        renderVault();
        return;
      }
    } catch {
      // Fall back to localStorage if server has not been restarted
    }

    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      if (raw) {
        vaultEncryptedBlob = JSON.parse(raw);
        vaultExists = Boolean(vaultEncryptedBlob && vaultEncryptedBlob.ciphertext);
      } else {
        vaultExists = false;
        vaultEncryptedBlob = null;
      }
    } catch {
      vaultExists = false;
      vaultEncryptedBlob = null;
    }
    renderVault();
  }

  // Vault Event Listeners
  if (vaultSearchInput) {
    vaultSearchInput.addEventListener("input", () => {
      if (vaultUnlocked) renderVault();
    });
  }

  autoSaveVaultToggle.addEventListener("change", () => {
    if (vaultUnlocked) renderVault();
  });

  vaultSetupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pw = vaultSetupPw.value;
    const confirmPw = vaultSetupConfirm.value;
    showVaultError(vaultSetupError, "");

    if (pw.length < 4) {
      showVaultError(vaultSetupError, "Vault password must be at least 4 characters.");
      return;
    }
    if (pw !== confirmPw) {
      showVaultError(vaultSetupError, "Passwords do not match.");
      return;
    }

    try {
      const saltBytes = randomBytes(16);
      const key = await deriveVaultKey(pw, saltBytes);
      vaultKey = key;
      vaultSalt = saltBytes;
      vaultEntries = [];
      vaultUnlocked = true;
      await persistVault();

      vaultSetupPw.value = "";
      vaultSetupConfirm.value = "";
      renderVault();
      showToast("Protected vault created and unlocked.");

      if (lastValidAnalysis && autoSaveVaultToggle.checked) {
        saveEntryToVault(lastValidAnalysis.password, lastValidAnalysis.data, false);
      }
    } catch (err) {
      lockVault();
      showVaultError(vaultSetupError, err.message || "Could not initialize vault encryption.");
    }
  });

  vaultUnlockForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pw = vaultUnlockPw.value;
    showVaultError(vaultUnlockError, "");
    if (!pw || !vaultEncryptedBlob) return;

    try {
      const decrypted = await decryptVaultPayload(pw, vaultEncryptedBlob);
      vaultKey = decrypted.key;
      vaultSalt = decrypted.saltBytes;
      vaultEntries = decrypted.entries;
      vaultUnlocked = true;
      vaultUnlockPw.value = "";
      renderVault();
      showToast("Vault unlocked.");

      if (lastValidAnalysis && autoSaveVaultToggle.checked) {
        saveEntryToVault(lastValidAnalysis.password, lastValidAnalysis.data, false);
      }
    } catch {
      showVaultError(vaultUnlockError, "Incorrect vault password.");
    }
  });

  vaultLockBtn.addEventListener("click", () => {
    lockVault();
    showToast("Vault locked.");
  });

  vaultClearBtn.addEventListener("click", async () => {
    if (!vaultUnlocked || vaultEntries.length === 0) return;
    vaultEntries = [];
    revealedIds.clear();
    renderVault();
    try {
      await persistVault();
      showToast("Vault entries cleared.");
    } catch {
      showToast("Could not clear vault on server.");
    }
  });

  vaultChangePwToggleBtn.addEventListener("click", () => {
    vaultChangePwForm.classList.toggle("hidden");
    showVaultError(vaultChangeError, "");
    if (!vaultChangePwForm.classList.contains("hidden")) {
      vaultNewPw.focus();
    }
  });

  vaultChangeCancelBtn.addEventListener("click", () => {
    vaultChangePwForm.classList.add("hidden");
    vaultNewPw.value = "";
    vaultNewPwConfirm.value = "";
    showVaultError(vaultChangeError, "");
  });

  vaultChangePwForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!vaultUnlocked) return;
    const pw = vaultNewPw.value;
    const confirmPw = vaultNewPwConfirm.value;
    showVaultError(vaultChangeError, "");

    if (pw.length < 4) {
      showVaultError(vaultChangeError, "New password must be at least 4 characters.");
      return;
    }
    if (pw !== confirmPw) {
      showVaultError(vaultChangeError, "Passwords do not match.");
      return;
    }

    try {
      const newSalt = randomBytes(16);
      const newKey = await deriveVaultKey(pw, newSalt);
      vaultKey = newKey;
      vaultSalt = newSalt;
      await persistVault();
      vaultNewPw.value = "";
      vaultNewPwConfirm.value = "";
      vaultChangePwForm.classList.add("hidden");
      showToast("Vault password updated.");
    } catch {
      showVaultError(vaultChangeError, "Failed to update vault password.");
    }
  });

  saveCurrentTopBtn.addEventListener("click", () => {
    if (!lastValidAnalysis) {
      showToast("Enter a valid password first.");
      passwordInput.focus();
      return;
    }
    if (!vaultUnlocked) {
      switchPage("vaultPage");
      showToast(vaultExists ? "Unlock the vault to save this password." : "Create a vault password first.");
      if (vaultExists) {
        vaultUnlockPw.focus();
      } else {
        vaultSetupPw.focus();
      }
      return;
    }
    saveEntryToVault(lastValidAnalysis.password, lastValidAnalysis.data, true);
  });

  // Initial state
  renderIdle();
  initVault();
})();
