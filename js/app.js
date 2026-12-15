/* =========================================================
 *  Julian lernt – Tages-Check-in, Karteikarten, Quiz, Claude
 * ========================================================= */
(function () {
  "use strict";

  // ---------- Hilfsfunktionen ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dayKey = (d = new Date()) => d.toLocaleDateString("sv-SE");
  const addDays = (key, n) => { const d = new Date(key + "T12:00:00"); d.setDate(d.getDate() + n); return dayKey(d); };
  const fmtDay = (key) => new Date(key + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmtNum = (n, d = 1) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: d });

  // ---------- Speicher ----------
  const STORE_KEY = "julian-lernen-v1";
  const DEFAULT_STATE = {
    version: 1,
    profile: { name: "Julian" },
    settings: { apiKey: "", model: "claude-opus-5-5", sessionSize: 20, waterGoal: 2.5, sleepGoal: 8, theme: "auto", design: "mint", kcalGoal: 2500 },
    checkins: {},
    userFolders: [],
    progress: {},
    points: 0,
    log: {},
    achievements: {},
    chat: [],
    mc: {},
    lessons: {},
    priming: {},
    feynman: {},
    feynmanDraft: {},
    food: {},
    flags: { hide: {}, star: {} },
    lz: {},
    lq: {},
    lqDraft: {}
  };
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const s = JSON.parse(raw);
      return { ...structuredClone(DEFAULT_STATE), ...s, settings: { ...DEFAULT_STATE.settings, ...(s.settings || {}) }, profile: { ...DEFAULT_STATE.profile, ...(s.profile || {}) } };
    } catch { return structuredClone(DEFAULT_STATE); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch { toast("⚠️ Speichern fehlgeschlagen (Browser-Speicher voll oder blockiert)"); }
  }
  function todayLog() {
    const k = dayKey();
    if (!state.log[k]) state.log[k] = { points: 0, reviewed: 0, good: 0, quizCorrect: 0, quizTotal: 0, minutes: 0 };
    return state.log[k];
  }

  // ---------- Theme ----------
  // ---------- Designs (siehe css/designs.css) ----------
  // pv = Vorschau: [Hintergrund, Karte, Akzent, Text, Karten-Extra, Knopf-Extra]
  const DESIGNS = [
    { id: "mint", name: "Mint", desc: "Frisches Mint mit Glas-Karten – dein bisheriges Design", ff: "Plus Jakarta Sans", pv: ["linear-gradient(135deg,#d9f7ee,#eef7f4)", "#ffffff", "linear-gradient(135deg,#14b8a6,#10b981)", "#0f2a26"], bar: ["#eaf7f3", "#0a1614"] },
    { id: "aurora", name: "Aurora", mode: "dark", desc: "Dunkel mit leuchtenden Nordlicht-Verläufen und Milchglas", font: "Sora:wght@400;500;600;700;800", ff: "Sora", pv: ["radial-gradient(circle at 10% 10%,rgba(45,212,191,.65),transparent 55%),radial-gradient(circle at 95% 25%,rgba(99,102,241,.75),transparent 55%),radial-gradient(circle at 50% 120%,rgba(168,85,247,.6),transparent 60%),#070b16", "rgba(255,255,255,.12)", "linear-gradient(135deg,#14b8a6,#6366f1,#a855f7)", "#eef2ff", "border:1px solid rgba(255,255,255,.15)"], bar: ["#070b16", "#070b16"] },
    { id: "clean", name: "Clean", desc: "Minimalistisch wie Apple & Notion: Weiß, Grau, ein schwarzer Akzent", font: "Inter:wght@400;500;600;700;800", ff: "Inter", pv: ["#f6f6f5", "#ffffff", "#111111", "#111111", "border:1px solid #e7e7e4"], bar: ["#f6f6f5", "#0b0b0b"] },
    { id: "ozean", name: "Ozean", desc: "Frisches Blau bis Türkis – klar und luftig", font: "Manrope:wght@400;500;600;700;800", ff: "Manrope", pv: ["linear-gradient(135deg,#dbeafe,#eef5fc)", "#ffffff", "linear-gradient(135deg,#2563eb,#06b6d4)", "#0b2440"], bar: ["#eef5fc", "#06101f"] },
    { id: "sunset", name: "Sunset", desc: "Warmes Pfirsich und Koralle – freundlich und motivierend", font: "Nunito:wght@400;600;700;800;900", ff: "Nunito", pv: ["linear-gradient(135deg,#ffe2d4,#fff4ee)", "#ffffff", "linear-gradient(135deg,#f43f5e,#fb923c)", "#3a1f16"], bar: ["#fff4ee", "#170b0a"] },
    { id: "lavendel", name: "Lavendel", desc: "Sanftes Flieder und Violett – ruhig und edel", font: "Outfit:wght@400;500;600;700;800", ff: "Outfit", pv: ["linear-gradient(135deg,#ede9fe,#f6f3ff)", "#ffffff", "linear-gradient(135deg,#6d28d9,#a78bfa)", "#1e1638"], bar: ["#f6f3ff", "#0d0a1a"] },
    { id: "glass", name: "Glass", desc: "Bunter Verlauf mit Milchglas-Karten – wie iOS-Widgets", font: "Inter:wght@400;500;600;700;800", ff: "Inter", pv: ["linear-gradient(140deg,#a5b4fc,#c4b5fd 35%,#f0abfc 70%,#fda4af)", "rgba(255,255,255,.55)", "linear-gradient(135deg,#4f46e5,#9333ea)", "#1c1533", "border:1px solid rgba(255,255,255,.7)"], bar: ["#c4b5fd", "#1e1b4b"] },
    { id: "salbei", name: "Salbei", desc: "Creme und Salbeigrün mit Serifen – wie ein schönes Notizbuch", font: "Fraunces:wght@600;700|DM Sans:wght@400;500;600;700", ff: "Fraunces", pv: ["#f6f3ec", "#fffdf8", "#4f7a5a", "#2b2a24", "border:1px solid #e8e2d3"], bar: ["#f6f3ec", "#141512"] },
    { id: "espresso", name: "Espresso", desc: "Warme Kaffee- und Sandtöne – gemütlich wie im Café", font: "DM Serif Display|DM Sans:wght@400;500;600;700", ff: "DM Serif Display", pv: ["#f3ece2", "#fbf7f1", "linear-gradient(135deg,#7c4a2d,#b07b4f)", "#2e2118", "border:1px solid #e7dccd"], bar: ["#f3ece2", "#15100c"] },
    { id: "bubble", name: "Bubble", desc: "Verspielt: runde Formen und dicke 3D-Knöpfe wie in einem Spiel", font: "Fredoka:wght@500;600;700|Nunito:wght@400;600;700;800", ff: "Fredoka", pv: ["#f2fbff", "#ffffff", "#00c2a8", "#183244", "border:2px solid #e1edf3;box-shadow:0 3px 0 #d6e5ec", "box-shadow:0 3px 0 #00927f"], bar: ["#f2fbff", "#0f1a22"] },
    { id: "brutal", name: "Brutal", mode: "light", desc: "Neo-Brutalismus: dicke Ränder, harte Schatten, Knallgelb", font: "Space Grotesk:wght@400;500;600;700", ff: "Space Grotesk", pv: ["#fdf5e2", "#ffffff", "#ffd23f", "#111111", "border:2px solid #111;box-shadow:3px 3px 0 #111", "border:2px solid #111"], bar: ["#fdf5e2", "#fdf5e2"] },
    { id: "neon", name: "Neon", mode: "dark", desc: "Schwarz mit Neon-Limette und Mono-Schrift – Gaming-Look", font: "JetBrains Mono:wght@500;700|Space Grotesk:wght@400;500;600;700", ff: "JetBrains Mono", pv: ["linear-gradient(rgba(198,255,61,.09) 1px,transparent 1px) 0 0/12px 12px,linear-gradient(90deg,rgba(198,255,61,.09) 1px,transparent 1px) 0 0/12px 12px,#050605", "#0f120f", "#c6ff3d", "#f1f5ee", "border:1px solid rgba(198,255,61,.28)", "box-shadow:0 0 12px rgba(198,255,61,.7)"], bar: ["#050605", "#050605"] },
    { id: "midnight", name: "Midnight", mode: "dark", desc: "Nachtblau mit Gold – edel und ruhig", font: "Playfair Display:wght@600;700|Outfit:wght@400;500;600;700", ff: "Playfair Display", pv: ["radial-gradient(circle at 90% 0%,rgba(242,193,78,.4),transparent 55%),#090d19", "#121829", "linear-gradient(135deg,#c99a2e,#f2c14e,#ffe29a)", "#f5f1e6", "border:1px solid rgba(242,193,78,.25)"], bar: ["#090d19", "#090d19"] }
  ];
  const loadedFonts = new Set();
  function loadFont(spec) {
    if (!spec || loadedFonts.has(spec)) return;
    loadedFonts.add(spec);
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?" + spec.split("|").map(f => "family=" + f.trim().replace(/ /g, "+")).join("&") + "&display=swap";
    document.head.appendChild(l);
  }
  const designOf = () => DESIGNS.find(d => d.id === state.settings.design) || DESIGNS[0];
  function applyTheme() {
    const t = state.settings.theme, d = designOf(), root = document.documentElement;
    const sysDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const mode = d.mode || (t === "light" || t === "dark" ? t : (sysDark ? "dark" : "light"));
    root.setAttribute("data-design", d.id);
    root.setAttribute("data-mode", mode);
    if (d.mode || t === "light" || t === "dark") root.setAttribute("data-theme", mode);
    else root.removeAttribute("data-theme");
    loadFont(d.font);
    $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", d.bar[mode === "dark" ? 1 : 0]));
  }
  try { window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch { /* ältere Browser */ }

  // ---------- Punkte, Level, Streak, Erfolge ----------
  const LEVEL_TITLES = ["Ersti", "Lernanfänger", "Fleißbiene", "Wissenssammler", "Bücherwurm", "Prüfungsprofi", "Streber-Legende", "Professor", "Genie", "Nobelpreis-Anwärter"];
  const levelMin = (n) => 50 * n * (n - 1);
  function levelInfo(points = state.points) {
    let n = 1; while (points >= levelMin(n + 1)) n++;
    const cur = levelMin(n), next = levelMin(n + 1);
    return { level: n, title: LEVEL_TITLES[Math.min(n - 1, LEVEL_TITLES.length - 1)], pct: Math.round((points - cur) / (next - cur) * 100), toNext: next - points };
  }
  function addPoints(n, evt) {
    if (!n) return;
    const before = levelInfo().level;
    state.points += n;
    todayLog().points += n;
    save();
    if (evt) floatPoints("+" + n, evt);
    const after = levelInfo();
    if (after.level > before) { toast(`🎉 Level ${after.level}: ${after.title}!`); confetti(); }
    renderTopStats();
  }
  function isActiveDay(k) { return !!state.checkins[k] || (state.log[k] && state.log[k].reviewed > 0); }
  function streak() {
    let k = dayKey(), n = 0;
    if (!isActiveDay(k)) k = addDays(k, -1);
    while (isActiveDay(k)) { n++; k = addDays(k, -1); }
    return n;
  }

  const ACHIEVEMENTS = [
    { id: "first_checkin", e: "🌅", n: "Erster Check-in", d: "Den ersten Tages-Check gemacht" },
    { id: "first_session", e: "📚", n: "Los geht's", d: "Erste Lernsession beendet" },
    { id: "streak_3", e: "🔥", n: "3 Tage am Stück", d: "3-Tage-Streak" },
    { id: "streak_7", e: "🚀", n: "Wochen-Held", d: "7-Tage-Streak" },
    { id: "streak_30", e: "👑", n: "Monats-Maschine", d: "30-Tage-Streak" },
    { id: "cards_100", e: "💯", n: "100 Karten", d: "100 Karten wiederholt" },
    { id: "cards_1000", e: "🏔️", n: "1000 Karten", d: "1000 Karten wiederholt" },
    { id: "mastered_10", e: "🎓", n: "Gemeistert", d: "10 Karten im höchsten Fach" },
    { id: "perfect_quiz", e: "🎯", n: "Volltreffer", d: "Ein Quiz ohne Fehler" },
    { id: "water_goal", e: "💧", n: "Hydriert", d: "Tagesziel Wasser erreicht" },
    { id: "sleep_goal", e: "😴", n: "Ausgeschlafen", d: "Schlafziel erreicht" },
    { id: "athlete", e: "🏋️", n: "Sportskanone", d: "Mind. 45 Min trainiert" },
    { id: "creator", e: "✍️", n: "Kartenbauer", d: "Eigenen Stapel erstellt" },
    { id: "first_lesson", e: "📖", n: "Verstanden", d: "Erste Lektion abgeschlossen" },
    { id: "lessons_10", e: "🎓", n: "Wissensdurst", d: "10 Lektionen abgeschlossen" },
    { id: "first_priming", e: "🧲", n: "Neugierig", d: "Zum ersten Mal vor dem Lesen geprimt" },
    { id: "first_feynman", e: "🗣️", n: "Erklärbär", d: "Zum ersten Mal mit der Feynman-Methode erklärt" },
    { id: "feynman_10", e: "🧠", n: "Feynman-Profi", d: "10 Erklärungen geschafft" },
    { id: "level_5", e: "⭐", n: "Level 5", d: "Level 5 erreicht" }
  ];
  function unlock(id) {
    if (state.achievements[id]) return;
    const a = ACHIEVEMENTS.find(x => x.id === id); if (!a) return;
    state.achievements[id] = dayKey(); save();
    toast(`${a.e} Erfolg freigeschaltet: ${a.n} (+25)`);
    addPoints(25);
    confetti(40);
  }
  function checkAchievements() {
    const s = streak();
    if (s >= 3) unlock("streak_3");
    if (s >= 7) unlock("streak_7");
    if (s >= 30) unlock("streak_30");
    const total = Object.values(state.log).reduce((t, l) => t + (l.reviewed || 0), 0);
    if (total >= 100) unlock("cards_100");
    if (total >= 1000) unlock("cards_1000");
    if (Object.values(state.progress).filter(p => p.box >= 5).length >= 10) unlock("mastered_10");
    if (levelInfo().level >= 5) unlock("level_5");
    const c = state.checkins[dayKey()];
    if (c) {
      if (c.water >= state.settings.waterGoal) unlock("water_goal");
      if (c.sleepHours >= state.settings.sleepGoal) unlock("sleep_goal");
      if (c.trainingType !== "none" && c.trainingMin >= 45) unlock("athlete");
    }
  }

  // ---------- Inhalte (Ordner / Stapel / Karten) ----------
  function getFolders() {
    const map = new Map();
    for (const f of (window.BUILTIN_FOLDERS || [])) map.set(f.id, { ...f, builtin: true, decks: f.decks.map(d => ({ ...d, builtin: true })) });
    for (const f of state.userFolders) {
      if (map.has(f.id)) map.get(f.id).decks.push(...f.decks.map(d => ({ ...d, builtin: false })));
      else map.set(f.id, { ...f, builtin: false, decks: f.decks.map(d => ({ ...d, builtin: false })) });
    }
    return Array.from(map.values());
  }
  const cardKey = (fid, did, cid) => `${fid}/${did}/${cid}`;
  // Eigene Markierungen: „🚫 Kommt nicht dran“ (ausblenden) und „⭐ Kommt dran“ (Prüfungsfokus)
  function flags() {
    const F = state.flags || (state.flags = {});
    if (!F.hide) F.hide = {};
    if (!F.star) F.star = {};
    return F;
  }
  function cardsInScope(scope, { withHidden = false } = {}) {
    const [type, fid, did] = scope.split(":");
    const F = flags(), out = [];
    for (const f of getFolders()) {
      if ((type === "folder" || type === "deck" || type === "focus") && f.id !== fid) continue;
      if ((type === "all" || type === "due") && (f.type === "math" || f.type === "general")) continue;
      if (type === "math" && f.type !== "math") continue;
      for (const d of f.decks) {
        if (type === "deck" && d.id !== did) continue;
        for (const c of d.cards || []) {
          const key = cardKey(f.id, d.id, c.id);
          if (!withHidden && F.hide[key]) continue;
          const star = !!F.star[key], official = !!c.important;
          if (type === "focus" && !official && !star) continue;
          out.push({ ...c, important: official || star, official, star, key, folder: f, deck: d });
        }
      }
    }
    return out;
  }
  const scopeBack = (scope) => /^(deck|folder|focus):/.test(scope) ? "#/ordner/" + encodeURIComponent(scope.split(":")[1]) : "#/";
  const flagButtons = (c) => `${c.official ? "" : `<button type="button" class="btn-ghost small flag-b ${c.star ? "on" : ""}" data-flag="star" aria-pressed="${c.star ? "true" : "false"}" title="Der Prof hat gesagt, das ist wichtig">${c.star ? "★ Kommt dran" : "☆ Kommt dran"}</button>`}<button type="button" class="btn-ghost small flag-b" data-flag="hide" title="Diese Karte nicht mehr abfragen">🚫 Kommt nicht dran</button>`;
  function bindFlags(c, onHide) {
    $$("[data-flag]", app()).forEach(b => b.addEventListener("click", e => {
      e.stopPropagation();
      const F = flags();
      if (b.dataset.flag === "star") {
        if (F.star[c.key]) delete F.star[c.key]; else F.star[c.key] = dayKey();
        c.star = !!F.star[c.key]; c.important = c.official || c.star;
        save();
        b.classList.toggle("on", c.star); b.setAttribute("aria-pressed", c.star ? "true" : "false");
        b.textContent = c.star ? "★ Kommt dran" : "☆ Kommt dran";
        toast(c.star ? "⭐ Gemerkt: kommt jetzt bevorzugt und im Prüfungsfokus dran" : "Markierung entfernt");
      } else {
        F.hide[c.key] = dayKey(); delete F.star[c.key]; save();
        toast("🚫 Ausgeblendet – im Ordner kannst du sie jederzeit wieder einblenden", 3400);
        onHide();
      }
    }));
  }
  function quizInScope(scope) {
    const [type, fid, did] = scope.split(":");
    const out = [];
    for (const f of getFolders()) {
      if ((type === "folder" || type === "deck" || type === "focus") && f.id !== fid) continue;
      if ((type === "all" || type === "due") && (f.type === "math" || f.type === "general")) continue;
      for (const d of f.decks) {
        if (type === "deck" && d.id !== did) continue;
        for (const q of d.quiz || []) out.push({ ...q, deck: d });
      }
    }
    return out;
  }
  function scopeName(scope) {
    const [type, fid, did] = scope.split(":");
    if (type === "due" || type === "all") return "Alle Ordner";
    if (type === "math") return "🧮 Mathe-Training";
    const f = getFolders().find(x => x.id === fid);
    if (!f) return "?";
    if (type === "folder") return `${f.emoji || "📁"} ${f.name}`;
    if (type === "focus") return `⭐ Prüfungsfokus · ${f.short || f.name}`;
    const d = f.decks.find(x => x.id === did);
    return `${f.emoji || "📁"} ${d ? d.name : "?"}`;
  }
  const isDue = (key) => { const p = state.progress[key]; return !p || p.due <= dayKey(); };
  const isNew = (key) => !state.progress[key];
  function stats(cards) {
    const due = cards.filter(c => isDue(c.key)).length;
    const fresh = cards.filter(c => isNew(c.key)).length;
    const mastered = cards.filter(c => (state.progress[c.key]?.box || 0) >= 4).length;
    const seen = cards.length - fresh;
    return { total: cards.length, due, fresh, mastered, seen, pct: cards.length ? Math.round(seen ? (cards.reduce((t, c) => t + (state.progress[c.key]?.box || 0), 0) / (cards.length * 5)) * 100 : 0) : 0 };
  }

  // Leitner-Intervalle in Tagen je Fach
  const INTERVALS = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 };

  // ---------- Check-in Auswertung ----------
  const TRAININGS = [
    ["none", "🛋️ Kein Training"], ["kraft", "🏋️ Kraft"], ["laufen", "🏃 Laufen"], ["rad", "🚴 Rad"],
    ["schwimmen", "🏊 Schwimmen"], ["team", "⚽ Teamsport"], ["yoga", "🧘 Yoga/Mobility"], ["anderes", "✨ Anderes"]
  ];
  // Schlafqualität als Prozent-Spanne (z. B. Schlaf-Score der Uhr/App)
  const SLEEP_RANGES = ["", "0–30 %", "30–50 %", "50–70 %", "70–80 %", "80–100 %"];
  const SLEEP_MID = [0, 15, 40, 60, 75, 90];
  const trainingLabel = (t) => (TRAININGS.find(x => x[0] === t) || ["", "–"])[1];

  function evaluate(c) {
    const fb = [];
    // Schlaf
    const h = c.sleepHours;
    let hs = h >= 7 && h <= 9 ? 100 : h >= 6 ? 70 : h >= 5 ? 45 : h > 9 ? 80 : 20;
    const sleep = hs * 0.6 + (SLEEP_MID[c.sleepQuality] || 50) * 0.4;
    if (h < 6) fb.push(["bad", `😴 Nur ${fmtNum(h)} h Schlaf – heute lieber kürzere Lerneinheiten mit mehr Pausen und heute Abend früher ins Bett.`]);
    else if (h < 7) fb.push(["warn", `😴 ${fmtNum(h)} h Schlaf ist etwas knapp. Ein Powernap (max. 20 Min) kann helfen.`]);
    else fb.push(["good", `😴 ${fmtNum(h)} h Schlaf – super Basis fürs Gedächtnis!`]);
    if (c.sleepQuality <= 2) fb.push(["warn", `🌙 Schlafqualität nur ${SLEEP_RANGES[c.sleepQuality]} – du bist evtl. weniger erholt, als die Stunden vermuten lassen. Plane mehr Pausen ein.`]);
    else if (c.sleepQuality >= 5) fb.push(["good", `🌙 Schlafqualität ${SLEEP_RANGES[c.sleepQuality]} – top erholt!`]);
    // Training
    const tr = c.trainingType === "none" ? 45 : c.trainingMin >= 30 ? 100 : 70;
    if (c.trainingType === "none") fb.push(["warn", "🏃 Noch kein Sport heute – schon 10 Min Spaziergang in der Lernpause pusht die Konzentration."]);
    else fb.push(["good", `🏃 ${c.trainingMin} Min ${trainingLabel(c.trainingType).replace(/^\S+\s/, "")} – stark!`]);
    // Essen (aus dem Essens-Tracker des Tages)
    const cKey = c.time ? dayKey(new Date(c.time)) : dayKey();
    const isToday = cKey === dayKey();
    const kcal = foodTotal(cKey);
    const nowH = isToday ? new Date().getHours() : 23;
    const kcalExp = state.settings.kcalGoal * clamp((nowH - 7) / 13, 0.15, 1);
    let food;
    if (!foodLog(cKey).length && c.foodHealth) food = ((c.foodHealth - 1) / 4) * 100; // alte Check-ins
    else if (!kcal) {
      food = nowH >= 12 ? 40 : 70;
      if (nowH >= 12) fb.push(["warn", "🍽️ Noch kein Essen eingetragen – ohne Energie lernt es sich schlecht. Trag dein Essen oben über das Besteck-Symbol ein."]);
    } else {
      const r = kcal / kcalExp;
      food = r < 0.5 ? 55 : r <= 1.25 ? 100 : 75;
      if (r < 0.5) fb.push(["warn", `🍽️ Erst ${kcal} kcal bisher – denk an eine richtige Mahlzeit, dein Gehirn braucht Energie.`]);
      else if (r > 1.25) fb.push(["warn", `🍽️ ${kcal} kcal – schon über dem Plan für diese Uhrzeit. Lieber leichte Snacks beim Lernen.`]);
      else fb.push(["good", `🍽️ ${kcal} kcal bisher – passt gut zur Tageszeit.`]);
    }
    // Wasser (erwartete Menge abhängig von der Uhrzeit)
    const hour = new Date(c.time || Date.now()).getHours();
    const expected = state.settings.waterGoal * clamp((hour - 7) / 14, 0.25, 1);
    const water = clamp(c.water / expected, 0, 1) * 100;
    if (c.water < expected * 0.6) fb.push(["bad", `💧 Erst ${fmtNum(c.water, 2)} L getrunken – stell dir jetzt ein Glas Wasser hin!`]);
    else if (c.water < expected) fb.push(["warn", `💧 ${fmtNum(c.water, 2)} L – fast im Plan, trink zwischendurch weiter.`]);
    else fb.push(["good", `💧 ${fmtNum(c.water, 2)} L – gut hydriert!`]);
    // Kopf
    const mind = (((c.mood - 1) / 4) + ((c.energy - 1) / 4) + ((5 - c.stress) / 4)) / 3 * 100;
    if (c.stress >= 4) fb.push(["warn", "🧘 Viel Stress gerade. Plan dir kleine, machbare Ziele – und hak sie ab. 3× tief durchatmen hilft wirklich."]);
    if (c.mood <= 2) fb.push(["warn", "💛 Nicht so dein Tag? Völlig okay. Schreib Claude, wenn du reden willst – oder fang mit 5 leichten Karten an."]);
    if (c.mood >= 4 && c.energy >= 4) fb.push(["good", "⚡ Gute Laune und Energie – perfekter Moment für schwierige Themen!"]);

    const score = Math.round(sleep * 0.3 + tr * 0.15 + food * 0.15 + water * 0.15 + mind * 0.25);
    let plan;
    if (score >= 75) plan = "🚀 Top-Voraussetzungen! Nimm dir neue, schwere Themen vor: 2–3 Pomodoros (je 25 Min + 5 Min Pause).";
    else if (score >= 50) plan = "👍 Solider Tag. Starte mit fälligen Wiederholungen, dann ein neuer Stapel. 1–2 Pomodoros.";
    else plan = "🌱 Heute eher ein ruhiger Tag. 15 Minuten Wiederholung reichen – Hauptsache dranbleiben. Und gut auf dich achten!";
    return { score, parts: { sleep: Math.round(sleep), training: tr, food: Math.round(food), water: Math.round(water), mind: Math.round(mind) }, feedback: fb, plan };
  }

  // ---------- UI-Helfer ----------
  function toast(msg, ms = 2600) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    $("#toasts").appendChild(t); setTimeout(() => t.remove(), ms);
  }
  function floatPoints(text, evt) {
    const el = document.createElement("div"); el.className = "float-points"; el.textContent = text;
    const x = evt?.clientX ?? window.innerWidth / 2, y = evt?.clientY ?? window.innerHeight / 2;
    el.style.left = (x - 20) + "px"; el.style.top = (y - 30) + "px";
    document.body.appendChild(el); setTimeout(() => el.remove(), 1000);
  }
  function confetti(n = 80) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#5b4ff5", "#8b80ff", "#c7c2ff", "#14131f", "#a5a3b8"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div"); c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (1.5 + Math.random() * 1.8) + "s";
      c.style.animationDelay = (Math.random() * .4) + "s";
      c.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
      document.body.appendChild(c); setTimeout(() => c.remove(), 4000);
    }
  }
  function renderTopStats() {
    const li = levelInfo();
    $("#topstats").innerHTML = `
      <span class="pill" title="Streak">🔥 ${streak()}</span>
      <span class="pill" title="Punkte">⭐ ${state.points}</span>
      <span class="pill" title="${esc(li.title)}">Lv ${li.level}</span>`;
  }
  function setTab(name) { $$("#tabbar a").forEach(a => a.classList.toggle("active", a.dataset.tab === name)); }
  const app = () => $("#app");
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false,
        strict: "ignore"
      });
      glueMath(el);
    } catch { /* KaTeX nicht verfügbar – Rohtext bleibt sichtbar */ }
  }
  // Musterlösung: kurze Formeln nicht von Klammern/Satzzeichen trennen – sonst rutscht z. B. „)“ allein in die nächste Zeile
  function glueMath(el) {
    el.querySelectorAll(".ml-body .katex").forEach(k => {
      if (k.closest(".katex-display, .math-glue")) return;
      if ((k.querySelector("annotation")?.textContent || "").length > 30) return;
      // auto-render legt jede Formel in ein eigenes <span> – dessen Nachbarn sind die Satzzeichen
      const w = k.parentNode, n = w && w.tagName === "SPAN" && !w.className && w.childNodes.length === 1 ? w : k;
      const p = n.parentNode;
      if (!p) return;
      const nx = n.nextSibling, pv = n.previousSibling;
      const post = nx && nx.nodeType === 3 && nx.data.match(/^[)\].,;:!?%…“]+/);
      const pre = pv && pv.nodeType === 3 && pv.data.match(/[(\[„]$/);
      if (!post && !pre) return;
      const g = document.createElement("span");
      g.className = "math-glue";
      p.insertBefore(g, n);
      if (pre) { pv.data = pv.data.slice(0, -pre[0].length); g.append(pre[0]); }
      g.append(n);
      if (post) { nx.data = nx.data.slice(post[0].length); g.append(post[0]); }
    });
  }
  window.addEventListener("load", () => renderMath(app()));

  // ---------- Router ----------
  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [page, ...rest] = hash.split("/").map(decodeURIComponent);
    window.chatContext = null;
    foodRefreshers = [];
    const hasCheckin = !!state.checkins[dayKey()];
    const free = ["checkin", "einstellungen"];
    if (!hasCheckin && !free.includes(page)) { location.replace("#/checkin"); return; }
    $("#tabbar").classList.toggle("hidden", page === "checkin");
    document.body.classList.toggle("no-nav", page === "checkin");
    window.scrollTo(0, 0);
    switch (page) {
      case "checkin": setTab(""); return viewCheckin(rest[0] === "edit");
      case "ordner": setTab("ordner"); return rest[0] ? viewFolder(rest[0]) : viewFolders();
      case "lernen": setTab("ordner"); return viewLearn(rest.join("/"));
      case "quiz": setTab("ordner"); return viewQuiz(rest.join("/"));
      case "mc": setTab(""); return viewMC(rest.join("/"));
      case "lektionen": setTab("lektionen"); return viewLessons();
      case "lektion": setTab("lektionen"); return viewLesson(rest[0], rest[1]);
      case "primen": setTab("lektionen"); return viewPriming(rest[0], rest[1]);
      case "erklaeren": setTab("lektionen"); return viewFeynman(rest[0], rest[1]);
      case "lernzettel": setTab("lernzettel"); return viewLernzettel(rest[0]);
      case "lernfragen": setTab("lektionen"); return viewLernfragen(rest[0], rest[1]);
      case "neu": setTab("neu"); return viewNew(rest[0]);
      case "verlauf": setTab("verlauf"); return viewHistory();
      case "einstellungen": setTab("einstellungen"); return viewSettings();
      default: setTab("home"); return viewHome();
    }
  }

  // =========================================================
  //  Tages-Check-in
  // =========================================================
  function viewCheckin(editing) {
    const existing = state.checkins[dayKey()];
    const d = existing ? { ...existing } : {
      sleepQuality: 0, sleepHours: 7, trainingType: "", trainingMin: 45, trainingIntensity: "mittel",
      breakfast: "", lunch: "", dinner: "", snacks: "", foodHealth: 0, water: 0.5,
      mood: 0, energy: 0, stress: 0, goal: "", studyMin: 60
    };
    const scale = (field, items, variant = "") => `<div class="scale ${variant}" data-field="${field}">${items.map((it, i) =>
      `<button type="button" data-v="${i + 1}" class="${d[field] === i + 1 ? "active" : ""}"><span class="e">${it[0]}</span><span class="t">${it[1]}</span></button>`).join("")}</div>`;

    const steps = [
      { emoji: "🌙", title: "Wie gut hast du geschlafen?", valid: () => d.sleepQuality > 0,
        html: () => `<p class="center muted small" style="margin-top:-6px">Schlafqualität in Prozent – z. B. dein Schlaf-Score von Uhr oder App</p>` +
          scale("sleepQuality", [["0–30", "%"], ["30–50", "%"], ["50–70", "%"], ["70–80", "%"], ["80–100", "%"]], "pct") },
      { emoji: "⏰", title: "Wie viele Stunden hast du geschlafen?", valid: () => true,
        html: () => `<div class="big-number" id="sleepOut">${fmtNum(d.sleepHours)} h</div>
          <input type="range" min="0" max="12" step="0.5" value="${d.sleepHours}" data-range="sleepHours">
          <div class="row between muted small"><span>0 h</span><span>Ziel: ${state.settings.sleepGoal} h</span><span>12 h</span></div>` },
      { emoji: "🏋️", title: "Hast du heute schon trainiert?", valid: () => !!d.trainingType,
        html: () => `<div class="chips" data-chips="trainingType">${TRAININGS.map(t => `<button type="button" class="chip ${d.trainingType === t[0] ? "active" : ""}" data-v="${t[0]}">${t[1]}</button>`).join("")}</div>
          <div id="trainingMore" class="${d.trainingType && d.trainingType !== "none" ? "" : "hidden"}" style="margin-top:18px">
            <label class="field"><span>Wie lange? <b id="trainOut">${d.trainingMin} Min</b></span>
              <input type="range" min="5" max="180" step="5" value="${d.trainingMin}" data-range="trainingMin"></label>
            <span class="muted small">Intensität</span>
            <div class="chips" data-chips="trainingIntensity" style="margin-top:6px">${["leicht", "mittel", "hart"].map(x => `<button type="button" class="chip ${d.trainingIntensity === x ? "active" : ""}" data-v="${x}">${x}</button>`).join("")}</div>
          </div>` },
      { emoji: "💧", title: "Wie viel hast du bisher getrunken?", valid: () => true,
        html: () => `<div class="big-number" id="waterOut">${fmtNum(d.water, 2)} L</div>
          <div class="water-glasses" id="glasses"></div>
          <input type="range" min="0" max="5" step="0.25" value="${d.water}" data-range="water">
          <div class="row" style="justify-content:center;margin-top:10px">
            <button type="button" class="btn secondary small" data-water="-0.25">− Glas</button>
            <button type="button" class="btn secondary small" data-water="0.25">+ Glas (250 ml)</button>
            <button type="button" class="btn secondary small" data-water="0.5">+ Flasche (500 ml)</button>
          </div>
          <p class="center muted small" style="margin-top:8px">Ohne Kaffee, Energy & Alkohol 😉 · Ziel: ${fmtNum(state.settings.waterGoal)} L</p>` },
      { emoji: "🧠", title: "Wie geht's dir gerade?", valid: () => d.mood > 0 && d.energy > 0 && d.stress > 0,
        html: () => `<p class="muted small">Stimmung</p>${scale("mood", [["😞", "Mies"], ["🙁", "Meh"], ["😐", "Neutral"], ["🙂", "Gut"], ["😄", "Super"]])}
          <p class="muted small" style="margin-top:14px">Energie</p>${scale("energy", [["🪫", "Leer"], ["😮‍💨", "Müde"], ["🙂", "Okay"], ["💪", "Fit"], ["⚡", "Voll da"]])}
          <p class="muted small" style="margin-top:14px">Stress</p>${scale("stress", [["😌", "Entspannt"], ["🙂", "Wenig"], ["😐", "Mittel"], ["😬", "Viel"], ["🤯", "Extrem"]])}` },
      { emoji: "🎯", title: "Was ist heute dein Ziel?", valid: () => true,
        html: () => `<label class="field"><span>Mein Lernziel für heute</span><textarea data-text="goal" placeholder="z. B. Kapitel 3 Biochemie durcharbeiten">${esc(d.goal)}</textarea></label>
          <p class="small muted">Wie lange willst du heute lernen?</p>
          <div class="chips" data-chips="studyMin">${[15, 30, 60, 90, 120, 180].map(m => `<button type="button" class="chip ${d.studyMin === m ? "active" : ""}" data-v="${m}">${m >= 60 ? (m / 60).toString().replace(".", ",") + " h" : m + " Min"}</button>`).join("")}</div>` }
    ];

    let step = 0;
    const greet = () => { const h = new Date().getHours(); return h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend"; };

    function renderStep() {
      const s = steps[step];
      app().innerHTML = `<div class="wizard">
        ${step === 0 ? `<h1 class="center">${greet()}, ${esc(state.profile.name)}! 👋</h1><p class="center muted">Bevor's ans Lernen geht: kurzer Check, wie's dir heute geht.</p>` : ""}
        <div class="progress"><div style="width:${(step + 1) / (steps.length + 1) * 100}%"></div></div>
        <div class="card">
          <div class="q-emoji">${s.emoji}</div>
          <h2>${s.title}</h2>
          <div id="stepBody">${s.html()}</div>
          <div class="actions">
            ${step > 0 ? `<button class="btn secondary" id="back">← Zurück</button>` : (editing ? `<a class="btn secondary" href="#/">Abbrechen</a>` : "")}
            <button class="btn" id="next">${step === steps.length - 1 ? "Auswerten ✨" : "Weiter →"}</button>
          </div>
        </div>
        <p class="center muted small">Schritt ${step + 1} von ${steps.length}</p>
      </div>`;
      bind(s);
    }

    function updateGlasses() {
      const g = $("#glasses"); if (!g) return;
      const total = Math.max(Math.ceil(state.settings.waterGoal / 0.25), Math.ceil(d.water / 0.25));
      g.innerHTML = Array.from({ length: total }, (_, i) => `<span class="${i < Math.round(d.water / 0.25) ? "full" : ""}">🥛</span>`).join("");
    }

    function bind(s) {
      const next = $("#next");
      const refresh = () => { next.disabled = !s.valid(); };
      $$(".scale").forEach(sc => sc.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        d[sc.dataset.field] = Number(b.dataset.v);
        $$("button", sc).forEach(x => x.classList.toggle("active", x === b)); refresh();
      }));
      $$("[data-chips]").forEach(ch => ch.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const f = ch.dataset.chips; const v = b.dataset.v;
        d[f] = f === "studyMin" ? Number(v) : v;
        $$("button", ch).forEach(x => x.classList.toggle("active", x === b));
        if (f === "trainingType") $("#trainingMore").classList.toggle("hidden", v === "none");
        refresh();
      }));
      $$("[data-range]").forEach(r => r.addEventListener("input", () => {
        const f = r.dataset.range; d[f] = Number(r.value);
        if (f === "sleepHours") $("#sleepOut").textContent = fmtNum(d.sleepHours) + " h";
        if (f === "trainingMin") $("#trainOut").textContent = d.trainingMin + " Min";
        if (f === "water") { $("#waterOut").textContent = fmtNum(d.water, 2) + " L"; updateGlasses(); }
      }));
      $$("[data-water]").forEach(b => b.addEventListener("click", () => {
        d.water = clamp(Math.round((d.water + Number(b.dataset.water)) * 100) / 100, 0, 8);
        $("#waterOut").textContent = fmtNum(d.water, 2) + " L";
        const r = $("[data-range=water]"); r.value = d.water; updateGlasses();
      }));
      $$("[data-text]").forEach(t => t.addEventListener("input", () => { d[t.dataset.text] = t.value; }));
      updateGlasses();
      $("#back")?.addEventListener("click", () => { step--; renderStep(); });
      next.addEventListener("click", () => {
        if (!s.valid()) return;
        if (step < steps.length - 1) { step++; renderStep(); } else finish();
      });
      refresh();
    }

    function finish() {
      const first = !existing;
      d.time = Date.now();
      state.checkins[dayKey()] = d;
      save();
      if (first) addPoints(20);
      if (Object.keys(state.checkins).length === 1) unlock("first_checkin");
      checkAchievements();
      renderSummary(first);
    }

    function renderSummary(first) {
      const ev = evaluate(d);
      const ring = ev.score >= 75 ? "var(--good)" : ev.score >= 50 ? "var(--warn)" : "var(--bad)";
      const verdict = ev.score >= 75 ? "Dir geht's richtig gut! 💪" : ev.score >= 50 ? "Ganz okay – da geht noch was." : "Heute ist nicht dein stärkster Tag – sei nett zu dir.";
      app().innerHTML = `<div class="wizard">
        <div class="card center">
          <h2>Dein Tages-Check</h2>
          <div class="score" style="--p:${ev.score};--ring:${ring}"><div>${ev.score}</div></div>
          <p><b>${verdict}</b></p>
          ${first ? `<p class="muted small">+20 Punkte fürs Einchecken ⭐</p>` : ""}
        </div>
        <div class="card"><h3>So sieht's aus</h3><ul class="feedback">${ev.feedback.map(f => `<li class="${f[0]}">${esc(f[1])}</li>`).join("")}</ul></div>
        <div class="card"><h3>Empfehlung fürs Lernen</h3><p>${esc(ev.plan)}</p>${d.goal ? `<p class="muted small">🎯 Dein Ziel: ${esc(d.goal)}</p>` : ""}</div>
        <a class="btn block" href="#/">Los geht's – zum Lernen 🚀</a>
      </div>`;
      if (first) confetti(50);
      renderTopStats();
    }

    renderStep();
  }

  // =========================================================
  //  Startseite
  // =========================================================
  function viewHome() {
    const c = state.checkins[dayKey()];
    const ev = evaluate(c);
    const li = levelInfo();
    const all = cardsInScope("all");
    const st = stats(all);
    const tl = todayLog();
    const folders = getFolders();
    const waterPct = clamp(c.water / state.settings.waterGoal * 100, 0, 100);

    app().innerHTML = `
      <div class="card hero">
        <div class="row between">
          <div><h1 style="margin:0">Hey ${esc(state.profile.name)}! ${ev.score >= 75 ? "💪" : ev.score >= 50 ? "🙂" : "🌱"}</h1>
          <p class="muted" style="margin:4px 0 0">${esc(ev.plan)}</p></div>
        </div>
        <div class="grid grid-4" style="margin-top:14px">
          <div class="stat"><div class="label">Level ${li.level}</div><div class="value">${esc(li.title)}</div><div class="sub">noch ${li.toNext} ⭐ bis Lv ${li.level + 1}</div></div>
          <div class="stat"><div class="label">Streak</div><div class="value">🔥 ${streak()}</div><div class="sub">Tage am Stück</div></div>
          <div class="stat"><div class="label">Heute</div><div class="value">⭐ ${tl.points}</div><div class="sub">${tl.reviewed} Karten gelernt</div></div>
          <div class="stat"><div class="label">Fällig</div><div class="value">📬 ${st.due}</div><div class="sub">${st.fresh} davon neu</div></div>
        </div>
        <div class="bar" style="background:rgba(255,255,255,.2);margin-top:14px"><div style="width:${li.pct}%;background:#fff"></div></div>
      </div>

      ${nextStepCard(folders)}
      ${examSection(folders)}
      ${dailySection(folders)}
      ${mcSection(folders)}

      <div class="grid grid-2">
        <div class="card">
          <div class="row between"><h3 style="margin:0">Tages-Check</h3><a href="#/checkin/edit" class="small">bearbeiten</a></div>
          <div class="row" style="margin-top:10px;gap:16px;align-items:center">
            <div class="score" style="--p:${ev.score};--ring:${ev.score >= 75 ? "var(--good)" : ev.score >= 50 ? "var(--warn)" : "var(--bad)"};width:84px;height:84px;margin:0">
              <div style="width:66px;height:66px;font-size:1.3rem">${ev.score}</div></div>
            <div class="small" style="flex:1;min-width:150px">
              😴 ${fmtNum(c.sleepHours)} h Schlaf · ${SLEEP_RANGES[c.sleepQuality]}<br>
              🏋️ ${c.trainingType === "none" ? "Kein Training" : `${c.trainingMin} Min ${esc(trainingLabel(c.trainingType).replace(/^\S+\s/, ""))}`}<br>
              🧠 Stimmung ${c.mood}/5 · Energie ${c.energy}/5 · Stress ${c.stress}/5
            </div>
          </div>
        </div>
        <div class="card">
          <h3>💧 Wasser: ${fmtNum(c.water, 2)} / ${fmtNum(state.settings.waterGoal)} L</h3>
          <div class="bar" style="height:12px"><div style="width:${waterPct}%;background:var(--primary)"></div></div>
          <div class="row" style="margin-top:12px">
            <button class="btn secondary small" data-water="0.25">+ Glas</button>
            <button class="btn secondary small" data-water="0.5">+ Flasche</button>
            <button class="btn-ghost small" data-water="-0.25">−</button>
          </div>
          ${c.goal ? `<p class="small muted" style="margin:10px 0 0">🎯 ${esc(c.goal)}</p>` : ""}
        </div>
      </div>

      ${foodCard()}

      <div class="card">
        <div class="row between"><h2 style="margin:0">Jetzt lernen</h2></div>
        <p class="muted small">Fällige Karten aus allen Ordnern – danach ein kurzes Abschlussquiz.</p>
        <div class="row">
          <a class="btn" href="#/lernen/due">📚 ${st.due ? `${Math.min(st.due, state.settings.sessionSize)} Karten lernen` : "Alles wiederholt – frei üben"}</a>
          <a class="btn secondary" href="#/quiz/all">🎯 Quiz über alles</a>
          <button class="btn secondary" id="askClaude">💬 Claude fragt mich ab</button>
        </div>
      </div>

      <div class="row between"><h2 style="margin:8px 0 12px">Deine Ordner</h2><a href="#/ordner" class="small">alle anzeigen</a></div>
      ${folders.filter(f => f.type !== "math").length ? `<div class="grid grid-3">${folders.filter(f => f.type !== "math").map(folderTile).join("")}</div>` : emptyFolders()}
      ${mathSection(folders)}
    `;
    $$("[data-water]").forEach(b => b.addEventListener("click", () => {
      c.water = clamp(Math.round((c.water + Number(b.dataset.water)) * 100) / 100, 0, 8);
      save(); checkAchievements(); viewHome();
    }));
    $("#askClaude").addEventListener("click", () => claudeQuiz(all));
    bindFoodCard(viewHome);
    $("#dailyBtn")?.addEventListener("click", e => { $("#dailyA").classList.remove("hidden"); e.currentTarget.remove(); });
  }

  // ---------- Essens-Tracker ----------
  function foodLog(key = dayKey()) { return state.food[key] || []; }
  function foodTotal(key = dayKey()) { return Math.round(foodLog(key).reduce((t, e) => t + (Number(e.kcal) || 0), 0)); }
  function addFood(entry) {
    const k = dayKey();
    if (!state.food[k]) state.food[k] = [];
    state.food[k].push({ id: uid(), time: new Date().toTimeString().slice(0, 5), ...entry, kcal: Math.round(entry.kcal) });
    save();
    toast(`🍽️ ${entry.name} · ${Math.round(entry.kcal)} kcal`);
    refreshFoodViews();
  }
  function removeFood(id) {
    const k = dayKey();
    state.food[k] = foodLog(k).filter(e => e.id !== id);
    save(); refreshFoodViews();
  }
  let foodRefreshers = [];
  function refreshFoodViews() { foodRefreshers.forEach(fn => { try { fn(); } catch { /* ignorieren */ } }); renderTopStats(); }

  function foodCard() {
    const list = foodLog();
    const total = foodTotal();
    const goal = state.settings.kcalGoal;
    return `<div class="card" id="foodCard">
      <div class="row between">
        <h3 style="margin:0">🍽️ Essen heute: ${total} / ${goal} kcal</h3>
        <button class="btn small" data-open-food>+ Essen</button>
      </div>
      <div class="bar" style="height:12px;margin-top:12px"><div style="width:${clamp(total / goal * 100, 0, 100)}%"></div></div>
      ${list.length ? `<ul class="food-list">${list.slice().reverse().map(e => `
        <li><span class="t">${esc(e.time)}</span><span class="n">${esc(e.name)}${e.portion ? ` <span class="muted small">· ${esc(e.portion)}</span>` : ""}</span>
        <span class="k">${e.kcal} kcal</span><button class="btn-ghost small" data-del-food="${esc(e.id)}" aria-label="Löschen">✕</button></li>`).join("")}</ul>`
        : `<p class="small muted" style="margin:10px 0 0">Noch nichts eingetragen. Über <b>+ Essen</b> oder das Besteck oben kannst du jederzeit etwas hinzufügen – auch mitten in einer Lernsession.</p>`}
    </div>`;
  }
  function bindFoodCard(rerender) {
    foodRefreshers = [() => { const el = $("#foodCard"); if (el) { el.outerHTML = foodCard(); bindFoodCard(rerender); } }];
    $$("[data-open-food]").forEach(b => b.addEventListener("click", openFoodSheet));
    $$("[data-del-food]").forEach(b => b.addEventListener("click", () => removeFood(b.dataset.delFood)));
  }

  function searchFood(q) {
    const words = q.toLowerCase().replace(/[0-9.,x×]+/g, " ").split(/\s+/).filter(w => w.length > 1);
    if (!words.length) return [];
    return (window.FOOD_DB || []).map(([name, portion, kcal, keys]) => {
      const hay = (name + " " + keys).toLowerCase();
      let score = 0;
      for (const w of words) { if (hay.includes(w)) score += w.length; else if (w.length > 3 && hay.includes(w.slice(0, -1))) score += w.length - 1; }
      if (name.toLowerCase().startsWith(words[0])) score += 3;
      return { name, portion, kcal, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 6);
  }
  function parseQty(q) {
    const m = q.trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:x|×|stück|stk\.?)?\s+/i);
    return m ? Number(m[1].replace(",", ".")) : 1;
  }

  function openFoodSheet() {
    let sheet = $("#foodSheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "foodSheet"; sheet.className = "sheet-wrap";
      document.body.appendChild(sheet);
    }
    const c = state.checkins[dayKey()];
    sheet.innerHTML = `<div class="sheet-bg" data-close></div>
      <div class="sheet" role="dialog" aria-label="Essen & Trinken">
        <div class="row between"><h2 style="margin:0">🍽️ Essen & Trinken</h2><button class="btn-ghost" data-close aria-label="Schließen">✕</button></div>
        <p class="small muted" style="margin:4px 0 14px">Heute: <b id="fsTotal">${foodTotal()}</b> / ${state.settings.kcalGoal} kcal${c ? ` · 💧 <b id="fsWater">${fmtNum(c.water, 2)}</b> L` : ""}</p>
        ${c ? `<div class="row" style="margin-bottom:14px">
          <button class="btn secondary small" data-w="0.25">💧 + Glas</button>
          <button class="btn secondary small" data-w="0.5">💧 + Flasche</button>
        </div>` : ""}
        <label class="field" style="margin-bottom:8px"><span>Was hast du gegessen?</span>
          <input type="text" id="fsQuery" placeholder="z. B. Müsliriegel, 2 Brötchen, Döner …" autocomplete="off"></label>
        <div id="fsResults" class="food-results"></div>
        <details class="food-manual">
          <summary class="small">Selbst eintragen</summary>
          <div class="grid" style="grid-template-columns:2fr 1fr auto;gap:8px;margin-top:8px">
            <input type="text" id="fsName" placeholder="Name">
            <input type="number" id="fsKcal" placeholder="kcal" inputmode="numeric">
            <button class="btn small" id="fsAdd">+</button>
          </div>
        </details>
      </div>`;
    requestAnimationFrame(() => sheet.classList.add("open"));
    const close = () => { sheet.classList.remove("open"); setTimeout(() => { sheet.innerHTML = ""; }, 250); };
    $$("[data-close]", sheet).forEach(b => b.addEventListener("click", close));
    const q = $("#fsQuery", sheet);
    setTimeout(() => q.focus(), 200);
    const updateTotals = () => { const t = $("#fsTotal", sheet); if (t) t.textContent = foodTotal(); const w = $("#fsWater", sheet); if (w && c) w.textContent = fmtNum(c.water, 2); };
    $$("[data-w]", sheet).forEach(b => b.addEventListener("click", () => {
      c.water = clamp(Math.round((c.water + Number(b.dataset.w)) * 100) / 100, 0, 8);
      save(); checkAchievements(); updateTotals(); toast(`💧 ${fmtNum(c.water, 2)} L getrunken`);
      if (location.hash === "#/" || location.hash === "") route();
    }));
    const renderResults = () => {
      const text = q.value.trim();
      const box = $("#fsResults", sheet);
      if (!text) { box.innerHTML = `<p class="small muted">Tipp: Anzahl davor schreiben, z. B. „2 Banane“.</p>`; return; }
      const qty = parseQty(text);
      const hits = searchFood(text);
      box.innerHTML = hits.map((h, i) => `<button class="food-hit" data-i="${i}">
          <span><b>${qty !== 1 ? fmtNum(qty) + " × " : ""}${esc(h.name)}</b><span class="small muted"> · ${esc(h.portion)}</span></span>
          <span class="k">${Math.round(h.kcal * qty)} kcal</span></button>`).join("") +
        `<button class="food-hit ai" id="fsClaude"><span>✨ <b>„${esc(text)}“</b> von Claude schätzen lassen</span><span class="k">${state.settings.apiKey ? "" : "API-Key nötig"}</span></button>`;
      $$(".food-hit[data-i]", box).forEach(b => b.addEventListener("click", () => {
        const h = hits[Number(b.dataset.i)];
        addFood({ name: (qty !== 1 ? fmtNum(qty) + " × " : "") + h.name, portion: h.portion, kcal: h.kcal * qty });
        q.value = ""; renderResults(); updateTotals();
      }));
      $("#fsClaude", box).addEventListener("click", async (e) => {
        if (!state.settings.apiKey) { toast("Für Claude-Schätzungen brauchst du einen API-Key (⚙️ Mehr). Du kannst die kcal aber selbst eintragen."); return; }
        const btn = e.currentTarget; btn.disabled = true; btn.innerHTML = "<span>Claude schätzt …</span>";
        try {
          const res = await Claude.send({
            apiKey: state.settings.apiKey, model: state.settings.model, maxTokens: 2000,
            system: "Du schätzt Kalorien von Lebensmitteln realistisch (deutsche Durchschnittsportionen).",
            messages: [{ role: "user", content: `Schätze die Kalorien für: "${text}". Wenn keine Menge angegeben ist, nimm eine übliche Portion an.` }],
            format: { type: "json_schema", schema: { type: "object", additionalProperties: false, required: ["name", "portion", "kcal"], properties: { name: { type: "string" }, portion: { type: "string" }, kcal: { type: "integer" } } } }
          });
          const m = res.text.match(/\{[\s\S]*\}/);
          const r = JSON.parse(m[0]);
          addFood({ name: r.name, portion: r.portion + " (Claude)", kcal: r.kcal });
          q.value = ""; renderResults(); updateTotals();
        } catch (err) { toast("⚠️ " + err.message); btn.disabled = false; }
      });
    };
    q.addEventListener("input", renderResults);
    q.addEventListener("keydown", e => { if (e.key === "Enter") { const first = $(".food-hit[data-i]", sheet); if (first) first.click(); } });
    renderResults();
    $("#fsAdd", sheet).addEventListener("click", () => {
      const name = $("#fsName", sheet).value.trim(), kcal = Number($("#fsKcal", sheet).value);
      if (!name || !(kcal >= 0)) { toast("Bitte Name und kcal eintragen"); return; }
      addFood({ name, portion: "", kcal });
      $("#fsName", sheet).value = ""; $("#fsKcal", sheet).value = ""; updateTotals();
    });
  }

  // ---------- Prüfungs-Countdown ----------
  const daysUntil = (key) => Math.round((new Date(key + "T12:00:00") - new Date(dayKey() + "T12:00:00")) / 86400000);
  function examInfo(f) {
    if (!f.examDate) return null;
    const days = daysUntil(f.examDate);
    const cards = cardsInScope("folder:" + f.id);
    const open = cards.filter(c => (state.progress[c.key]?.box || 0) < 4).length;
    const perDay = days > 0 ? Math.ceil(open / days) : open;
    return { days, open, perDay, total: cards.length, pct: cards.length ? Math.round((cards.length - open) / cards.length * 100) : 0 };
  }
  function examSection(folders) {
    const list = folders.filter(f => f.examDate && daysUntil(f.examDate) >= 0).sort((a, b) => a.examDate.localeCompare(b.examDate));
    if (!list.length) return "";
    return `<div class="card">
      <div class="row between"><h2 style="margin:0">📅 Prüfungs-Countdown</h2><span class="small muted">sicher = Karte in Fach 4–5</span></div>
      <div class="exams">${list.map(f => {
        const e = examInfo(f);
        const cls = e.days <= 7 ? "hot" : e.days <= 21 ? "soon" : "";
        const date = new Date(f.examDate + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short" });
        return `<a class="exam ${cls}" href="#/ordner/${encodeURIComponent(f.id)}" style="--fc:${esc(f.color || "#6c4cf5")}">
          <div class="days"><b>${e.days === 0 ? "Heute" : e.days}</b><span>${e.days === 0 ? "🍀" : e.days === 1 ? "Tag" : "Tage"}</span></div>
          <div class="info">
            <div class="name">${esc(f.emoji || "📁")} ${esc(f.name)}</div>
            <div class="small muted">${date} · ${e.pct}% sicher · ${e.open ? `≈ ${e.perDay} ${f.type === "math" ? (e.perDay === 1 ? "Aufgabe" : "Aufgaben") : (e.perDay === 1 ? "Karte" : "Karten")}/Tag` : "alles sicher 🎉"}</div>
            <div class="bar"><div style="width:${e.pct}%"></div></div>
          </div>
        </a>`;
      }).join("")}</div>
      ${list.some(f => lqItems(f.id).length) ? `<div class="row" style="margin-top:14px;gap:8px">
        <span class="small muted" style="font-weight:600">🎯 Lernfragen:</span>
        ${list.filter(f => lqItems(f.id).length).map(f => { const st = lqStats(lqItems(f.id)); return `<a class="chip" href="#/lernfragen/${encodeURIComponent(f.id)}">${esc(f.emoji || "📁")} ${esc(f.short || f.name)} · ${st.safe}/${st.total}</a>`; }).join("")}
      </div>` : ""}
      ${list.some(f => cardsInScope("focus:" + f.id).length) ? `<div class="row" style="margin-top:10px;gap:8px">
        <span class="small muted" style="font-weight:600">⭐ Prüfungsfokus:</span>
        ${list.filter(f => cardsInScope("focus:" + f.id).length).map(f => `<a class="chip" href="#/${f.type === "math" ? "lernen" : "mc"}/focus:${encodeURIComponent(f.id)}">${esc(f.emoji || "📁")} ${esc(f.short || f.name)}</a>`).join("")}
      </div>` : ""}
      ${list.some(f => f.decks.some(d => d.id === "klausur")) ? `<div class="row" style="margin-top:10px;gap:8px">
        <span class="small muted" style="font-weight:600">📝 Klausuraufgaben üben:</span>
        ${list.filter(f => f.decks.some(d => d.id === "klausur")).map(f => `<a class="chip" href="#/lernen/deck:${encodeURIComponent(f.id)}:klausur">${esc(f.emoji || "📁")} ${esc(f.short || f.name)}</a>`).join("")}
      </div>` : ""}
    </div>`;
  }

  // ---------- Prüfungsfrage des Tages (sonst Bonus-Wissen) ----------
  function dailySection(folders) {
    const n = Math.floor(new Date(dayKey() + "T12:00:00").getTime() / 86400000);
    const exams = folders
      .filter(f => f.examDate && daysUntil(f.examDate) >= 0 && f.type !== "math" && f.type !== "general")
      .map(f => ({ f, cards: cardsInScope("focus:" + f.id).filter(c => !Array.isArray(c.steps)) }))
      .filter(x => x.cards.length);
    let c, tag, link;
    if (exams.length) {
      const x = exams[n % exams.length];
      c = x.cards[Math.floor(n / exams.length) % x.cards.length];
      tag = `⭐ Prüfungsfrage des Tages · ${esc(x.f.short || x.f.name)}`;
      link = `<a class="small" href="#/mc/focus:${encodeURIComponent(x.f.id)}">Prüfungsfokus üben →</a>`;
    } else {
      const cards = folders.filter(f => f.type === "general").flatMap(f => cardsInScope("folder:" + f.id));
      if (!cards.length) return "";
      c = cards[n % cards.length];
      tag = `🎓 Wissen des Tages · ${esc(c.deck.name)}`;
      link = `<a class="small" href="#/mc/folder:${encodeURIComponent(c.folder.id)}">Bonus-Wissen üben →</a>`;
    }
    return `<div class="card daily">
      <div class="row between"><span class="tag">${tag}</span>
        ${link}</div>
      <h3 style="margin:10px 0 0">${esc(c.q)}</h3>
      <div id="dailyA" class="explain hidden">${esc(c.a)}</div>
      <button class="btn secondary small" id="dailyBtn" style="margin-top:12px">Antwort zeigen</button>
    </div>`;
  }

  function mathSection(folders) {
    const mf = folders.filter(f => f.type === "math");
    if (!mf.length) return "";
    const st = stats(cardsInScope("math"));
    return `<div class="card math-card" style="margin-top:16px">
      <div class="row between">
        <div><h2 style="margin:0">🧮 Mathe-Training</h2>
        <p class="muted small" style="margin:4px 0 0">Aufgaben selbst rechnen, dann den kompletten Lösungsweg aufdecken.</p></div>
        <a class="btn" href="#/lernen/math">✏️ ${st.due ? Math.min(st.due, state.settings.sessionSize) + " Aufgaben rechnen" : "Aufgaben üben"}</a>
      </div>
      <div class="grid grid-3" style="margin-top:14px">${mf.map(folderTile).join("")}</div>
    </div>`;
  }

  function folderTile(f) {
    const cards = cardsInScope("folder:" + f.id);
    const st = stats(cards);
    return `<a class="folder" href="#/ordner/${encodeURIComponent(f.id)}" style="--fc:${esc(f.color || "#6d4dff")}">
      <div class="emoji">${esc(f.emoji || "📁")}</div>
      <div class="name">${esc(f.name)}</div>
      <div class="meta">${f.decks.length} ${f.type === "math" ? "Themen" : "Stapel"} · ${st.total} ${f.type === "math" ? "Aufgaben" : "Karten"}</div>
      <div class="row" style="margin-top:6px;gap:6px">${st.due ? `<span class="badge due">${st.due} fällig</span>` : `<span class="badge">✓ erledigt</span>`}</div>
      <div class="bar"><div style="width:${st.pct}%"></div></div>
    </a>`;
  }
  const emptyFolders = () => `<div class="card empty"><div class="e">🗂️</div><p>Noch keine Ordner.</p><a class="btn" href="#/neu">Ersten Stapel erstellen</a></div>`;

  // =========================================================
  //  Ordner
  // =========================================================
  function viewFolders() {
    const folders = getFolders();
    app().innerHTML = `
      <div class="row between"><h1>🗂️ Ordner</h1><a class="btn small" href="#/neu">➕ Neu</a></div>
      ${folders.filter(f => f.type !== "math").length ? `<div class="grid grid-3">${folders.filter(f => f.type !== "math").map(folderTile).join("")}</div>` : emptyFolders()}
      ${mathSection(folders)}`;
  }

  function viewFolder(fid) {
    const f = getFolders().find(x => x.id === fid);
    if (!f) { app().innerHTML = `<div class="card empty"><p>Ordner nicht gefunden.</p><a href="#/ordner">Zurück</a></div>`; return; }
    const fst = stats(cardsInScope("folder:" + fid));
    const userFolder = state.userFolders.find(x => x.id === fid);
    app().innerHTML = `
      <a href="#/ordner" class="small">← Alle Ordner</a>
      <div class="card" style="margin-top:10px">
        <div class="row between">
          <div><h1 style="margin:0">${esc(f.emoji || "📁")} ${esc(f.name)}</h1>
          <p class="muted small" style="margin:4px 0 0">${f.decks.length} Stapel · ${fst.total} Karten · ${fst.mastered} sicher · ${fst.due} fällig</p>
          ${f.examDate && daysUntil(f.examDate) >= 0 ? `<p class="small" style="margin:6px 0 0"><span class="badge due">📅 Prüfung ${new Date(f.examDate + "T12:00:00").toLocaleDateString("de-DE", { day: "numeric", month: "long" })} · noch ${daysUntil(f.examDate)} Tage</span></p>` : ""}</div>
          <div class="row">
            ${f.decks.some(d => lessonsAll()[lessonKey(fid, d.id)]) ? `<a class="btn small" href="#/lektionen">📖 Lektionen</a>` : ""}
            ${f.type === "math" ? "" : `<a class="btn small" href="#/mc/folder:${encodeURIComponent(fid)}">🧩 Multiple Choice</a>`}
            <a class="btn ${f.type === "math" ? "" : "secondary "}small" href="#/lernen/folder:${encodeURIComponent(fid)}">${f.type === "math" ? "✏️ Alle Aufgaben rechnen" : "📚 Karteikarten"}</a>
            ${f.type === "math" ? "" : `<a class="btn secondary small" href="#/quiz/folder:${encodeURIComponent(fid)}">🎯 Quiz</a>`}
            ${lqItems(fid).length ? `<a class="btn secondary small" href="#/lernfragen/${encodeURIComponent(fid)}">🎯 Lernfragen</a>` : ""}
            ${lzAll().some(z => z.fid === fid) ? `<a class="btn secondary small" href="#/lernzettel">📄 Lernzettel</a>` : ""}
          </div>
        </div>
        ${f.decks.some(d => lessonsAll()[lessonKey(fid, d.id)]) ? `<div style="margin-top:14px">${pathStrip(-1, f.type === "math")}</div>` : ""}
        ${focusBox(f)}
      </div>
      <div class="card">
        ${f.decks.length ? f.decks.map(d => {
          const st = stats(cardsInScope(`deck:${fid}:${d.id}`));
          const lk = lessonKey(fid, d.id), hasL = !!lessonsAll()[lk], stL = hasL ? lessonStage(lk) : -1, dueL = hasL && feynDue(lk);
          const onlyTasks = d.cards.length && d.cards.every(c => Array.isArray(c.steps));
          return `<div class="deck">
            <div class="info">
              <h3 style="margin:0">${esc(d.name)}</h3>
              ${d.description ? `<p class="small muted" style="margin:2px 0 4px">${esc(d.description)}</p>` : ""}
              <div class="row" style="gap:6px">
                <span class="badge">${st.total} ${f.type === "math" ? "Aufgaben" : "Karten"}</span>
                ${st.fresh ? `<span class="badge new">${st.fresh} neu</span>` : ""}
                ${st.due ? `<span class="badge due">${st.due} fällig</span>` : ""}
                ${hasL ? `<span class="badge ${stL === 3 ? "new" : ""}">${["📖 Lektion offen", "🧲 geprimt", "📖 gelesen", "🗣️ erklärt"][stL]}</span>${dueL ? `<span class="badge due">🔁 Erklären fällig</span>` : ""}` : ""}
                ${f.type === "math" || onlyTasks ? "" : `<span class="badge new">🧩 ${mcStats(cardsInScope(`deck:${fid}:${d.id}`)).pct}% MC-sicher</span>`}
                <span class="badge">${st.pct}% Karteikarten</span>
              </div>
              <div class="bar"><div style="width:${st.pct}%"></div></div>
            </div>
            <div class="actions">
              ${hasL ? `<a class="btn ${stL === 3 && !dueL ? "secondary " : ""}small" href="${lessonHref(lk, stL === 3 ? (dueL ? 2 : 1) : stL)}">${stL === 0 ? "🧲 Primen" : stL === 1 ? "📖 Lektion" : stL === 2 || dueL ? "🗣️ Erklären" : "✓ Lektion"}</a>` : ""}
              ${f.type === "math" || onlyTasks ? "" : `<a class="btn ${hasL && stL < 3 ? "secondary " : ""}small" href="#/mc/deck:${encodeURIComponent(fid)}:${encodeURIComponent(d.id)}">🧩 MC</a>`}
              <a class="btn ${f.type === "math" || onlyTasks ? "" : "secondary "}small" href="#/lernen/deck:${encodeURIComponent(fid)}:${encodeURIComponent(d.id)}">${f.type === "math" ? "Rechnen" : onlyTasks ? "📝 Aufgaben lösen" : "Karten"}</a>
              ${!d.builtin ? `<button class="btn-ghost small" data-del-deck="${esc(d.id)}" title="Stapel löschen">🗑️</button>` : ""}
            </div>
          </div>`;
        }).join("") : `<div class="empty"><p>Dieser Ordner ist leer.</p></div>`}
      </div>
      <div class="row">
        <a class="btn secondary" href="#/neu/${encodeURIComponent(fid)}">➕ Stapel hinzufügen</a>
        ${userFolder && !f.builtin ? `<button class="btn-ghost" id="delFolder">🗑️ Ordner löschen</button>` : ""}
      </div>`;
    renderMath(app());
    $$("[data-unhide]").forEach(b => b.addEventListener("click", () => {
      const F = flags(), k = b.dataset.unhide;
      if (k === "*") cardsInScope("folder:" + fid, { withHidden: true }).forEach(c => delete F.hide[c.key]);
      else delete F.hide[k];
      save(); toast("👍 Wieder eingeblendet"); viewFolder(fid);
    }));
    $$("[data-del-deck]").forEach(b => b.addEventListener("click", () => {
      if (!confirm("Stapel wirklich löschen?")) return;
      const uf = state.userFolders.find(x => x.id === fid);
      if (uf) uf.decks = uf.decks.filter(d => d.id !== b.dataset.delDeck);
      save(); viewFolder(fid);
    }));
    $("#delFolder")?.addEventListener("click", () => {
      if (!confirm("Ganzen Ordner mit allen eigenen Stapeln löschen?")) return;
      state.userFolders = state.userFolders.filter(x => x.id !== fid); save(); location.hash = "#/ordner";
    });
  }

  // Prüfungsfokus (⭐) und ausgeblendete Karten eines Ordners
  function focusBox(f) {
    const n = cardsInScope("focus:" + f.id).length;
    const hidden = cardsInScope("folder:" + f.id, { withHidden: true }).filter(c => flags().hide[c.key]);
    if (!n && !hidden.length) return "";
    const math = f.type === "math", id = encodeURIComponent(f.id);
    return `<div class="focus-box">
      ${n ? `<div class="focus-main">
        <div><b>⭐ Prüfungsfokus</b><span class="small muted">${n} ${math ? "Aufgaben" : "Fragen"} aus den Lernfragen der Profs, Prof-Hinweisen und deinen „Kommt dran“-Markierungen</span></div>
        <div class="row" style="gap:8px">${math ? `<a class="btn small" href="#/lernen/focus:${id}">✏️ Rechnen</a>` : `<a class="btn small" href="#/mc/focus:${id}">🧩 MC</a><a class="btn secondary small" href="#/lernen/focus:${id}">📚 Karten</a>`}</div>
      </div>` : ""}
      ${hidden.length ? `<details class="hid-list"><summary>🚫 ${hidden.length} ${hidden.length === 1 ? "Karte" : "Karten"} ausgeblendet („Kommt nicht dran“)</summary>
        <ul>${hidden.map(c => `<li><span>${esc(c.q)}</span><button type="button" class="btn-ghost small" data-unhide="${esc(c.key)}">Wieder einblenden</button></li>`).join("")}</ul>
        ${hidden.length > 1 ? `<button type="button" class="btn-ghost small" data-unhide="*">Alle wieder einblenden</button>` : ""}
      </details>` : ""}
    </div>`;
  }

  // =========================================================
  //  Lernen (Karteikarten mit Leitner-System)
  // =========================================================
  function viewLearn(scope) {
    const all = cardsInScope(scope === "due" ? "all" : scope);
    if (!all.length) {
      app().innerHTML = `<div class="card empty"><div class="e">📭</div><p>Hier gibt es noch keine Karten.</p><a class="btn" href="#/neu">Karten erstellen</a></div>`;
      return;
    }
    const size = state.settings.sessionSize;
    let due = all.filter(c => isDue(c.key));
    // Erst überfällige/bekannte, dann neue Karten
    // … und innerhalb davon zuerst die prüfungsrelevanten (⭐)
    due = shuffle(due).sort((a, b) => (isNew(a.key) - isNew(b.key)) || (b.important - a.important));
    let practice = false;
    let queue = due.slice(0, size);
    if (!queue.length) { practice = true; queue = shuffle(all).sort((a, b) => b.important - a.important).slice(0, size); }
    const dropCard = (c) => { for (let j = queue.length - 1; j >= idx; j--) if (queue[j].key === c.key) queue.splice(j, 1); render(); };

    const session = { done: [], good: 0, hard: 0, again: 0, points: 0, combo: 0, bestCombo: 0, start: Date.now(), requeued: new Set() };
    let idx = 0, flipped = false;

    function render() {
      if (idx >= queue.length) return finish();
      const c = queue[idx];
      if (Array.isArray(c.steps)) return renderTask(c);
      const p = state.progress[c.key];
      window.chatContext = `Ich lerne gerade die Karteikarte aus "${c.deck.name}":\nFrage: ${c.q}\nAntwort: ${c.a}`;
      app().innerHTML = `
        <div class="row between">
          <a href="${scopeBack(scope)}" class="small">← Beenden</a>
          <span class="small muted">${esc(scopeName(scope))}${practice ? " · Freies Üben" : ""}</span>
        </div>
        <div class="progress" style="margin-top:10px"><div style="width:${idx / queue.length * 100}%"></div></div>
        <div class="row between small muted"><span>Karte ${idx + 1} / ${queue.length}</span><span>${p ? `Fach ${p.box} von 5` : "🆕 Neue Karte"} · ⭐ ${session.points}</span></div>
        <div class="combo">${session.combo >= 3 ? `🔥 ${session.combo}er Combo!` : ""}</div>
        <div class="flash-wrap">
          <div class="flash" id="flash">
            <div class="side front"><span class="tag">Frage · ${esc(c.deck.name)}</span>${c.important ? `<span class="imp">${c.official ? "⭐ Prüfungsrelevant" : "⭐ Kommt dran (deine Markierung)"}</span>` : ""}<div class="content">${esc(c.q)}</div>
              ${c.hint ? `<button class="btn-ghost small" id="hintBtn" style="margin-top:14px">💡 Tipp anzeigen</button><div id="hint" class="hidden muted" style="margin-top:6px">${esc(c.hint)}</div>` : ""}
              <span class="tap">Tippen zum Umdrehen</span></div>
            <div class="side back"><span class="tag">Antwort</span><div class="content">${esc(c.a)}</div></div>
          </div>
        </div>
        <div id="controls">
          <button class="btn block" id="flipBtn">Antwort zeigen</button>
        </div>
        <div class="row flag-row">
          <button class="btn-ghost small" id="explain">💬 Claude erklärt mir das</button>
          ${flagButtons(c)}
        </div>`;
      flipped = false;
      const flash = $("#flash");
      const flip = () => {
        if (flipped) return; flipped = true; flash.classList.add("flipped");
        $("#controls").innerHTML = `<p class="center small muted" style="margin:0 0 8px">Wie gut wusstest du es?</p>
          <div class="rate">
            <button class="btn bad" data-r="again">😵 Nochmal<small>+2 ⭐</small></button>
            <button class="btn warn" data-r="hard">🤔 Schwer<small>+5 ⭐</small></button>
            <button class="btn good" data-r="good">😎 Gewusst<small>+10 ⭐</small></button>
          </div>`;
        $$("[data-r]").forEach(b => b.addEventListener("click", e => rate(c, b.dataset.r, e)));
      };
      flash.addEventListener("click", e => { if (e.target.closest("#hintBtn")) return; flip(); });
      $("#flipBtn").addEventListener("click", flip);
      $("#hintBtn")?.addEventListener("click", e => { e.stopPropagation(); $("#hint").classList.remove("hidden"); e.currentTarget.remove(); });
      $("#explain").addEventListener("click", () => openChat(`Erklär mir bitte diese Karteikarte ausführlicher, mit einem Beispiel und einer Eselsbrücke:\nFrage: ${c.q}\nAntwort: ${c.a}`));
      bindFlags(c, () => dropCard(c));
    }

    function renderTask(c) {
      const p = state.progress[c.key];
      const isMath = c.folder.type === "math";
      window.chatContext = `Ich rechne gerade diese Mathe-Aufgabe aus "${c.deck.name}":\n${c.q}\nLösungsweg:\n${c.steps.join("\n")}\nErgebnis: ${c.a}`;
      app().innerHTML = `
        <div class="row between">
          <a href="${scopeBack(scope)}" class="small">← Beenden</a>
          <span class="small muted">${esc(scopeName(scope))}${practice ? " · Freies Üben" : ""}</span>
        </div>
        <div class="progress" style="margin-top:10px"><div style="width:${idx / queue.length * 100}%"></div></div>
        <div class="row between small muted"><span>Aufgabe ${idx + 1} / ${queue.length}</span><span>${p ? `Fach ${p.box} von 5` : "🆕 Neue Aufgabe"} · ⭐ ${session.points}</span></div>
        <div class="combo">${session.combo >= 3 ? `🔥 ${session.combo}er Serie!` : ""}</div>
        <div class="card task">
          <div class="row between"><span class="tag">${isMath ? "✏️ Aufgabe" : "📝 Klausuraufgabe"} · ${esc(c.deck.name)}</span>${c.important ? `<span class="badge due">${c.official ? "⭐ Klausurrelevant" : "⭐ Kommt dran"}</span>` : ""}</div>
          <div class="task-q">${esc(c.q)}</div>
          ${c.hint ? `<button class="btn-ghost small" id="hintBtn">💡 ${isMath ? "Tipp / Formel" : "Tipp / Was wird erwartet?"} anzeigen</button><div id="hint" class="hidden explain">${esc(c.hint)}</div>` : ""}
          <p class="small muted" style="margin:14px 0 0">${isMath ? "📝 Rechne die Aufgabe auf Papier – dann deck den Lösungsweg auf." : "📝 Schreib deine Antwort in Stichpunkten auf (wie in der Klausur) – dann vergleiche mit der Musterlösung und zähl deine Punkte."}</p>
        </div>
        <div id="solution" class="card task-solution hidden">
          <span class="tag">✅ ${isMath ? "Lösungsweg" : "Musterlösung / Erwartungshorizont"}</span>
          <ol class="steps">${c.steps.map(st => `<li>${esc(st)}</li>`).join("")}</ol>
          <div class="result"><b>${isMath ? "Ergebnis" : "Kurzfassung"}:</b> ${esc(c.a)}</div>
        </div>
        <div id="controls"><button class="btn block" id="flipBtn">${isMath ? "Lösungsweg" : "Musterlösung"} zeigen 👀</button></div>
        <div class="row flag-row">
          <button class="btn-ghost small" id="explain">💬 Claude erklärt mir den Weg</button>
          <button class="btn-ghost small" id="similar">🔁 Ähnliche Aufgabe von Claude</button>
          ${flagButtons(c)}
        </div>`;
      renderMath(app());
      $("#hintBtn")?.addEventListener("click", e => { $("#hint").classList.remove("hidden"); e.currentTarget.remove(); });
      $("#flipBtn").addEventListener("click", () => {
        $("#solution").classList.remove("hidden");
        $("#solution").scrollIntoView({ behavior: "smooth", block: "start" });
        $("#controls").innerHTML = `<p class="center small muted" style="margin:0 0 8px">Wie lief's?</p>
          <div class="rate">
            <button class="btn bad" data-r="again">😵 Falsch<small>+2 ⭐</small></button>
            <button class="btn warn" data-r="hard">🤔 Teilweise<small>+5 ⭐</small></button>
            <button class="btn good" data-r="good">😎 Richtig<small>+10 ⭐</small></button>
          </div>`;
        $$("[data-r]").forEach(b => b.addEventListener("click", e => rate(c, b.dataset.r, e)));
      });
      $("#explain").addEventListener("click", () => openChat(`Erklär mir bitte den Lösungsweg dieser Aufgabe Schritt für Schritt und so, dass ich ihn verstehe (nicht nur vorrechnen):\n${c.q}\nLösungsweg:\n${c.steps.join("\n")}\nErgebnis: ${c.a}`));
      $("#similar").addEventListener("click", () => openChat(`Gib mir bitte eine ähnliche Übungsaufgabe mit anderen Zahlen zu dieser Aufgabe. Zeig die Lösung erst, wenn ich dir mein Ergebnis schicke:\n${c.q}`));
      bindFlags(c, () => dropCard(c));
    }

    function rate(c, r, evt) {
      const today = dayKey();
      const p = state.progress[c.key] || { box: 0, reviews: 0, correct: 0 };
      p.reviews++; p.last = today;
      let pts = 0;
      if (r === "good") {
        p.box = clamp((p.box || 0) + 1, 1, 5); p.correct++;
        session.combo++; session.bestCombo = Math.max(session.bestCombo, session.combo);
        pts = 10 + Math.min(session.combo - 1, 5) * 2;
        session.good++;
      } else if (r === "hard") {
        p.box = Math.max(1, p.box || 1); session.combo = 0; pts = 5; session.hard++;
      } else {
        p.box = 1; session.combo = 0; pts = 2; session.again++;
        if (!session.requeued.has(c.key)) { session.requeued.add(c.key); queue.push(c); }
      }
      p.due = r === "again" ? today : addDays(today, r === "hard" ? 1 : INTERVALS[p.box]);
      if (practice && r !== "again") p.due = state.progress[c.key]?.due && state.progress[c.key].due > p.due ? state.progress[c.key].due : p.due;
      state.progress[c.key] = p;
      const tl = todayLog(); tl.reviewed++; if (r === "good") tl.good++;
      if (!session.done.find(x => x.key === c.key)) session.done.push(c);
      session.points += pts;
      addPoints(pts, evt);
      idx++; render();
    }

    function finish() {
      const mins = Math.max(1, Math.round((Date.now() - session.start) / 60000));
      todayLog().minutes += mins;
      unlock("first_session");
      const bonus = session.done.length >= 10 ? 20 : 0;
      if (bonus) addPoints(bonus);
      save(); checkAchievements();
      window.chatContext = null;
      const total = session.good + session.hard + session.again;
      const rate = total ? Math.round(session.good / total * 100) : 0;
      app().innerHTML = `
        <div class="card center">
          <div style="font-size:3rem">${rate >= 80 ? "🏆" : rate >= 50 ? "💪" : "🌱"}</div>
          <h1>Session geschafft!</h1>
          <p class="muted">${session.done.length} Karten in ${mins} Min · ${rate}% gewusst${session.bestCombo >= 3 ? ` · beste Combo: ${session.bestCombo} 🔥` : ""}</p>
          <div class="grid grid-4" style="margin:14px 0">
            <div class="stat"><div class="label">Gewusst</div><div class="value" style="color:var(--good)">${session.good}</div></div>
            <div class="stat"><div class="label">Schwer</div><div class="value" style="color:var(--warn)">${session.hard}</div></div>
            <div class="stat"><div class="label">Nochmal</div><div class="value" style="color:var(--bad)">${session.again}</div></div>
            <div class="stat"><div class="label">Punkte</div><div class="value">⭐ ${session.points + bonus}</div></div>
          </div>
          ${bonus ? `<p class="small muted">+${bonus} Bonus für eine lange Session!</p>` : ""}
        </div>
        <div class="card">
          <h2>🎯 Zum Abschluss: ein paar Fragen</h2>
          <p class="muted">Teste, ob das Wissen sitzt – Quizfragen zu genau diesen Karten (+15 ⭐ pro richtige Antwort).</p>
          <div class="row">
            <button class="btn" id="startQuiz">Abschlussquiz starten</button>
            <button class="btn secondary" id="claudeQ">💬 Claude stellt mir offene Fragen</button>
          </div>
        </div>
        <div class="row"><a class="btn secondary" href="#/lernen/${encodeURIComponent(scope)}">🔁 Weiterlernen</a><a class="btn-ghost" href="#/">Zur Startseite</a></div>`;
      confetti(rate >= 80 ? 100 : 40);
      if (session.done.every(c => Array.isArray(c.steps))) {
        $("#startQuiz").textContent = "🔁 Noch eine Runde rechnen";
        $("#startQuiz").addEventListener("click", () => viewLearn(scope));
        $("#claudeQ").textContent = "💬 Claude gibt mir neue Aufgaben";
        $("#claudeQ").addEventListener("click", () => openChat(`Gib mir bitte 3 neue Übungsaufgaben (eine nach der anderen) zu diesen Themen und kontrolliere meine Ergebnisse:\n${session.done.slice(0, 8).map(c => "- " + c.q).join("\n")}`));
        return;
      }
      $("#startQuiz").addEventListener("click", () => runQuiz(buildQuiz(scope, session.done), scope));
      $("#claudeQ").addEventListener("click", () => claudeQuiz(session.done));
    }

    render();
  }

  // =========================================================
  //  Quiz
  // =========================================================
  function buildQuiz(scope, focusCards) {
    const scopeCards = cardsInScope(scope === "due" ? "all" : scope);
    const pool = (scopeCards.length >= 4 ? scopeCards : cardsInScope("all")).filter(c => !Array.isArray(c.steps));
    const focusDecks = focusCards ? new Set(focusCards.map(c => c.deck.id)) : null;
    let explicit = quizInScope(scope === "due" ? "all" : scope);
    if (focusDecks) explicit = explicit.filter(q => focusDecks.has(q.deck.id));
    const qs = shuffle(explicit).slice(0, 4).map(q => ({ q: q.q, options: q.options, correct: q.correct, explain: q.explain }));
    const src = shuffle(focusCards && focusCards.length ? focusCards : scopeCards);
    for (const c of src) {
      if (qs.length >= 8) break;
      if (Array.isArray(c.steps)) continue;
      const others = shuffle(pool.filter(o => o.a !== c.a)).slice(0, 3).map(o => o.a);
      if (others.length < 2) continue;
      const opts = shuffle([c.a, ...others]);
      qs.push({ q: c.q, options: opts, correct: opts.indexOf(c.a), explain: c.hint ? "💡 " + c.hint : "" });
    }
    return shuffle(qs);
  }

  // =========================================================
  //  Multiple-Choice-Training (eigener Bereich, eigener Fortschritt)
  // =========================================================
  const MC_SAFE = 2; // so oft hintereinander richtig = „MC-sicher“
  const mcOf = (key) => state.mc[key] || { r: 0, w: 0, s: 0 };
  function mcStats(cards) {
    const list = cards.filter(c => !Array.isArray(c.steps));
    const safe = list.filter(c => mcOf(c.key).s >= MC_SAFE).length;
    const seen = list.filter(c => state.mc[c.key]).length;
    return { total: list.length, safe, seen, pct: list.length ? Math.round(safe / list.length * 100) : 0 };
  }
  let lastCorrectPos = -1;
  function mcOptions(c) {
    const data = (window.MC_DATA || {})[c.key];
    if (data && data.length >= 3) {
      let options, correct, tries = 0;
      do { options = shuffle(data); correct = options.indexOf(data[0]); tries++; } while (correct === lastCorrectPos && tries < 10);
      lastCorrectPos = correct;
      return { options, correct };
    }
    const same = (list) => list.filter(o => !Array.isArray(o.steps) && o.a !== c.a).map(o => o.a);
    let pool = same(cardsInScope(`deck:${c.folder.id}:${c.deck.id}`));
    if (pool.length < 3) pool = pool.concat(same(cardsInScope(`folder:${c.folder.id}`)));
    pool = Array.from(new Set(pool));
    if (pool.length < 2) return null;
    const options = shuffle([c.a, ...shuffle(pool).slice(0, 3)]);
    return { options, correct: options.indexOf(c.a) };
  }
  function mcSection(folders) {
    const fs = folders.filter(f => f.type !== "math");
    if (!fs.length) return "";
    const all = mcStats(cardsInScope("all"));
    return `<div class="card mc-card">
      <div class="row between">
        <div><h2 style="margin:0">🧩 Multiple-Choice-Training</h2>
        <p class="muted small" style="margin:4px 0 0">Erst mal reinkommen: alle Karten als Multiple Choice – so oft du willst. Die Karteikarten kommen später.</p></div>
        <a class="btn" href="#/mc/all">🧩 20 Fragen – alle Fächer</a>
      </div>
      <div class="mc-subjects">${fs.map(f => {
        const st = mcStats(cardsInScope("folder:" + f.id));
        return `<a class="mc-subject" href="#/mc/folder:${encodeURIComponent(f.id)}" style="--fc:${esc(f.color || "#6c4cf5")}">
          <span class="emoji">${esc(f.emoji || "📁")}</span>
          <span class="info"><b>${esc(f.name)}</b><span class="small muted">${st.safe} / ${st.total} MC-sicher</span>
          <span class="bar"><span style="width:${st.pct}%"></span></span></span>
          <span class="pct">${st.pct}%</span>
        </a>`;
      }).join("")}</div>
      <p class="small muted" style="margin:12px 0 0">MC-sicher = ${MC_SAFE}× hintereinander richtig. Insgesamt: ${all.safe} von ${all.total} Karten (${all.pct}%).</p>
    </div>`;
  }

  function viewMC(scope) {
    const cards = cardsInScope(scope === "all" ? "all" : scope).filter(c => !Array.isArray(c.steps));
    if (cards.length < 3) {
      app().innerHTML = `<div class="card empty"><div class="e">🧩</div><p>Hier gibt es zu wenige Karten für Multiple Choice.</p><a class="btn" href="#/">Zur Startseite</a></div>`;
      return;
    }
    // Schwächste Karten zuerst: nicht sicher, dann oft falsch, dann zufällig
    const ranked = shuffle(cards).sort((a, b) => {
      const A = mcOf(a.key), B = mcOf(b.key);
      return (Math.min(A.s, MC_SAFE) - Math.min(B.s, MC_SAFE)) || (B.w - A.w) || (b.important - a.important);
    });
    const queue = ranked.slice(0, state.settings.sessionSize || 20);
    const back = scopeBack(scope);
    const dropCard = (c) => { for (let j = queue.length - 1; j >= session.i; j--) if (queue[j].key === c.key) queue.splice(j, 1); render(); };
    const session = { i: 0, right: 0, wrong: [], points: 0, combo: 0, best: 0, requeued: new Set() };

    function render() {
      if (session.i >= queue.length) return finish();
      const c = queue[session.i];
      const mc = mcOptions(c);
      if (!mc) { session.i++; return render(); }
      const m = mcOf(c.key);
      window.chatContext = `Ich übe Multiple Choice. Frage: ${c.q}\nRichtige Antwort: ${c.a}`;
      app().innerHTML = `
        <div class="row between">
          <a href="${back}" class="small">← Beenden</a>
          <span class="small muted">🧩 ${esc(scopeName(scope))}</span>
        </div>
        ${session.i === 0 ? lessonHint(scope) : ""}
        <div class="progress" style="margin-top:10px"><div style="width:${session.i / queue.length * 100}%"></div></div>
        <div class="row between small muted"><span>Frage ${session.i + 1} / ${queue.length}</span><span>✅ ${session.right} · ⭐ ${session.points}</span></div>
        <div class="combo">${session.combo >= 3 ? `🔥 ${session.combo}er Serie!` : ""}</div>
        <div class="card task">
          <div class="row between"><span class="tag">🧩 ${esc(c.deck.name)}</span>
            <span class="row" style="gap:6px">${c.important ? `<span class="badge due">${c.official ? "⭐ Prüfungsrelevant" : "⭐ Kommt dran"}</span>` : ""}${m.s >= MC_SAFE ? `<span class="badge new">✓ sicher</span>` : state.mc[c.key] ? "" : `<span class="badge">neu</span>`}</span></div>
          <h2 style="margin:12px 0 16px">${esc(c.q)}</h2>
          <div class="options">${mc.options.map((o, k) => `<button class="option" data-k="${k}">${String.fromCharCode(65 + k)}) ${esc(o)}</button>`).join("")}</div>
          <div id="after"></div>
        </div>
        <div class="row flag-row">${flagButtons(c)}</div>`;
      bindFlags(c, () => dropCard(c));
      $$(".option").forEach(b => b.addEventListener("click", e => {
        const k = Number(b.dataset.k), ok = k === mc.correct;
        $$(".option").forEach((x, j) => { x.disabled = true; if (j === mc.correct) x.classList.add("correct"); });
        const rec = { ...mcOf(c.key) };
        if (ok) {
          rec.r++; rec.s++; session.right++; session.combo++; session.best = Math.max(session.best, session.combo);
          const pts = 5 + Math.min(session.combo - 1, 5); session.points += pts; addPoints(pts, e);
        } else {
          b.classList.add("wrong"); rec.w++; rec.s = 0; session.combo = 0;
          if (!session.wrong.includes(c)) session.wrong.push(c);
          if (!session.requeued.has(c.key)) { session.requeued.add(c.key); queue.push(c); }
          session.points += 1; addPoints(1);
        }
        state.mc[c.key] = rec;
        const tl = todayLog(); tl.quizTotal++; if (ok) tl.quizCorrect++;
        save();
        $("#after").innerHTML = `
          <div class="explain">${ok ? (rec.s === MC_SAFE ? "✅ <b>Richtig!</b> Diese Karte ist jetzt MC-sicher 🎉" : "✅ <b>Richtig!</b>") : "❌ <b>Leider falsch.</b> Die Frage kommt am Ende dieser Runde nochmal."}</div>
          <div class="mc-explain">
            <span class="tag">📖 So hängt's zusammen</span>
            <p>${esc(c.a)}</p>
            ${(window.MC_EXPLAIN || {})[c.key] ? `<p class="mc-example">${esc(window.MC_EXPLAIN[c.key])}</p>` : ""}
            ${c.hint ? `<p class="small muted">💡 ${esc(c.hint)}</p>` : ""}
          </div>
          <div class="row" style="margin-top:12px">
            <button class="btn" id="nextQ">${session.i === queue.length - 1 ? "Ergebnis ansehen" : "Weiter →"}</button>
            <button class="btn-ghost small" id="why">💬 Claude erklärt mehr</button>
          </div>`;
        $("#nextQ").addEventListener("click", () => { session.i++; render(); });
        $("#nextQ").scrollIntoView({ behavior: "smooth", block: "center" });
        $("#why")?.addEventListener("click", () => openChat(`Erklär mir diese Multiple-Choice-Frage bitte einfach, mit einem Praxisbeispiel und einer Eselsbrücke:\nFrage: ${c.q}\nRichtige Antwort: ${c.a}`));
      }));
    }

    function finish() {
      window.chatContext = null;
      const total = session.right + session.wrong.length;
      const firstTry = queue.length - session.requeued.size;
      if (session.wrong.length === 0 && total >= 5) { addPoints(20); unlock("perfect_quiz"); }
      checkAchievements();
      const st = mcStats(cards);
      app().innerHTML = `
        <div class="card center">
          <div style="font-size:3rem">${session.wrong.length === 0 ? "🎯" : session.wrong.length <= 3 ? "💪" : "📖"}</div>
          <h1>Runde geschafft!</h1>
          <p class="muted">${firstTry} Fragen · ${session.wrong.length} beim ersten Versuch falsch${session.best >= 3 ? ` · beste Serie ${session.best} 🔥` : ""}</p>
          <div class="score" style="--p:${st.pct};--ring:var(--good)"><div>${st.pct}%</div></div>
          <p class="small muted">${st.safe} von ${st.total} Karten in „${esc(scopeName(scope))}“ sind MC-sicher · ⭐ ${session.points}</p>
        </div>
        ${session.wrong.length ? `<div class="card"><h3>Das solltest du dir nochmal anschauen</h3><ul class="feedback">${session.wrong.map(c => `<li class="warn"><b>${esc(c.q)}</b><br>${esc(c.a)}</li>`).join("")}</ul></div>` : ""}
        <div class="row">
          <a class="btn" href="#/mc/${encodeURIComponent(scope)}" id="again">🔁 Nächste Runde</a>
          <a class="btn secondary" href="${back}">Fertig</a>
        </div>`;
      $("#again").addEventListener("click", e => { e.preventDefault(); viewMC(scope); });
      if (session.wrong.length === 0) confetti();
    }
    render();
  }


  // =========================================================
  //  Lektionen – erst verstehen, dann üben
  // =========================================================
  const lessonsAll = () => window.LESSONS || {};
  const lessonKey = (fid, did) => fid + "/" + did;
  const lessonDone = (key) => !!(state.lessons || {})[key];
  const mdx = (x) => esc(x || "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  const ico = (x) => x && x.startsWith("i:") ? `<span class="ic">${window.icon ? window.icon(x.slice(2)) : ""}</span>` : esc(x || "");
  let svgSeq = 0;
  const SVG_DEFS = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker><marker id="ahp" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="dg-ahp"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="dg-ahb"/></marker></defs>`;
  function uniqSvg(svg) {
    const n = ++svgSeq;
    return svg.replace("{{defs}}", SVG_DEFS).replace(/id="([\w-]+)"/g, `id="$1-${n}"`).replace(/url\(#([\w-]+)\)/g, `url(#$1-${n})`);
  }
  const STEPS5 = [["🧲", "Primen", "Vorwissen & Fragen"], ["📖", "Verstehen", "Lektion"], ["🗣️", "Erklären", "Feynman-Methode"], ["🧩", "Abrufen", "MC & Karteikarten"], ["📝", "Anwenden", "Klausuraufgaben"]];
  const STEPS_MATH = [["🧲", "Primen", "Vorwissen & Fragen"], ["📖", "Verstehen", "Lektion mit Formeln"], ["🗣️", "Erklären", "Rechenweg erklären"], ["✏️", "Rechnen", "Aufgaben + Lösungsweg"], ["📝", "Anwenden", "Klausur-Mix"]];
  function pathStrip(active, math) {
    return `<div class="path">${(math ? STEPS_MATH : STEPS5).map(([i, t, s], k) => `${k ? `<span class="path-arrow" aria-hidden="true"></span>` : ""}<span class="path-step ${k === active ? "on" : ""} ${k < active ? "done" : ""}"><b>${k + 1}</b><span>${i} ${t}</span><small>${s}</small></span>`).join("")}</div>`;
  }
  function lessonHint(scope) {
    const [type, fid, did] = scope.split(":");
    if (type !== "deck") return "";
    const k = lessonKey(fid, did), L = lessonsAll()[k];
    if (!L || lessonDone(k)) return "";
    return primed(k)
      ? `<a class="lesson-hint" href="${lessonHref(k, 1)}">📖 <span><b>Tipp:</b> Lies zuerst die Lektion „${esc(L.title)}“ (${L.min} Min) – deine Fragen aus dem Priming warten schon.</span></a>`
      : `<a class="lesson-hint" href="${lessonHref(k, 0)}">🧲 <span><b>Tipp:</b> Starte mit 5 Minuten Priming und der Lektion „${esc(L.title)}“ – dann verstehst du die Zusammenhänge hinter den Fragen.</span></a>`;
  }

  function lessonSection(sec) {
    const H = sec.h ? `<h2>${mdx(sec.h)}</h2>` : "";
    const cap = sec.cap ? `<p class="ls-cap">${mdx(sec.cap)}</p>` : "";
    switch (sec.t) {
      case "intro": return `<div class="ls-intro">${mdx(sec.x)}</div>`;
      case "text": return `<section class="card ls">${H}<p>${mdx(sec.x)}</p></section>`;
      case "ex": return `<section class="ls-box ls-ex"><span class="tag">💡 ${esc(sec.h || "Praxisbeispiel")}</span><p>${mdx(sec.x)}</p></section>`;
      case "merke": return `<section class="ls-box ls-merke"><span class="tag">📌 ${esc(sec.h || "Merke")}</span><p>${mdx(sec.x)}</p></section>`;
      case "cards": return `<section class="card ls">${H}<div class="lcards">${sec.items.map(([i, t, x]) => `<div class="lcard"><div class="lc-i">${ico(i)}</div><b>${mdx(t)}</b><span>${mdx(x)}</span></div>`).join("")}</div>${cap}</section>`;
      case "flow": return `<section class="card ls">${H}<div class="flow">${sec.steps.map(([t, x, tag], i) => `${i ? `<div class="flow-arrow" aria-hidden="true"></div>` : ""}<div class="flow-step"><span class="flow-n">${i + 1}</span><b>${mdx(t)}</b>${x ? `<span>${mdx(x)}</span>` : ""}${tag ? `<em>${mdx(tag)}</em>` : ""}</div>`).join("")}</div>${cap}</section>`;
      case "table": return `<section class="card ls">${H}<div class="table-scroll"><table class="ltable"><thead><tr>${sec.head.map(h => `<th>${mdx(h)}</th>`).join("")}</tr></thead><tbody>${sec.rows.map(r => `<tr>${r.map((c, j) => j ? `<td>${mdx(c)}</td>` : `<th scope="row">${mdx(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>${cap}</section>`;
      case "matrix": return `<section class="card ls">${H}${sec.legend ? `<p class="ls-legend">${mdx(sec.legend)}</p>` : ""}<div class="mx" style="grid-template-columns:minmax(58px,.72fr) repeat(${sec.cols.length},minmax(0,1fr))"><div class="mx-corner">${mdx(sec.corner || "")}</div>${sec.cols.map(c => `<div class="mx-h">${mdx(c)}</div>`).join("")}${sec.rows.map(([lab, ...cells]) => `<div class="mx-r">${mdx(lab)}</div>${cells.map(([t, x, hl]) => `<div class="mx-c ${hl ? "hl" : ""}"><b>${mdx(t)}</b>${x ? `<span>${mdx(x)}</span>` : ""}</div>`).join("")}`).join("")}</div>${cap}</section>`;
      case "bal": return `<section class="card ls">${H}<div class="bal"><div class="bal-side"><b>${mdx(sec.l[0])}</b><ul>${sec.l[1].map(i => `<li>${mdx(i)}</li>`).join("")}</ul></div><div class="bal-mid">${esc(sec.mid || "vs.")}</div><div class="bal-side"><b>${mdx(sec.r[0])}</b><ul>${sec.r[1].map(i => `<li>${mdx(i)}</li>`).join("")}</ul></div></div>${cap}</section>`;
      case "pyr": return `<section class="card ls">${H}<div class="pyr">${sec.levels.map(([t, x], i, a) => `<div class="pyr-l" style="width:${Math.round(58 + 42 * i / Math.max(1, a.length - 1))}%;background:color-mix(in srgb, var(--primary) ${Math.round(30 - 22 * i / Math.max(1, a.length - 1))}%, var(--surface-solid))"><b>${mdx(t)}</b>${x ? `<span>${mdx(x)}</span>` : ""}</div>`).join("")}</div>${cap}</section>`;
      case "tree": return `<section class="card ls">${H}<div class="tree"><div class="tree-root">${mdx(sec.root)}</div><div class="tree-kids" style="--n:${sec.kids.length}">${sec.kids.map(([t, leaves]) => `<div class="tree-kid"><div class="tree-node">${mdx(t)}</div>${leaves && leaves.length ? `<ul>${leaves.map(l => `<li>${mdx(l)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div></div>${cap}</section>`;
      case "stairs": return `<section class="card ls">${H}<div class="stairs" style="--n:${sec.steps.length}">${sec.steps.map(([t, sub, x], i, a) => `<div class="stair" style="--i:${i};background:color-mix(in srgb, var(--primary) ${Math.round(8 + 22 * i / Math.max(1, a.length - 1))}%, var(--surface-solid))"><b>${mdx(t)}</b><em>${mdx(sub)}</em><span>${mdx(x)}</span></div>`).join("")}</div>${cap}</section>`;
      case "svg": return `<section class="card ls">${H}<div class="dg">${uniqSvg(sec.svg)}</div>${cap}</section>`;
      case "formula": return `<section class="card ls">${H}<div class="ls-formula">$$${esc(sec.tex)}$$</div>${sec.items ? `<ul class="ls-list">${sec.items.map(i => `<li>${mdx(i)}</li>`).join("")}</ul>` : ""}${cap}</section>`;
      case "check": {
        const opts = shuffle(sec.o.map((o, i) => ({ o, ok: i === 0 })));
        return `<section class="card ls ls-check"><span class="tag">✅ Kurz-Check</span><h3>${mdx(sec.q)}</h3><div class="options">${opts.map((x, k) => `<button class="option" data-ok="${x.ok ? 1 : 0}">${String.fromCharCode(65 + k)}) ${mdx(x.o)}</button>`).join("")}</div><div class="ls-why hidden">${mdx(sec.why || "")}</div></section>`;
      }
      default: return "";
    }
  }

  function viewLesson(fid, did) {
    const f = getFolders().find(x => x.id === fid);
    const d = f && f.decks.find(x => x.id === did);
    const key = lessonKey(fid, did), L = lessonsAll()[key];
    if (!f || !d || !L) { app().innerHTML = `<div class="card empty"><div class="e">📖</div><p>Diese Lektion gibt es (noch) nicht.</p><a class="btn" href="#/lektionen">Alle Lektionen</a></div>`; return; }
    const all = Object.keys(lessonsAll()).filter(k => k.startsWith(fid + "/"));
    const pos = all.indexOf(key);
    const nextKey = all[pos + 1];
    const checks = L.s.filter(x => x.t === "check").length;
    const diagrams = L.s.filter(x => ["svg", "flow", "matrix", "pyr", "tree", "stairs", "bal"].includes(x.t)).length;
    window.chatContext = `Ich lese gerade die Lektion „${L.title}“ im Fach ${f.name}. Lernziele: ${L.goals.join("; ")}. Erklär mir bitte verständlich und mit Beispielen, wenn ich frage.`;
    const P = primed(key) ? prOf(key) : null;
    const math = f.type === "math";
    const prBox = P ? `<div class="card pr-recap">
        <span class="tag">🧲 Aus deinem Priming</span>
        ${P.questions.length ? `<p style="margin:10px 0 6px"><b>Deine offenen Fragen – such beim Lesen die Antworten:</b></p><ul class="q-list ro">${P.questions.map(q => `<li>${q.a ? "✓" : "❓"} ${esc(q.q)}</li>`).join("")}</ul>` : ""}
        ${P.newTerms.length ? `<p class="small" style="margin:12px 0 0"><b>Neue Begriffe</b> (im Text markiert): ${P.newTerms.map(t => `<span class="badge">${mdx(t)}</span>`).join(" ")}</p>` : ""}
        <p class="small muted" style="margin:10px 0 0">${!P.questions.length && !P.newTerms.length ? "Vorwissen ist aktiviert – jetzt lesen! " : ""}Die Auflösung deiner Einstiegsfragen kommt am Ende der Lektion.</p>
      </div>` : !lessonDone(key) ? `<div class="lesson-hint" style="margin:0 0 16px">🧲 <span><b>Erst primen?</b> 5–10 Minuten Vorwissen sammeln und Fragen notieren – dann bleibt beim Lesen deutlich mehr hängen. <a href="${lessonHref(key, 0)}">Jetzt primen →</a></span></div>` : "";
    const myAns = (i) => {
      const id = `pr:${key}:q${i}`;
      if (hasInk(id)) return `<img class="pr-ink" src="${Ink.image(id, 900)}" alt="Deine handschriftliche Antwort">`;
      const t = ((P.ans || {})[i] || "").trim();
      return t ? `<p class="pr-rv-txt">${esc(t)}</p>` : `<p class="muted">– nicht beantwortet –</p>`;
    };
    const PQ = P ? primingQs(key, L) : [];
    const reveal = P && PQ.some(q => q.a) ? `<div class="card pr-reveal" id="prReveal">
        <span class="tag">🧲 Auflösung · Priming</span>
        <h2>Lagst du richtig?</h2>
        <p class="small muted" style="margin:0">Überleg kurz, was du <b>jetzt</b> antworten würdest – dann deck die Auflösung auf. Falsch geraten ist kein Problem: Gerade an korrigierte Vermutungen erinnert man sich später besonders gut.</p>
        <ol class="pr-rv-list">${PQ.map((q, i) => q.a ? `<li>
          <div class="pr-rv-q"><span class="pr-qn">${i + 1}</span>${mdx(q.q)}</div>
          <div class="pr-rv-me"><span class="pr-rv-l">Deine Vermutung</span>${myAns(i)}</div>
          <div class="pr-rv-a ${P.rv ? "" : "hidden"}"><span class="pr-rv-l">✓ Auflösung</span><p>${mdx(q.a)}</p></div>
        </li>` : "").join("")}</ol>
        <button type="button" class="btn secondary ${P.rv ? "hidden" : ""}" id="prRevealBtn" style="margin-top:14px">👀 Auflösung zeigen</button>
      </div>` : "";
    app().innerHTML = `
      <div class="row between"><a href="#/lektionen" class="small">← Alle Lektionen</a><span class="small muted">${esc(f.emoji || "📁")} ${esc(f.short || f.name)} · Lektion ${pos + 1} von ${all.length}</span></div>
      <div class="card ls-hero">
        <span class="tag">📖 Lektion · ${esc(d.name)}</span>
        <h1>${esc(L.title)}</h1>
        <p class="ls-meta">⏱ ${L.min} Min · 🗺 ${diagrams} Schaubilder · ✅ ${checks} Kurz-Checks${lessonDone(key) ? " · ✓ schon verstanden" : ""}</p>
        <div class="ls-goals"><b>Nach dieser Lektion kannst du …</b><ul>${L.goals.map(g => `<li>${mdx(g)}</li>`).join("")}</ul></div>
      </div>
      ${prBox}
      ${L.s.map(lessonSection).join("")}
      ${reveal}
      <div class="card ls-done" id="lsDoneBox">
        <h2>Alles klar?</h2>
        <p class="muted" id="lsScore">Beantworte die Kurz-Checks oben – dann schließ die Lektion ab und erklär das Thema in eigenen Worten.</p>
        ${P && P.questions.length ? `<div class="pr-check"><b>Kannst du deine Fragen aus dem Priming jetzt beantworten?</b><ul class="q-list" id="prCheck">${P.questions.map((q, i) => `<li class="${q.a ? "ok" : ""}"><span>${esc(q.q)}</span><span class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="btn-ghost small" data-qa="${i}">${q.a ? "✓ Ja" : "Ja?"}</button><button type="button" class="btn-ghost small" data-qc="${i}" title="Claude fragen">💬</button></span></li>`).join("")}</ul></div>` : ""}
        <div class="row">
          <button class="btn" id="lsDone">✓ Lektion abschließen</button>
          <button class="btn-ghost small" id="lsAsk">💬 Claude: Erklär mir das nochmal anders</button>
        </div>
        <div id="lsNext" class="hidden" style="margin-top:14px">
          ${pathStrip(2, math)}
          <p class="small muted" style="margin:12px 0 0">Nächster Schritt: Erklär das Thema in eigenen Worten (Feynman-Methode). Wo du stockst, steckt eine Lücke – genau die findest du so, bevor sie in der Klausur auffällt.</p>
          <div class="row" style="margin-top:12px">
            <a class="btn" href="${lessonHref(key, 2)}">🗣️ Jetzt erklären (5–10 Min)</a>
            ${lqItems(fid).some(q => q.ref === key) ? `<a class="btn secondary" href="#/lernfragen/${encodeURIComponent(fid)}/@${encodeURIComponent(did)}">🎯 Lernfragen dazu</a>` : ""}
            ${math ? "" : `<a class="btn secondary" href="#/mc/deck:${encodeURIComponent(fid)}:${encodeURIComponent(did)}">🧩 Multiple Choice</a>`}
            <a class="btn secondary" href="#/lernen/deck:${encodeURIComponent(fid)}:${encodeURIComponent(did)}">${math ? "✏️ Aufgaben rechnen" : "🧠 Karteikarten"}</a>
            ${nextKey ? `<a class="btn secondary" href="#/lektion/${nextKey.split("/").map(encodeURIComponent).join("/")}">Nächste Lektion →</a>` : ""}
          </div>
        </div>
      </div>`;
    renderMath(app());
    if (P && P.newTerms.length) {
      const norm = (t) => plainTxt(t).toLowerCase().replace(/\s+/g, " ");
      const terms = P.newTerms.map(norm).filter(Boolean);
      $$("#app section.card.ls b, #app .ls-box b, #app .ls-intro b").forEach(b => {
        if (b.closest(".katex")) return;
        const t = norm(b.textContent);
        if (t.length > 2 && terms.some(x => t === x || (x.length > 3 && t.includes(x)) || (t.length >= 5 && x.includes(t)))) b.classList.add("ls-hl");
      });
    }
    $("#prRevealBtn")?.addEventListener("click", e => {
      $$("#prReveal .pr-rv-a").forEach(x => x.classList.remove("hidden"));
      e.currentTarget.classList.add("hidden");
      P.rv = true; save();
    });
    $$("#prCheck [data-qa]").forEach(b => b.addEventListener("click", () => {
      const q = P.questions[+b.dataset.qa]; q.a = !q.a; save();
      b.textContent = q.a ? "✓ Ja" : "Ja?"; b.closest("li").classList.toggle("ok", q.a);
    }));
    $$("#prCheck [data-qc]").forEach(b => b.addEventListener("click", () => {
      const q = P.questions[+b.dataset.qc];
      openChat(`Nach der Lektion „${L.title}“ (${f.name}) ist diese Frage bei mir noch offen: ${q.q}\nGib mir bitte erst einen Denkanstoß – die Lösung nur, wenn ich nicht weiterkomme.`);
    }));
    let right = 0, answered = 0;
    $$(".ls-check").forEach(box => {
      $$(".option", box).forEach(b => b.addEventListener("click", () => {
        if (box.dataset.done) return;
        box.dataset.done = "1"; answered++;
        const ok = b.dataset.ok === "1";
        if (ok) right++;
        $$(".option", box).forEach(x => { x.disabled = true; if (x.dataset.ok === "1") x.classList.add("correct"); });
        if (!ok) b.classList.add("wrong");
        const why = $(".ls-why", box);
        why.innerHTML = `${ok ? "✅ <b>Richtig!</b> " : "❌ <b>Nicht ganz.</b> "}${why.innerHTML}`;
        why.classList.remove("hidden");
        renderMath(box);
        $("#lsScore").textContent = `Kurz-Check: ${right} von ${answered} richtig${answered < checks ? ` (noch ${checks - answered} offen)` : ""}.`;
      }));
    });
    $("#lsDone").addEventListener("click", e => {
      const first = !lessonDone(key);
      if (!state.lessons) state.lessons = {};
      state.lessons[key] = { d: dayKey(), r: right, n: checks };
      save();
      if (first) { addPoints(20, e); toast("📖 Lektion verstanden! +20 ⭐"); confetti(50); }
      unlock("first_lesson");
      if (Object.keys(state.lessons).length >= 10) unlock("lessons_10");
      e.currentTarget.textContent = "✓ Verstanden";
      e.currentTarget.disabled = true;
      $("#lsNext").classList.remove("hidden");
      $("#lsNext").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("#lsAsk").addEventListener("click", () => openChat(`Erklär mir bitte das Thema „${L.title}“ (${f.name}) nochmal ganz einfach – mit einem Alltagsbeispiel und einer Eselsbrücke. Die Lernziele sind: ${L.goals.join("; ")}.`));
  }

  function hubTiles() {
    const lqAllItems = Object.keys(lfAll()).flatMap(lqItems), st = lqStats(lqAllItems), nz = lzAll().length;
    if (!st.total && !nz) return "";
    return `<div class="hub">
      ${st.total ? `<a class="hub-tile" href="#/lernfragen"><span class="hub-i">🎯</span><span><b>Lernfragen</b><small>${st.safe} von ${st.total} sitzen${st.due ? ` · ${st.due} dran` : ""}</small></span></a>` : ""}
      ${nz ? `<a class="hub-tile" href="#/lernzettel"><span class="hub-i">📄</span><span><b>Lernzettel</b><small>${nz} Blöcke zum Durchschauen</small></span></a>` : ""}
    </div>`;
  }
  function viewLessons() {
    const L = lessonsAll();
    const folders = getFolders().filter(f => f.decks.some(d => L[lessonKey(f.id, d.id)]))
      .sort((a, b) => (a.examDate || "9999").localeCompare(b.examDate || "9999"));
    const keys = Object.keys(L);
    const done = keys.filter(lessonDone).length, expl = keys.filter(feynDone).length;
    const due = folders.flatMap(f => f.decks.map(d => lessonKey(f.id, d.id))).filter(k => L[k] && feynDue(k));
    app().innerHTML = `
      <h1>📖 Lernen & Verstehen</h1>
      <p class="muted">Jedes Thema in fünf Schritten. ${done} von ${keys.length} Lektionen gelesen · ${expl} in eigenen Worten erklärt.</p>
      ${hubTiles()}
      ${due.length ? `<div class="card next-step">
        <span class="tag">🔁 Heute wiederholen</span>
        <p class="small muted" style="margin:8px 0 0">Diese Themen solltest du heute nochmal in eigenen Worten erklären – so wandern sie ins Langzeitgedächtnis.</p>
        <div class="lesson-list">${due.map(k => `<a class="lesson-item" href="${lessonHref(k, 2)}"><span class="li-n">🗣️</span><span class="li-t"><b>${esc(L[k].title)}</b><span class="small muted">zuletzt erklärt ${fmtAgo(fyOf(k).d)}</span></span><span class="li-go">Erklären →</span></a>`).join("")}</div>
      </div>` : ""}
      <div class="card">
        ${pathStrip(-1)}
        <details class="method">
          <summary>So lernst du am effektivsten – warum diese 5 Schritte?</summary>
          <div class="method-list">
            <p><b>🧲 1. Primen (5–10 Min):</b> Vorwissen sammeln, nur die Überschriften überfliegen und Fragen notieren. Dein Gehirn baut „Haken“, an denen Neues hängen bleibt – und du liest danach mit Neugier statt nur mit den Augen.</p>
            <p><b>📖 2. Verstehen:</b> Lektion lesen, Schaubilder anschauen und dabei die Antworten auf deine Fragen suchen.</p>
            <p><b>🗣️ 3. Erklären (Feynman):</b> Das Thema in eigenen Worten erklären, als würdest du es einem Freund beibringen. Wo du stockst, steckt eine Lücke – genau die liest du nach und erklärst sie neu, am besten mit einer Analogie.</p>
            <p><b>🧩 4. Abrufen:</b> Multiple Choice und Karteikarten – aktiv aus dem Kopf holen statt nochmal lesen. Wiederholt wird in wachsenden Abständen, auch das Erklären. Das ist der stärkste Hebel gegen das Vergessen.</p>
            <p><b>📝 5. Anwenden:</b> Klausuraufgaben wie in der Prüfung – erst selbst lösen, dann mit dem Erwartungshorizont vergleichen.</p>
          </div>
        </details>
      </div>
      ${folders.map(f => {
        const ls = f.decks.filter(d => L[lessonKey(f.id, d.id)]);
        const dn = ls.filter(d => lessonDone(lessonKey(f.id, d.id))).length;
        const ex = ls.filter(d => feynDone(lessonKey(f.id, d.id))).length;
        const exam = f.examDate && daysUntil(f.examDate) >= 0 ? ` · Prüfung ${new Date(f.examDate + "T12:00:00").toLocaleDateString("de-DE", { day: "numeric", month: "long" })} (noch ${daysUntil(f.examDate)} Tage)` : "";
        return `<div class="card">
          <div class="row between"><h2 style="margin:0">${esc(f.emoji || "📁")} ${esc(f.name)}</h2><span class="badge ${ex === ls.length ? "new" : ""}">${dn}/${ls.length} gelesen · ${ex} erklärt</span></div>
          <p class="small muted" style="margin:4px 0 0">${ls.reduce((t, d) => t + L[lessonKey(f.id, d.id)].min, 0)} Min Lesezeit${exam}</p>
          <div class="bar"><div style="width:${(dn + ex) / (2 * ls.length) * 100}%"></div></div>
          <div class="lesson-list">${ls.map((d, i) => {
            const k = lessonKey(f.id, d.id), LL = L[k], st = lessonStage(k), isDue = feynDue(k);
            const go = st === 0 ? "Primen" : st === 1 ? "Lesen" : st === 2 ? "Erklären" : isDue ? "Wiederholen" : "Ansehen";
            const href = st === 3 ? lessonHref(k, isDue ? 2 : 1) : lessonHref(k, st);
            return `<a class="lesson-item ${st === 3 ? "done" : ""}" href="${href}">
              <span class="li-n">${st === 3 ? "✓" : i + 1}</span>
              <span class="li-t"><b>${esc(LL.title)}</b><span class="small muted">${LL.min} Min · ${esc(d.name)}</span>
                <span class="li-steps" aria-label="Fortschritt">${[["🧲", primed(k), "geprimt"], ["📖", lessonDone(k), "gelesen"], ["🗣️", feynDone(k), "erklärt"]].map(([e, ok, t]) => `<span class="${ok ? "ok" : ""}" title="${t}">${e}</span>`).join("")}</span></span>
              <span class="li-go">${go} →</span></a>`;
          }).join("")}</div>
        </div>`;
      }).join("")}`;
  }

  function nextStepCard(folders) {
    const L = lessonsAll();
    const exams = folders.filter(f => f.examDate && daysUntil(f.examDate) >= 0).sort((a, b) => a.examDate.localeCompare(b.examDate));
    let rec = null;
    // 1) Fällige Erklär-Wiederholungen zuerst (Wiederholung in wachsenden Abständen)
    for (const f of exams) {
      const d = f.decks.find(x => L[lessonKey(f.id, x.id)] && feynDue(lessonKey(f.id, x.id)));
      if (d) { rec = { step: 2, f, d, L: L[lessonKey(f.id, d.id)], repeat: true }; break; }
    }
    // 2) Thema für Thema: primen → verstehen → erklären → abrufen
    if (!rec) for (const f of exams) {
      for (const d of f.decks) {
        const k = lessonKey(f.id, d.id);
        if (!L[k]) continue;
        const st = lessonStage(k);
        if (st < 3) { rec = { step: st, f, d, L: L[k] }; break; }
        if (f.type === "math") {
          const ts = stats(cardsInScope(`deck:${f.id}:${d.id}`));
          if (ts.fresh > 0) { rec = { step: 3, f, d, L: L[k], fresh: ts.fresh }; break; }
        } else {
          const ms = mcStats(cardsInScope(`deck:${f.id}:${d.id}`));
          if (ms.total && ms.pct < 60) { rec = { step: 3, f, d, L: L[k], pct: ms.pct }; break; }
        }
      }
      if (rec) break;
    }
    // 3) Alles durchgearbeitet → wie in der Klausur anwenden
    if (!rec && exams.length) { const f = exams[0], d = f.decks.find(x => x.id === "klausur"); if (d) rec = { step: 4, f, d }; }
    if (!rec || !rec.d) return "";
    const { f, d } = rec, math = f.type === "math", k = lessonKey(f.id, d.id);
    const fidE = encodeURIComponent(f.id), didE = encodeURIComponent(d.id);
    const who = `${f.short || f.name} ist deine nächste Prüfung`;
    const C = [
      { href: lessonHref(k, 0), title: rec.L && rec.L.title, sub: `🧲 Primen · 5–10 Min Vorwissen und Fragen sammeln, dann lesen · ${who}`, btn: "🧲 Primen starten", alt: [lessonHref(k, 1), "Direkt lesen"] },
      { href: lessonHref(k, 1), title: rec.L && rec.L.title, sub: `📖 Lektion · ${rec.L && rec.L.min} Min${primed(k) ? " · deine Fragen aus dem Priming warten" : ""} · ${who}` , btn: "📖 Lektion lesen" },
      { href: lessonHref(k, 2), title: rec.L && rec.L.title, sub: rec.repeat ? `🔁 Wiederholung fällig – erklär es nochmal in eigenen Worten (5 Min)` : `🗣️ Gelesen – jetzt in eigenen Worten erklären (Feynman, 5–10 Min)`, btn: "🗣️ Erklären" },
      { href: math ? `#/lernen/deck:${fidE}:${didE}` : `#/mc/deck:${fidE}:${didE}`, title: math ? `Aufgaben: ${d.name}` : `Multiple Choice: ${d.name}`, sub: math ? `✏️ Verstanden und erklärt – jetzt selbst rechnen (${rec.fresh} Aufgaben neu)` : `🧩 Verstanden und erklärt – jetzt aktiv abrufen, bis 60 % sicher sind (aktuell ${rec.pct} %)`, btn: math ? "✏️ Rechnen" : "🧩 Üben" },
      { href: `#/lernen/deck:${fidE}:${didE}`, title: `Klausuraufgaben ${f.short || f.name}`, sub: "📝 Alle Themen durchgearbeitet – jetzt wie in der Klausur anwenden", btn: "📝 Aufgaben lösen" }
    ][rec.step];
    return `<div class="card next-step">
      <div class="row between" style="align-items:flex-start">
        <div style="flex:1;min-width:220px"><span class="tag">🎯 Dein nächster Schritt</span><h2 style="margin:8px 0 2px">${esc(C.title)}</h2><p class="muted small" style="margin:0">${esc(C.sub)}</p></div>
        <div class="row"><a class="btn" href="${C.href}">${C.btn}</a>${C.alt ? `<a class="btn secondary small" href="${C.alt[0]}">${C.alt[1]}</a>` : `<a class="btn secondary small" href="#/lektionen">Alle Lektionen</a>`}</div>
      </div>
      <div style="margin-top:14px">${pathStrip(rec.step, math)}</div>
    </div>`;
  }

  // =========================================================
  //  Lernmethoden: Priming (vor dem Lesen) & Feynman (Erklären)
  // =========================================================
  const plainTxt = (t) => String(t ?? "").replace(/\*\*/g, "").replace(/­/g, "").trim();
  const prOf = (key) => (state.priming || {})[key];
  const primed = (key) => !!(prOf(key) && prOf(key).done);
  const fyOf = (key) => (state.feynman || {})[key];
  const feynDone = (key) => !!(fyOf(key) && fyOf(key).n);
  const feynDue = (key) => { const x = fyOf(key); return !!(x && x.due && x.due <= dayKey()); };
  // 0 = primen, 1 = lesen, 2 = erklären, 3 = abrufen/üben
  function lessonStage(key) {
    if (!lessonDone(key)) return primed(key) ? 1 : 0;
    return feynDone(key) ? 3 : 2;
  }
  function lessonHref(key, step) {
    const [fid, did] = key.split("/").map(encodeURIComponent);
    return step === 0 ? `#/primen/${fid}/${did}` : step === 2 ? `#/erklaeren/${fid}/${did}` : `#/lektion/${fid}/${did}`;
  }
  function fmtAgo(k) {
    const n = -daysUntil(k);
    return n <= 0 ? "heute" : n === 1 ? "gestern" : `vor ${n} Tagen`;
  }
  const fmtLong = (k) => new Date(k + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long" });

  // Überschriften + Schlüsselbegriffe einer Lektion („Fischernetz“: erst grob, dann eine Ebene tiefer)
  function lessonNet(L) {
    const net = [];
    L.s.forEach((sec, i) => {
      if (!sec.h || ["check", "intro", "ex", "merke"].includes(sec.t)) return;
      let terms = [];
      if (sec.t === "cards") terms = sec.items.map(x => x[1]);
      else if (sec.t === "flow") terms = sec.steps.map(x => x[0]);
      else if (sec.t === "table") terms = sec.rows.map(r => r[0]);
      else if (sec.t === "matrix") {
        const cells = sec.rows.flatMap(([, ...c]) => c.map(x => plainTxt(x[0])));
        terms = new Set(cells).size === cells.length ? cells : sec.rows.map(r => r[0]);
      }
      else if (sec.t === "bal") terms = [sec.l[0], sec.r[0]];
      else if (sec.t === "tree") terms = sec.kids.map(x => x[0]);
      else if (sec.t === "pyr") terms = sec.levels.map(x => x[0]);
      else if (sec.t === "stairs") terms = sec.steps.map(x => `${x[0]} – ${x[1]}`);
      const visible = (t) => t.replace(/\$|\\[a-zA-Z]+|[{}_^]/g, "").trim();
      terms = [...new Set(terms.map(plainTxt))].filter(t => t && t.length <= 48 && visible(t).length >= 3 && !/^[≈~]/.test(t) && !/^\d+$/.test(t)).slice(0, 8);
      net.push({ h: plainTxt(sec.h), i, terms });
    });
    return net;
  }
  const netText = (net) => net.map((n, i) => `${i + 1}. ${n.h}${n.terms.length ? " – " + n.terms.join(" · ") : ""}`).join("\n");

  // Lektionsabschnitt als Klartext (Referenz für Claude)
  function secPlain(sec) {
    const s = plainTxt, out = [];
    if (sec.h) out.push("## " + s(sec.h));
    switch (sec.t) {
      case "text": case "ex": case "merke": case "intro": out.push(s(sec.x)); break;
      case "cards": sec.items.forEach(([, t, x]) => out.push(`- ${s(t)}: ${s(x)}`)); break;
      case "flow": sec.steps.forEach(([t, x, tag], i) => out.push(`${i + 1}. ${s(t)}${x ? ": " + s(x) : ""}${tag ? " (" + s(tag) + ")" : ""}`)); break;
      case "table": out.push(sec.head.map(s).join(" | ")); sec.rows.forEach(r => out.push(r.map(s).join(" | "))); break;
      case "matrix": out.push("Spalten: " + sec.cols.map(s).join(" | ")); sec.rows.forEach(([lab, ...c]) => out.push(`${s(lab)}: ${c.map(([t, x]) => s(t) + (x ? " (" + s(x) + ")" : "")).join(" | ")}`)); break;
      case "bal": out.push(`${s(sec.l[0])}: ${sec.l[1].map(s).join("; ")}`, `${s(sec.r[0])}: ${sec.r[1].map(s).join("; ")}`); break;
      case "tree": out.push(s(sec.root)); sec.kids.forEach(([t, l]) => out.push(`- ${s(t)}: ${(l || []).map(s).join("; ")}`)); break;
      case "pyr": sec.levels.forEach(([t, x]) => out.push(`- ${s(t)}${x ? ": " + s(x) : ""}`)); break;
      case "stairs": sec.steps.forEach(([t, sub, x]) => out.push(`- ${s(t)} (${s(sub)}): ${s(x)}`)); break;
      case "svg": { const m = /aria-label="([^"]+)"/.exec(sec.svg); if (m) out.push("Schaubild: " + m[1]); break; }
      case "formula": out.push("Formel: " + sec.tex); (sec.items || []).forEach(i => out.push("- " + s(i))); break;
    }
    if (sec.cap) out.push(s(sec.cap));
    return out.join("\n");
  }
  function topicMaterial(L, i) {
    if (i < 0) return L.s.filter(x => x.t !== "check");
    const out = [L.s[i]];
    for (let j = i + 1; j < L.s.length && ["ex", "merke"].includes(L.s[j].t); j++) out.push(L.s[j]);
    return out;
  }

  // Kleiner Countdown-Knopf
  function timerBtn(btn, secs) {
    if (!btn) return;
    const label = btn.textContent;
    let left = secs, iv = null;
    const stop = () => { clearInterval(iv); iv = null; };
    window.addEventListener("hashchange", stop, { once: true });
    btn.addEventListener("click", () => {
      if (iv) { stop(); btn.textContent = label; left = secs; return; }
      const tick = () => {
        if (left < 0) { stop(); btn.textContent = "⏰ Zeit um"; toast("⏰ Zeit um – weiter zum nächsten Schritt!"); left = secs; return; }
        btn.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
        left--;
      };
      tick(); iv = setInterval(tick, 1000);
    });
  }
  const debounced = (fn, ms = 400) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const saveSoon = debounced(save);

  // ---------- Claude-Modus im Chat (eigener Verlauf je Sitzung) ----------
  let chatMode = null;
  function startMethodChat(title, system, first, img) {
    chatMode = { title, system, id: Date.now() };
    state.chat.push({ role: "divider", content: title, id: chatMode.id });
    save();
    toggleChat(true);
    renderChatMode();
    if (first) sendChat(first, img);
  }
  function endMethodChat() {
    if (!chatMode) return;
    chatMode = null;
    // Handschrift-Bilder nicht dauerhaft im Chatverlauf speichern
    state.chat.forEach(m => { if (m.img) { delete m.img; m.hadImg = true; } });
    save();
    renderChatMode();
  }
  function renderChatMode() {
    const el = $("#chatMode"); if (!el) return;
    el.classList.toggle("hidden", !chatMode);
    el.innerHTML = chatMode ? `<span>${esc(chatMode.title)}</span><button type="button" class="btn-ghost small" id="chatModeEnd" title="Modus beenden" aria-label="Modus beenden">✕</button>` : "";
    $("#chatModeEnd")?.addEventListener("click", () => { endMethodChat(); toast("Modus beendet – Claude ist wieder im normalen Chat"); });
  }

  // Konkrete Einstiegsfragen je Lektion (js/lessons/priming.js) – sonst allgemeine, aber klare Fragen
  function primingQs(key, L) {
    const q = (window.PRIMING || {})[key];
    if (q && q.length) return q;
    const g = (L.goals || []).map(plainTxt);
    return [
      { q: `Nenne 3 Begriffe oder Beispiele, die dir spontan zu „${L.title}“ einfallen – auch wenn du nicht sicher bist.`, ph: "1. … 2. … 3. …", a: "" },
      { q: g[0] ? `Lernziel: „${g[0]}“ – wie würdest du das heute schon angehen? Rate ruhig.` : `Was glaubst du: Welches Problem löst „${L.title}“ in der Praxis?`, ph: "Ich vermute …", a: "" },
      { q: g[1] ? `Lernziel: „${g[1]}“ – was vermutest du, worauf es dabei ankommt?` : "Welche Frage zu diesem Thema würdest du einem Profi stellen?", ph: "Wahrscheinlich …", a: "" }
    ];
  }
  function primingSystem(L, f, net, PQ) {
    return `MODUS: PRIMING (5–10 Minuten) zur Lektion „${L.title}“ (${f.name}). ${state.profile.name} hat die Lektion noch NICHT gelesen.\n` +
      `Ziel: Vorwissen aktivieren und Neugier wecken, damit er beim Lesen gezielt nach Antworten sucht.\n` +
      `So moderierst du:\n- Du stellst Fragen, er denkt. Erkläre den Stoff nicht und verrate keine Lösungen – auch nicht, wenn er falsch liegt. Sag dann z. B. „Spannende Vermutung – merk sie dir, die Lektion klärt das.“\n- Immer nur EINE kurze, konkrete Frage pro Nachricht, dann auf die Antwort warten. Keine vagen Fragen wie „Was weißt du darüber?“.\n` +
      `Ablauf:\n1. Stelle nacheinander diese drei Einstiegsfragen (gern leicht umformuliert). Nach jeder Antwort: kurz würdigen, höchstens eine Nachfrage („Warum glaubst du das?“), dann die nächste Frage.\n` +
      PQ.map((q, i) => `   ${i + 1}) ${plainTxt(q.q)}`).join("\n") + `\n` +
      `2. Kurzer Scan der Überschriften unten: Welcher Begriff ist komplett neu? Was vermutet er, was er bedeutet?\n` +
      `3. Gemeinsam 1–3 offene Fragen formulieren, die er beim Lesen beantworten will.\n4. Abschluss: kurze Zusammenfassung (seine Vermutungen + offene Fragen), dann zur Lektion schicken. Erinnere ihn daran, dass er die Auflösung am Ende der Lektion sieht.\n\n` +
      `Auflösungen der Einstiegsfragen (NUR für dich – nicht verraten):\n${PQ.map((q, i) => `${i + 1}) ${plainTxt(q.a || "—")}`).join("\n")}\n\n` +
      `Überschriften und Schlüsselbegriffe der Lektion (nur für den Scan – nicht vorab erklären):\n${netText(net)}`;
  }
  const FY_LEVELS = [
    ["basis", "🌱 Grundlagen", "wie einem 10-Jährigen – ohne Fachwörter, die du nicht erklären kannst"],
    ["mittel", "🎓 Mittel", "wie einem Erstsemester – Fachbegriffe ja, aber die Zusammenhänge müssen stimmen"],
    ["pruefung", "🏆 Prüfungsniveau", "wie einem Prüfer – präzise, vollständig, mit Transfer"]
  ];
  function feynmanSystem(L, f, topic, lvl, material) {
    const lv = FY_LEVELS.find(x => x[0] === lvl) || FY_LEVELS[1];
    return `MODUS: FEYNMAN-METHODE. ${state.profile.name} beantwortet die Prüfungsfrage bzw. Aufgabe „${topic}“ aus der Lektion „${L.title}“ (${f.name}) in eigenen Worten, auf dem Niveau „${lv[1].replace(/^\S+\s/, "")}“: ${lv[2]}.\n` +
      `Deine Rolle: aufmerksamer, etwas naiver Zuhörer und Coach. Er denkt – du deckst Lücken auf. Er hat ausdrücklich gesagt, dass ihm vage Aufgaben nichts bringen: Sei immer konkret – sag genau, welcher Teil der Frage fehlt und was dort erwartet wird.\n` +
      `So gehst du vor:\n1. Seine erste Nachricht ist seine Antwort. Prüfe sie Punkt für Punkt gegen die Musterantwort unten (falls vorhanden): ✓ welche Kernpunkte drin sind, ✗ welche fehlen oder falsch sind – klar benennen, nicht schönreden, aber freundlich. Verrate fehlende Punkte nicht wörtlich, sondern gib einen konkreten Hinweis, worüber er nachdenken soll (z. B. „Was passiert mit den Beständen?“). Bei Rechenfragen prüfe Formel, Einsetzen und Ergebnis. Typische Lücken: Floskeln ohne Inhalt („ist halt so“), Fachbegriffe ohne Erklärung, behauptete Zusammenhänge ohne Begründung, fehlende Teile der Frage.\n` +
      `2. Stelle dann EINE gezielte Vertiefungsfrage (z. B. einen Begriff ohne Fachwort erklären lassen, „Was passiert, wenn …?“, ein Alltagsbeispiel). Immer nur eine Frage pro Nachricht.\n` +
      `3. Bei einer Lücke: Sag genau, welche Stelle er in der Lektion nachlesen soll, und lass ihn dann nur diesen Punkt neu erklären. Verrate die Antwort nicht vorher.\n` +
      `4. Wenn die Erklärung steht: Bitte um eine Analogie oder ein Bild aus dem Alltag.\n` +
      `5. Abschluss nach 3–5 Runden oder wenn er es möchte: kurze Auswertung (✓ sitzt, ✗ Lücken und wie sie geschlossen wurden, Empfehlung „prüfungsbereit“ oder „noch eine Runde“). Keine Punktzahl, außer er fragt danach. Erinnere ihn daran, auf der Seite „Wie gut sitzt es?“ anzuklicken.\n` +
      (lvl === "pruefung" ? `Prüfungsniveau: Übernimm die Rolle eines Prüfers – präzise Folgefragen, Transferfragen und ruhig auch Querverbindungen zu anderen Themen des Fachs.\n` : "") +
      `\nReferenzmaterial aus der Lektion (nur zum Abgleich – nicht vorab verraten oder zusammenfassen):\n${material}`;
  }

  // ---------- Schritt 1: Primen ----------
  function viewPriming(fid, did) {
    const f = getFolders().find(x => x.id === fid);
    const d = f && f.decks.find(x => x.id === did);
    const key = lessonKey(fid, did), L = lessonsAll()[key];
    if (!f || !d || !L) { location.replace("#/lektionen"); return; }
    if (!state.priming) state.priming = {};
    const P = state.priming[key] || (state.priming[key] = { ans: {}, surprise: "", newTerms: [], questions: [] });
    if (!P.ans) P.ans = {};
    const PQ = primingQs(key, L);
    const net = lessonNet(L);
    const math = f.type === "math";
    window.chatContext = `Ich mache gerade Priming für die Lektion „${L.title}“ (${f.name}) – ich habe sie noch nicht gelesen. Erklär mir den Stoff noch nicht, sondern hilf mir mit Fragen beim Vorwissen-Sammeln.`;
    const field = (k, label, rows, ph) => `<div class="pr-q"><span class="pr-ql">${label}</span>${writeField(`pr:${key}:${k}`, P[k], { rows, ph: ph || "", attrs: `data-f="${k}"` })}</div>`;
    const qField = (q, i) => `<div class="pr-q"><span class="pr-ql"><span class="pr-qn">${i + 1}</span>${mdx(q.q)}</span>${writeField(`pr:${key}:q${i}`, P.ans[i], { rows: 2, ph: q.ph || "", attrs: `data-qi="${i}"` })}</div>`;
    app().innerHTML = `
      <div class="row between"><a href="#/lektionen" class="small">← Alle Lektionen</a><span class="small muted">${esc(f.emoji || "📁")} ${esc(f.short || f.name)} · ${esc(d.name)}</span></div>
      <div class="card ls-hero">
        <span class="tag">🧲 Schritt 1 von 5 · Primen</span>
        <h1>${esc(L.title)}</h1>
        <p class="ls-meta">⏱ 5–10 Min · danach liest du die Lektion (${L.min} Min)</p>
        <div class="ls-goals"><b>Warum primen?</b><p style="margin:6px 0 0;line-height:1.6">Neues bleibt viel besser hängen, wenn dein Gehirn schon „Haken“ dafür hat: Vorwissen, Neugier und offene Fragen. Deshalb sammelst du zuerst, was du schon weißt, überfliegst dann nur die Überschriften und notierst Fragen, auf die du beim Lesen Antworten suchst. <b>Fischernetz statt Häkeln:</b> erst das grobe Netz, dann die Details.</p></div>
        <div style="margin-top:14px">${pathStrip(0, math)}</div>
      </div>
      <section class="card pr-step">
        <div class="row between"><h2><span class="pr-n">1</span>Aus dem Kopf</h2><button type="button" class="btn-ghost small" id="prT1">⏱ 2 Min Timer</button></div>
        <div class="row between" style="align-items:center;gap:10px;margin-top:4px"><p class="muted small" style="margin:0;flex:1;min-width:180px">Drei kurze Fragen, ohne Unterlagen. <b>Schätzen und raten ist ausdrücklich erlaubt</b> – Stichworte reichen. Die Auflösung siehst du am Ende der Lektion.</p>${modeSwitch()}</div>
        ${PQ.map(qField).join("")}
        <button type="button" class="btn" id="prNext">Weiter zum Überblick →</button>
      </section>
      <section class="card pr-step ${P.scan ? "" : "hidden"}" id="prScan">
        <div class="row between"><h2><span class="pr-n">2</span>Überblick scannen</h2><button type="button" class="btn-ghost small" id="prT2">⏱ 3 Min Timer</button></div>
        <p class="muted small" style="margin:0">Nur überfliegen, nicht lesen! Tippe Begriffe an, die <b>neu</b> für dich sind oder die du nicht erklären könntest.</p>
        <div class="net"><div class="net-root">${esc(L.title)}</div>
          <ol class="net-list">${net.map(n => `<li><b>${mdx(n.h)}</b>${n.terms.length ? `<div class="chips net-terms">${n.terms.map(t => `<button type="button" class="chip tchip ${P.newTerms.includes(t) ? "active" : ""}" data-term="${esc(t)}">${mdx(t)}</button>`).join("")}</div>` : ""}</li>`).join("")}</ol>
        </div>
        ${field("surprise", "Welcher Begriff im Überblick ist dir komplett neu? Schreib ihn auf und rate, was er bedeuten könnte.", 2, "„…“ bedeutet vermutlich …")}
      </section>
      <section class="card pr-step ${P.scan ? "" : "hidden"}" id="prOpen">
        <h2><span class="pr-n">3</span>Deine offenen Fragen</h2>
        <p class="muted small" style="margin:0 0 10px">Welche Fragen soll dir die Lektion beantworten? Offene Fragen machen neugierig – beim Lesen suchst du dann gezielt nach den Antworten.</p>
        <div class="chips" id="prSug"></div>
        <form class="row pr-add" id="prForm"><input type="text" id="prQ" placeholder="Deine Frage …" autocomplete="off"><button class="btn small" type="submit" aria-label="Frage hinzufügen">＋</button></form>
        <ul class="q-list" id="prQs"></ul>
        <div class="row" style="margin-top:16px">
          <button type="button" class="btn" id="prDone">✓ Fertig – Lektion lesen</button>
          <a class="btn secondary small" href="${lessonHref(key, 1)}">Ohne Fragen direkt lesen</a>
        </div>
      </section>
      <div class="card">
        <b>🤖 Lieber im Gespräch?</b>
        <p class="small muted" style="margin:6px 0 10px">Claude stellt dir die Priming-Fragen nacheinander und hilft dir, die Begriffe zu ordnen – ohne dir den Stoff vorwegzunehmen. Kostet ein paar Cent (API-Key unter ⚙️ Mehr).</p>
        <button type="button" class="btn secondary small" id="prClaude">💬 Mit Claude primen</button>
      </div>`;
    renderMath(app());
    bindInputMode(app());
    timerBtn($("#prT1"), 120);
    timerBtn($("#prT2"), 180);
    $$("textarea[data-f]").forEach(t => t.addEventListener("input", () => { P[t.dataset.f] = t.value; saveSoon(); }));
    $$("textarea[data-qi]").forEach(t => t.addEventListener("input", () => { P.ans[t.dataset.qi] = t.value; saveSoon(); }));
    const renderQs = () => {
      $("#prQs").innerHTML = P.questions.length ? P.questions.map((q, i) => `<li><span>❓ ${esc(q.q)}</span><button type="button" class="btn-ghost small" data-del="${i}" aria-label="Frage löschen">✕</button></li>`).join("") : `<li class="empty-q">Noch keine Fragen – mindestens eine lohnt sich!</li>`;
      $$("[data-del]", $("#prQs")).forEach(b => b.addEventListener("click", () => { P.questions.splice(+b.dataset.del, 1); save(); renderQs(); renderSug(); }));
    };
    const renderSug = () => {
      const have = new Set(P.questions.map(q => q.q));
      const sug = P.newTerms.map(t => `Was bedeutet „${t}“ – und wozu braucht man das?`).filter(q => !have.has(q)).slice(0, 4);
      $("#prSug").innerHTML = sug.map(q => `<button type="button" class="chip tchip" data-sug="${esc(q)}">＋ ${esc(q)}</button>`).join("");
      $$("[data-sug]", $("#prSug")).forEach(b => b.addEventListener("click", () => { P.questions.push({ q: b.dataset.sug, a: false }); save(); renderQs(); renderSug(); }));
      renderMath($("#prSug"));
    };
    renderQs(); renderSug();
    $$(".tchip[data-term]").forEach(b => b.addEventListener("click", () => {
      const t = b.dataset.term, i = P.newTerms.indexOf(t);
      if (i >= 0) P.newTerms.splice(i, 1); else P.newTerms.push(t);
      b.classList.toggle("active", i < 0);
      save(); renderSug();
    }));
    $("#prNext").addEventListener("click", () => {
      P.scan = true; save();
      $("#prScan").classList.remove("hidden"); $("#prOpen").classList.remove("hidden");
      applyInputMode();
      $("#prScan").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#prForm").addEventListener("submit", e => {
      e.preventDefault();
      const v = $("#prQ").value.trim(); if (!v) return;
      P.questions.push({ q: v, a: false }); $("#prQ").value = ""; save(); renderQs(); renderSug();
    });
    $("#prDone").addEventListener("click", e => {
      const v = $("#prQ").value.trim(); if (v) P.questions.push({ q: v, a: false });
      const first = !P.done;
      P.done = true; P.d = dayKey(); save();
      if (first) { addPoints(10, e); toast("🧲 Priming geschafft! +10 ⭐ – jetzt mit Neugier lesen"); }
      unlock("first_priming");
      endMethodChat();
      location.hash = lessonHref(key, 1);
    });
    $("#prClaude").addEventListener("click", () => {
      if (!state.settings.apiKey) { toast("🔑 Für Claude brauchst du einen API-Key (⚙️ Mehr). Ohne Key geht Priming einfach hier auf der Seite."); return; }
      startMethodChat(`🧲 Priming · ${L.title}`, primingSystem(L, f, net, PQ), `Lass uns die Lektion „${L.title}“ primen. Ich habe sie noch nicht gelesen.`);
    });
  }

  // =========================================================
  //  📄 Lernzettel – alles Wichtige eines Blocks auf einen Blick
  //  (Aufbau wie Julians VBL-Lernzettel: Kopfband, nummerierte Abschnitte, Tabellen, Merke-Kästen)
  // =========================================================
  // Zu jeder Lektion entsteht automatisch ein Lernzettel aus ihren Merke-Kästen, Tabellen, Abläufen und Formeln;
  // dazu kommen handgeschriebene Lernzettel (js/lernzettel.js) für Blöcke ohne Lektion.
  function lzFromLesson(key, L, f, d) {
    const X = (window.LZ_PLUS || {})[key] || {}, out = [];
    const add = (h, blocks) => { if (!blocks.length) return; if (h || !out.length) out.push({ h: h || "Überblick", b: blocks }); else out[out.length - 1].b.push(...blocks); };
    for (const sec of L.s) {
      const H = sec.h;
      switch (sec.t) {
        case "intro": add("Worum geht's?", [{ p: sec.x }]); break;
        case "text": add(H, [{ p: sec.x }]); break;
        case "ex": add(null, [{ p: `💡 ${H ? `**${H}:** ` : ""}${sec.x}` }]); break;
        case "merke": add(null, [{ merke: H && !/^merke$/i.test(H) ? `**${H}:** ${sec.x}` : sec.x }]); break;
        case "svg": add(H, [{ fig: sec.svg, read: sec.cap }]); break;
        case "cards": case "flow": case "table": case "matrix": case "bal": case "tree": case "pyr": case "stairs": case "formula":
          add(H, [{ ls: sec }]); break;
        default: break;
      }
      const more = H && X.after && X.after[H];
      if (more && out.length) out[out.length - 1].b.push(...more);
    }
    if (X.top && out.length) out[0].b.push(...X.top);
    out.push(...(X.end || []));
    return { id: "l-" + key.replace("/", "-"), fid: f.id, part: `${f.short || f.name} · ${d.name}`, title: L.title, lessons: [key], auto: true, sum: X.sum, kurz: L.goals, kurzTitel: "Das musst du können", s: out };
  }
  let lzCache = null;
  const lzFigs = (z) => { const n = z.s.reduce((m, x) => m + x.b.filter(b => b.fig).length, 0); return `${n} ${n === 1 ? "Schaubild" : "Schaubilder"}`; };
  function lzAll() {
    if (lzCache) return lzCache;
    const L = lessonsAll(), out = [];
    // Hat eine Lektion schon einen handgeschriebenen Lernzettel (lessons: [key]), entsteht kein zweiter automatischer.
    const own = new Set((window.LERNZETTEL || []).flatMap(z => z.lessons || []));
    for (const f of getFolders()) {
      for (const d of f.decks) { const k = lessonKey(f.id, d.id); if (L[k] && !own.has(k)) out.push(lzFromLesson(k, L[k], f, d)); }
      out.push(...(window.LERNZETTEL || []).filter(z => z.fid === f.id));
    }
    return (lzCache = out);
  }
  function lzBlock(b) {
    if (b.p) return `<p class="lz-p">${mdx(b.p)}</p>`;
    if (b.ul) return `<ul class="lz-ul ${b.cols ? "cols" : ""}">${b.ul.map(i => `<li>${mdx(i)}</li>`).join("")}</ul>`;
    if (b.ol) return `<ol class="lz-ol">${b.ol.map(i => `<li>${mdx(i)}</li>`).join("")}</ol>`;
    if (b.table) {
      const [h, ...rows] = b.table;
      return `<div class="table-scroll"><table class="lz-t"><thead><tr>${h.map(c => `<th>${mdx(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, j) => j ? `<td>${mdx(c)}</td>` : `<th scope="row">${mdx(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    if (b.merke) return `<div class="lz-merke-row">${[].concat(b.merke).map(x => `<div class="lz-merke"><span>Merke</span><p>${mdx(x)}</p></div>`).join("")}</div>`;
    if (b.chips) return `<div class="lz-chips">${b.chips.map(c => `<span>${mdx(c)}</span>`).join("")}</div>`;
    if (b.flow) return `<div class="lz-flow">${b.flow.map((c, i) => `${i ? `<span class="lz-arr" aria-hidden="true">→</span>` : ""}<span class="lz-step">${mdx(c)}</span>`).join("")}</div>`;
    if (b.f) return `<div class="lz-f">$$${esc(b.f)}$$${b.fx ? `<p>${mdx(b.fx)}</p>` : ""}</div>`;
    if (b.fig) return `<figure class="lz-fig${b.read ? " has-read" : ""}">
        <div class="lz-fig-main">${b.t ? `<div class="lz-fig-t"><span>Schaubild</span>${mdx(b.t)}</div>` : ""}<div class="dg">${uniqSvg(b.fig)}</div></div>
        ${b.read ? `<figcaption><b>So liest du das</b>${mdx(b.read)}</figcaption>` : ""}
      </figure>`;
    if (b.ls) return `<div class="lz-ls">${lessonSection({ ...b.ls, h: "" })}</div>`;
    return "";
  }
  function viewLernzettel(id) {
    const all = lzAll();
    const folders = getFolders();
    if (!id) {
      const groups = folders.filter(f => all.some(z => z.fid === f.id)).sort((a, b) => (a.examDate || "9999").localeCompare(b.examDate || "9999"));
      app().innerHTML = `
        <h1>📄 Lernzettel</h1>
        <p class="muted">Pro Block alles Wichtige auf einen Blick – zum Durchschauen zwischendurch. Mit „🖨️ Als PDF“ kannst du jeden Lernzettel auch in GoodNotes importieren.</p>
        ${groups.length ? groups.map(f => {
          const zs = all.filter(z => z.fid === f.id);
          const exam = f.examDate && daysUntil(f.examDate) >= 0 ? `<span class="badge due">📅 Prüfung in ${daysUntil(f.examDate)} Tagen</span>` : "";
          return `<div class="card">
            <div class="row between"><h2 style="margin:0">${esc(f.emoji || "📁")} ${esc(f.name)}</h2>${exam}</div>
            <div class="lesson-list">${zs.map(z => {
              const seen = (state.lz || {})[z.id];
              return `<a class="lesson-item" href="#/lernzettel/${encodeURIComponent(z.id)}"><span class="li-n">📄</span><span class="li-t"><b>${esc(z.title)}</b><span class="small muted">${esc(z.part)} · ${z.s.length} Abschnitte · ${lzFigs(z)}</span></span><span class="li-go">${seen ? `angesehen ${fmtAgo(seen)}` : "Öffnen →"}</span></a>`;
            }).join("")}</div>
          </div>`;
        }).join("") : `<div class="card empty"><div class="e">📄</div><p>Noch keine Lernzettel.</p></div>`}`;
      return;
    }
    const Z = all.find(z => z.id === id);
    if (!Z) { location.replace("#/lernzettel"); return; }
    const f = folders.find(x => x.id === Z.fid);
    if (!state.lz) state.lz = {};
    state.lz[Z.id] = dayKey(); save();
    const sib = all.filter(z => z.fid === Z.fid), pos = sib.indexOf(Z), next = sib[pos + 1], prev = sib[pos - 1];
    const lq = lqItems(Z.fid).filter(q => !Z.lessons || !q.ref || Z.lessons.includes(q.ref));
    window.chatContext = `Ich schaue mir gerade meinen Lernzettel „${Z.title}“ (${f ? f.name : ""}) an. Wenn ich frage, erklär mir die Punkte kurz, verständlich und mit einem Beispiel aus Spedition/Logistik.`;
    app().innerHTML = `
      <div class="row between no-print"><a href="#/lernzettel" class="small">← Alle Lernzettel</a><button type="button" class="btn-ghost small" id="lzPrint">🖨️ Als PDF</button></div>
      <article class="lz">
        <header class="lz-head"><span>${esc(Z.part)}</span><h1>${esc(Z.title)}</h1><small>${Z.s.length} Abschnitte · ${lzFigs(Z)}</small></header>
        <div class="lz-sums">${Z.sum && Z.sum.length ? `<div class="lz-sum"><b>Das Wichtigste in 30 Sekunden</b><ul>${Z.sum.map(k => `<li>${mdx(k)}</li>`).join("")}</ul></div>` : ""}${Z.kurz && Z.kurz.length ? `<div class="lz-sum${Z.sum && Z.sum.length ? " lz-goals" : ""}"><b>${esc(Z.kurzTitel || "Das Wichtigste in 30 Sekunden")}</b><ul>${Z.kurz.map(k => `<li>${mdx(k)}</li>`).join("")}</ul></div>` : ""}</div>
        <details class="lz-toc no-print"><summary>📑 Inhalt · ${Z.s.length} Abschnitte</summary><div>${Z.s.map((s, i) => `<button type="button" data-jump="${i + 1}"><b>${i + 1}</b> ${mdx(s.h)}</button>`).join("")}</div></details>
        ${Z.s.map((s, i) => `<section class="lz-sec" id="lz-${i + 1}"><h2><span class="lz-n">${i + 1}</span><span>${mdx(s.h)}</span></h2>${s.b.map(lzBlock).join("")}</section>`).join("")}
      </article>
      <div class="card no-print">
        <h3 style="margin:0 0 6px">Weiter mit diesem Block</h3>
        <div class="row" style="gap:8px">
          ${lq.length ? `<a class="btn small" href="#/lernfragen/${encodeURIComponent(Z.fid)}/~${encodeURIComponent(Z.id)}">🎯 ${lq.length} Lernfragen beantworten</a>` : ""}
          ${(Z.lessons || []).slice(0, 1).map(k => lessonsAll()[k]
            ? `<a class="btn secondary small" href="#/lektion/${k.split("/").map(encodeURIComponent).join("/")}">📖 Lektion</a>`
            : `<a class="btn secondary small" href="#/lernen/deck:${k.split("/").map(encodeURIComponent).join(":")}">🧠 Karteikarten</a>`).join("")}
          ${f && f.type !== "math" ? `<a class="btn secondary small" href="#/mc/folder:${encodeURIComponent(Z.fid)}">🧩 Multiple Choice</a>` : ""}
        </div>
        <div class="row between" style="margin-top:14px">
          ${prev ? `<a class="small" href="#/lernzettel/${encodeURIComponent(prev.id)}">← ${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="small" href="#/lernzettel/${encodeURIComponent(next.id)}">${esc(next.title)} →</a>` : ""}
        </div>
      </div>`;
    renderMath(app());
    $$(".lz-toc [data-jump]").forEach(b => b.addEventListener("click", () => $("#lz-" + b.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" })));
    $("#lzPrint").addEventListener("click", () => window.print());
  }

  // =========================================================
  //  🎯 Lernfragen – offizielle Lernfragen der Profs + vermutete Prüfungsfragen
  //  aus dem Kopf beantworten → mit den Kernpunkten der Musterantwort vergleichen
  // =========================================================
  const lfAll = () => window.LERNFRAGEN || {};
  function lqItems(fid) {
    const F = lfAll()[fid];
    if (!F) return [];
    return F.items.map(q => ({ ...q, key: `${fid}/${q.id}`, fid, official: !!(F.sources[q.src] || {}).official, srcLabel: (F.sources[q.src] || {}).label || "" }));
  }
  const lqOf = (key) => (state.lq || {})[key];
  const lqIsDue = (key) => { const r = lqOf(key); return !r || r.due <= dayKey(); };
  const LQ_GAPS = [3, 7, 14, 30];
  function lqStats(items) {
    const safe = items.filter(q => lqOf(q.key)?.r === 2).length;
    const due = items.filter(q => lqIsDue(q.key)).length;
    return { total: items.length, safe, due, pct: items.length ? Math.round(safe / items.length * 100) : 0 };
  }
  const lqDot = (key) => { const r = lqOf(key); return !r ? `<span class="lq-dot">○</span>` : `<span class="lq-dot r${r.r}">${["✗", "~", "✓"][r.r]}</span>`; };
  function lqRefLink(ref) {
    if (!ref) return "";
    if (lessonsAll()[ref]) return `<p class="small" style="margin:6px 0 0"><a href="#/lektion/${ref.split("/").map(encodeURIComponent).join("/")}">📖 In der Lektion nachlesen</a></p>`;
    const z = lzAll().find(x => (x.lessons || []).includes(ref));
    return z ? `<p class="small" style="margin:6px 0 0"><a href="#/lernzettel/${encodeURIComponent(z.id)}">📄 Im Lernzettel „${esc(z.title)}“ nachlesen</a></p>` : "";
  }
  function lqSystem(q, f) {
    return `MODUS: LERNFRAGE PRÜFEN. ${state.profile.name} beantwortet eine ${q.official ? `offizielle Lernfrage (${q.srcLabel})` : "vermutete Prüfungsfrage"} aus „${f.name}“:\n„${plainTxt(q.q)}“\n` +
      `Der Prof hat gesagt: Wer die Lernfragen sicher beantworten kann, ist perfekt vorbereitet. Deine Rolle: strenger, fairer Prüfer an der DHBW.\n` +
      `So gehst du vor:\n1. Gleiche seine Antwort mit den Kernpunkten unten ab: ✓ was drin und richtig ist, ✗ was fehlt, unklar oder falsch ist – konkret, ohne Floskeln.\n` +
      `2. Schätze, wie viel Prozent der Punkte er in der Klausur bekäme, und begründe es in einem Satz.\n` +
      `3. Gib ihm eine verbesserte, klausurreife Antwort in Stichpunkten – nicht länger als nötig, mit Fachbegriffen.\n` +
      `4. Stell zum Schluss EINE Nachfrage, die zeigt, ob er es wirklich verstanden hat (z. B. ein kleiner Praxisfall).\n` +
      `Kernpunkte der Musterantwort (nur zum Abgleich):\n${q.pts.map(p => "- " + plainTxt(p)).join("\n")}` +
      (mlText(q.key) ? `\nMusterlösung, wie sie in der Klausur stehen sollte (nur zum Abgleich, nicht vorab verraten):\n${plainTxt(mlText(q.key))}` : "");
  }
  function viewLernfragen(fid, one) {
    const folders = getFolders();
    if (!fid) {
      const fs = folders.filter(f => lfAll()[f.id]).sort((a, b) => (a.examDate || "9999").localeCompare(b.examDate || "9999"));
      app().innerHTML = `
        <h1>🎯 Lernfragen</h1>
        <p class="muted">Deine Profs sagen: Wer die Lernfragen sicher beantworten kann, ist perfekt vorbereitet. Beantworte jede Frage aus dem Kopf – mit dem Pencil, getippt oder laut – und vergleiche dann mit den Kernpunkten der Musterantwort. Wo es keine offiziellen Lernfragen gibt, stehen <b>vermutete Prüfungsfragen</b> im gleichen Stil.</p>
        ${fs.map(f => {
          const items = lqItems(f.id), st = lqStats(items), F = lfAll()[f.id];
          const exam = f.examDate && daysUntil(f.examDate) >= 0 ? ` · Prüfung in ${daysUntil(f.examDate)} Tagen` : "";
          return `<div class="card">
            <div class="row between"><h2 style="margin:0">${esc(f.emoji || "📁")} ${esc(f.short || f.name)}</h2><span class="small muted">${st.safe} von ${st.total} sitzen${exam}</span></div>
            <div class="bar" style="margin-top:10px"><div style="width:${st.pct}%"></div></div>
            <div class="row" style="margin-top:12px;gap:8px">
              <a class="btn small" href="#/lernfragen/${encodeURIComponent(f.id)}">▶ Üben${st.due ? ` (${st.due} dran)` : ""}</a>
              ${lzAll().some(z => z.fid === f.id) ? `<a class="btn secondary small" href="#/lernzettel">📄 Lernzettel</a>` : ""}
            </div>
            ${Object.entries(F.sources).map(([sk, s]) => {
              const qs = items.filter(q => q.src === sk);
              if (!qs.length) return "";
              return `<details class="lq-group"><summary>${s.official ? "📋" : "🔮"} ${esc(s.label)} <span class="muted">(${qs.filter(q => lqOf(q.key)?.r === 2).length}/${qs.length})</span></summary>
                <div class="lq-list">${qs.map(q => `<a class="lq-item" href="#/lernfragen/${encodeURIComponent(f.id)}/${encodeURIComponent(q.id)}">${lqDot(q.key)}<span>${mdx(q.q)}</span></a>`).join("")}</div>
              </details>`;
            }).join("")}
          </div>`;
        }).join("")}
        <p class="small muted">✓ sitzt · ~ fast · ✗ nochmal · ○ noch nicht geübt. Was sitzt, kommt nach 3, 7, 14 und 30 Tagen zur Wiederholung.</p>`;
      renderMath(app());
      return;
    }
    const f = folders.find(x => x.id === fid);
    const all = lqItems(fid);
    if (!f || !all.length) { location.replace("#/lernfragen"); return; }
    let queue;
    if (one && one.startsWith("~")) {
      const Z = lzAll().find(z => z.id === one.slice(1));
      queue = all.filter(q => !Z || !Z.lessons || !q.ref || Z.lessons.includes(q.ref));
    } else if (one && one.startsWith("@")) queue = all.filter(q => q.ref === `${fid}/${one.slice(1)}`);
    else if (one) queue = all.filter(q => q.id === one);
    else {
      const prio = (q) => { const r = lqOf(q.key); return !r ? (q.official ? 1 : 2) : [0, 0.5, 3][r.r]; };
      queue = shuffle(all.filter(q => lqIsDue(q.key))).sort((a, b) => prio(a) - prio(b));
      if (!queue.length) queue = shuffle(all).sort((a, b) => (lqOf(a.key)?.d || "").localeCompare(lqOf(b.key)?.d || ""));
      queue = queue.slice(0, 10);
    }
    if (!queue.length) { location.replace("#/lernfragen"); return; }
    if (!state.lq) state.lq = {};
    if (!state.lqDraft) state.lqDraft = {};
    const session = { i: 0, done: 0, safe: 0, requeued: new Set() };

    function render() {
      if (session.i >= queue.length) return finish();
      const q = queue[session.i], id = `lq:${q.key}`, rec = lqOf(q.key);
      window.chatContext = `Ich übe gerade die Lernfrage „${plainTxt(q.q)}“ (${f.name}). Bitte verrate die Musterantwort nicht, sondern gib mir höchstens einen Denkanstoß, außer ich bitte ausdrücklich darum.`;
      app().innerHTML = `
        <div class="row between"><a href="#/lernfragen" class="small">← Beenden</a><span class="small muted">🎯 ${esc(f.short || f.name)} · ${session.i + 1} / ${queue.length}</span></div>
        <div class="progress" style="margin-top:10px"><div style="width:${session.i / queue.length * 100}%"></div></div>
        <div class="card lq-card">
          <div class="row between"><span class="tag">${q.official ? `📋 Offizielle Lernfrage · ${esc(q.srcLabel)}` : "🔮 Vermutete Prüfungsfrage"}</span>${rec ? `<span class="small muted">zuletzt ${["✗ nochmal", "~ fast", "✓ sitzt"][rec.r]} · ${fmtAgo(rec.d)}</span>` : `<span class="badge">neu</span>`}</div>
          <h2 class="lq-q">${mdx(q.q)}</h2>
          ${q.tip ? `<button type="button" class="btn-ghost small" id="lqTipBtn">💡 Wie baue ich die Antwort auf?</button><div id="lqTip" class="explain hidden">${mdx(q.tip)}</div>` : ""}
          <div class="row between" style="align-items:center;gap:10px;margin-top:16px"><b class="small">Deine Antwort – aus dem Kopf, Stichpunkte reichen</b>${modeSwitch()}</div>
          ${writeField(id, state.lqDraft[q.key] || "", { rows: 6, ph: "Wie in der Klausur: Fachbegriffe, Aufzählung, kurze Begründung …", attrs: `id="lqTxt"` })}
          <div class="row" style="margin-top:14px;gap:8px">
            <button type="button" class="btn" id="lqShow">✓ Musterantwort zeigen</button>
            <button type="button" class="btn secondary small" id="lqClaude">🤖 Claude prüfen lassen</button>
          </div>
        </div>
        <div class="card hidden" id="lqSol">
          <span class="tag">✅ Musterantwort – Kernpunkte</span>
          <p class="small muted" style="margin:8px 0 10px">Tippe alle Punkte an, die in deiner Antwort vorkommen – ehrlich, wie ein Prüfer.</p>
          <div class="fy-gaps">${q.pts.map((p, k) => `<label class="fy-gap"><input type="checkbox" data-pt="${k}"><span>${mdx(p)}</span></label>`).join("")}</div>
          <p class="lq-score" id="lqScore"></p>
          ${erkHtml(q.key)}
          <div id="lqMl">${mlBox(q.key)}</div>
          <div class="lq-rw">
            <h3>✍️ 2× nochmal aufschreiben</h3>
            <p class="small muted" style="margin:0 0 4px">${mlText(q.key) ? "Erst die Musterlösung abschreiben, dann aus dem Kopf" : "Erst mit Blick auf die Erklärung, dann aus dem Kopf"} – so merkst du es dir. Nach jedem Mal vergleichst du direkt mit den Kernpunkten.</p>
            ${rwHtml(`lqrw:${q.key}`, q.pts, q.key)}
          </div>
          ${lqRefLink(q.ref)}
          <p class="center small muted" style="margin:14px 0 8px" id="lqRateHint">Wie gut konntest du die Frage beantworten?</p>
          <div class="rate">
            <button class="btn bad" data-r="0">😵 Nochmal<small>+2 ⭐</small></button>
            <button class="btn warn" data-r="1">🤔 Fast<small>+5 ⭐</small></button>
            <button class="btn good" data-r="2">😎 Sitzt<small>+10 ⭐</small></button>
          </div>
        </div>`;
      renderMath(app());
      bindInputMode(app());
      const txt = $("#lqTxt");
      txt?.addEventListener("input", () => { state.lqDraft[q.key] = txt.value; saveSoon(); });
      $("#lqTipBtn")?.addEventListener("click", e => { $("#lqTip").classList.remove("hidden"); e.currentTarget.remove(); });
      const answered = () => (txt && txt.value.trim().length >= 3) || hasInk(id);
      const suggest = (pct) => $$("#lqSol [data-r]").forEach(b => b.classList.toggle("suggested", +b.dataset.r === (pct >= 80 ? 2 : pct >= 50 ? 1 : 0)));
      const rwId = `lqrw:${q.key}`;
      const rw = bindRw($("#lqSol .rw"), {
        base: rwId, pts: q.pts, cover: ["#lqSol .fy-gaps", "#lqSol .erk", "#lqMl", "#lqSol [data-rw='1']"],
        onScore: (n, pct) => { if (n === 2) { suggest(pct); $("#lqRateHint").textContent = "✓ 3× aufgeschrieben – wie gut sitzt die Frage jetzt?"; } }
      });
      const score = () => {
        const n = $$("#lqSol [data-pt]:checked").length, pct = Math.round(n / q.pts.length * 100);
        const ml = !!mlText(q.key);
        $("#lqScore").innerHTML = `<b>${n} von ${q.pts.length} Kernpunkten</b> (${pct} %) – ${pct >= 80 ? `das sitzt! 😎 Zum Festigen trotzdem unten ${ml ? "die Musterlösung " : ""}2× aufschreiben.` : pct >= 50 ? `fast – lies die fehlenden Punkte unten in der Erklärung nach und schreib dann ${ml ? "die Musterlösung" : "die Antwort"} 2× auf. 🤔` : `noch nicht – lies unten die Erklärung und schreib dann ${ml ? "die Musterlösung" : "die Antwort"} 2× auf. 💪`}`;
        if (!rw.res[2]) suggest(pct);
      };
      $("#lqShow").addEventListener("click", e => {
        if (!answered()) { toast("✍️ Erst selbst antworten – auch Stichpunkte oder laut reichen. Dann vergleichen."); }
        $("#lqSol").classList.remove("hidden");
        e.currentTarget.textContent = "✓ Musterantwort unten";
        mountErk($("#lqSol"));
        score();
        $("#lqSol").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      $$("#lqSol [data-pt]").forEach(c => c.addEventListener("change", score));
      $("#lqClaude").addEventListener("click", () => {
        if (!state.settings.apiKey) { toast("🔑 Für Claude brauchst du einen API-Key (⚙️ Mehr). Ohne Key: „Musterantwort zeigen“."); return; }
        if (!answered()) { toast("✍️ Schreib zuerst deine Antwort – dann prüft Claude sie."); return; }
        const typed = txt && txt.value.trim() ? txt.value.trim() : "";
        const img = hasInk(id) ? Ink.image(id) : null;
        const msg = `Lernfrage: ${plainTxt(q.q)}\n\n` + (img ? `Meine Antwort habe ich mit dem Apple Pencil geschrieben – sie ist als Bild angehängt.${typed ? `\nGetippt habe ich noch:\n${typed}` : ""}` : `Meine Antwort:\n${typed}`);
        startMethodChat(`🎯 Lernfrage · ${f.short || f.name}`, lqSystem(q, f) + (img ? "\nWichtig: Die Antwort ist handschriftlich als Bild angehängt. Lies sie sorgfältig; wenn ein Wort unleserlich ist, frag kurz nach, statt zu raten." : ""), msg, img);
        $("#lqSol").classList.remove("hidden"); score();
      });
      $$("#lqSol [data-r]").forEach(b => b.addEventListener("click", e => {
        const r = +b.dataset.r, old = lqOf(q.key) || { n: 0, streak: 0 };
        const streak = r === 2 ? (old.streak || 0) + 1 : 0;
        state.lq[q.key] = { r, d: dayKey(), n: (old.n || 0) + 1, streak, hit: `${$$("#lqSol [data-pt]:checked").length}/${q.pts.length}`,
          due: r === 0 ? dayKey() : addDays(dayKey(), r === 1 ? 1 : LQ_GAPS[Math.min(streak - 1, LQ_GAPS.length - 1)]),
          ...(rw.res[1] ? { rw: [rw.res[1], rw.res[2] || ""] } : {}) };
        delete state.lqDraft[q.key];
        if (window.Ink) { Ink.clear(id); Ink.clear(rwId + "|rw1"); Ink.clear(rwId + "|rw2"); }
        const tl = todayLog(); tl.reviewed++; if (r === 2) tl.good++;
        save();
        addPoints([2, 5, 10][r], e);
        session.done++; if (r === 2) session.safe++;
        if (r === 0 && !session.requeued.has(q.key) && queue.length > 1) { session.requeued.add(q.key); queue.push(q); }
        endMethodChat();
        session.i++; render();
      }));
    }
    function finish() {
      window.chatContext = null;
      const st = lqStats(all);
      if (session.safe === session.done && session.done >= 5) confetti(80);
      app().innerHTML = `
        <div class="card center">
          <div style="font-size:3rem">${session.safe === session.done ? "🏆" : "💪"}</div>
          <h1>Runde geschafft!</h1>
          <p class="muted">${session.done} ${session.done === 1 ? "Lernfrage" : "Lernfragen"} beantwortet · ${session.safe} sitzen sicher</p>
          <div class="score" style="--p:${st.pct};--ring:var(--good)"><div>${st.pct}%</div></div>
          <p class="small muted">${st.safe} von ${st.total} Lernfragen in ${esc(f.short || f.name)} sitzen.</p>
        </div>
        <div class="row">
          <a class="btn" href="#/lernfragen/${encodeURIComponent(fid)}" id="lqAgain">🔁 Nächste Runde</a>
          <a class="btn secondary" href="#/lernfragen">Alle Lernfragen</a>
        </div>`;
      $("#lqAgain").addEventListener("click", ev => { ev.preventDefault(); viewLernfragen(fid); });
    }
    render();
  }

  // ---------- Schreiben: Handschrift (Apple Pencil) oder Tippen ----------
  const inputMode = () => state.settings.inputMode ||
    (window.matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) >= 700 ? "ink" : "text");
  const modeSwitch = () => `<div class="seg" role="group" aria-label="Eingabe">
      <button type="button" class="seg-b ${inputMode() === "ink" ? "on" : ""}" data-im="ink">✍️ Handschrift</button>
      <button type="button" class="seg-b ${inputMode() === "text" ? "on" : ""}" data-im="text">⌨️ Tippen</button>
    </div>`;
  function writeField(id, text, { rows = 3, ph = "", inkPh = "", attrs = "" } = {}) {
    return `<div class="wf"><textarea class="wf-text" rows="${rows}" placeholder="${esc(ph)}" ${attrs}>${esc(text || "")}</textarea>${window.Ink ? Ink.html(id, { ph: inkPh }) : ""}</div>`;
  }
  function applyInputMode(root = app()) {
    const ink = inputMode() === "ink" && !!window.Ink;
    root.classList.toggle("im-ink", ink);
    root.classList.toggle("im-text", !ink);
    $$(".seg-b[data-im]", root).forEach(b => b.classList.toggle("on", b.dataset.im === (ink ? "ink" : "text")));
    if (window.Ink) Ink.mount(root);
  }
  function bindInputMode(root = app(), after) {
    $$(".seg-b[data-im]", root).forEach(b => b.addEventListener("click", () => {
      state.settings.inputMode = b.dataset.im; save(); applyInputMode(root);
      if (after) after();
    }));
    applyInputMode(root);
  }
  const hasInk = (id) => !!(window.Ink && Ink.has(id));

  // =========================================================
  //  📖 Erklärung beim Vergleichen + ✍️ 2× nochmal aufschreiben
  //  Julians Wunsch (Dez. 2026): nicht auf eine PDF verweisen, sondern direkt erklären –
  //  danach schreibt er die Antwort 2× auf (1× mit Blick auf die Erklärung, 1× aus dem Kopf) und vergleicht direkt.
  // =========================================================
  function erkData(key) {
    const E = (window.ERKLAERUNG || {})[key];
    if (!E) return null;
    const all = lzAll();
    const secs = (E.s || []).map(r => {
      const i = r.indexOf("|"), Z = all.find(z => z.id === r.slice(0, i));
      return (Z && Z.s.find(x => x.h === r.slice(i + 1))) || null;
    }).filter(Boolean);
    return { x: E.x || [], secs };
  }
  function erkHtml(key) {
    const E = erkData(key);
    if (!E || (!E.x.length && !E.secs.length)) return "";
    const where = window.Folien && Folien.where ? Folien.where(key) : "";
    return `<details class="erk" open>
      <summary><span class="erk-t">📖 So wird es erklärt</span><span class="erk-sub">Lies in Ruhe nach – besonders, was dir gefehlt hat. Danach schreibst du die Antwort 2× auf.</span></summary>
      <div class="erk-body">
        ${E.x.length ? `<div class="erk-x">${E.x.map(lzBlock).join("")}</div>` : ""}
        ${E.secs.map(s => `<section class="erk-sec"><h3>${mdx(s.h)}</h3>${s.b.map(lzBlock).join("")}</section>`).join("")}
        ${where ? `<p class="erk-src small muted">📑 Steht auf deinen Folien: ${esc(where)}</p>` : ""}
        ${window.Folien && Folien.quietHtml ? Folien.quietHtml(key) : ""}
      </div>
    </details>`;
  }
  function mountErk(root) {
    if (!root) return;
    renderMath(root);
    if (window.Folien && Folien.quiet) Folien.quiet(root, { toast });
  }
  // 📝 Musterlösung (js/musterloesungen.js): so schreibt man die Antwort in der Klausur – Julians Wunsch (Dez. 2026)
  // Format je Zeile: Absatz · „1. …“ nummeriert · „- …“ Aufzählung · „$$…$$“ Formel · **fett** · $Formel$
  const mlText = (key) => ((window.MUSTERLOESUNG || {})[key] || "").trim();
  function mlHtml(t) {
    let out = "", list = null;
    const close = () => { if (list) { out += `</${list}>`; list = null; } };
    String(t).split("\n").map(s => s.trim()).filter(Boolean).forEach(ln => {
      let m;
      if ((m = ln.match(/^(\d+)\.\s+(.*)$/))) { if (list !== "ol") { close(); out += +m[1] > 1 ? `<ol start="${+m[1]}">` : "<ol>"; list = "ol"; } out += `<li>${mdx(m[2])}</li>`; }
      else if ((m = ln.match(/^[-•]\s+(.*)$/))) { if (list !== "ul") { close(); out += "<ul>"; list = "ul"; } out += `<li>${mdx(m[1])}</li>`; }
      else if (/^\$\$[\s\S]*\$\$$/.test(ln)) { close(); out += `<div class="ml-f">${esc(ln)}</div>`; }
      else { close(); out += `<p${/^(Beispiel|Rechenbeispiel)\b/.test(ln) ? ` class="ml-ex"` : /^\*\*(Fazit|Merke)/.test(ln) ? ` class="ml-fz"` : ""}>${mdx(ln)}</p>`; }
    });
    close();
    return out;
  }
  function mlBox(key, { cmp = false } = {}) {
    const t = mlText(key);
    if (!t) return "";
    return `<div class="ml${cmp ? " ml-cmp" : ""}">
      <div class="ml-h"><span class="ml-t">📝 ${cmp ? "Musterlösung zum Vergleich" : "Musterlösung – so schreibst du es in der Klausur"}</span>${cmp ? "" : `<span class="ml-sub">Das musst du am Ende perfekt können. Gleich schreibst du sie 2× auf.</span>`}</div>
      <div class="ml-body">${mlHtml(t)}</div>
    </div>`;
  }
  const RW_TXT = {
    1: ["Nochmal aufschreiben – mit Blick auf die Erklärung", "Schreib die ganze Antwort sauber neu auf. Du darfst oben in die Erklärung schauen – nimm vor allem die Punkte mit, die dir gefehlt haben.", "Die ganze Antwort nochmal – mit allen Kernpunkten …", "1. Mal – die ganze Antwort …"],
    2: ["Ein zweites Mal – jetzt aus dem Kopf", "🙈 Erklärung und Musterantwort sind zugedeckt, bis du vergleichst. Schreib alles noch einmal komplett aus dem Kopf – genau das bringt es ins Langzeitgedächtnis.", "Aus dem Kopf – nicht nachschauen …", "2. Mal – aus dem Kopf …"]
  };
  const RW_TXT_ML = {
    1: ["Die Musterlösung abschreiben – du darfst draufschauen", "Die Musterlösung steht direkt darüber – schreib sie einmal komplett ab, gern in deinen Worten, aber mit allen Fachbegriffen. So prägst du dir Aufbau und Inhalt ein.", "Die Musterlösung abschreiben – mit allen Kernpunkten …", "1. Mal – Musterlösung abschreiben …"],
    2: ["Ein zweites Mal – jetzt aus dem Kopf", "🙈 Musterlösung, Erklärung und Kernpunkte sind zugedeckt, bis du vergleichst. Schreib die Antwort noch einmal komplett aus dem Kopf – genau das bringt es ins Langzeitgedächtnis.", "Aus dem Kopf – nicht nachschauen …", "2. Mal – aus dem Kopf …"]
  };
  // key = Lernfrage (für die Musterlösung beim 2. Vergleich)
  function rwHtml(base, pts, key) {
    const ml = key && mlText(key), T = ml ? RW_TXT_ML : RW_TXT;
    const round = (n) => `<div class="rw-round${n === 2 ? " hidden" : ""}" data-rw="${n}">
        <div class="rw-h"><span class="rw-n">${n}.</span><div><b>${T[n][0]}</b><p>${T[n][1]}</p></div></div>
        ${writeField(`${base}|rw${n}`, "", { rows: 6, ph: T[n][2], inkPh: T[n][3] })}
        <div class="row" style="margin-top:10px"><button type="button" class="btn secondary" data-rwcmp>☑️ Direkt vergleichen</button></div>
        <div class="rw-cmp hidden">
          ${n === 2 && ml ? mlBox(key, { cmp: true }) : ""}
          <p class="small muted" style="margin:12px 0 8px">${pts.length ? "Welche Kernpunkte stehen diesmal drin? Antippen." : "Vergleiche mit der Erklärung oben."}</p>
          <div class="fy-points">${pts.map((p, i) => `<button type="button" class="fy-pt" data-rwp="${i}"><span class="fy-box"></span><span>${mdx(p)}</span></button>`).join("")}</div>
          <p class="rw-score"></p>
          ${n === 1 ? `<button type="button" class="btn" data-rwnext>✍️ Weiter: das 2. Mal aus dem Kopf</button>` : ""}
        </div>
      </div>`;
    return `<div class="rw">${round(1)}${round(2)}</div>`;
  }
  // cover = Bereiche, die beim 2. Mal zugedeckt werden (Erklärung, Musterantwort, 1. Mal); onScore(runde, prozent)
  function bindRw(box, { base, pts, cover = [], onScore }) {
    if (!box) return { res: {} };
    const res = {};
    const R = (n) => box.querySelector(`[data-rw="${n}"]`);
    const words = (n) => ((R(n).querySelector(".wf-text")?.value.trim().match(/\S+/g)) || []).length;
    const filled = (n) => words(n) >= 5 || hasInk(`${base}|rw${n}`);
    const setCover = (on) => {
      const els = [...new Set(cover.flatMap(sel => $$(sel)))];
      els.forEach(el => el.classList.toggle("rw-cover", on));
      if (on) $$("details.erk").forEach(d => { d.open = false; });
    };
    const score = (n) => {
      const k = $$("[data-rwp].ok", R(n)).length, N = pts.length, pct = N ? Math.round(k / N * 100) : 100;
      res[n] = N ? `${k}/${N}` : "✓";
      const msg = n === 1
        ? (pct === 100 ? "alles drin 👍 Jetzt das 2. Mal aus dem Kopf." : "schau dir die fehlenden Punkte oben noch einmal genau an – dann das 2. Mal aus dem Kopf.")
        : (pct >= 80 ? "das sitzt! 😎 Jetzt unten ehrlich bewerten." : pct >= 50 ? "fast – sag die fehlenden Punkte einmal laut, dann bewerten. 🤔" : "noch nicht – kein Problem, die Frage kommt bald wieder. 💪");
      R(n).querySelector(".rw-score").innerHTML = N ? `<b>${n}. Mal: ${k} von ${N} Kernpunkten</b> (${pct} %) – ${msg}` : msg;
      if (onScore) onScore(n, pct);
    };
    [1, 2].forEach(n => {
      R(n).querySelector("[data-rwcmp]").addEventListener("click", () => {
        if (!filled(n)) { toast("✍️ Schreib die Antwort erst auf – dann vergleichen."); return; }
        if (n === 2) setCover(false);
        R(n).querySelector(".rw-cmp").classList.remove("hidden");
        renderMath(R(n).querySelector(".rw-cmp"));
        score(n);
        R(n).querySelector(".rw-cmp").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      $$("[data-rwp]", R(n)).forEach(b => b.addEventListener("click", () => { b.classList.toggle("ok"); score(n); }));
    });
    R(1).querySelector("[data-rwnext]").addEventListener("click", (e) => {
      R(2).classList.remove("hidden");
      setCover(true);
      e.currentTarget.classList.add("hidden");
      R(2).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return { res, uncover: () => setCover(false) };
  }

  // Punkte eines Unterthemas, die in eine gute Erklärung gehören
  // Was gehört in die Antwort? – aus dem Fragewort (Operator) abgeleitet, ohne die Lösung zu verraten
  const FY_OPS = [
    [/berechn|rechnet man|wie hoch|ermittel|wie viele/i, ["die **Formel** bzw. die Rechenschritte", "was **jede Größe** bedeutet", "ein **Rechenbeispiel** mit Zahlen"]],
    [/unterscheid|abgrenz|vergleich|gegenüber|\bvs\./i, ["**beide** Begriffe kurz erklären", "die **Unterschiede** gegenüberstellen (mindestens zwei)", "je ein **Beispiel**"]],
    [/zusammenhang|zusammenhäng/i, ["wie die Größen **zusammenhängen** („wenn …, dann …“)", "die **Wirkungskette** Schritt für Schritt", "ein **Beispiel**"]],
    [/warum|wieso|weshalb|begründ/i, ["die **Gründe** – jeweils mit „weil …“", "ein **Beispiel** oder eine kleine Rechnung, die es zeigt"]],
    [/\bwann\b|zweckmäßig|geeignet|eignet/i, ["für **welche Situation** es passt (Merkmale)", "**Vor- und Nachteile**", "ein **Beispiel**"]],
    [/wie funktioniert|wie läuft|wie wendet|wie geht|vorgeh|ablauf|herleit|wie ergeben|wie ergibt|wie setzt sich|wie plant|wie kann man|wie lassen sich|wie verortet|wie entwickelt|wie hat sich/i, ["die **Schritte** bzw. Bestandteile in sinnvoller Reihenfolge", "was am Ende **herauskommt**", "ein kurzes **Beispiel**"]],
    [/welche|nennen|aufzähl|arten|typen/i, ["**alle** gefragten Punkte nennen", "jeden Punkt in **einem Satz** erklären", "wenn möglich je ein **Beispiel**"]],
    [/was ist|was sind|was besagt|was bedeutet|was versteht|was sagt|was stellt|definier|erklär|erläuter|beschreib/i, ["eine klare **Definition** in eigenen Worten", "die wichtigsten **Merkmale** bzw. Bestandteile", "ein **Beispiel** aus der Praxis"]]
  ];
  const FY_W = "was|wie|welche[mnrs]?|warum|wann|wo|woraus|wodurch|weshalb|wieso|inwiefern";
  function fyGuide(q) {
    const t = plainTxt(q).replace(/^(PL )?Kap\.\s*\d+:\s*/, "").trim();
    const raw = t.split(new RegExp(`,\\s*(?:und\\s+)?(?=(?:${FY_W})\\b)|\\s+und\\s+(?=(?:${FY_W})\\b)`, "i")).map(s => s.trim()).filter(Boolean);
    const parts = [];
    raw.forEach(p => { if (parts.length && parts[parts.length - 1].split(/\s+/).length < 3) parts[parts.length - 1] += ", " + p; else parts.push(p); });
    return parts.map(p => {
      const hit = FY_OPS.find(([re]) => re.test(p));
      return { part: p.charAt(0).toUpperCase() + p.slice(1).replace(/[?.!]*$/, "") + "?", guide: hit ? hit[1] : ["die **Kernaussage** in eigenen Worten", "die wichtigsten **Punkte** mit Begründung", "ein **Beispiel**"] };
    });
  }
  function topicPoints(L, sel) {
    if (sel.pts) return sel.pts.slice();
    if (sel.i < 0) return (L.goals || []).map(plainTxt).slice(0, 10);
    const sec = L.s[sel.i];
    let pts = sec.t === "bal" ? [sec.l[0], sec.r[0], ...sec.l[1].slice(0, 3), ...sec.r[1].slice(0, 3)]
      : ((lessonNet(L).find(n => n.i === sel.i) || { terms: [] }).terms || []).slice();
    if (pts.length < 3) {
      const src = topicMaterial(L, sel.i).flatMap(s => [s.x, s.cap, ...(s.items || []).map(i => Array.isArray(i) ? i.join(" ") : i)]).filter(Boolean).join(" ");
      for (const m of src.matchAll(/\*\*(.+?)\*\*/g)) {
        const t = plainTxt(m[1]).replace(/[.:,;!]+$/, "");
        if (t.length >= 3 && t.length <= 70 && !pts.map(plainTxt).includes(t)) pts.push(t);
      }
    }
    return [...new Set(pts.map(plainTxt))].filter(Boolean).slice(0, 8);
  }
  const FY_QUALITY = [
    "Jeden <b>Fachbegriff</b> auch ohne Fachwort erklärt",
    "Keine <b>Floskeln</b> wie „ist halt so“ – alles begründet",
    "<b>Zusammenhänge</b> gezeigt (weil …, dadurch …)"
  ];

  // ---------- Schritt 3: Erklären (Feynman) ----------
  function viewFeynman(fid, did, pick) {
    const f = getFolders().find(x => x.id === fid);
    const d = f && f.decks.find(x => x.id === did);
    const key = lessonKey(fid, did), L = lessonsAll()[key];
    if (!f || !d || !L) { location.replace("#/lektionen"); return; }
    if (!state.feynman) state.feynman = {};
    if (!state.feynmanDraft) state.feynmanDraft = {};
    const math = f.type === "math";
    const F = fyOf(key) || { topics: {} };
    // Erklärt wird anhand der Prüfungsfragen der Lektion: offizielle Lernfragen der Profs zuerst, dann typische Klausurfragen
    const LQ = lqItems(fid).filter(q => q.ref === key).sort((a, b) => (b.official ? 1 : 0) - (a.official ? 1 : 0));
    const topics = [...LQ.map(q => ({ id: "q:" + q.id, key: q.key, h: plainTxt(q.q), full: q.q, pts: q.pts || [], tip: q.tip, official: q.official, src: q.srcLabel, i: -2 })),
      { id: "all", h: `Überblick: die ganze Lektion „${plainTxt(L.title)}“`, i: -1 }];
    const tp = F.topics || {};
    let sel = (pick && topics.find(t => t.id === pick)) || topics.find(t => !tp[t.h]) || topics.slice().sort((a, b) => (tp[a.h].r - tp[b.h].r) || tp[a.h].d.localeCompare(tp[b.h].d))[0];
    let lvl = F.lvl || "mittel";
    const due = feynDue(key);
    const doneCount = topics.filter(t => tp[t.h]).length;
    const inkId = () => `fy:${key}|${sel.h}`, anaId = () => `fya:${key}|${sel.h}`;
    window.chatContext = `Ich beantworte gerade Prüfungsfragen zur Lektion „${L.title}“ (${f.name}) in eigenen Worten (Feynman-Methode). Nimm mir die Antworten nicht vorweg.`;
    app().innerHTML = `
      <div class="row between"><a href="${lessonHref(key, 1)}" class="small">← Zur Lektion</a><span class="small muted">${esc(f.emoji || "📁")} ${esc(f.short || f.name)} · ${esc(d.name)}</span></div>
      <div class="card ls-hero">
        <span class="tag">🗣️ Schritt 3 von 5 · Erklären</span>
        <h1>${esc(L.title)}</h1>
        <p class="ls-meta">⏱ 5 Min pro Frage · Feynman-Methode${due ? " · 🔁 Wiederholung ist heute dran" : ""}</p>
        <div style="margin-top:6px">${pathStrip(2, math)}</div>
      </div>
      <details class="card fy-how" ${doneCount ? "" : "open"}><summary><b>So funktioniert’s</b> <span class="small muted">– eine Prüfungsfrage nach der anderen</span></summary>
        <ol class="fy-steps">
          <li><b>Frage wählen</b> – das sind die Lernfragen deiner Profs (⭐) und typische Klausurfragen</li>
          <li><b>Beantworten</b> – ohne nachzuschauen, in Stichpunkten oder Sätzen. Über dem Schreibfeld steht, <b>was in die Antwort gehört</b></li>
          <li><b>Vergleichen</b> – abhaken, welche Kernpunkte du drin hattest. Darunter stehen die <b>Erklärung</b> zum Verstehen und die <b>Musterlösung</b> – so schreibst du es in der Klausur</li>
          <li><b>2× nochmal aufschreiben</b> – 1× die Musterlösung abschreiben, 1× aus dem Kopf (dann ist alles zugedeckt). Nach jedem Mal direkt vergleichen</li>
          <li><b>Bewerten</b> – dann kommt die nächste Frage</li>
        </ol>
      </details>
      <section class="card fy">
        <div class="row between" style="align-items:baseline"><h2><span class="pr-n">1</span>Prüfungsfrage wählen</h2><span class="small muted">${doneCount} von ${topics.length} beantwortet</span></div>
        <div class="bar" style="margin:4px 0 10px"><div style="width:${doneCount / topics.length * 100}%"></div></div>
        <p class="small muted" style="margin:0 0 10px">⭐ = offizielle Lernfrage deiner Profs – genau so kann sie in der Klausur kommen. ✓ = schon beantwortet.</p>
        <div class="fy-qlist" id="fyTopics">${topics.map(t => `<button type="button" class="fy-pt fy-qb ${t.id === sel.id ? "active" : ""} ${tp[t.h] ? "ok" : ""}" data-t="${t.id}"><span class="fy-box"></span><span>${t.official ? "⭐ " : ""}${mdx(t.h)}</span></button>`).join("")}</div>
        <h2 style="margin-top:18px"><span class="pr-n">2</span>Niveau</h2>
        <div class="chips" id="fyLvls">${FY_LEVELS.map(([id, n]) => `<button type="button" class="chip ${id === lvl ? "active" : ""}" data-l="${id}">${n}</button>`).join("")}</div>
        <p class="small muted" id="fyLvlTxt" style="margin:8px 0 0"></p>
      </section>
      <section class="card fy" id="fyWriteCard">
        <div class="row between" style="align-items:center;gap:10px"><h2 style="margin:0"><span class="pr-n">3</span><span id="fyTopicH"></span></h2>${modeSwitch()}</div>
        <div class="fy-task" id="fyTask"></div>
        <p class="small muted" style="margin:8px 0 10px" id="fyHint"></p>
        <div id="fyWrite"></div>
        <p class="small muted" id="fyCount" style="margin:6px 0 0"></p>
        <div class="row" style="margin-top:12px">
          <button type="button" class="btn" id="fySelf">☑️ Fertig – jetzt vergleichen</button>
          <button type="button" class="btn secondary" id="fyClaude">🤖 Claude prüfen lassen</button>
        </div>
        <p class="small muted" style="margin:8px 0 0">Vergleichen ist kostenlos. Claude liest auch deine Handschrift und fragt nach – kostet ein paar Cent (API-Key unter ⚙️ Mehr).</p>
      </section>
      <section class="card fy hidden" id="fyCheck">
        <h2><span class="pr-n">4</span>Vergleichen &amp; abhaken</h2>
        <details class="fy-mat" open><summary>📖 Material zu „<span id="fyMatH"></span>“</summary><div id="fyMat"></div></details>
        <p style="margin:16px 0 4px"><b id="fyPtsH">Welche Punkte hattest du in deiner Erklärung?</b></p>
        <p class="small muted" style="margin:0 0 10px" id="fyPtsHint">Antippen = drin. Was fehlt, wird im Material oben markiert.</p>
        <div class="fy-points" id="fyPoints"></div>
        <div id="fyErk"></div>
        <p style="margin:16px 0 8px"><b>Und wie hast du erklärt?</b></p>
        <div class="fy-points" id="fyQual">${FY_QUALITY.map((q, i) => `<button type="button" class="fy-pt" data-q="${i}"><span class="fy-box"></span><span>${q}</span></button>`).join("")}</div>
        <div class="fy-result" id="fyResult"></div>
        <div id="fyMl"></div>
        <div id="fyAnaBox" class="hidden">
          <h2 style="margin-top:18px"><span class="pr-n">5</span>✍️ 2× nochmal aufschreiben</h2>
          <p class="small muted" style="margin:0 0 4px" id="fyAnaHint">Erst mit Blick auf die Erklärung, dann aus dem Kopf – so merkst du es dir. Nach jedem Mal vergleichst du direkt mit den Kernpunkten.</p>
          <div id="fyAna"></div>
        </div>
      </section>
      <section class="card fy hidden" id="fyRate">
        <h2>Wie gut sitzt „<span id="fyRateH"></span>“?</h2>
        <p class="small muted" style="margin:0 0 12px">Danach plant die App automatisch, wann du es nochmal erklärst – in wachsenden Abständen. Das Schreibblatt wird dafür geleert.</p>
        <div class="row">
          <button type="button" class="btn secondary" data-r="0">😕 Noch Lücken</button>
          <button type="button" class="btn secondary" data-r="1">🙂 Fast</button>
          <button type="button" class="btn secondary" data-r="2">💪 Sitzt!</button>
        </div>
        <div id="fyAfter" class="hidden" style="margin-top:16px"></div>
      </section>
      ${Object.keys(tp).length ? `<div class="card"><b>Schon erklärt</b><ul class="q-list ro">${Object.entries(tp).map(([h, t]) => `<li>${["😕", "🙂", "💪"][t.r] || ""} ${mdx(h)} <span class="small muted">· ${fmtAgo(t.d)}</span></li>`).join("")}</ul>${F.due ? `<p class="small muted" style="margin:10px 0 0">🔁 Nächste Wiederholung: ${fmtLong(F.due)}</p>` : ""}</div>` : ""}`;
    renderMath(app());

    let pts = [], okPts = new Set(), okQ = new Set(), rw = { res: {} };
    const rwBase = () => `fyrw:${key}|${sel.h}`;
    const txt = () => $("#fyWrite .wf-text");
    const words = () => ((txt() && txt().value.trim().match(/\S+/g)) || []).length;
    const filled = () => words() >= 12 || hasInk(inkId());
    const updCount = () => {
      const n = words();
      $("#fyCount").textContent = inputMode() === "ink" ? "" : (n ? `${n} Wörter` : "");
    };
    const isQ = () => sel.i === -2;
    const showMaterial = () => {
      $(".fy-mat").classList.toggle("hidden", isQ());
      if (!isQ()) { $("#fyMat").innerHTML = topicMaterial(L, sel.i).map(lessonSection).join(""); renderMath($("#fyMat")); }
      $("#fyPtsH").textContent = isQ() ? "Musterantwort: Welche Kernpunkte hattest du drin?" : "Welche Lernziele hast du in deinem Überblick erklärt?";
      $("#fyPtsHint").textContent = isQ() ? "Antippen = hattest du (sinngemäß reicht). Was fehlt, steht direkt darunter erklärt." : "Antippen = drin. Was fehlt, wird im Material oben markiert.";
      $("#fyErk").innerHTML = isQ() ? erkHtml(sel.key) : "";
      if (isQ()) mountErk($("#fyErk"));
      $("#fyMl").innerHTML = isQ() ? mlBox(sel.key) : "";
      renderMath($("#fyMl"));
      markMissing();
    };
    // Die Aufgabe über dem Schreibfeld: Frage + was in eine gute Antwort gehört (ohne die Lösung zu verraten)
    const taskHtml = (t) => {
      if (!isQ()) {
        const n = (L.goals || []).length;
        return `<div class="fy-src">Überblick</div><div class="fy-q">Erkläre die ganze Lektion „${esc(L.title)}“ im Überblick.</div>
          <b>So sieht eine gute Antwort aus:</b><ul><li>zu <b>jedem der ${n} Lernziele</b> der Lektion ein bis zwei Sätze</li><li>wie die Teile <b>zusammenhängen</b> („weil …, dadurch …“)</li><li>wo es passt, ein <b>Beispiel</b></li></ul>`;
      }
      const G = fyGuide(t.full);
      const guide = G.length > 1
        ? `<b>Die Frage hat ${G.length} Teile – beantworte jeden:</b><ol>${G.map(g => `<li><b>${mdx(g.part)}</b><br><span class="small">→ ${g.guide.map(mdx).join(" · ")}</span></li>`).join("")}</ol>`
        : `<b>So sieht eine gute Antwort aus:</b><ul>${G[0].guide.map(x => `<li>${mdx(x)}</li>`).join("")}</ul>`;
      return `<div class="fy-src">${t.official ? "⭐ Offizielle Lernfrage – genau so kann sie in der Klausur kommen" : "🎯 Typische Klausurfrage"}</div>
        <div class="fy-q">${mdx(t.h)}</div>${guide}
        <p class="fy-meta">📝 Eine vollständige Antwort hat etwa <b>${t.pts.length} Kernpunkte</b> – Stichpunkte reichen.</p>
        ${t.tip ? `<details class="fy-tip"><summary>💡 Tipp anzeigen</summary><p>${mdx(t.tip)}</p></details>` : ""}`;
    };
    const norm = (t) => plainTxt(t).toLowerCase().replace(/\$/g, "").replace(/\s+/g, " ").trim();
    function markMissing() {
      $$("#fyMat .fy-miss, #fyErk .fy-miss").forEach(x => x.classList.remove("fy-miss"));
      const miss = pts.filter((p, i) => !okPts.has(i)).map(norm);
      if (!miss.length) return;
      $$("#fyMat b, #fyMat th, #fyMat .tree-node, #fyMat li, #fyMat .mx-r, #fyErk b, #fyErk th, #fyErk li").forEach(el => {
        if (el.closest(".katex")) return;
        const t = norm(el.textContent);
        if (t.length < 3 || t.length > 160) return;
        if (miss.some(m => t === m || t.includes(m) || (t.length >= 5 && m.includes(t)))) el.classList.add("fy-miss");
      });
    }
    function renderResult() {
      const n = okPts.size, N = pts.length, q = okQ.size;
      const missing = pts.filter((p, i) => !okPts.has(i));
      const pct = N ? Math.round(n / N * 100) : 100;
      let msg, sug;
      const openTxt = isQ() ? `<b>${missing.length} ${missing.length === 1 ? "Kernpunkt" : "Kernpunkte"}</b> (oben ohne Haken)` : `<b>${missing.map(m => esc(m)).join("</b>, <b>")}</b>`;
      const where = isQ() ? "oben in der Erklärung" : "oben im Material (markiert)";
      const what = isQ() && mlText(sel.key) ? "die Musterlösung" : "die Antwort";
      if (N && n === N && q === FY_QUALITY.length) { msg = `💪 <b>Alles drin!</b> Schreib ${what} zum Festigen trotzdem unten 2× auf – dann bewerten.`; sug = 2; }
      else if (N && n === N) { msg = `Inhaltlich vollständig 👍 Achte beim nächsten Mal noch auf: ${FY_QUALITY.filter((x, i) => !okQ.has(i)).map(x => x.replace(/<\/?b>/g, "")).join(" · ")}. ${what === "die Musterlösung" ? "Die Musterlösung unten" : "Unten"} 2× aufschreiben festigt es.`; sug = 1; }
      else if (n >= N / 2) { msg = `Fast! Noch offen: ${openTxt}. Lies genau diese Punkte ${where} nach und schreib ${what} dann unten 2× auf.`; sug = 1; }
      else { msg = `Noch Lücken bei: ${openTxt}. Kein Problem – genau dafür ist die Methode da. Lies sie ${where} nach und schreib ${what} dann unten 2× auf.`; sug = 0; }
      $("#fyResult").innerHTML = `<div class="row between"><b>${n} von ${N} Punkten erklärt</b><span class="small muted">${pct} %</span></div><div class="bar"><div style="width:${pct}%"></div></div><p>${msg}</p>`;
      renderMath($("#fyResult"));
      if (!rw.res[2]) $$("#fyRate [data-r]").forEach(b => b.classList.toggle("suggested", +b.dataset.r === sug && !b.disabled));
      markMissing();
    }
    const renderPoints = () => {
      $("#fyPoints").innerHTML = pts.length ? pts.map((p, i) => `<button type="button" class="fy-pt ${okPts.has(i) ? "ok" : ""}" data-p="${i}"><span class="fy-box"></span><span>${mdx(p)}</span></button>`).join("") : `<p class="small muted">Für dieses Thema gibt es keine Einzelpunkte – vergleiche frei mit dem Material.</p>`;
      renderMath($("#fyPoints"));
      $$("#fyPoints [data-p]").forEach(b => b.addEventListener("click", () => {
        const i = +b.dataset.p; okPts.has(i) ? okPts.delete(i) : okPts.add(i);
        b.classList.toggle("ok", okPts.has(i)); renderResult();
      }));
    };
    $$("#fyQual [data-q]").forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.q; okQ.has(i) ? okQ.delete(i) : okQ.add(i);
      b.classList.toggle("ok", okQ.has(i)); renderResult();
    }));
    const setTopic = () => {
      pts = topicPoints(L, sel); okPts = new Set(); okQ = new Set();
      $$("#fyQual .fy-pt").forEach(b => b.classList.remove("ok"));
      $("#fyTopicH").textContent = isQ() ? "Deine Antwort" : "Dein Überblick";
      $("#fyTask").innerHTML = taskHtml(sel);
      $("#fyMatH").innerHTML = mdx(sel.h); $("#fyRateH").innerHTML = mdx(sel.h);
      $("#fyHint").innerHTML = inputMode() === "ink"
        ? "✍️ Schreib mit dem Apple Pencil – Stichpunkte, Pfeile und kleine Skizzen sind ausdrücklich erlaubt. Nicht nachschauen!"
        : "🎤 Tipp: Tippe auf das Mikrofon deiner Tastatur und erkläre laut – das trainiert gleich fürs Mündliche. Nicht nachschauen!";
      $("#fyWrite").innerHTML = writeField(inkId(), state.feynmanDraft[key + "|" + sel.h] || "", {
        rows: 7,
        ph: isQ() ? "Deine Antwort auf die Frage oben – in Stichpunkten oder ganzen Sätzen …" : `Dein Überblick über „${L.title}“ – ein, zwei Sätze je Lernziel …`,
        inkPh: isQ() ? "Deine Antwort – Stichpunkte reichen …" : "Dein Überblick – ein, zwei Sätze je Lernziel …"
      });
      $$(".rw-cover").forEach(el => el.classList.remove("rw-cover"));
      const hasMl = isQ() && !!mlText(sel.key);
      $("#fyAnaHint").textContent = `${hasMl ? "Erst die Musterlösung abschreiben" : "Erst mit Blick auf die Erklärung"}, dann aus dem Kopf – so merkst du es dir. Nach jedem Mal vergleichst du direkt mit den Kernpunkten.`;
      $("#fyAna").innerHTML = rwHtml(rwBase(), pts, isQ() ? sel.key : "");
      rw = bindRw($("#fyAna"), {
        base: rwBase(), pts, cover: ["#fyPoints", "#fyErk", "#fyMl", "#fyMat", "#fyAna [data-rw='1']"],
        onScore: (n, pct) => { if (n === 2) $$("#fyRate [data-r]").forEach(b => b.classList.toggle("suggested", +b.dataset.r === (pct >= 80 ? 2 : pct >= 50 ? 1 : 0) && !b.disabled)); }
      });
      $("#fyWrite .wf-text").addEventListener("input", () => { state.feynmanDraft[key + "|" + sel.h] = txt().value; saveSoon(); updCount(); });
      applyInputMode();
      renderMath($("#fyWriteCard"));
      updCount();
      $("#fyCheck").classList.add("hidden"); $("#fyAnaBox").classList.add("hidden"); $("#fyRate").classList.add("hidden");
      $("#fyAfter").classList.add("hidden");
      $$("#fyRate [data-r]").forEach(x => { x.disabled = false; x.classList.remove("active", "suggested"); });
    };
    const setLvl = () => { $("#fyLvlTxt").textContent = "Erkläre es " + FY_LEVELS.find(x => x[0] === lvl)[2] + "."; };
    bindInputMode(app(), () => { $("#fyHint").innerHTML = inputMode() === "ink" ? "✍️ Schreib mit dem Apple Pencil – Stichpunkte, Pfeile und kleine Skizzen sind ausdrücklich erlaubt. Nicht nachschauen!" : "🎤 Tipp: Tippe auf das Mikrofon deiner Tastatur und erkläre laut. Nicht nachschauen!"; updCount(); });
    setTopic(); setLvl();
    $$("#fyTopics [data-t]").forEach(b => b.addEventListener("click", () => {
      sel = topics.find(t => t.id === b.dataset.t);
      $$("#fyTopics .fy-qb").forEach(x => x.classList.toggle("active", x === b));
      setTopic();
      $("#fyWriteCard").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    $$("#fyLvls [data-l]").forEach(b => b.addEventListener("click", () => {
      lvl = b.dataset.l;
      $$("#fyLvls .chip").forEach(x => x.classList.toggle("active", x === b));
      setLvl();
    }));
    const enough = () => {
      if (filled()) return true;
      toast(inputMode() === "ink" ? "✍️ Schreib erst ein paar Stichpunkte oder Sätze dazu." : "✍️ Erklär erst ein paar Sätze – mindestens 2–3, gern mehr.");
      return false;
    };
    $("#fySelf").addEventListener("click", () => {
      if (!enough()) return;
      showMaterial(); renderPoints(); renderResult();
      $("#fyCheck").classList.remove("hidden"); $("#fyAnaBox").classList.remove("hidden"); $("#fyRate").classList.remove("hidden");
      applyInputMode();
      $("#fyCheck").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#fyClaude").addEventListener("click", () => {
      if (!state.settings.apiKey) { toast("🔑 Für Claude brauchst du einen API-Key (⚙️ Mehr). Ohne Key: „Fertig – jetzt vergleichen“."); return; }
      if (!enough()) return;
      const lv = FY_LEVELS.find(x => x[0] === lvl);
      const material = isQ()
        ? [`Prüfungsfrage: ${plainTxt(sel.full)}`, `Musterantwort (Kernpunkte):\n${sel.pts.map(p => "- " + plainTxt(p)).join("\n")}`, mlText(sel.key) ? `Musterlösung (so sollte es in der Klausur stehen):\n${plainTxt(mlText(sel.key))}` : "", sel.tip ? `Hinweis zur Frage: ${plainTxt(sel.tip)}` : ""].filter(Boolean).join("\n\n")
        : [`Lernziele der Lektion: ${L.goals.map(plainTxt).join("; ")}`, ...topicMaterial(L, sel.i).map(secPlain)].join("\n\n");
      const typed = words() ? txt().value.trim() : "";
      const img = hasInk(inkId()) ? Ink.image(inkId()) : null;
      const msg = `${isQ() ? "Prüfungsfrage" : "Aufgabe"}: ${isQ() ? plainTxt(sel.h) : "Überblick über die ganze Lektion"}\nNiveau: ${lv[1].replace(/^\S+\s/, "")}\n\n` +
        (img ? `Meine Erklärung habe ich mit dem Apple Pencil geschrieben – sie ist als Bild angehängt.${typed ? `\nGetippt habe ich noch:\n${typed}` : ""}` : `Meine Erklärung:\n${typed}`);
      startMethodChat(`🗣️ Feynman · ${plainTxt(sel.h).slice(0, 70)}`, feynmanSystem(L, f, plainTxt(isQ() ? sel.full : sel.h), lvl, material) + (img ? "\nWichtig: Seine Erklärung ist handschriftlich als Bild angehängt. Lies sie sorgfältig; wenn ein Wort unleserlich ist, frag kurz nach, statt zu raten." : ""), msg, img);
      $("#fyRate").classList.remove("hidden");
    });
    $$("#fyRate [data-r]").forEach(b => b.addEventListener("click", e => {
      if (!filled()) { toast("✍️ Erst erklären, dann bewerten."); return; }
      const r = +b.dataset.r;
      const X = state.feynman[key] || (state.feynman[key] = { topics: {}, n: 0, streak: 0 });
      const first = !X.n;
      X.n = (X.n || 0) + 1; X.d = dayKey(); X.lvl = lvl;
      X.topics[sel.h] = { d: dayKey(), r, lvl, pts: pts.length ? `${okPts.size}/${pts.length}` : "", txt: words() ? txt().value.trim().slice(0, 3000) : "", ink: hasInk(inkId()), ...(rw.res[1] ? { rw: [rw.res[1], rw.res[2] || ""] } : {}) };
      X.streak = r === 2 ? (X.streak || 0) + 1 : 0;
      const gap = r === 0 ? 1 : r === 1 ? 3 : [7, 14, 30][Math.min(X.streak - 1, 2)];
      X.due = addDays(dayKey(), gap);
      delete state.feynmanDraft[key + "|" + sel.h];
      save();
      if (window.Ink) { Ink.clear(inkId()); Ink.clear(anaId()); Ink.clear(rwBase() + "|rw1"); Ink.clear(rwBase() + "|rw2"); }
      if (rw.uncover) rw.uncover();
      addPoints(first ? 15 : 5, e);
      toast(first ? "🗣️ Erklärt! +15 ⭐" : "🗣️ Wieder erklärt! +5 ⭐");
      if (r === 2) confetti(40);
      unlock("first_feynman");
      if (Object.values(state.feynman).reduce((t, x) => t + (x.n || 0), 0) >= 10) unlock("feynman_10");
      endMethodChat();
      $$("#fyRate [data-r]").forEach(x => { x.disabled = true; x.classList.remove("suggested"); x.classList.toggle("active", x === b); });
      const next = topics.find(t => !X.topics[t.h]);
      const left = topics.filter(t => !X.topics[t.h]).length;
      const fidE = encodeURIComponent(fid), didE = encodeURIComponent(did);
      $("#fyAfter").innerHTML = `
        <p style="margin:0 0 12px">${r === 0 ? "Gut, dass du die Lücken gefunden hast – genau so lernt man." : r === 1 ? "Fast geschafft!" : "Stark!"} 🔁 Nächste Wiederholung: <b>${fmtLong(X.due)}</b>.</p>
        ${next ? `<button type="button" class="btn block" id="fyMore">➡️ Weiter mit: ${mdx(next.h)}</button>
          <p class="small muted" style="margin:8px 0 0">Noch ${left} ${left === 1 ? "Unterthema" : "Unterthemen"} offen.</p>`
        : `<p style="margin:0 0 10px"><b>🎉 Alle Unterthemen erklärt!</b> Jetzt aktiv abrufen:</p>${pathStrip(3, math)}`}
        <div class="row" style="margin-top:14px">
          ${math ? `<a class="btn ${next ? "secondary" : ""}" href="#/lernen/deck:${fidE}:${didE}">✏️ Aufgaben rechnen</a>` : `<a class="btn ${next ? "secondary" : ""}" href="#/mc/deck:${fidE}:${didE}">🧩 Multiple Choice</a>`}
          ${math ? "" : `<a class="btn secondary" href="#/lernen/deck:${fidE}:${didE}">🧠 Karteikarten</a>`}
        </div>`;
      renderMath($("#fyAfter"));
      $("#fyAfter").classList.remove("hidden");
      $("#fyMore")?.addEventListener("click", () => { viewFeynman(fid, did, next.id); window.scrollTo({ top: 0 }); setTimeout(() => $("#fyWriteCard")?.scrollIntoView({ block: "start" }), 50); });
      $("#fyAfter").scrollIntoView({ behavior: "smooth", block: "center" });
    }));
  }

  function viewQuiz(scope) {
    const qs = buildQuiz(scope);
    runQuiz(qs, scope);
  }

  function runQuiz(qs, scope) {
    if (!qs.length) {
      app().innerHTML = `<div class="card empty"><div class="e">🤷</div><p>Für ein Quiz brauchst du mindestens 3–4 Karten in diesem Bereich.</p><a class="btn" href="#/neu">Karten erstellen</a></div>`;
      return;
    }
    let i = 0, correct = 0, pts = 0;
    const wrong = [];
    function render() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      window.chatContext = `Ich mache gerade ein Quiz. Frage: ${q.q}\nOptionen: ${q.options.join(" | ")}`;
      app().innerHTML = `
        <div class="row between"><a href="#/" class="small">← Abbrechen</a><span class="small muted">🎯 Quiz · ${esc(scopeName(scope))}</span></div>
        <div class="progress" style="margin-top:10px"><div style="width:${i / qs.length * 100}%"></div></div>
        <div class="row between small muted"><span>Frage ${i + 1} / ${qs.length}</span><span>✅ ${correct} · ⭐ ${pts}</span></div>
        <div class="card" style="margin-top:10px">
          <h2>${esc(q.q)}</h2>
          <div class="options">${q.options.map((o, k) => `<button class="option" data-k="${k}">${String.fromCharCode(65 + k)}) ${esc(o)}</button>`).join("")}</div>
          <div id="after"></div>
        </div>`;
      $$(".option").forEach(b => b.addEventListener("click", e => {
        const k = Number(b.dataset.k);
        const ok = k === q.correct;
        $$(".option").forEach((x, j) => { x.disabled = true; if (j === q.correct) x.classList.add("correct"); });
        if (!ok) { b.classList.add("wrong"); wrong.push(q); }
        else { correct++; pts += 15; addPoints(15, e); }
        todayLog().quizTotal++; if (ok) todayLog().quizCorrect++;
        save();
        $("#after").innerHTML = `
          <div class="explain">${ok ? "✅ <b>Richtig!</b>" : `❌ <b>Leider falsch.</b> Richtig ist: ${esc(q.options[q.correct])}`}${q.explain ? `<br><span class="small">${esc(q.explain)}</span>` : ""}</div>
          <div class="row" style="margin-top:12px">
            <button class="btn" id="nextQ">${i === qs.length - 1 ? "Ergebnis ansehen" : "Nächste Frage →"}</button>
            ${!ok ? `<button class="btn-ghost small" id="why">💬 Warum? Claude erklärt</button>` : ""}
          </div>`;
        $("#nextQ").addEventListener("click", () => { i++; render(); });
        $("#why")?.addEventListener("click", () => openChat(`Ich hatte im Quiz die Frage "${q.q}" falsch. Ich habe "${q.options[k]}" gewählt, richtig ist "${q.options[q.correct]}". Erklär mir kurz, warum, und wie ich mir das merken kann.`));
      }));
    }
    function finish() {
      window.chatContext = null;
      const perfect = correct === qs.length;
      if (perfect && qs.length >= 3) { addPoints(30); unlock("perfect_quiz"); }
      checkAchievements();
      const pct = Math.round(correct / qs.length * 100);
      app().innerHTML = `
        <div class="card center">
          <div style="font-size:3rem">${perfect ? "🎯" : pct >= 60 ? "👏" : "📖"}</div>
          <h1>${correct} von ${qs.length} richtig</h1>
          <div class="score" style="--p:${pct};--ring:${pct >= 80 ? "var(--good)" : pct >= 50 ? "var(--warn)" : "var(--bad)"}"><div>${pct}%</div></div>
          <p class="muted">⭐ ${pts + (perfect && qs.length >= 3 ? 30 : 0)} Punkte${perfect && qs.length >= 3 ? " (inkl. 30 Perfekt-Bonus)" : ""}</p>
        </div>
        ${wrong.length ? `<div class="card"><h3>Das solltest du nochmal anschauen</h3><ul class="feedback">${wrong.map(q => `<li class="warn"><b>${esc(q.q)}</b><br>${esc(q.options[q.correct])}</li>`).join("")}</ul></div>` : ""}
        <div class="row">
          <button class="btn" id="again">🔁 Neues Quiz</button>
          <a class="btn secondary" href="#/">Zur Startseite</a>
        </div>`;
      if (pct >= 80) confetti();
      $("#again").addEventListener("click", () => runQuiz(buildQuiz(scope), scope));
    }
    render();
  }

  function claudeQuiz(cards) {
    const sample = shuffle(cards).slice(0, 25).map(c => `- ${c.q} → ${c.a}`).join("\n");
    openChat(`Frag mich bitte ab! Stell mir nacheinander 5 offene Verständnisfragen (eine nach der anderen, warte jeweils auf meine Antwort und gib mir dann Feedback). Grundlage sind diese Karteikarten:\n${sample || "(noch keine Karten – stell mir allgemeine Fragen zum Lernen)"}`);
  }

  // =========================================================
  //  Neu: Karten erstellen (mit Claude oder manuell)
  // =========================================================
  function folderSelect(preselect) {
    const folders = getFolders();
    return `<label class="field"><span>Ordner (Fach)</span>
      <select data-folder>
        ${folders.map(f => `<option value="${esc(f.id)}" ${f.id === preselect ? "selected" : ""}>${esc(f.emoji || "📁")} ${esc(f.name)}</option>`).join("")}
        <option value="__new" ${!folders.length || !preselect ? "selected" : ""}>➕ Neuer Ordner…</option>
      </select></label>
      <div class="grid grid-3 newFolder" style="grid-template-columns:70px 1fr 70px">
        <label class="field"><span>Emoji</span><input type="text" data-nf-emoji value="📘" maxlength="4"></label>
        <label class="field"><span>Name des Ordners</span><input type="text" data-nf-name placeholder="z. B. Anatomie"></label>
        <label class="field"><span>Farbe</span><input type="color" data-nf-color value="#6d4dff" style="width:100%;height:44px;border:0;background:none"></label>
      </div>`;
  }
  function bindFolderSelect(root) {
    const sel = $("[data-folder]", root), nf = $(".newFolder", root);
    const upd = () => nf.classList.toggle("hidden", sel.value !== "__new");
    sel.addEventListener("change", upd); upd();
  }
  function resolveFolder(root) {
    const sel = $("[data-folder]", root).value;
    if (sel !== "__new") {
      let uf = state.userFolders.find(x => x.id === sel);
      if (!uf) {
        const bf = getFolders().find(x => x.id === sel);
        uf = { id: sel, name: bf.name, emoji: bf.emoji, color: bf.color, decks: [] };
        state.userFolders.push(uf);
      }
      return uf;
    }
    const name = $("[data-nf-name]", root).value.trim();
    if (!name) throw new Error("Bitte gib dem neuen Ordner einen Namen.");
    const uf = { id: "f-" + uid(), name, emoji: $("[data-nf-emoji]", root).value.trim() || "📁", color: $("[data-nf-color]", root).value, decks: [] };
    state.userFolders.push(uf);
    return uf;
  }
  function saveDeck(root, name, cards, quiz, description) {
    const f = resolveFolder(root);
    const deck = { id: "d-" + uid(), name: name || "Neuer Stapel", description: description || "", cards: cards.map(c => ({ id: uid(), q: c.q, a: c.a, hint: c.hint || "", ...(c.important ? { important: true } : {}) })), quiz: quiz || [] };
    f.decks.push(deck);
    save();
    unlock("creator");
    toast(`✅ ${cards.length} Karten in „${f.name}“ gespeichert`);
    location.hash = "#/ordner/" + encodeURIComponent(f.id);
  }

  function viewNew(preFolder) {
    const hasKey = !!state.settings.apiKey;
    app().innerHTML = `
      <h1>➕ Neue Karteikarten</h1>
      <div class="card" id="aiBox">
        <h2>✨ Mit Claude aus Lernzettel / Folien</h2>
        <p class="muted small">Lade PDFs, Fotos von Lernzetteln oder Textdateien hoch – oder füg den Text ein. Claude baut daraus Karteikarten und Quizfragen.</p>
        ${hasKey ? "" : `<div class="explain small" style="margin-bottom:12px">🔑 Dafür brauchst du einen Claude-API-Key → <a href="#/einstellungen">Einstellungen</a>.<br>Alternativ: Schick die Folien einfach Claude im Chat (Claude Code) – dann werden sie fest in die Website eingebaut.</div>`}
        ${folderSelect(preFolder)}
        <label class="field"><span>Name des Stapels (Thema / Vorlesung)</span><input type="text" id="aiDeck" placeholder="z. B. VL 3 – Zellbiologie"></label>
        <div class="drop" id="drop"><div style="font-size:2rem">📄</div><b>Dateien hierher ziehen</b> oder tippen zum Auswählen<div class="small muted">PDF, JPG/PNG, TXT, MD</div>
          <input type="file" id="files" multiple accept=".pdf,image/*,.txt,.md,.csv" class="hidden"></div>
        <div class="file-list" id="fileList"></div>
        <label class="field" style="margin-top:12px"><span>…oder Text einfügen</span><textarea id="aiText" rows="5" placeholder="Lernzettel hier reinkopieren"></textarea></label>
        <label class="field"><span>Wie viele Karten ungefähr?</span>
          <select id="aiCount"><option>10</option><option selected>20</option><option>30</option><option>50</option></select></label>
        <button class="btn" id="aiGo" ${hasKey ? "" : "disabled"}>✨ Karten erstellen lassen</button>
        <div id="aiResult"></div>
      </div>

      <div class="card" id="manBox">
        <h2>✍️ Selbst schreiben</h2>
        ${folderSelect(preFolder)}
        <label class="field"><span>Name des Stapels</span><input type="text" id="manDeck" placeholder="z. B. Vokabeln Woche 2"></label>
        <div id="rows"></div>
        <div class="row"><button class="btn secondary small" id="addRow">+ Karte</button></div>
        <details style="margin-top:14px"><summary class="small"><b>Schnell-Import</b> (eine Karte pro Zeile: <code>Frage ; Antwort</code>)</summary>
          <textarea id="bulk" rows="5" placeholder="Was ist ATP? ; Der Energieträger der Zelle"></textarea>
          <button class="btn secondary small" id="bulkGo" style="margin-top:8px">Zeilen übernehmen</button>
        </details>
        <button class="btn" id="manSave" style="margin-top:14px">💾 Stapel speichern</button>
      </div>`;

    // KI-Bereich
    const aiBox = $("#aiBox"); bindFolderSelect(aiBox);
    let files = [];
    const drop = $("#drop"), input = $("#files");
    const showFiles = () => { $("#fileList").innerHTML = files.map((f, i) => `📎 ${esc(f.name)} <button class="btn-ghost small" data-rm="${i}">✕</button>`).join("<br>"); $$("[data-rm]").forEach(b => b.addEventListener("click", () => { files.splice(Number(b.dataset.rm), 1); showFiles(); })); };
    drop.addEventListener("click", () => input.click());
    input.addEventListener("change", () => { files.push(...input.files); input.value = ""; showFiles(); });
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
    drop.addEventListener("dragleave", () => drop.classList.remove("over"));
    drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("over"); files.push(...e.dataTransfer.files); showFiles(); });

    $("#aiGo").addEventListener("click", async () => {
      const text = $("#aiText").value;
      if (!files.length && !text.trim()) { toast("Bitte Datei hochladen oder Text einfügen"); return; }
      const btn = $("#aiGo"); btn.disabled = true; btn.textContent = "⏳ Claude liest deine Unterlagen…";
      $("#aiResult").innerHTML = "";
      try {
        const res = await Claude.generateCards({ apiKey: state.settings.apiKey, model: state.settings.model, text, files, topic: $("#aiDeck").value.trim(), count: Number($("#aiCount").value) });
        showPreview(res);
      } catch (err) {
        $("#aiResult").innerHTML = `<div class="explain" style="margin-top:12px">⚠️ ${esc(err.message)}</div>`;
      } finally { btn.disabled = false; btn.textContent = "✨ Karten erstellen lassen"; }
    });

    function showPreview(res) {
      let cards = res.cards || [];
      const quiz = (res.quiz || []).filter(q => Array.isArray(q.options) && q.options.length >= 2 && q.correct >= 0 && q.correct < q.options.length);
      if (!$("#aiDeck").value.trim() && res.deckName) $("#aiDeck").value = res.deckName;
      const draw = () => {
        $("#aiResult").innerHTML = `<h3 style="margin-top:18px">Vorschau: ${cards.length} Karten, ${quiz.length} Quizfragen</h3>
          <p class="small muted">Unpassende Karten mit ✕ entfernen, dann speichern.</p>
          <div style="max-height:420px;overflow:auto">${cards.map((c, i) => `<div class="explain" style="margin-top:8px"><div class="row between"><b>${esc(c.q)}</b><button class="btn-ghost small" data-x="${i}">✕</button></div>${esc(c.a)}</div>`).join("")}</div>
          <button class="btn good" id="aiSave" style="margin-top:12px">💾 ${cards.length} Karten speichern</button>`;
        $$("[data-x]").forEach(b => b.addEventListener("click", () => { cards.splice(Number(b.dataset.x), 1); draw(); }));
        $("#aiSave").addEventListener("click", () => {
          try { saveDeck(aiBox, $("#aiDeck").value.trim() || res.deckName, cards, quiz, "Von Claude erstellt am " + fmtDay(dayKey())); }
          catch (err) { toast(err.message); }
        });
      };
      draw();
    }

    // Manuell
    const manBox = $("#manBox"); bindFolderSelect(manBox);
    const rows = $("#rows");
    const addRow = (q = "", a = "") => {
      const div = document.createElement("div"); div.className = "card-edit";
      div.innerHTML = `<input type="text" placeholder="Frage" value="${esc(q)}" data-q><input type="text" placeholder="Antwort" value="${esc(a)}" data-a><button class="btn-ghost" title="Entfernen">✕</button>`;
      $("button", div).addEventListener("click", () => div.remove());
      rows.appendChild(div);
    };
    addRow(); addRow(); addRow();
    $("#addRow").addEventListener("click", () => addRow());
    $("#bulkGo").addEventListener("click", () => {
      const lines = $("#bulk").value.split("\n").map(l => l.split(/\s*[;\t]\s*/)).filter(p => p.length >= 2 && p[0].trim());
      $$(".card-edit", rows).forEach(r => { if (!$("[data-q]", r).value && !$("[data-a]", r).value) r.remove(); });
      lines.forEach(p => addRow(p[0].trim(), p.slice(1).join("; ").trim()));
      $("#bulk").value = ""; toast(`${lines.length} Karten übernommen`);
    });
    $("#manSave").addEventListener("click", () => {
      const cards = $$(".card-edit", rows).map(r => ({ q: $("[data-q]", r).value.trim(), a: $("[data-a]", r).value.trim() })).filter(c => c.q && c.a);
      if (!cards.length) { toast("Mindestens eine Karte mit Frage und Antwort eintragen"); return; }
      try { saveDeck(manBox, $("#manDeck").value.trim(), cards, []); } catch (err) { toast(err.message); }
    });
  }

  // =========================================================
  //  Verlauf
  // =========================================================
  function viewHistory() {
    const days = Array.from({ length: 14 }, (_, i) => addDays(dayKey(), -i));
    const li = levelInfo();
    const totalReviewed = Object.values(state.log).reduce((t, l) => t + (l.reviewed || 0), 0);
    const totalMin = Object.values(state.log).reduce((t, l) => t + (l.minutes || 0), 0);
    const cis = Object.values(state.checkins);
    const avg = (f) => cis.length ? cis.reduce((t, c) => t + (Number(c[f]) || 0), 0) / cis.length : 0;
    app().innerHTML = `
      <h1>📈 Verlauf</h1>
      <div class="grid grid-4">
        <div class="stat"><div class="label">Level</div><div class="value">${li.level}</div><div class="sub">${esc(li.title)}</div></div>
        <div class="stat"><div class="label">Punkte gesamt</div><div class="value">⭐ ${state.points}</div></div>
        <div class="stat"><div class="label">Karten gelernt</div><div class="value">${totalReviewed}</div><div class="sub">${totalMin} Min Lernzeit</div></div>
        <div class="stat"><div class="label">Ø Schlaf</div><div class="value">${fmtNum(avg("sleepHours"))} h</div><div class="sub">Ø ${fmtNum(avg("water"), 2)} L Wasser</div></div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Letzte 14 Tage</h2>
        <div class="table-scroll"><table>
          <thead><tr><th>Tag</th><th>Check</th><th>Schlaf</th><th>Training</th><th>Wasser</th><th>Essen</th><th>Stimmung</th><th>Karten</th><th>⭐</th></tr></thead>
          <tbody>${days.map(k => {
            const c = state.checkins[k], l = state.log[k];
            if (!c && !l && !foodLog(k).length) return `<tr class="muted"><td>${fmtDay(k)}</td><td colspan="8">–</td></tr>`;
            const ev = c ? evaluate(c) : null;
            return `<tr><td>${fmtDay(k)}</td>
              <td>${ev ? `<b style="color:${ev.score >= 75 ? "var(--good)" : ev.score >= 50 ? "var(--warn)" : "var(--bad)"}">${ev.score}</b>` : "–"}</td>
              <td>${c ? fmtNum(c.sleepHours) + " h · " + SLEEP_RANGES[c.sleepQuality] : "–"}</td>
              <td>${c ? (c.trainingType === "none" ? "–" : c.trainingMin + " Min") : "–"}</td>
              <td>${c ? fmtNum(c.water, 2) + " L" : "–"}</td>
              <td>${foodTotal(k) ? foodTotal(k) + " kcal" : "–"}</td>
              <td>${c ? ["", "😞", "🙁", "😐", "🙂", "😄"][c.mood] : "–"}</td>
              <td>${l ? l.reviewed : 0}</td><td>${l ? l.points : 0}</td></tr>`;
          }).join("")}</tbody>
        </table></div>
      </div>
      <div class="card">
        <h2>🏅 Erfolge (${Object.keys(state.achievements).length}/${ACHIEVEMENTS.length})</h2>
        <div class="achievements">${ACHIEVEMENTS.map(a => `<div class="ach ${state.achievements[a.id] ? "on" : ""}"><div class="e">${a.e}</div><div class="n">${esc(a.n)}</div><div class="d">${esc(a.d)}</div></div>`).join("")}</div>
      </div>`;
  }

  // =========================================================
  //  Einstellungen
  // =========================================================
  function viewSettings() {
    const s = state.settings;
    app().innerHTML = `
      <h1>⚙️ Einstellungen</h1>
      <div class="card">
        <h2>🎨 Design</h2>
        <p class="small muted" style="margin:0">Such dir deinen Look aus – er wird sofort übernommen. Eine App, die dir gefällt, öffnest du einfach lieber.</p>
        <div class="design-grid" id="designGrid">${DESIGNS.map(d => `<button type="button" class="design-tile ${d.id === designOf().id ? "active" : ""}" data-dsg="${d.id}" aria-pressed="${d.id === designOf().id}">
            <span class="dt-prev" style="background:${d.pv[0]}"><span class="dt-card" style="background:${d.pv[1]};${d.pv[4] || ""}"><i style="background:${d.pv[3]}"></i><i style="background:${d.pv[3]};opacity:.35;width:58%"></i><b style="background:${d.pv[2]};${d.pv[5] || ""}"></b></span></span>
            <span class="dt-name" style="font-family:'${d.ff}',var(--font)">${esc(d.name)}${d.mode === "dark" ? " <small>immer dunkel</small>" : d.mode === "light" ? " <small>immer hell</small>" : ""}</span>
            <span class="dt-desc">${esc(d.desc)}</span>
          </button>`).join("")}</div>
        <label class="field" style="margin:18px 0 0"><span>Hell oder dunkel</span><select id="sTheme">
          <option value="auto" ${s.theme === "auto" ? "selected" : ""}>Automatisch (wie dein iPhone/iPad)</option>
          <option value="light" ${s.theme === "light" ? "selected" : ""}>Immer hell</option>
          <option value="dark" ${s.theme === "dark" ? "selected" : ""}>Immer dunkel</option></select></label>
        <p class="small muted" id="themeNote" style="margin:8px 0 0"></p>
      </div>
      <div class="card">
        <label class="field"><span>Dein Name</span><input type="text" id="sName" value="${esc(state.profile.name)}"></label>
        <div class="grid grid-2">
          <label class="field"><span>Karten pro Session</span><input type="number" id="sSize" min="5" max="100" value="${s.sessionSize}"></label>
          <label class="field"><span>Wasserziel (L)</span><input type="number" id="sWater" min="0.5" max="6" step="0.25" value="${s.waterGoal}"></label>
          <label class="field"><span>Schlafziel (h)</span><input type="number" id="sSleep" min="4" max="12" step="0.5" value="${s.sleepGoal}"></label>
          <label class="field"><span>Kalorienziel (kcal)</span><input type="number" id="sKcal" min="1000" max="6000" step="50" value="${s.kcalGoal || 2500}"></label>
        </div>
      </div>
      <div class="card">
        <h2>🤖 Claude-Verbindung</h2>
        <p class="small muted">Damit du auf der Website jederzeit mit Claude chatten und Karten aus Folien erstellen kannst, brauchst du einen API-Key von <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a>. Der Key bleibt nur hier in deinem Browser gespeichert. Die Nutzung kostet ein paar Cent pro Anfrage.</p>
        <label class="field"><span>API-Key</span><input type="password" id="sKey" value="${esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off"></label>
        <label class="field"><span>Modell</span><select id="sModel">
          <option value="claude-opus-5-5" ${s.model === "claude-opus-5-5" ? "selected" : ""}>Claude Opus 5.5 – am klügsten (Standard)</option>
          <option value="claude-sonnet-5-5" ${s.model === "claude-sonnet-5-5" ? "selected" : ""}>Claude Sonnet 5.5 – schnell & günstiger</option>
          <option value="claude-haiku-5-5" ${s.model === "claude-haiku-5-5" ? "selected" : ""}>Claude Haiku 5.5 – am günstigsten</option></select></label>
        <button class="btn secondary small" id="testKey">Verbindung testen</button>
      </div>
      <button class="btn block" id="sSave">💾 Speichern</button>
      ${window.Folien ? Folien.settingsCard() : ""}
      <div class="card" style="margin-top:16px">
        <h2>💾 Backup</h2>
        <p class="small muted">Alles (Check-ins, Fortschritt, eigene Karten) wird in diesem Browser gespeichert. Mach ab und zu ein Backup – oder um es auf ein anderes Gerät zu übertragen.</p>
        <div class="row">
          <button class="btn secondary small" id="exp">⬇️ Backup herunterladen</button>
          <button class="btn secondary small" id="imp">⬆️ Backup laden</button>
          <input type="file" id="impFile" accept=".json" class="hidden">
          <button class="btn-ghost small" id="reset" style="color:var(--bad)">Alles zurücksetzen</button>
        </div>
      </div>`;
    if (window.Folien) Folien.fillSettings($("#folCard"), { toast });
    const collect = () => {
      state.profile.name = $("#sName").value.trim() || "Julian";
      s.sessionSize = clamp(Number($("#sSize").value) || 20, 5, 100);
      s.waterGoal = clamp(Number($("#sWater").value) || 2.5, 0.5, 6);
      s.sleepGoal = clamp(Number($("#sSleep").value) || 8, 4, 12);
      s.theme = $("#sTheme").value;
      s.kcalGoal = clamp(Number($("#sKcal").value) || 2500, 1000, 6000);
      s.apiKey = $("#sKey").value.trim();
      s.model = $("#sModel").value;
    };
    $("#sSave").addEventListener("click", () => { collect(); save(); applyTheme(); renderTopStats(); toast("✅ Gespeichert"); });
    DESIGNS.forEach(d => loadFont(d.font));
    const themeNote = () => { const d = designOf(); $("#themeNote").textContent = d.mode ? `„${d.name}“ ist immer ${d.mode === "dark" ? "dunkel" : "hell"} – diese Einstellung gilt für die anderen Designs.` : ""; };
    themeNote();
    $$("#designGrid [data-dsg]").forEach(b => b.addEventListener("click", () => {
      s.design = b.dataset.dsg; save(); applyTheme();
      $$("#designGrid [data-dsg]").forEach(x => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      themeNote();
      toast(`🎨 Design „${designOf().name}“ aktiv`);
    }));
    $("#sTheme").addEventListener("change", () => { s.theme = $("#sTheme").value; save(); applyTheme(); });
    $("#testKey").addEventListener("click", async (e) => {
      collect(); save();
      const b = e.currentTarget; b.disabled = true; b.textContent = "Teste…";
      try { const r = await Claude.send({ apiKey: s.apiKey, model: s.model, maxTokens: 200, messages: [{ role: "user", content: "Sag in einem kurzen Satz Hallo zu Julian." }] }); toast("✅ " + r.text, 4000); }
      catch (err) { toast("⚠️ " + err.message, 5000); }
      finally { b.disabled = false; b.textContent = "Verbindung testen"; }
    });
    $("#exp").addEventListener("click", () => {
      const copy = { ...state, settings: { ...state.settings, apiKey: "" } };
      const blob = new Blob([JSON.stringify(copy, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `julian-lernen-backup-${dayKey()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $("#imp").addEventListener("click", () => $("#impFile").click());
    $("#impFile").addEventListener("change", async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data || typeof data !== "object" || !("checkins" in data)) throw new Error();
        const key = state.settings.apiKey;
        state = { ...structuredClone(DEFAULT_STATE), ...data, settings: { ...DEFAULT_STATE.settings, ...data.settings, apiKey: data.settings?.apiKey || key } };
        save(); toast("✅ Backup geladen"); route();
      } catch { toast("⚠️ Datei ist kein gültiges Backup"); }
    });
    $("#reset").addEventListener("click", () => {
      if (!confirm("Wirklich ALLES löschen (Check-ins, Punkte, Fortschritt, eigene Karten)?")) return;
      state = structuredClone(DEFAULT_STATE); save(); location.hash = "#/checkin"; route();
    });
  }

  // =========================================================
  //  Claude-Chat (immer verfügbar)
  // =========================================================
  const chat = $("#chat"), chatBody = $("#chatBody");
  let chatBusy = false;

  function systemPrompt() {
    const c = state.checkins[dayKey()];
    const li = levelInfo();
    let s = `Du bist Claude, der persönliche Lern-Coach von ${state.profile.name}, der studiert. ` +
      `Du hilfst beim Verstehen von Studieninhalten, fragst ab, erklärst mit Beispielen und Eselsbrücken und motivierst. ` +
      `Antworte auf Deutsch, locker und freundlich, eher kurz (außer es wird eine ausführliche Erklärung gewünscht). ` +
      `Wenn du abfragst, stell immer nur eine Frage auf einmal und warte auf die Antwort. ` +
      `Frag prüfungsnah ab wie in einer DHBW-Klausur (nennen, erläutern, abgrenzen, berechnen, auf einen Fall anwenden) – keine Zitate, Autorennamen, Jahreszahlen oder Zahlen-Trivia, außer der Stoff ist ausdrücklich als klausurrelevant markiert. ` +
      `Lernprinzip: ${state.profile.name} soll selbst denken – gib lieber einen Denkanstoß oder stell eine Rückfrage, bevor du die komplette Lösung verrätst, außer er bittet ausdrücklich um eine Erklärung. Feedback ehrlich und konkret, ohne Floskeln.\n\n` +
      `Heute ist ${new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}. ` +
      `Stand: Level ${li.level} (${li.title}), ${state.points} Punkte, Streak ${streak()} Tage.`;
    if (c) {
      const ev = evaluate(c);
      s += `\n\nTages-Check-in von heute (Score ${ev.score}/100): Schlaf ${c.sleepHours} h (Schlafqualität ${SLEEP_RANGES[c.sleepQuality]}), ` +
        `Training: ${c.trainingType === "none" ? "keins" : c.trainingMin + " Min " + trainingLabel(c.trainingType) + " (" + c.trainingIntensity + ")"}, ` +
        `Essen heute: ${foodLog().map(e => e.name + " (" + e.kcal + " kcal)").join(", ") || "noch nichts eingetragen"} – insgesamt ${foodTotal()} von ${state.settings.kcalGoal} kcal Ziel, ` +
        `Wasser ${c.water} L von ${state.settings.waterGoal} L Ziel, Stimmung ${c.mood}/5, Energie ${c.energy}/5, Stress ${c.stress}/5` +
        (c.goal ? `, Tagesziel: "${c.goal}"` : "") + `. Berücksichtige das, wenn es passt (z. B. bei wenig Schlaf kürzere Einheiten vorschlagen), aber erwähne es nicht ständig.`;
    }
    const folders = getFolders();
    const exams = folders.filter(f => f.examDate && daysUntil(f.examDate) >= 0);
    if (exams.length) s += `\n\nAnstehende Prüfungen: ${exams.map(f => f.name + " am " + new Date(f.examDate + "T12:00:00").toLocaleDateString("de-DE") + " (noch " + daysUntil(f.examDate) + " Tage)").join("; ")}.`;
    if (folders.length) s += `\n\nVorhandene Lernordner: ${folders.map(f => f.name + " (" + f.decks.map(d => d.name).join(", ") + ")").join("; ")}.`;
    return s;
  }

  function renderChat() {
    if (!state.chat.length) {
      chatBody.innerHTML = `<div class="msg system">Hi ${esc(state.profile.name)}! 👋 Ich bin immer für dich da – frag mich zu deinem Stoff, lass dich abfragen oder erzähl mir, wie's läuft.
${state.settings.apiKey ? "" : "\n🔑 Hinterlege zuerst deinen API-Key unter ⚙️ Mehr."}</div>`;
    } else {
      chatBody.innerHTML = state.chat.map(m => `<div class="msg ${m.role === "divider" ? "divider" : m.role}">${m.img ? `<img class="msg-img" src="${m.img}" alt="Deine Handschrift">` : m.hadImg ? `<span class="msg-imgnote">✍️ Handschrift</span>` : ""}${esc(m.content)}</div>`).join("");
    }
    if (chatBusy) chatBody.insertAdjacentHTML("beforeend", `<div class="msg assistant typing">Claude denkt nach</div>`);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function toggleChat(open) {
    const o = open ?? !chat.classList.contains("open");
    chat.classList.toggle("open", o); chat.setAttribute("aria-hidden", String(!o));
    $("#chatFab").classList.toggle("hidden", o);
    if (o) { renderChat(); setTimeout(() => $("#chatText").focus(), 50); }
  }

  async function sendChat(text, img) {
    text = text.trim(); if (!text || chatBusy) return;
    if (!state.settings.apiKey) { toast("🔑 Bitte zuerst API-Key in den Einstellungen eintragen"); location.hash = "#/einstellungen"; return; }
    if (img) state.chat.forEach(m => { if (m.img) { delete m.img; m.hadImg = true; } });
    state.chat.push(img ? { role: "user", content: text, img } : { role: "user", content: text });
    chatBusy = true; renderChat();
    try {
      let sys = systemPrompt();
      let pool = state.chat;
      if (chatMode) {
        sys += `\n\n${chatMode.system}`;
        const i = state.chat.findIndex(m => m.id === chatMode.id);
        if (i >= 0) pool = state.chat.slice(i + 1);
      } else if (window.chatContext) sys += `\n\nAktueller Kontext auf der Website:\n${window.chatContext}`;
      const history = pool.filter(m => m.role === "user" || m.role === "assistant").slice(-30);
      while (history.length && history[0].role !== "user") history.shift();
      const { text: reply } = await Claude.send({ apiKey: state.settings.apiKey, model: state.settings.model, system: sys, messages: history.map(m => ({ role: m.role, content: m.img ? [{ type: "image", source: { type: "base64", media_type: m.img.slice(5, m.img.indexOf(";")), data: m.img.slice(m.img.indexOf(",") + 1) } }, { type: "text", text: m.content }] : m.content })) });
      state.chat.push({ role: "assistant", content: reply || "(keine Antwort)" });
    } catch (err) {
      state.chat.pop();
      chatBody.insertAdjacentHTML("beforeend", `<div class="msg system">⚠️ ${esc(err.message)}</div>`);
      $("#chatText").value = text;
      chatBusy = false; save();
      return;
    }
    chatBusy = false;
    state.chat = state.chat.slice(-60);
    save(); renderChat();
  }

  function openChat(prefill) {
    toggleChat(true);
    if (prefill) sendChat(prefill);
  }

  $("#chatFab").addEventListener("click", () => toggleChat(true));
  $("#chatClose").addEventListener("click", () => toggleChat(false));
  $("#chatClear").addEventListener("click", () => { if (confirm("Chatverlauf leeren?")) { state.chat = []; endMethodChat(); save(); renderChat(); } });
  $("#chatForm").addEventListener("submit", e => { e.preventDefault(); const t = $("#chatText"); const v = t.value; t.value = ""; t.style.height = ""; sendChat(v); });
  $("#chatText").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#chatForm").requestSubmit(); } });
  $("#chatText").addEventListener("input", e => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px"; });

  // ---------- Start ----------
  $("#foodBtn").addEventListener("click", openFoodSheet);
  applyTheme();
  renderTopStats();
  window.addEventListener("hashchange", route);
  route();
})();
