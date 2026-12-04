// ShiftPay Pro v3 — Voice & Chat AI Assistant + Firebase/GitHub Cloud Sync

const STORAGE_KEY = "shiftpay_pro_v4_state";
const DEFAULT_FIREBASE_URL = "https://shiftpay-pro-vk-default-rtdb.europe-west1.firebasedatabase.app";
const DEFAULT_ROOM_KEY = "venko-emilia-2026";

const TRANSLATIONS = {
  bg: {
    appTitle: "ShiftPay Pro",
    appSubtitle: "Работни часове, заплати и прогнози • 13 езика",
    voiceBtn: "AI Глас",
    shiftsCardTitle: "Работни часове и смени",
    shiftsCardSub: "Бързо въвеждане на смени, надбавки и изравнени часове",
    labelDate: "Дата",
    labelPerson: "Профил / Служител",
    labelHours: "Часове",
    labelShiftType: "Смяна / Надбавка",
    btnAddShift: "Добави смяна",
    recentShiftsTitle: "Записани смени",
    btnClear: "Изчисти",
    cartTitle: "Движения и Количка за пазаруване",
    cartSub: "Разходи, приходи и списък с покупки в количката",
    btnAddCart: "Добави в списъка",
    salaryTitle: "Калкулатор заплата и прогнози",
    salarySub: "Изчисление на брутна/нетна заплата и месечна прогноза",
    hourlyRateLabel: "Почасова ставка (базова)",
    bonusLabel: "Бонуси / Надбавки",
    targetHoursLabel: "Целеви часове за месеца",
    taxRateLabel: "Осигуровки и данъци (%)",
    grossLabel: "Прогнозно бруто",
    netLabel: "Прогнозно нето",
    forecastDiffLabel: "Натрупано до момента",
    calcTitle: "Вграден калкулатор",
    calcSub: "Бързи сметки за часове, надбавки, валути и разходи",
    goalsTitle: "Дългосрочни цели и прогнози",
    goalsSub: "Следете напредъка си спрямо месечни и годишни цели",
    aiHubTitle: "AI Асистент с глас и съвети",
    aiHubSub: "Говори, изчислява смени, заплати и отговаря на въпроси",
    settingsTitle: "Настройки",
    settingsSub: "Гласов синтез, курсове на валутите и облачна синхронизация",
    navTablo: "Табло",
    navCart: "Количка",
    navSalary: "Заплата",
    navCalc: "Калкулатор",
    navGoals: "Прогнози",
    navAi: "AI Глас",
    navSettings: "Настройки"
  },
  cs: {
    appTitle: "ShiftPay Pro",
    appSubtitle: "Směny, mzdy a prognózy • 13 jazyků",
    voiceBtn: "AI Hlas",
    shiftsCardTitle: "Pracovní hodiny a směny",
    shiftsCardSub: "Rychlé zadávání směn, příplatků a přepočtených hodin",
    labelDate: "Datum",
    labelPerson: "Profil / Pracovník",
    labelHours: "Hodiny",
    labelShiftType: "Směna / Příplatek",
    btnAddShift: "Přidat směnu",
    recentShiftsTitle: "Zapsané směny",
    btnClear: "Vymazat",
    cartTitle: "Pohyby a Nákupní košík",
    cartSub: "Výdaje, příjmy a seznam položek v košíku",
    btnAddCart: "Přidat do seznamu",
    salaryTitle: "Mzdová kalkulačka a prognózy",
    salarySub: "Výpočet hrubé/čisté mzdy a měsíční prognózy",
    hourlyRateLabel: "Hodinová sazba (základní)",
    bonusLabel: "Bonusy / Příplatky",
    targetHoursLabel: "Cílové hodiny za měsíc",
    taxRateLabel: "Odvody a daně (%)",
    grossLabel: "Odhadovaná hrubá",
    netLabel: "Odhadovaná čistá",
    forecastDiffLabel: "Doposud vyděláno",
    calcTitle: "Vestavěná kalkulačka",
    calcSub: "Rychlé výpočty hodin, příplatků, měn a výdajů",
    goalsTitle: "Cíle a prognózy",
    goalsSub: "Sledujte pokrok vůči měsíčním a ročním cílům",
    aiHubTitle: "AI Asistent s hlasem",
    aiHubSub: "Mluví, počítá směny, mzdy a odpovídá na dotazy",
    settingsTitle: "Nastavení",
    settingsSub: "Hlasový výstup, kurzy měn a cloudová synchronizace",
    navTablo: "Přehled",
    navCart: "Košík",
    navSalary: "Mzda",
    navCalc: "Kalkulačka",
    navGoals: "Prognózy",
    navAi: "AI Hlas",
    navSettings: "Nastavení"
  },
  en: {
    appTitle: "ShiftPay Pro",
    appSubtitle: "Shifts, salaries & forecasts • 13 languages",
    voiceBtn: "AI Voice",
    shiftsCardTitle: "Work Hours & Shifts",
    shiftsCardSub: "Quick shift entry, multipliers, and adjusted hours",
    labelDate: "Date",
    labelPerson: "Profile / Worker",
    labelHours: "Hours",
    labelShiftType: "Shift / Multiplier",
    btnAddShift: "Add Shift",
    recentShiftsTitle: "Logged Shifts",
    btnClear: "Clear",
    cartTitle: "Movements & Shopping Cart",
    cartSub: "Expenses, income, and shopping cart checklist",
    btnAddCart: "Add to List",
    salaryTitle: "Salary Calculator & Forecasts",
    salarySub: "Gross/net pay estimation and monthly forecast",
    hourlyRateLabel: "Base Hourly Rate",
    bonusLabel: "Bonuses / Extras",
    targetHoursLabel: "Monthly Target Hours",
    taxRateLabel: "Taxes & Deductions (%)",
    grossLabel: "Forecast Gross",
    netLabel: "Forecast Net",
    forecastDiffLabel: "Earned So Far",
    calcTitle: "Built-in Calculator",
    calcSub: "Quick math for hours, shifts, currencies, and expenses",
    goalsTitle: "Goals & Forecasts",
    goalsSub: "Track progress toward monthly and long-term targets",
    aiHubTitle: "AI Assistant with Voice",
    aiHubSub: "Speaks aloud, calculates shifts & pay, and helps anytime",
    settingsTitle: "Settings",
    settingsSub: "Voice synthesis, exchange rates, and cloud sync",
    navTablo: "Shifts",
    navCart: "Cart",
    navSalary: "Salary",
    navCalc: "Calculator",
    navGoals: "Forecasts",
    navAi: "AI Voice",
    navSettings: "Settings"
  }
};

let state = {
  lang: "bg",
  currency: "CZK",
  activeTab: "shifts",
  shifts: [],
  movements: [],
  hourlyRate: 165,
  bonusAmount: 2500,
  targetHours: 168,
  taxPercent: 22,
  monthlyGoal: 35000,
  rateEurCzk: 25.25,
  rateUsdCzk: 23.40,
  firebaseDbUrl: DEFAULT_FIREBASE_URL,
  syncRoomKey: DEFAULT_ROOM_KEY,
  githubRepoInfo: "venkopromo.github.io",
  lastSyncedAt: null
};

let calcCurrent = "0";
let calcPrevious = null;
let calcOperator = null;
let calcResetNext = false;

let recognition = null;
let isListening = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
    }
  } catch (e) {
    console.warn("State load warning:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("State save warning:", e);
  }
}

function saveCloudConfig() {
  state.firebaseDbUrl = (document.getElementById("firebaseDbUrl")?.value || "").trim().replace(/\/+$/, "");
  state.syncRoomKey = (document.getElementById("syncRoomKey")?.value || "venko-emi-shiftpay").trim();
  state.githubRepoInfo = (document.getElementById("githubRepoInfo")?.value || "venkopromo.github.io").trim();
  saveState();
  updateSyncBadge();
}

function updateSyncBadge() {
  const badge = document.getElementById("cloudBadge");
  const statusEl = document.getElementById("syncStatusText");
  const hasFirebase = Boolean(state.firebaseDbUrl);

  if (badge) {
    badge.textContent = hasFirebase ? "☁️ Firebase" : "☁️ Облак";
  }
  if (statusEl) {
    const timeStr = state.lastSyncedAt ? ` • Последно: ${state.lastSyncedAt}` : "";
    statusEl.textContent = hasFirebase
      ? `Статус: Свързан с Firebase (${state.syncRoomKey})${timeStr}`
      : `Статус: Локално хранилище + JSON експорт (${state.githubRepoInfo})${timeStr}`;
  }
}

function getFirebaseEndpoint() {
  if (!state.firebaseDbUrl) return null;
  const safeRoom = encodeURIComponent(state.syncRoomKey || "default");
  return `${state.firebaseDbUrl}/shiftpay_rooms/${safeRoom}.json`;
}

async function syncNow(mode = "manual") {
  saveCloudConfig();
  const endpoint = getFirebaseEndpoint();
  const nowStr = new Date().toLocaleTimeString("bg-BG", { hour: "2-digit", minute: "2-digit" });

  if (!endpoint) {
    state.lastSyncedAt = nowStr;
    saveState();
    updateSyncBadge();
    if (mode === "manual") {
      const msg = "Данните са запазени локално. Въведете Firebase URL в Настройки за облачна синхронизация между устройства.";
      speakText(msg);
    }
    return;
  }

  try {
    const payload = {
      updatedAt: new Date().toISOString(),
      lang: state.lang,
      currency: state.currency,
      shifts: state.shifts,
      movements: state.movements,
      hourlyRate: state.hourlyRate,
      bonusAmount: state.bonusAmount,
      targetHours: state.targetHours,
      taxPercent: state.taxPercent,
      monthlyGoal: state.monthlyGoal,
      rateEurCzk: state.rateEurCzk,
      rateUsdCzk: state.rateUsdCzk
    };

    const res = await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.lastSyncedAt = nowStr;
    saveState();
    updateSyncBadge();
    if (mode === "manual") {
      speakText("Синхронизацията с облака приключи успешно.");
    }
  } catch (err) {
    console.warn("Firebase sync error:", err);
    if (mode === "manual") {
      alert("Неуспешна връзка с Firebase. Проверете URL адреса и правилата на базата.");
    }
  }
}

async function pullFromFirebase(silent = false) {
  saveCloudConfig();
  const endpoint = getFirebaseEndpoint();
  if (!endpoint) {
    if (!silent) alert("Моля, въведете Firebase Realtime Database URL.");
    return;
  }

  try {
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = await res.json();
    if (!remote) {
      if (!silent) alert("Няма намерени данни в облака за този ключ.");
      return;
    }

    state = {
      ...state,
      lang: remote.lang || state.lang,
      currency: remote.currency || state.currency,
      shifts: Array.isArray(remote.shifts) ? remote.shifts : state.shifts,
      movements: Array.isArray(remote.movements) ? remote.movements : state.movements,
      hourlyRate: remote.hourlyRate ?? state.hourlyRate,
      bonusAmount: remote.bonusAmount ?? state.bonusAmount,
      targetHours: remote.targetHours ?? state.targetHours,
      taxPercent: remote.taxPercent ?? state.taxPercent,
      monthlyGoal: remote.monthlyGoal ?? state.monthlyGoal,
      rateEurCzk: remote.rateEurCzk ?? state.rateEurCzk,
      rateUsdCzk: remote.rateUsdCzk ?? state.rateUsdCzk,
      lastSyncedAt: new Date().toLocaleTimeString("bg-BG", { hour: "2-digit", minute: "2-digit" })
    };

    saveState();
    applyTranslations();
    recalcSalaryForecast();
    updateSyncBadge();
    if (!silent) speakText("Данните са изтеглени от облака.");
  } catch (err) {
    console.warn("Firebase pull error:", err);
    if (!silent) alert("Грешка при изтегляне от Firebase.");
  }
}

function exportJsonBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `shiftpay-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJsonBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      state = { ...state, ...parsed };
      saveState();
      applyTranslations();
      recalcSalaryForecast();
      updateSyncBadge();
      speakText("Архивът е импортиран успешно.");
    } catch (e) {
      alert("Невалиден JSON файл.");
    }
  };
  reader.readAsText(file);
}

function formatMoneyFromCzk(amountCzk) {
  const eurRate = Number(state.rateEurCzk) || 25.25;
  const usdRate = Number(state.rateUsdCzk) || 23.40;
  if (state.currency === "EUR") {
    return `${(amountCzk / eurRate).toFixed(2)} €`;
  }
  if (state.currency === "USD") {
    return `${(amountCzk / usdRate).toFixed(2)} $`;
  }
  return `${Math.round(amountCzk).toLocaleString("bg-BG")} Kč`;
}

function applyTranslations() {
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langSelect").value = state.lang;
  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-curr") === state.currency);
  });
}

function changeLanguage(lang) {
  state.lang = lang;
  saveState();
  applyTranslations();
  recalcSalaryForecast();
}

function setCurrency(curr) {
  state.currency = curr;
  saveState();
  applyTranslations();
  renderShifts();
  renderMovements();
  recalcSalaryForecast();
}

function switchTab(tabName) {
  state.activeTab = tabName;
  saveState();
  document.querySelectorAll(".tab-view").forEach((v) => v.classList.add("hidden"));
  const targetView = document.getElementById(`view-${tabName}`);
  if (targetView) targetView.classList.remove("hidden");

  document.querySelectorAll(".nav-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
}

function addShiftEntry() {
  const dateVal = document.getElementById("shiftDate").value || new Date().toISOString().slice(0, 10);
  const personVal = (document.getElementById("shiftPerson").value || "Venko").trim();
  const hoursVal = parseFloat(document.getElementById("shiftHours").value) || 0;
  const rawType = document.getElementById("shiftType").value;
  const [multStr, label] = rawType.split("|");
  const mult = parseFloat(multStr) || 1.0;

  if (hoursVal <= 0) return;

  state.shifts.unshift({
    id: Date.now(),
    date: dateVal,
    person: personVal,
    hours: hoursVal,
    mult,
    label: label || "Смяна"
  });

  saveState();
  renderShifts();
  recalcSalaryForecast();
  syncNow("auto");
  speakText(`Добавена е смяна от ${hoursVal} часа.`);
}

function clearAllShifts() {
  state.shifts = [];
  saveState();
  renderShifts();
  recalcSalaryForecast();
  syncNow("auto");
}

function renderShifts() {
  const listEl = document.getElementById("shiftsList");
  const badgeEl = document.getElementById("shiftCountBadge");
  const summaryEl = document.getElementById("shiftSummaryText");
  const estPayEl = document.getElementById("shiftEstimatedPay");

  let rawHours = 0;
  let adjHours = 0;

  state.shifts.forEach((s) => {
    rawHours += Number(s.hours) || 0;
    adjHours += (Number(s.hours) || 0) * (Number(s.mult) || 1);
  });

  const rate = parseFloat(document.getElementById("hourlyRate")?.value || state.hourlyRate) || 165;
  const earnedCzk = adjHours * rate;

  badgeEl.textContent = `${state.shifts.length} ${state.shifts.length === 1 ? "смяна" : "смени"}`;
  summaryEl.textContent = `Общо отработени часове: ${rawHours.toFixed(1)} ч. • Приравнени с надбавки: ${adjHours.toFixed(1)} ч.`;
  estPayEl.textContent = `Натрупано: ${formatMoneyFromCzk(earnedCzk)}`;

  if (!state.shifts.length) {
    listEl.innerHTML = `<p class="text-slate-500 py-2">Няма добавени смени все още.</p>`;
    return;
  }

  listEl.innerHTML = state.shifts
    .map(
      (s) => `
      <div class="flex items-center justify-between rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
        <div>
          <p class="font-semibold text-white">${s.date} • ${s.person}</p>
          <p class="text-[11px] text-slate-400">${s.label} — ${s.hours} ч. (приравнени ${(s.hours * s.mult).toFixed(1)} ч.)</p>
        </div>
        <div class="text-right font-bold text-emerald-400">
          ${formatMoneyFromCzk(s.hours * s.mult * rate)}
        </div>
      </div>`
    )
    .join("");
}

function addMovementItem() {
  const name = (document.getElementById("itemName").value || "").trim();
  const amount = parseFloat(document.getElementById("itemAmount").value);
  const type = document.getElementById("itemType").value;
  if (!name || isNaN(amount)) return;

  state.movements.unshift({ id: Date.now(), name, amount, type });
  document.getElementById("itemName").value = "";
  document.getElementById("itemAmount").value = "";
  saveState();
  renderMovements();
  syncNow("auto");
}

function renderMovements() {
  const listEl = document.getElementById("movementsList");
  const cartBadge = document.getElementById("cartTotalBadge");

  const cartSum = state.movements
    .filter((m) => m.type === "cart")
    .reduce((acc, m) => acc + Number(m.amount || 0), 0);

  cartBadge.textContent = `Количка: ${formatMoneyFromCzk(cartSum)}`;

  if (!state.movements.length) {
    listEl.innerHTML = `<p class="text-slate-500 py-2">Количката и движенията са празни.</p>`;
    return;
  }

  listEl.innerHTML = state.movements
    .map((m) => {
      const icon = m.type === "cart" ? "🛒" : m.type === "income" ? "💵" : "💸";
      const color = m.type === "income" ? "text-emerald-400" : "text-amber-300";
      return `
      <div class="flex items-center justify-between rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5">
        <span class="text-white font-medium">${icon} ${m.name}</span>
        <span class="font-bold ${color}">${formatMoneyFromCzk(m.amount)}</span>
      </div>`;
    })
    .join("");
}

function recalcSalaryForecast() {
  state.hourlyRate = parseFloat(document.getElementById("hourlyRate").value) || 0;
  state.bonusAmount = parseFloat(document.getElementById("bonusAmount").value) || 0;
  state.targetHours = parseFloat(document.getElementById("targetHours").value) || 0;
  state.taxPercent = parseFloat(document.getElementById("taxPercent").value) || 0;
  state.monthlyGoal = parseFloat(document.getElementById("monthlyGoalInput").value) || 35000;
  state.rateEurCzk = parseFloat(document.getElementById("rateEurCzk").value) || 25.25;
  state.rateUsdCzk = parseFloat(document.getElementById("rateUsdCzk").value) || 23.40;
  saveState();

  const adjHours = state.shifts.reduce((acc, s) => acc + (Number(s.hours) || 0) * (Number(s.mult) || 1), 0);
  const earnedGross = adjHours * state.hourlyRate;
  const forecastGross = state.targetHours * state.hourlyRate + state.bonusAmount;
  const forecastNet = forecastGross * (1 - state.taxPercent / 100);
  const earnedNet = earnedGross * (1 - state.taxPercent / 100);

  document.getElementById("resGross").textContent = formatMoneyFromCzk(forecastGross);
  document.getElementById("resNet").textContent = formatMoneyFromCzk(forecastNet);
  document.getElementById("resEarnedNow").textContent = formatMoneyFromCzk(earnedNet);

  const pct = Math.min(100, Math.max(0, Math.round((earnedNet / Math.max(1, state.monthlyGoal)) * 100)));
  document.getElementById("goalProgressText").textContent = `${pct}% (${formatMoneyFromCzk(earnedNet)} / ${formatMoneyFromCzk(state.monthlyGoal)})`;
  document.getElementById("goalProgressBar").style.width = `${pct}%`;

  renderShifts();
  renderMovements();
}

/* Built-in Calculator */
function updateCalcView() {
  document.getElementById("calcDisplay").textContent = calcCurrent;
  document.getElementById("calcExpr").textContent =
    calcPrevious !== null && calcOperator ? `${calcPrevious} ${calcOperator}` : "";
}

function calcDigit(d) {
  if (calcResetNext) {
    calcCurrent = d === "." ? "0." : d;
    calcResetNext = false;
  } else {
    if (d === "." && calcCurrent.includes(".")) return;
    calcCurrent = calcCurrent === "0" && d !== "." ? d : calcCurrent + d;
  }
  updateCalcView();
}

function calcOp(op) {
  if (calcOperator && !calcResetNext) {
    calcEquals();
  }
  calcPrevious = parseFloat(calcCurrent) || 0;
  calcOperator = op;
  calcResetNext = true;
  updateCalcView();
}

function calcEquals() {
  if (calcOperator === null || calcPrevious === null) return;
  const curr = parseFloat(calcCurrent) || 0;
  let res = 0;
  if (calcOperator === "+") res = calcPrevious + curr;
  if (calcOperator === "-") res = calcPrevious - curr;
  if (calcOperator === "*") res = calcPrevious * curr;
  if (calcOperator === "/") res = curr !== 0 ? calcPrevious / curr : 0;
  calcCurrent = String(Number(res.toFixed(6)));
  calcPrevious = null;
  calcOperator = null;
  calcResetNext = true;
  updateCalcView();
}

function calcClear() {
  calcCurrent = "0";
  calcPrevious = null;
  calcOperator = null;
  calcResetNext = false;
  updateCalcView();
}

function calcBackspace() {
  if (calcResetNext) return;
  calcCurrent = calcCurrent.length > 1 ? calcCurrent.slice(0, -1) : "0";
  updateCalcView();
}

function calcPercent() {
  const val = parseFloat(calcCurrent) || 0;
  calcCurrent = String(val / 100);
  updateCalcView();
}

function calcToggleSign() {
  if (calcCurrent === "0") return;
  calcCurrent = calcCurrent.startsWith("-") ? calcCurrent.slice(1) : "-" + calcCurrent;
  updateCalcView();
}

function speakCalcResult() {
  speakText(`Резултатът от калкулатора е ${calcCurrent}`);
}

/* AI Assistant: Speech Synthesis + Speech Recognition + Smart Commands */
function speakText(text) {
  const autoSpeak = document.getElementById("autoSpeakCheckbox")?.checked ?? true;
  if (!autoSpeak || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voiceLangMap = {
      bg: "bg-BG",
      cs: "cs-CZ",
      en: "en-US",
      de: "de-DE",
      pl: "pl-PL",
      sk: "sk-SK",
      uk: "uk-UA",
      ro: "ro-RO",
      es: "es-ES",
      fr: "fr-FR",
      it: "it-IT",
      tr: "tr-TR",
      el: "el-GR"
    };
    utter.lang = voiceLangMap[state.lang] || "bg-BG";
    window.speechSynthesis.speak(utter);
  } catch (e) {
    console.warn("TTS error:", e);
  }
}

function openAiAssistant() {
  switchTab("ai");
  document.getElementById("aiLiveBar").classList.remove("hidden");
  const greeting = "Здравей! Готов съм да помагам със смени, прогнози за заплата и сметки.";
  appendAiMessage("ai", greeting);
  speakText(greeting);
}

function stopVoiceAndBanner() {
  isListening = false;
  if (recognition) {
    try { recognition.stop(); } catch (e) {}
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  document.getElementById("aiLiveBar").classList.add("hidden");
}

function toggleVoiceAssistant() {
  switchTab("ai");
  document.getElementById("aiLiveBar").classList.remove("hidden");
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRec) {
    const msg = "Гласовото разпознаване в браузъра не е налично тук, но мога да отговарям с глас и текст.";
    document.getElementById("aiLiveStatus").textContent = "Гласов отговор активен";
    appendAiMessage("ai", msg);
    speakText(msg);
    return;
  }

  if (isListening) {
    stopVoiceAndBanner();
    return;
  }

  recognition = new SpeechRec();
  const recLangMap = {
    bg: "bg-BG",
    cs: "cs-CZ",
    en: "en-US",
    de: "de-DE",
    pl: "pl-PL",
    sk: "sk-SK",
    uk: "uk-UA"
  };
  recognition.lang = recLangMap[state.lang] || "bg-BG";
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    isListening = true;
    document.getElementById("aiLiveStatus").textContent = "🎙️ Слушам... кажете какво ви трябва";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById("aiLiveTranscript").textContent = `Чух: "${transcript}"`;
    handleAiQuery(transcript);
  };

  recognition.onerror = () => {
    isListening = false;
    document.getElementById("aiLiveStatus").textContent = "AI асистентът е готов";
  };

  recognition.onend = () => {
    isListening = false;
  };

  recognition.start();
}

function appendAiMessage(role, text) {
  const log = document.getElementById("aiChatLog");
  if (!log) return;
  const bubble = document.createElement("div");
  bubble.className =
    role === "user"
      ? "rounded-xl bg-slate-800 border border-slate-700 p-3 text-white ml-6"
      : "rounded-xl bg-indigo-950/60 border border-indigo-500/30 p-3 text-indigo-100 mr-6";
  bubble.textContent = text;
  log.appendChild(bubble);
  log.scrollTop = log.scrollHeight;
}

function handleAiQuery(rawText) {
  const clean = (rawText || "").trim();
  if (!clean) return;
  appendAiMessage("user", clean);

  const lower = clean.toLowerCase();
  const adjHours = state.shifts.reduce((acc, s) => acc + (Number(s.hours) || 0) * (Number(s.mult) || 1), 0);
  const forecastGross = state.targetHours * state.hourlyRate + state.bonusAmount;
  const forecastNet = forecastGross * (1 - state.taxPercent / 100);

  let reply = "";
  const hourMatch = lower.match(/(\d+(?:[.,]\d+)?)\s*(час|часа|hod|h)/);

  if (hourMatch && (lower.includes("добав") || lower.includes("смян") || lower.includes("přidej"))) {
    const h = parseFloat(hourMatch[1].replace(",", "."));
    document.getElementById("shiftHours").value = h;
    addShiftEntry();
    reply = `Добавих смяна от ${h} часа. Общо приравнени часове вече са ${(adjHours + h).toFixed(1)}.`;
  } else if (lower.includes("заплат") || lower.includes("прогноз") || lower.includes("mzda") || lower.includes("salary")) {
    reply = `Прогнозното бруто за месеца е ${formatMoneyFromCzk(forecastGross)}, а прогнозното нето е около ${formatMoneyFromCzk(forecastNet)}.`;
  } else if (lower.includes("калкулатор") || lower.includes("сметн")) {
    switchTab("calc");
    reply = `Отворих вградения калкулатор. Текущата стойност на екрана е ${calcCurrent}.`;
  } else if (lower.includes("количк") || lower.includes("пазар")) {
    switchTab("movements");
    const cartSum = state.movements.filter((m) => m.type === "cart").reduce((a, b) => a + Number(b.amount || 0), 0);
    reply = `Отворих количката за пазаруване. Текущата сума в нея е ${formatMoneyFromCzk(cartSum)}.`;
  } else {
    reply = `Имаш ${state.shifts.length} записани смени (${adjHours.toFixed(1)} приравнени часа) и прогнозно нето ${formatMoneyFromCzk(forecastNet)}. Мога да добавя смяна, да сметна заплата или да отворя калкулатора.`;
  }

  appendAiMessage("ai", reply);
  speakText(reply);
}

function sendAiPrompt() {
  const input = document.getElementById("aiPromptInput");
  const val = (input.value || "").trim();
  if (!val) return;
  input.value = "";
  handleAiQuery(val);
}

/* Service Worker Registration for PWA */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  const dateInput = document.getElementById("shiftDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }
  document.getElementById("hourlyRate").value = state.hourlyRate;
  document.getElementById("bonusAmount").value = state.bonusAmount;
  document.getElementById("targetHours").value = state.targetHours;
  document.getElementById("taxPercent").value = state.taxPercent;
  document.getElementById("monthlyGoalInput").value = state.monthlyGoal;
  document.getElementById("rateEurCzk").value = state.rateEurCzk;
  document.getElementById("rateUsdCzk").value = state.rateUsdCzk;
  if (!state.firebaseDbUrl) state.firebaseDbUrl = DEFAULT_FIREBASE_URL;
  if (!state.syncRoomKey) state.syncRoomKey = DEFAULT_ROOM_KEY;
  document.getElementById("firebaseDbUrl").value = state.firebaseDbUrl;
  document.getElementById("syncRoomKey").value = state.syncRoomKey;
  document.getElementById("githubRepoInfo").value = state.githubRepoInfo || "venkopromo.github.io";

  applyTranslations();
  switchTab(state.activeTab || "shifts");
  recalcSalaryForecast();
  updateCalcView();
  updateSyncBadge();
  if (state.firebaseDbUrl) {
    pullFromFirebase(true);
  }
});
