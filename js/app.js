/* ==========================================================
   1 Minute Mysteries — game app
   ========================================================== */
(() => {
  "use strict";

  const LIMIT = 60; // seconds per case
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  /* ---------------- Icons ---------------- */
  const I = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>',
    message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    logic: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.4 8.2l3.6 7.6M16.6 8.2 13 15.8M8.5 6h7"/>',
    heist: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M12 21 8.5 9 10 3M12 21l3.5-12L14 3"/>',
    scene: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    fire: '<path d="M12 2c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 0-6 1-9z"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    star: '<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6l-5.4 2.9 1.2-6-4.5-4.2 6.1-.7z"/>',
    crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    inf: '<path d="M7 8.5c-2 0-3.5 1.6-3.5 3.5s1.5 3.5 3.5 3.5c3.5 0 6.5-7 10-7 2 0 3.5 1.6 3.5 3.5s-1.5 3.5-3.5 3.5c-3.5 0-6.5-7-10-7z"/>',
    gamepad: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="17.5" cy="13.8" r="1" fill="currentColor"/>',
    egg: '<path d="M12 3c-4 0-7 6-7 10a7 7 0 0 0 14 0c0-4-3-10-7-10z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/>',
  };
  const svg = (name, extra = "") => `<svg viewBox="0 0 24 24" ${extra}>${I[name] || ""}</svg>`;
  const FLAME = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 0-6 1-9z"/></svg>';
  const GOLD_DEF = '<defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d78c"/><stop offset="1" stop-color="#b8892f"/></linearGradient></defs>';
  const LOGO = `<svg viewBox="0 0 48 48">${GOLD_DEF}<circle cx="20" cy="20" r="13" fill="none" stroke="url(#gg)" stroke-width="3.5"/><path d="M29.5 29.5 41 41" stroke="url(#gg)" stroke-width="5.5" stroke-linecap="round"/><path d="M20 12.5V20l5 3" fill="none" stroke="#f3ecdf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const emblem = (tier) => {
    const bars = Array.from({ length: Math.min(3, tier % 4) }, (_, i) => `<path d="M17 ${36 + i * 0} h14" />`).join("");
    const chevrons = Array.from({ length: Math.min(tier, 7) }, (_, i) => `<circle cx="${24 - (Math.min(tier, 7) - 1) * 2.6 + i * 5.2}" cy="38" r="1.6" fill="url(#gg)"/>`).join("");
    void bars;
    return `<svg viewBox="0 0 48 48">${GOLD_DEF}<path d="M24 4 40 10v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" fill="none" stroke="url(#gg)" stroke-width="2.5" stroke-linejoin="round"/><path d="m24 13 2.9 6 6.6.8-4.9 4.5 1.3 6.5L24 27.6l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" fill="url(#gg)"/>${chevrons}</svg>`;
  };

  /* ---------------- Content ---------------- */
  const CATS = {
    alibi:   { name: "Broken Alibis",   sub: "Stories that crack",    color: "#e0b453", icon: "clock" },
    science: { name: "Science Slips",   sub: "Physics doesn’t lie",    color: "#5ec8e5", icon: "flask" },
    message: { name: "Dying Messages",  sub: "Codes & last words",    color: "#c08cff", icon: "message" },
    logic:   { name: "Pure Deduction",  sub: "Who’s telling the truth", color: "#6fdc9c", icon: "logic" },
    heist:   { name: "Heists & Frauds", sub: "Follow the money",      color: "#ff9f5a", icon: "heist" },
    scene:   { name: "Crime Scenes",    sub: "Spot the detail",       color: "#ff6b7a", icon: "scene" },
  };
  const CAT_KEYS = Object.keys(CATS);
  const DIFF = { 1: "Easy", 2: "Medium", 3: "Hard" };

  const seen = new Set();
  const RAW = (window.CASES || []).filter((c) => {
    const ok = c && c.id && !seen.has(c.id) && CATS[c.category] && Array.isArray(c.options) && c.options.length === 4 && c.story && c.solution;
    if (ok) seen.add(c.id);
    return ok;
  });

  function buildOrder(list) {
    const byDiff = (a, b) => (a.difficulty - b.difficulty) || a.id.localeCompare(b.id);
    const founders = list.filter((c) => c.id[0] === "f").sort(byDiff);
    const rest = list.filter((c) => c.id[0] !== "f");
    const buckets = CAT_KEYS.map((k) => rest.filter((c) => c.category === k).sort(byDiff));
    const out = [...founders];
    for (let i = 0, more = true; more; i++) {
      more = false;
      for (const b of buckets) if (b[i]) { out.push(b[i]); more = true; }
    }
    return out;
  }
  const CASES = buildOrder(RAW);
  const BY_ID = Object.fromEntries(CASES.map((c, i) => [c.id, Object.assign(c, { no: i + 1 })]));
  const N = CASES.length;
  const caseNo = (c) => "#" + String(c.no).padStart(3, "0");

  /* ---------------- Save data ---------------- */
  const KEY = "mm.save.v1";
  const DEFAULT = () => ({
    xp: 0, solved: {}, failed: {}, wins: 0, attempts: 0, totalTime: 0,
    run: 0, bestRun: 0, noClue: 0, hardSolved: 0,
    days: { count: 0, last: null, best: 0 }, dailyDone: {}, ach: {}, games: {},
    recent: [], levels: {},
    settings: { sound: true, haptics: true, relaxed: false, typed: true }, seen: {},
    onboarded: false,
  });
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw) return DEFAULT();
      const d = DEFAULT();
      return Object.assign(d, raw, {
        settings: Object.assign(d.settings, raw.settings),
        days: Object.assign(d.days, raw.days),
        recent: Array.isArray(raw.recent) ? raw.recent : [],
        levels: raw.levels && typeof raw.levels === "object" ? raw.levels : {},
      });
    } catch (e) { return DEFAULT(); }
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } };
  SFX.enabled = S.settings.sound;

  /* ---------------- Dates & daily ---------------- */
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const dayNum = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  function dailyCase() {
    const sorted = [...CASES].sort((a, b) => a.id.localeCompare(b.id));
    return sorted[((dayNum() * 61) % sorted.length + sorted.length) % sorted.length];
  }
  function untilMidnight() {
    const now = new Date();
    const m = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(0, Math.round((m - now) / 60000));
    return `${Math.floor(mins / 60)}h ${pad(mins % 60)}m`;
  }
  function dayStreak() {
    const l = S.days.last;
    return l === dayKey() || l === yesterdayKey() ? S.days.count : 0;
  }
  function recordDay() {
    const t = dayKey();
    if (S.days.last === t) return;
    S.days.count = S.days.last === yesterdayKey() ? S.days.count + 1 : 1;
    S.days.last = t;
    S.days.best = Math.max(S.days.best, S.days.count);
  }

  /* ---------------- Ranks ---------------- */
  const RANKS = [
    ["Rookie", 0], ["Constable", 400], ["Sergeant", 1200], ["Inspector", 2800],
    ["Detective", 5200], ["Chief Detective", 9000], ["Mastermind", 14000], ["Legend", 20000], ["Grandmaster", 28000], ["Myth", 38000],
  ];
  function rankOf(xp) {
    let i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1][1]) i++;
    const cur = RANKS[i][1];
    const next = RANKS[i + 1] ? RANKS[i + 1][1] : null;
    return { i, name: RANKS[i][0], cur, next, pct: next ? (xp - cur) / (next - cur) : 1 };
  }

  /* ---------------- Achievements ---------------- */
  const solvedCount = () => Object.keys(S.solved).length;
  const catSolved = (k) => CASES.filter((c) => c.category === k && S.solved[c.id]).length;
  const catTotal = (k) => CASES.filter((c) => c.category === k).length;
  const ACH = [
    { id: "first", name: "First Case", desc: "Crack your first mystery", icon: "star", test: () => solvedCount() >= 1 },
    { id: "ten", name: "On the Beat", desc: "Solve 10 cases", icon: "target", test: () => solvedCount() >= 10 },
    { id: "fifty", name: "Seasoned", desc: "Solve 50 cases", icon: "trophy", test: () => solvedCount() >= 50 },
    { id: "all", name: "Case Closed", desc: "Solve every case", icon: "crown", test: () => N > 0 && solvedCount() >= N },
    { id: "speed", name: "Quick Draw", desc: "Solve in under 15s", icon: "bolt", test: (x) => x.win && x.t <= 15 },
    { id: "instinct", name: "Pure Instinct", desc: "10 solves with no clue", icon: "eye", test: () => S.noClue >= 10 },
    { id: "run5", name: "Hot Streak", desc: "5 correct in a row", icon: "fire", test: () => S.bestRun >= 5 },
    { id: "run15", name: "Unstoppable", desc: "15 correct in a row", icon: "fire", test: () => S.bestRun >= 15 },
    { id: "daily", name: "Daily Duty", desc: "Solve a Daily Case", icon: "cal", test: () => Object.keys(S.dailyDone).length >= 1 },
    { id: "streak3", name: "Habit Forming", desc: "3-day solve streak", icon: "cal", test: () => S.days.best >= 3 },
    { id: "streak7", name: "Week on the Job", desc: "7-day solve streak", icon: "crown", test: () => S.days.best >= 7 },
    { id: "night", name: "Night Owl", desc: "Solve between 12–5 AM", icon: "moon", test: (x) => x.win && new Date().getHours() < 5 },
    { id: "hard", name: "Hard Boiled", desc: "Solve 10 hard cases", icon: "egg", test: () => S.hardSolved >= 10 },
    { id: "arcade", name: "Arcade Regular", desc: "Finish 10 arcade games", icon: "target", test: () => Object.values(S.games || {}).reduce((n, g) => n + g.plays, 0) >= 10 },
    { id: "allgames", name: "Full House", desc: "Play every arcade game", icon: "crown", test: () => games().filter((g) => !g.link).every((g) => S.games[g.id] && S.games[g.id].plays) },
    ...CAT_KEYS.map((k) => ({ id: "m_" + k, name: CATS[k].name.split(" ")[1] + " Master", desc: "Clear all " + CATS[k].name, icon: CATS[k].icon, test: () => catTotal(k) > 0 && catSolved(k) >= catTotal(k) })),
  ];
  function checkAch(ctx) {
    const fresh = [];
    for (const a of ACH) if (!S.ach[a.id] && a.test(ctx)) { S.ach[a.id] = Date.now(); fresh.push(a); }
    return fresh;
  }

  /* ---------------- Helpers ---------------- */
  // Typed answers need the setting on, a network connection and Gemini set up (own key or server proxy).
  const typedMode = () => !!(S.settings.typed && window.AI && AI.ready());
  function aiStatusText() {
    const st = window.AI ? AI.status() : "none";
    if (!S.settings.typed) return "Off: always multiple choice";
    return st === "key" ? "On: Gemini checks what you type" : st === "server" ? "On: Gemini checks what you type"
      : st === "offline" ? "You're offline: multiple choice for now" : "Add a Gemini key below to turn this on";
  }
  const haptic = (p) => { if (S.settings.haptics && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* ignore */ } };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const diffDots = (d) => `<span class="diff" title="${DIFF[d]}">${[1, 2, 3].map((n) => `<i class="${n <= d ? "on" : ""}"></i>`).join("")}</span>`;
  const statusOf = (c) => (S.solved[c.id] ? "solved" : S.failed[c.id] ? "failed" : "new");
  const fmtT = (t) => (t < 10 ? t.toFixed(1) : Math.round(t)) + "s";
  function nextUnattempted(afterNo = 0, cat = null) {
    const pool = CASES.filter((c) => (!cat || c.category === cat) && statusOf(c) === "new");
    return pool.find((c) => c.no > afterNo) || pool[0] || null;
  }
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------------- Level progression & Recent games ---------------- */
  function levelState(id) {
    S.levels = S.levels || {};
    const g = (games(), GBY[id]);
    const maxLvl = g && g.levels ? g.levels.length : 6;
    if (!S.levels[id]) {
      let unlocked = 1;
      const cleared = {};
      if (id === "detective") {
        const sc = solvedCount();
        if (sc >= 1) { cleared[1] = { at: Date.now() }; unlocked = 2; }
        if (sc >= 3 || CASES.some((c) => c.difficulty >= 2 && S.solved[c.id])) { cleared[2] = { at: Date.now() }; unlocked = 3; }
        if (sc >= 8) { cleared[3] = { at: Date.now() }; unlocked = 4; }
        if (sc >= 15 || CASES.some((c) => c.difficulty >= 3 && S.solved[c.id])) { cleared[4] = { at: Date.now() }; unlocked = 5; }
        if (sc >= 30) { cleared[5] = { at: Date.now() }; unlocked = 6; }
      } else {
        const w = (S.games && S.games[id] && S.games[id].wins) || 0;
        for (let k = 1; k <= Math.min(w, maxLvl - 1); k++) cleared[k] = { at: Date.now() };
        unlocked = Math.min(maxLvl, 1 + w);
      }
      S.levels[id] = { unlocked, cleared };
    }
    const st = S.levels[id];
    if (!st.cleared) st.cleared = {};
    if (!st.unlocked || st.unlocked < 1) st.unlocked = 1;
    if (st.unlocked > maxLvl) st.unlocked = maxLvl;
    return st;
  }
  function unlockProgress(id, lvl, win, score) {
    if (!id || !lvl) return { unlockedNext: null, nextLevel: null };
    const g = (games(), GBY[id]);
    const maxLvl = g && g.levels ? g.levels.length : 6;
    const lst = levelState(id);
    let unlockedNext = null;
    if (win) {
      const prev = lst.cleared[lvl];
      const sc = score ?? 1;
      lst.cleared[lvl] = { best: prev && prev.best != null ? Math.max(prev.best, sc) : sc, at: Date.now() };
      if (lvl >= lst.unlocked && lvl < maxLvl) {
        lst.unlocked = lvl + 1;
        unlockedNext = lst.unlocked;
      }
    }
    const nextLevel = lvl < maxLvl && lst.unlocked >= lvl + 1 ? lvl + 1 : null;
    return { unlockedNext, nextLevel };
  }
  function recordRecent(id) {
    if (!id) return;
    S.recent = [id, ...(S.recent || []).filter((x) => x !== id)].slice(0, 8);
    save();
  }
  function recentGamesList() {
    games();
    const raw = Array.isArray(S.recent) ? S.recent.slice() : [];
    if (!raw.length) {
      if (S.attempts > 0 || solvedCount() > 0) raw.push("detective");
      for (const [id, st] of Object.entries(S.games || {})) {
        if (st && st.plays > 0 && GBY[id] && !raw.includes(id)) raw.push(id);
      }
    }
    return raw.map((id) => GBY[id]).filter(Boolean).slice(0, 6);
  }
  function detLevelCases(lvl) {
    const g = (games(), GBY.detective);
    const cfg = (g && g.levels && g.levels[lvl - 1]) || { d: 1, part: 0, parts: 1 };
    const pool = CASES.filter((c) => c.difficulty === cfg.d);
    const parts = cfg.parts || 1, part = cfg.part || 0;
    const bucket = pool.slice(Math.floor((part * pool.length) / parts), Math.floor(((part + 1) * pool.length) / parts));
    return bucket.length ? bucket : pool;
  }

  /* ---------------- UI state ---------------- */
  const app = $("#app");
  const tabbar = $("#tabbar");
  const ui = { view: "home", returnTo: "home", cat: "all", diff: 0, homeCat: "all", levelGameId: null, levelSrc: "curated" };
  let play = null;

  function go(view) {
    ui.view = view;
    render();
    app.scrollTop = 0;
  }

  function render() {
    const v = ui.view;
    const full = v === "play" || v === "game";
    const activeTab = v === "levels" ? (ui.returnTo === "games" ? "games" : "home") : v;
    tabbar.classList.toggle("is-hidden", full);
    app.classList.toggle("no-tabbar", full);
    $$(".tab", tabbar).forEach((b, i) => {
      const on = b.dataset.tab === activeTab;
      b.classList.toggle("is-active", on);
      if (on) tabbar.style.setProperty("--ti", i);
    });
    if (v === "home") app.innerHTML = viewHome();
    else if (v === "cases") app.innerHTML = viewCases();
    else if (v === "profile") app.innerHTML = viewProfile();
    else if (v === "play") app.innerHTML = viewPlay();
    else if (v === "games") app.innerHTML = viewArcade();
    else if (v === "levels") app.innerHTML = viewLevels();
    else if (v === "game") renderGame();
  }

  /* ---------------- Views ---------------- */
  function viewHome() {
    const r = rankOf(S.xp);
    const d = dailyCase();
    const ds = statusOf(d);
    const streak = dayStreak();
    const next = nextUnattempted();
    const cat = CATS[d.category];
    const allGames = games();
    const recent = recentGamesList();

    let dailyFoot;
    if (ds === "new") {
      dailyFoot = `<span class="badge gold">${svg("bolt", 'style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4"')} 2× XP</span>
        <button class="btn btn-gold" data-act="play" data-id="${d.id}">Open Case ${svg("arrow")}</button>`;
    } else {
      dailyFoot = `<span class="muted" style="font-size:13px">New case in <b class="gold">${untilMidnight()}</b></span>
        <span class="badge ${ds === "solved" ? "green" : "red"}">${ds === "solved" ? "Solved" : "Went cold"}</span>`;
    }

    const recentSection = recent.length
      ? `<div class="recent-rail">${recent.map((g, i) => posterTile(g, i, true)).join("")}</div>`
      : `<div class="recent-empty">${svg("gamepad")}<span>Play any game below and it will show up here.</span></div>`;

    const gameChips = [
      ["all", "All"],
      ...GROUPS.map(([k, name]) => [k, k === "kolly" ? "Kollywood" : k === "duel" ? "Word & Logic" : "Trivia & Cases"]),
    ].map(([k, label]) => `<button class="chip ${ui.homeCat === k ? "is-on" : ""}" data-act="hcat" data-cat="${k}">${label}</button>`).join("");

    const shownGames = ui.homeCat === "all" ? allGames : allGames.filter((g) => g.group === ui.homeCat);
    const gameCards = shownGames.map((g, i) => posterTile(g, i)).join("");

    const cats = CAT_KEYS.map((k) => {
      const c = CATS[k], s = catSolved(k), t = catTotal(k);
      return `<button class="cat" style="--c:${c.color}" data-act="cat" data-cat="${k}">
        <span class="cat-count">${s}/${t}</span>
        <div class="cat-ico">${svg(c.icon)}</div>
        <div class="cat-name">${c.name}</div>
        <div class="cat-sub">${c.sub}</div>
        <div class="cat-bar"><i style="width:${t ? (s / t) * 100 : 0}%"></i></div>
      </button>`;
    }).join("");

    return `<div class="view">
      <div class="topbar">
        <div class="brand"><div class="brand-mark">${LOGO}</div><div class="brand-name">Minute Mysteries<small>60 seconds · 1 truth</small></div></div>
        <span class="pill flame ${streak ? "" : "off"}" title="Day streak">${FLAME}${streak}</span>
      </div>

      <button class="card rank-card" data-tab="profile" style="width:100%;text-align:left">
        <div class="rank-emblem">${emblem(r.i)}</div>
        <div>
          <div class="eyebrow">Detective rank</div>
          <div class="rank-title">${r.name}</div>
          <div class="xpbar"><i style="width:${Math.round(r.pct * 100)}%"></i></div>
          <div class="rank-meta"><span>${S.xp.toLocaleString()} XP</span><span>${r.next ? (r.next - S.xp).toLocaleString() + " to " + RANKS[r.i + 1][0] : "Max rank"}</span></div>
        </div>
      </button>

      <div class="daily">
        <svg class="marquee" aria-hidden="true"><rect/><rect class="alt"/></svg>
        <div class="daily-top">
          <span class="badge gold">${svg("cal", 'style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4"')} Daily case</span>
          <span class="badge dim" style="color:${cat.color}">${cat.name}</span>
        </div>
        <h2>${esc(d.title)}</h2>
        <div class="setting">${esc(d.setting)} &nbsp;${diffDots(d.difficulty)}</div>
        <div class="daily-foot">${dailyFoot}</div>
      </div>

      <div class="quick">
        ${next ? `<button class="btn btn-ghost" data-act="play" data-id="${next.id}">
          <span class="q-ico">${svg("folder", 'style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</span>
          <span class="q-txt">Next case ${caseNo(next)}<small>${esc(next.title)} · ${DIFF[next.difficulty]}</small></span>
        </button>` : `<button class="btn btn-ghost" data-tab="cases"><span class="q-txt">All cases attempted<small>Replay any file for practice</small></span></button>`}
        <button class="icon-btn" style="width:56px;height:56px;border-radius:18px" data-act="random" aria-label="Random case">${svg("shuffle")}</button>
      </div>

      <div class="section-head"><h3 class="h-section">Recently played</h3><span class="muted" style="font-size:12px">${recent.length ? `${recent.length} recent` : "New"}</span></div>
      ${recentSection}

      <div class="section-head"><h3 class="h-section">All games</h3><button class="link" data-tab="games">${allGames.length} games</button></div>
      <div class="chips" style="margin-bottom:10px">${gameChips}</div>
      <div class="gp-grid">${gameCards}</div>

      <div class="section-head"><h3 class="h-section">Case divisions</h3><button class="link" data-tab="cases">All ${N} files</button></div>
      <div class="cat-grid">${cats}</div>
    </div>`;
  }

  function viewCases() {
    const list = CASES.filter((c) => (ui.cat === "all" || c.category === ui.cat) && (!ui.diff || c.difficulty === ui.diff));
    const chips = [`<button class="chip ${ui.cat === "all" ? "is-on" : ""}" data-act="fcat" data-cat="all">All</button>`]
      .concat(CAT_KEYS.map((k) => `<button class="chip ${ui.cat === k ? "is-on" : ""}" style="--c:${CATS[k].color}" data-act="fcat" data-cat="${k}"><span class="dot"></span>${CATS[k].name}</button>`)).join("");
    const seg = [0, 1, 2, 3].map((d) => `<button class="${ui.diff === d ? "is-on" : ""}" data-act="fdiff" data-diff="${d}">${d ? DIFF[d] : "All"}</button>`).join("");
    const rows = list.map((c, i) => {
      const st = statusOf(c), cat = CATS[c.category];
      const ico = st === "solved" ? svg("check") : st === "failed" ? svg("x") : "";
      return `<button class="case-row" style="--c:${cat.color};animation-delay:${Math.min(i, 14) * 22}ms" data-act="play" data-id="${c.id}">
        <span class="case-num">${String(c.no).padStart(3, "0")}</span>
        <div><div class="t">${esc(c.title)}</div><div class="s">${cat.name} · ${diffDots(c.difficulty)} · ${esc(c.setting)}</div></div>
        <span class="status-ico ${st}">${ico || '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>'}</span>
      </button>`;
    }).join("");
    const solvedIn = list.filter((c) => S.solved[c.id]).length;
    return `<div class="view">
      <div class="eyebrow" style="margin-top:6px">Archive</div>
      <h1 class="h-display" style="margin:4px 0 4px">Case Files</h1>
      <p class="muted" style="margin:0 0 16px">${list.length} cases · ${solvedIn} solved</p>
      <div class="chips">${chips}</div>
      <div class="seg">${seg}</div>
      <div class="case-list">${rows || '<div class="empty">No cases here yet.</div>'}</div>
    </div>`;
  }

  function viewProfile() {
    const r = rankOf(S.xp);
    const solved = solvedCount();
    const acc = S.attempts ? Math.round((S.wins / S.attempts) * 100) : 0;
    const avg = S.wins ? S.totalTime / S.wins : 0;
    const ach = ACH.map((a) => `<div class="ach ${S.ach[a.id] ? "" : "locked"}">
      <div class="a-ico">${svg(a.icon)}</div>
      <div class="a-name">${a.name}</div><div class="a-desc">${a.desc}</div></div>`).join("");
    const sw = (key, label, sub) => `<button class="set-row" data-act="toggle" data-key="${key}">
      <span>${label}<small>${sub}</small></span><span class="switch ${S.settings[key] ? "on" : ""}"></span></button>`;
    const unlocked = Object.keys(S.ach).length;
    return `<div class="view">
      <div class="profile-head">
        <div class="rank-emblem">${emblem(r.i)}</div>
        <div class="eyebrow">Detective rank ${r.i + 1} of ${RANKS.length}</div>
        <h1 class="h-display" style="margin-top:4px">${r.name}</h1>
        <div style="max-width:260px;margin:12px auto 0">
          <div class="xpbar"><i style="width:${Math.round(r.pct * 100)}%"></i></div>
          <div class="rank-meta"><span>${S.xp.toLocaleString()} XP</span><span>${r.next ? r.next.toLocaleString() : "MAX"}</span></div>
        </div>
      </div>

      <div class="section-head"><h3 class="h-section">Service record</h3></div>
      <div class="stats">
        <div class="stat"><b>${solved}<span style="font-size:15px;color:var(--text-3)">/${N}</span></b><span>Cases solved</span></div>
        <div class="stat"><b>${acc}%</b><span>First-try accuracy</span></div>
        <div class="stat"><b>${S.bestRun}</b><span>Best solve streak</span></div>
        <div class="stat"><b>${S.days.best}</b><span>Best day streak</span></div>
        <div class="stat"><b>${avg ? fmtT(avg) : "—"}</b><span>Average solve time</span></div>
        <div class="stat"><b>${dayStreak()}</b><span>Current day streak</span></div>
      </div>

      <div class="section-head"><h3 class="h-section">Commendations</h3><span class="muted" style="font-size:13px">${unlocked}/${ACH.length}</span></div>
      <div class="ach-grid">${ach}</div>

      <div class="section-head"><h3 class="h-section">Settings</h3></div>
      <div class="settings">
        ${sw("sound", "Sound effects", "Ticks, stamps and chimes")}
        ${sw("haptics", "Vibration", "Haptic feedback on phones")}
        ${sw("relaxed", "Relaxed mode", "No countdown — no time bonus either")}
        ${sw("typed", "Typed answers (online)", aiStatusText())}
        <button class="set-row" data-act="aisetup"><span>Gemini AI<small>${AI.key ? "Your key is saved on this device" : AI.status() === "server" ? "Connected through this site" : "Add your free API key"}</small></span>${svg("arrow", 'style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</button>
        <button class="set-row" data-act="howto"><span>How to play<small>Rules & scoring</small></span>${svg("arrow", 'style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</button>
        ${deferredInstall ? `<button class="set-row" data-act="install"><span>Install app<small>Add to your home screen</small></span>${svg("download", 'style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</button>` : ""}
        <button class="set-row danger" data-act="reset"><span>Reset progress<small style="color:inherit;opacity:.7">Wipe XP, cases and badges</small></span>${svg("reset", 'style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</button>
      </div>
      <p class="muted" style="text-align:center;font-size:12px;margin-top:22px">1 Minute Mysteries · ${N} cases on file</p>
    </div>`;
  }

  const R = 44, CIRC = 2 * Math.PI * R;
  function viewPlay() {
    const c = play.c, cat = CATS[c.category];
    const relaxed = S.settings.relaxed;
    const opts = play.order.map((oi, di) => `<button class="opt" style="animation-delay:${120 + di * 60}ms" data-act="answer" data-i="${di}">
      <span class="key">${"ABCD"[di]}</span><span>${esc(c.options[oi])}</span></button>`).join("");
    const answerArea = play.typed
      ? `<form class="type-form" data-pform="1" autocomplete="off">
          <textarea name="a" rows="3" maxlength="400" placeholder="Type your answer: who is lying, or what gives it away?" ${play.checking || play.done ? "disabled" : ""}>${esc(play.draft || "")}</textarea>
          ${play.aiMsg ? `<div class="ai-msg ${play.aiTone || ""}">${play.aiMsg}</div>` : ""}
          <button class="btn btn-gold btn-block" ${play.checking || play.done ? "disabled" : ""}>${play.checking ? '<span class="spin"></span> Gemini is checking…' : `${svg("check")} Check my answer`}</button>
        </form>
        <button class="link-btn" data-act="showopts" ${play.checking || play.done ? "disabled" : ""}>Stuck? Show the 4 options instead${play.practice || play.timedOut ? "" : " (−50% XP)"}</button>`
      : `<div class="options">${opts}</div>`;
    const over = play.timedOut;
    return `<div class="view ${play.fresh === false ? "still" : ""}" style="--c:${cat.color}">
      <div class="play-top">
        <button class="icon-btn" data-act="leave" aria-label="Back">${svg("back")}</button>
        <div class="mid"><div class="eyebrow">${cat.name}</div><div style="font-weight:700;font-size:14px">Case ${caseNo(c)} &nbsp;${diffDots(c.difficulty)}</div></div>
        <button class="icon-btn" data-act="sound" aria-label="Toggle sound">${svg(S.settings.sound ? "vol" : "mute")}</button>
      </div>

      <div class="timer-wrap">
        <div class="timer ${relaxed ? "relaxed" : ""} ${over ? "over" : ""}" id="timer">
          <svg viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="${R}"/><circle class="prog" id="ring" cx="50" cy="50" r="${R}" stroke-dasharray="${CIRC}" stroke-dashoffset="${over ? CIRC : 0}"/></svg>
          <div class="num"><div><span id="secs">${over ? 0 : relaxed ? "0" : LIMIT}</span><small>${over ? "TIME UP" : relaxed ? "ELAPSED" : "SECONDS"}</small></div></div>
        </div>
      </div>

      <article class="dossier">
        <div class="clip"></div>
        <div class="file-no"><span>FILE ${caseNo(c)} · ${DIFF[c.difficulty].toUpperCase()}</span><span class="conf">${play.practice ? "REOPENED" : play.daily ? "DAILY" : "CONFIDENTIAL"}</span></div>
        <h2>${esc(c.title)}</h2>
        <div class="where">${esc(c.setting)}</div>
        <div class="story"><p>${esc(c.story)}</p></div>
      </article>

      <div class="question">${esc(c.question)}</div>
      ${play.typed ? `<div class="ai-badge">✨ Type your answer · checked by Gemini · +50% XP</div>` : ""}
      <div id="clue-slot">${play.clue ? clueBox() : ""}</div>
      ${answerArea}
      <div class="play-actions">
        <button class="btn btn-ghost" data-act="clue" ${play.clue ? "disabled" : ""}>${svg("bulb")} Clue <span class="muted" style="font-weight:500">${play.practice ? "" : "−50%"}</span></button>
        <button class="btn btn-ghost" data-act="giveup">${play.timedOut ? `${svg("eye")} Reveal answer` : `${svg("flag")} Reveal`}</button>
      </div>
      ${play.practice ? `<p class="muted" style="text-align:center;font-size:12px;margin-top:14px">Practice replay · no XP awarded</p>` : ""}
    </div>`;
  }
  const clueBox = () => `<div class="clue-box">${svg("bulb")}<span>${esc(play.c.clue)}</span></div>`;

  /* ---------------- Games arcade ---------------- */
  const GROUPS = [
    ["kolly", "Kollywood Guessing Mix", "Songs, emojis & dialogues"],
    ["duel", "Word, Number & Logic Duels", "You vs. the app"],
    ["cine", "Cinema, Trivia & Brainteasers", "Know your Kollywood"],
  ];
  let GAMES = null;
  const GBY = {};
  function games() {
    if (!GAMES) {
      try { GAMES = window.GAMES_INIT ? window.GAMES_INIT(G_API) : []; } catch (e) { console.error(e); GAMES = []; }
      GAMES.forEach((g) => {
        GBY[g.id] = g;
        const t = window.GART && GART.THEME[g.id];
        if (t) { g.color = t[0]; g.color2 = t[1]; } else g.color2 = g.color;
      });
    }
    return GAMES;
  }
  let gs = null; // the open game: { g, st, fresh }

  const gIcon = (g, cls = "") => (window.GART && GART.has(g.id) ? GART.icon(g.id, cls) : `<span class="gart-emoji">${g.icon}</span>`);
  const gVars = (g) => `--c:${g.color};--c2:${g.color2 || g.color}`;
  function levelInfo(g) {
    const lst = levelState(g.id), maxL = g.levels ? g.levels.length : 6;
    const clearedN = Object.keys(lst.cleared).filter((k) => +k <= maxL).length;
    return { lst, maxL, clearedN, pct: Math.round((clearedN / maxL) * 100) };
  }
  /* Poster tile: gradient art panel with the game's icon, then name and level progress. */
  function posterTile(g, i = 0, compact = false) {
    const { lst, maxL, clearedN, pct } = levelInfo(g);
    const s = S.games[g.id];
    const meta = g.link ? `${solvedCount()}/${N} solved` : g.total ? `${g.total} questions` : "New puzzle every play";
    const badge = clearedN >= maxL ? `<span class="gp-badge done">${svg("crown")} All clear</span>`
      : !g.link && !(s && s.plays) ? `<span class="gp-badge new">New</span>` : "";
    return `<button class="gp-tile ${compact ? "compact" : ""}" style="${gVars(g)};--i:${i}" data-act="levels" data-id="${g.id}">
      <span class="gp-art">
        <span class="gp-glow"></span>
        <span class="gp-spark s1"></span><span class="gp-spark s2"></span><span class="gp-spark s3"></span>
        ${gIcon(g, "gp-icon")}
        ${badge}
      </span>
      <span class="gp-body">
        <b class="gp-name">${esc(g.name)}</b>
        ${compact ? "" : `<small class="gp-sub">${esc(meta)}</small>`}
        <span class="gp-prog"><i style="width:${Math.max(pct, 3)}%"></i></span>
        <span class="gp-lvl">Level ${Math.min(lst.unlocked, maxL)}<span> of ${maxL}</span></span>
      </span>
    </button>`;
  }

  function gameStat(g) {
    if (g.link) return `${solvedCount()}/${N} cases`;
    const s = S.games[g.id];
    if (!s || !s.plays) return "New";
    const best = s.best == null ? "" : g.id === "wordle" ? ` · best ${s.best}/6` : ["number", "twenty", "bulls"].includes(g.id) ? ` · best ${s.best} tries` : g.id === "atlas" ? ` · longest ${s.best}` : ` · best ${s.best}`;
    return `${s.plays} played${s.wins ? ` · ${s.wins} won` : ""}${best}`;
  }
  function viewArcade() {
    const all = games();
    const played = all.filter((g) => !g.link && S.games[g.id] && S.games[g.id].plays).length;
    const totalLevels = all.reduce((n, g) => n + (g.levels ? g.levels.length : 0), 0);
    let idx = 0;
    const sections = GROUPS.map(([k, name, sub]) => {
      const list = all.filter((g) => g.group === k);
      const cards = list.map((g) => posterTile(g, idx++)).join("");
      return `<section class="arc-sec">
        <div class="arc-sec-head"><h3>${name}</h3><span>${sub}</span></div>
        <div class="gp-grid">${cards}</div>
      </section>`;
    }).join("");
    return `<div class="view arcade-view">
      <header class="arc-hero">
        <h1>Games</h1>
        <p>${all.length} games and ${totalLevels} levels. ${played ? `You've tried ${played}.` : "Pick one and start at Level 1."}</p>
        <div class="arc-stats">
          <span><b>${all.length}</b>games</span>
          <span><b>${totalLevels}</b>levels</span>
          <span><b>${S.xp.toLocaleString()}</b>XP</span>
        </div>
      </header>
      ${sections}
    </div>`;
  }

  /* Level map: nodes wind down the screen along a dashed road, grouped by difficulty tier. */
  function levelMap(g, lvls, lst) {
    const W = 320, ROW = 104, TIER_GAP = 64;
    let y = 70, prevD = null;
    const pts = [], tiers = [];
    lvls.forEach((L, i) => {
      if (prevD !== null && L.d !== prevD) { tiers.push({ y: y - ROW / 2 + TIER_GAP / 2, d: L.d, name: L.tier || DIFF[L.d] }); y += TIER_GAP; }
      prevD = L.d;
      const x = 50 + 30 * Math.sin(i * 0.95);
      pts.push({ x, y, L });
      y += ROW;
    });
    const H = y - ROW + 80;
    let d = "";
    pts.forEach((p, i) => {
      const px = (p.x / 100) * W;
      if (!i) { d += `M${px.toFixed(1)} ${p.y}`; return; }
      const q = pts[i - 1], qx = (q.x / 100) * W, mid = (p.y - q.y) / 2;
      d += ` C${qx.toFixed(1)} ${q.y + mid} ${px.toFixed(1)} ${p.y - mid} ${px.toFixed(1)} ${p.y}`;
    });
    const doneTo = pts.findIndex((p) => p.L.level >= lst.unlocked);
    const doneLen = doneTo <= 0 ? 0 : doneTo;
    // A second, solid path traces the road up to the current level.
    const solid = d.split(" C").slice(0, doneLen + 1).join(" C");
    const nodes = pts.map((p, i) => {
      const L = p.L;
      const unlocked = L.level <= lst.unlocked;
      const cl = lst.cleared[L.level];
      const current = unlocked && L.level === lst.unlocked && !cl;
      const side = p.x >= 50 ? "left" : "right";
      let stars = "";
      if (cl && g.rounds && cl.best != null) {
        const n = cl.best >= g.rounds ? 3 : cl.best >= g.rounds - 1 ? 2 : 1;
        stars = `<span class="lm-stars">${[1, 2, 3].map((k) => `<i class="${k <= n ? "on" : ""}">${svg("star")}</i>`).join("")}</span>`;
      } else if (cl) stars = `<span class="lm-stars"><i class="on">${svg("check")}</i></span>`;
      let sub = L.sub || "";
      if (g.id === "detective") {
        const b = detLevelCases(L.level);
        sub = `${b.filter((c) => S.solved[c.id]).length}/${b.length} solved`;
      }
      const label = `<span class="lm-label ${side}"><b>${esc(L.name)}</b><small>${esc(sub)}</small></span>`;
      const style = `left:${p.x}%;top:${p.y}px;--i:${i}`;
      if (!unlocked) {
        const req = L.req || `Clear Level ${L.level - 1} to unlock`;
        return `<button class="lm-node locked d${L.d}" style="${style}" data-act="lockedlvl" data-lvl="${L.level}" data-req="${esc(req)}" aria-label="Level ${L.level}, locked">
          <span class="lm-disc">${svg("lock")}</span>${label}</button>`;
      }
      return `<button class="lm-node ${cl ? "cleared" : ""} ${current ? "current" : ""} d${L.d}" style="${style}" data-act="playlvl" data-id="${g.id}" data-lvl="${L.level}" aria-label="Play level ${L.level}">
        ${current ? `<span class="lm-flag">Play</span><span class="lm-ring"></span><span class="lm-ring r2"></span>` : ""}
        <span class="lm-disc"><b>${L.level}</b></span>${stars}${label}</button>`;
    }).join("");
    const tierEls = tiers.map((t) => `<div class="lm-tier d${t.d}" style="top:${t.y}px"><span>${esc(t.name)}</span><em>${DIFF[t.d]}</em></div>`).join("");
    return `<div class="lmap" style="height:${H}px">
      <svg class="lm-road" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <path class="lm-road-bed" d="${d}"/>
        <path class="lm-road-dash" d="${d}"/>
        ${doneLen ? `<path class="lm-road-done" d="${solid}"/>` : ""}
      </svg>
      ${tierEls}
      ${nodes}
    </div>`;
  }

  function viewLevels() {
    const g = (games(), GBY[ui.levelGameId]);
    if (!g) return viewHome();
    const lst = levelState(g.id);
    const lvls = g.levels || [{ level: 1, name: "Standard", d: 1, xp: 50, sub: g.sub, req: "" }];
    const { maxL, clearedN, pct } = levelInfo(g);
    const isQuiz = !!g.rounds;
    const canAI = !!(navigator.onLine && window.AI && AI.ready());
    const srcToggle = isQuiz && canAI
      ? `<div class="seg lvl-src">
          <button class="${ui.levelSrc === "curated" ? "is-on" : ""}" data-act="lvlsrc" data-v="curated">Curated questions</button>
          <button class="${ui.levelSrc === "ai" ? "is-on" : ""}" data-act="lvlsrc" data-v="ai">Fresh from Gemini</button>
        </div>` : "";
    const third = g.link ? `<span><b>${N}</b>cases</span>` : g.total ? `<span><b>${g.total}</b>questions</span>` : `<span><b>∞</b>puzzles</span>`;
    const endless = g.endless ? `<button class="endless-card" data-act="playendless" data-id="${g.id}">
        <span class="ec-ico">${svg("inf")}</span>
        <span class="ec-txt"><b>Endless run</b><small>Easy to Hard, non-stop. Three misses and it's over.</small></span>
        <span class="ec-go">${svg("arrow")}</span>
      </button>` : "";
    return `<div class="view levels-view" style="${gVars(g)}">
      <div class="play-top">
        <button class="icon-btn" data-act="lvlback" aria-label="Back">${svg("back")}</button>
        <div class="mid"><div style="font-weight:700;font-size:15px">${esc(g.name)}</div></div>
        <button class="icon-btn help-btn" data-act="lvlhelp" aria-label="How to play">?</button>
      </div>
      <header class="lvl-banner">
        <span class="lb-art">${gIcon(g, "lb-icon")}<span class="gp-spark s1"></span><span class="gp-spark s2"></span><span class="gp-spark s3"></span></span>
        <div class="lb-txt">
          <h2>${esc(g.name)}</h2>
          <p>${esc(g.sub)}</p>
        </div>
        <div class="lb-stats">
          <span><b>${maxL}</b>levels</span>
          <span><b>${clearedN}</b>cleared</span>
          ${third}
        </div>
        <div class="lb-prog" aria-label="${pct}% cleared"><i style="width:${Math.max(pct, 2)}%"></i></div>
      </header>
      ${srcToggle}
      ${endless}
      ${g.link ? `<button class="btn btn-ghost btn-sm btn-block" style="margin-top:12px" data-tab="cases">${svg("folder")} Browse all ${N} case files</button>` : ""}
      ${levelMap(g, lvls, lst)}
    </div>`;
  }

  const RECENT_MOVIES = [];
  const normM = (m) => String(m || "").toLowerCase().replace(/[^a-z0-9]/g, "");

  const G_API = {
    esc, shuffle,
    sample: (a, n) => shuffle(a.slice()).slice(0, n),
    pick: (a) => a[Math.floor(Math.random() * a.length)],
    sfx: SFX, haptic: (p) => haptic(p), toast: (m) => toast(m), confetti: () => confetti(),
    relaxed: () => S.settings.relaxed,
    typed: () => typedMode(),
    aiReady: () => !!(navigator.onLine && window.AI && AI.ready()),
    ai: window.AI,
    judge: (q) => AI.judge(q),
    markMovie(m) {
      const k = normM(m);
      if (!k) return;
      const idx = RECENT_MOVIES.indexOf(k);
      if (idx !== -1) RECENT_MOVIES.splice(idx, 1);
      RECENT_MOVIES.unshift(k);
      if (RECENT_MOVIES.length > 24) RECENT_MOVIES.length = 24;
    },
    isRecentMovie: (m) => !!m && RECENT_MOVIES.includes(normM(m)),
    unseenCount(id, arr, keyFn) {
      const kf = keyFn || ((x) => JSON.stringify(x).slice(0, 90));
      const seen = new Set((S.seen && S.seen[id]) || []);
      return arr.filter((x) => !seen.has(kf(x))).length;
    },
    seenKeys(prefix) {
      S.seen = S.seen || {};
      const out = [];
      for (const [k, vals] of Object.entries(S.seen)) {
        if (k === prefix || k.startsWith(prefix + ":")) out.push(...(vals || []));
      }
      return [...new Set(out)];
    },
    markSeen(id, keys) {
      S.seen = S.seen || {};
      const seen = new Set(S.seen[id] || []);
      (keys || []).forEach((k) => k && seen.add(k));
      S.seen[id] = [...seen].slice(-180);
      save();
    },
    fresh(id, arr, n, keyFn, movieFn) {
      // Serve unseen (and non-recently-seen) questions first; repeat only after exhausting the tier.
      const kf = keyFn || ((x) => JSON.stringify(x).slice(0, 90));
      S.seen = S.seen || {};
      const seen = new Set(S.seen[id] || []);
      const unseen = arr.filter((x) => !seen.has(kf(x)));
      let picked = [];
      if (movieFn) {
        const freshFirst = shuffle(unseen.filter((x) => !RECENT_MOVIES.includes(normM(movieFn(x)))));
        const freshRest = shuffle(unseen.filter((x) => RECENT_MOVIES.includes(normM(movieFn(x)))));
        // Prefer unique movies inside the same round too
        const usedM = new Set();
        for (const x of [...freshFirst, ...freshRest]) {
          if (picked.length >= n) break;
          const mk = normM(movieFn(x));
          if (!mk || !usedM.has(mk)) { picked.push(x); if (mk) usedM.add(mk); }
        }
        if (picked.length < n) {
          const pickedK = new Set(picked.map(kf));
          for (const x of [...freshFirst, ...freshRest]) {
            if (picked.length >= n) break;
            if (!pickedK.has(kf(x))) picked.push(x);
          }
        }
      } else {
        picked = shuffle(unseen).slice(0, n);
      }
      if (picked.length < n) {
        seen.clear();
        const have = new Set(picked.map(kf));
        picked = picked.concat(shuffle(arr.filter((x) => !have.has(kf(x)))).slice(0, n - picked.length));
      }
      picked.forEach((x) => { seen.add(kf(x)); if (movieFn) G_API.markMovie(movieFn(x)); });
      S.seen[id] = [...seen];
      save();
      return picked;
    },
    isActive: (st) => !!gs && gs.st === st && ui.view === "game",
    rerender: () => { if (gs && ui.view === "game") renderGame(); },
    top: () => { app.scrollTop = 0; },
    later(st, fn, ms) { setTimeout(() => { if (G_API.isActive(st) && !st.over) { fn(); renderGame(); } }, ms); },
    finish(id, r) {
      const g = S.games[id] || (S.games[id] = { plays: 0, wins: 0, best: null, xp: 0 });
      const before = rankOf(S.xp);
      const xp = Math.max(0, Math.round(r.xp || 0));
      g.plays++;
      if (r.win) g.wins++;
      let newBest = false;
      if (r.score != null && (r.win || !r.low) && (g.best == null || (r.low ? r.score < g.best : r.score > g.best))) { newBest = g.best != null; g.best = r.score; }
      g.xp += xp;
      S.xp += xp;
      const lvlProg = unlockProgress(id, r.level, r.win, r.score);
      const fresh = checkAch({});
      save();
      const after = rankOf(S.xp);
      if (fresh.length || after.i > before.i) setTimeout(() => SFX.unlockAch(), 900);
      return { xp, newBest, fresh, unlockedNext: lvlProg.unlockedNext, nextLevel: lvlProg.nextLevel, promoted: after.i > before.i ? after : null };
    },
    unlocks(r) {
      if (!r) return "";
      return [
        r.promoted ? `<div class="unlock"><div class="a-ico rank-emblem" style="width:44px;height:44px;border-radius:13px">${emblem(r.promoted.i)}</div><div><div class="eyebrow gold">Promotion</div><b>You’re now a ${r.promoted.name}!</b></div></div>` : "",
        ...(r.fresh || []).map((a) => `<div class="unlock"><div class="a-ico">${svg(a.icon)}</div><div><div class="eyebrow gold">Commendation unlocked</div><b>${a.name}</b> <span class="muted" style="font-size:13px">· ${a.desc}</span></div></div>`),
      ].join("");
    },
  };

  function openLevels(id) {
    const g = (games(), GBY[id]);
    if (!g) return;
    closeOverlay();
    if (gs && gs.g.stop) gs.g.stop(gs.st);
    gs = null;
    ui.levelGameId = id;
    if (ui.view !== "levels") {
      ui.returnTo = (ui.view === "play" || ui.view === "game") ? (ui.returnTo || "home") : ui.view;
      history.pushState({ levels: id }, "");
    }
    ui.view = "levels";
    SFX.tap();
    haptic(8);
    render();
    app.scrollTop = 0;
    // Bring the current level into view on long maps.
    const cur = $(".lm-node.current", app);
    if (cur && cur.offsetTop > app.clientHeight * 0.5) {
      const map = $(".lmap", app);
      app.scrollTo({ top: map.offsetTop + cur.offsetTop - app.clientHeight * 0.45, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }
  function startDetectiveLevel(lvl) {
    const lst = levelState("detective");
    const safeLvl = Math.min(lst.unlocked, Math.max(1, +lvl || 1));
    const bucket = detLevelCases(safeLvl);
    const pool = bucket.filter((c) => statusOf(c) === "new");
    const chosen = (pool.length ? pool : bucket)[Math.floor(Math.random() * (pool.length ? pool.length : bucket.length))];
    if (chosen) startCase(chosen.id, { detLevel: safeLvl });
  }
  function startGame(id, level = 1, opts = {}) {
    const g = (games(), GBY[id]);
    if (!g) return;
    const lst = levelState(id);
    const maxL = g.levels ? g.levels.length : 6;
    const safeLvl = Math.min(maxL, Math.min(lst.unlocked, Math.max(1, +level || 1)));
    recordRecent(id);
    if (g.link) {
      startDetectiveLevel(safeLvl);
      return;
    }
    closeOverlay();
    if (gs && gs.g.stop) gs.g.stop(gs.st);
    gs = { g, st: g.start(safeLvl, opts), fresh: true };
    if (ui.view !== "game") {
      if (ui.view === "levels") ui.gameReturnTo = "levels";
      else { ui.returnTo = ui.view; ui.gameReturnTo = ui.view; }
      history.pushState({ game: 1 }, "");
    }
    ui.view = "game";
    render();
    app.scrollTop = 0;
    SFX.open();
    haptic(12);
    if (g.mount) g.mount(gs.st);
  }
  function renderGame() {
    if (!gs) return;
    const g = gs.g, grp = GROUPS.find((x) => x[0] === g.group);
    let body;
    try { body = g.render(gs.st); } catch (e) { console.error(e); body = `<div class="g-msg warn">Something went wrong in this game. Try “Play again”.</div><button class="btn btn-gold btn-block" data-g="again">Play again</button>`; }
    app.innerHTML = `<div class="view game-view ${gs.fresh ? "" : "still"}" style="${gVars(g)}">
      <div class="play-top">
        <button class="icon-btn" data-act="gexit" aria-label="Back">${svg("back")}</button>
        <div class="mid game-title">${gIcon(g, "gt-icon")}<div style="font-weight:700;font-size:14px">${esc(g.name)}</div></div>
        <button class="icon-btn" data-act="ghelp" aria-label="How to play">?</button>
      </div>
      ${body}
    </div>`;
    gs.fresh = false;
    const af = $("[data-autofocus]", app);
    if (af && !af.disabled && matchMedia("(hover: hover)").matches) af.focus({ preventScroll: true });
  }
  function exitGame() {
    if (gs && gs.g.stop) gs.g.stop(gs.st);
    gs = null;
    closeOverlay();
    const target = ui.gameReturnTo === "levels" && ui.levelGameId ? "levels" : (ui.returnTo === "game" || ui.returnTo === "play" ? "home" : ui.returnTo || "home");
    ui.gameReturnTo = null;
    go(target);
  }
  function gameHelp(gameObj) {
    const g = gameObj || (gs && gs.g);
    if (!g) return;
    openOverlay(`<div class="sheet">
      <div class="grabber"></div>
      <div class="help-head" style="${gVars(g)}"><span class="help-art">${gIcon(g)}</span><h2 class="h-display" style="font-size:22px">${esc(g.name)}</h2></div>
      <div class="settings">${(g.how || []).map((h, i) => `<div class="set-row"><span><small style="color:var(--gold);font-weight:700">Step ${i + 1}</small>${esc(h)}</span></div>`).join("")}</div>
      <button class="btn btn-gold btn-block" style="margin-top:16px" data-act="close">Got it</button>
    </div>`);
  }
  function gameAct(el) {
    if (!gs) return;
    const a = el.dataset.g;
    if (a === "again") { startGame(gs.g.id, gs.st.level || 1, { src: gs.st.src, endless: !!gs.st.endless }); return; }
    if (a === "nextlvl") { startGame(gs.g.id, +el.dataset.lvl || ((gs.st.level || 1) + 1), { src: gs.st.src }); return; }
    if (a === "levels") {
      if (ui.gameReturnTo === "levels") history.back();
      else { ui.gameReturnTo = "levels"; openLevels(gs.g.id); }
      return;
    }
    if (a === "exit") { history.back(); return; }
    if (!gs.g.act) return;
    const st = gs.st;
    const r = gs.g.act(st, a, el);
    if (r !== false && gs && gs.st === st) renderGame();
  }

  /* ---------------- Gameplay ---------------- */
  function startCase(id, opts = {}) {
    const c = BY_ID[id];
    if (!c) return;
    closeOverlay();
    recordRecent("detective");
    const attempted = statusOf(c) !== "new";
    const backTarget = opts.detLevel && ui.view === "levels" ? "levels" : (ui.view === "play" ? (ui.playReturnTo || ui.returnTo || "home") : ui.view);
    if (ui.view !== "levels" && ui.view !== "play") ui.returnTo = ui.view;
    ui.playReturnTo = backTarget;
    play = {
      c, order: shuffle([0, 1, 2, 3]), elapsed: 0, t0: 0, running: false, raf: 0,
      clue: false, done: false, modal: false, lastSec: null,
      detLevel: opts.detLevel || null,
      practice: attempted, daily: c.id === dailyCase().id && !attempted,
      typed: typedMode(),
    };
    if (ui.view !== "play") history.pushState({ play: 1 }, "");
    ui.view = "play";
    render();
    play.fresh = false;
    app.scrollTop = 0;
    SFX.open();
    haptic(12);
    startTimer();
  }

  function startTimer() { play.t0 = performance.now(); play.running = true; cancelAnimationFrame(play.raf); loop(); }
  function pauseTimer() {
    if (play && play.running) { play.elapsed += (performance.now() - play.t0) / 1000; play.running = false; cancelAnimationFrame(play.raf); }
  }
  function resumeTimer() { if (play && !play.done && !play.timedOut && !play.checking && !play.running && !play.modal && !document.hidden) startTimer(); }
  function loop() {
    if (!play || !play.running) return;
    const el = play.elapsed + (performance.now() - play.t0) / 1000;
    drawTimer(el);
    if (!S.settings.relaxed && el >= LIMIT) { play.elapsed = LIMIT; play.running = false; timeUp(); return; }
    play.raf = requestAnimationFrame(loop);
  }
  function drawTimer(el) {
    const ring = $("#ring"), secs = $("#secs"), timer = $("#timer");
    if (!ring) return;
    if (S.settings.relaxed) {
      const s = Math.floor(el);
      if (s !== play.lastSec) { play.lastSec = s; secs.textContent = s; }
      return;
    }
    const rem = Math.max(0, LIMIT - el);
    ring.style.strokeDashoffset = String(CIRC * (1 - rem / LIMIT));
    const s = Math.ceil(rem);
    if (s !== play.lastSec) {
      play.lastSec = s;
      secs.textContent = s;
      const warn = s <= 10;
      timer.classList.toggle("warn", warn);
      if (warn && s > 0) { SFX.tick(s <= 5); if (s <= 5) haptic(8); }
    }
  }

  function revealButtons(chosenDi) {
    $$(".opt").forEach((b) => {
      const di = +b.dataset.i, oi = play.order[di];
      b.disabled = true;
      if (oi === 0) b.classList.add("is-right");
      else if (di === chosenDi) b.classList.add("is-wrong");
      else b.classList.add("is-dim");
    });
    $$(".play-actions .btn").forEach((b) => (b.disabled = true));
  }

  function answer(di) {
    if (!play || play.done) return;
    pauseTimer();
    play.done = true;
    const win = play.order[di] === 0;
    revealButtons(di);
    if (win) { SFX.correct(); haptic([18, 40, 18]); } else { SFX.wrong(); haptic([70, 50, 70]); }
    setTimeout(() => finish(win ? "win" : "wrong"), 950);
  }
  function timeUp() {
    // The clock ran out: it counts as a miss, but the answer stays sealed until the player asks for it.
    play.timedOut = true;
    if (!play.practice) { S.attempts++; S.failed[play.c.id] = Date.now(); S.run = 0; save(); }
    const timer = $("#timer");
    if (timer) {
      timer.classList.remove("warn");
      timer.classList.add("over");
      $("#secs").textContent = "0";
      $("#timer small").textContent = "TIME UP";
    }
    SFX.timeout();
    haptic(220);
    timeUpModal();
  }
  function timeUpModal() {
    play.modal = true;
    openOverlay(`<div class="modal" style="text-align:center">
      <div class="a-ico" style="width:56px;height:56px;margin:0 auto 14px">${svg("hourglass")}</div>
      <h2 class="serif" style="font-size:24px;margin-bottom:6px">Time’s up!</h2>
      <p class="muted" style="margin:0 0 20px">${play.practice ? "The clock ran out." : "No XP this time."} The answer stays sealed. Keep thinking as long as you like, or reveal it.</p>
      <div class="verdict-actions"><div class="row">
        <button class="btn btn-ghost" data-act="tu-reveal">Reveal answer</button>
        <button class="btn btn-gold" data-act="tu-keep">Keep thinking</button>
      </div></div></div>`, { center: true, onDismiss: keepThinking });
  }
  function keepThinking() {
    closeOverlay();
    if (play) play.modal = false;
    const g = $('[data-act="giveup"]');
    if (g) g.innerHTML = `${svg("eye")} Reveal answer`;
  }
  function revealAfterTimeout() {
    closeOverlay();
    if (!play || play.done) return;
    play.modal = false;
    play.done = true;
    revealButtons(-1);
    SFX.wrong();
    setTimeout(() => finish("timeout"), 800);
  }
  function giveUp() {
    if (!play || play.done) return;
    pauseTimer();
    play.done = true;
    revealButtons(-1);
    SFX.wrong();
    setTimeout(() => finish(play.timedOut ? "timeout" : "gaveup"), 800);
  }
  function rerenderPlay() {
    if (!play || ui.view !== "play") return;
    const top = app.scrollTop;
    play.lastSec = null;
    render();
    app.scrollTop = top;
    if (!play.timedOut) drawTimer(play.elapsed + (play.running ? (performance.now() - play.t0) / 1000 : 0));
  }
  function submitTyped(form) {
    if (!play || play.done || play.checking) return;
    const guess = String(new FormData(form).get("a") || "").trim();
    if (guess.length < 2) { toast("Type your answer first"); return; }
    const me = play, c = me.c;
    me.draft = guess;
    pauseTimer();
    me.checking = true;
    me.aiMsg = "";
    rerenderPlay();
    AI.judge({ kind: "detective mystery (spot the flaw)", context: c.story, question: c.question, answer: c.options[0], extra: c.solution, guess })
      .then((r) => {
        if (play !== me || me.done) return;
        me.checking = false;
        if (r.verdict === "close") {
          me.aiMsg = "🔎 " + esc(r.feedback || "You're close. Make it sharper.");
          me.aiTone = "close";
          rerenderPlay();
          resumeTimer();
          SFX.clue();
          return;
        }
        const win = r.verdict === "correct";
        Object.assign(me, { done: true, typedFinal: true, typedWin: win, guess, aiFeedback: r.feedback });
        me.aiMsg = win ? "✅ " + esc(r.feedback || "Correct!") : "❌ " + esc(r.feedback || "Not quite.");
        me.aiTone = win ? "ok" : "bad";
        rerenderPlay();
        $$(".play-actions .btn").forEach((b) => (b.disabled = true));
        setTimeout(() => { if (play === me) finish(win ? "win" : "wrong"); }, 900);
        if (win) { SFX.correct(); haptic([18, 40, 18]); } else { SFX.wrong(); haptic([70, 50, 70]); }
      })
      .catch((err) => {
        if (play !== me || me.done) { if (err) console.error(err); return; }
        me.checking = false;
        me.typed = false;
        me.freeOpts = true; // not the player's fault: no penalty for the options
        toast((err && err.message ? err.message : "Couldn't reach Gemini") + ". Showing options instead.");
        rerenderPlay();
        resumeTimer();
      });
  }
  function showOptions() {
    if (!play || play.done || play.checking || !play.typed) return;
    play.typed = false;
    if (!play.freeOpts) play.optsAfterTyped = true;
    rerenderPlay();
  }
  function aiSetup() {
    const st = AI.status();
    openOverlay(`<div class="modal">
      <h2 class="serif" style="font-size:22px;margin-bottom:6px">✨ Gemini answer checking</h2>
      <p class="muted" style="margin:0 0 14px;font-size:14px">Online, you type your answers and Gemini checks them. Offline, the multiple-choice options come back automatically.</p>
      ${st === "server" && !AI.key ? '<div class="ai-msg ok" style="margin-bottom:12px">This site already has Gemini connected. A personal key is optional.</div>' : ""}
      <form class="g-form col" data-aiform="1" autocomplete="off" style="margin-top:0">
        <label class="fld">Gemini API key<input name="key" type="password" value="${esc(AI.key)}" placeholder="Paste your key from Google AI Studio" spellcheck="false" /></label>
        <label class="fld">Model <span class="muted">(optional)</span><input name="model" value="${esc(AI.model)}" placeholder="${AI.defaultModel}" spellcheck="false" /></label>
        <div id="ai-test"></div>
        <div class="row2" style="margin-top:2px"><button type="button" class="btn btn-ghost" data-act="aiclear">Remove key</button><button class="btn btn-gold">Save &amp; test</button></div>
      </form>
      <p class="muted" style="font-size:12px;margin:12px 0 0">Get a free key at <b>aistudio.google.com</b> → Get API key. It's stored only on this device and sent only to Google.</p>
      <button class="btn btn-ghost btn-block" style="margin-top:12px" data-act="close">Done</button>
    </div>`, { center: true });
  }
  function aiSave(form) {
    const fd = new FormData(form), key = String(fd.get("key") || "").trim(), model = String(fd.get("model") || "").trim();
    const out = $("#ai-test");
    AI.save(key, model);
    if (ui.view === "profile") render();
    if (!key) { out.innerHTML = '<div class="ai-msg">Key removed on this device.</div>'; return; }
    out.innerHTML = '<div class="ai-msg"><span class="spin"></span> Testing the connection…</div>';
    AI.test(key, model).then(
      () => { out.innerHTML = '<div class="ai-msg ok">✅ Connected! Cases and quizzes will ask you to type answers when you\'re online.</div>'; },
      (e) => { out.innerHTML = `<div class="ai-msg bad">❌ ${esc(e.message || "Couldn't connect")}</div>`; }
    );
  }
  function useClue() {
    if (!play || play.done || play.clue) return;
    play.clue = true;
    $("#clue-slot").innerHTML = clueBox();
    const btn = $('[data-act="clue"]');
    if (btn) btn.disabled = true;
    SFX.clue();
    haptic(10);
  }

  function finish(result) {
    const c = play.c, t = play.elapsed, win = result === "win";
    const rankBefore = rankOf(S.xp);
    let pts = 0;
    const parts = [];
    let fresh = [];

    if (!play.practice && !play.timedOut) {
      S.attempts++;
      if (win) {
        const base = c.difficulty * 100;
        parts.push(["Case solved", base]);
        const tb = S.settings.relaxed ? 0 : Math.round(Math.max(0, LIMIT - t) * 3);
        if (tb) parts.push(["Speed bonus", tb]);
        pts = base + tb;
        if (play.typedWin) { const b = Math.round(pts / 2); pts += b; parts.push(["Typed answer", b]); }
        else if (play.optsAfterTyped) { const cut = Math.round(pts / 2); pts -= cut; parts.push(["Options shown", -cut]); }
        if (play.clue) { const cut = Math.round(pts / 2); pts -= cut; parts.push(["Clue used", -cut]); }
        if (play.daily) { parts.push(["Daily ×2", pts]); pts *= 2; S.dailyDone[dayKey()] = 1; }
        S.xp += pts;
        S.wins++;
        S.totalTime += t;
        S.solved[c.id] = { p: pts, t: Math.round(t * 10) / 10, clue: play.clue, at: Date.now() };
        S.run++;
        S.bestRun = Math.max(S.bestRun, S.run);
        if (!play.clue) S.noClue++;
        if (c.difficulty === 3) S.hardSolved++;
        recordDay();
      } else {
        S.failed[c.id] = Date.now();
        S.run = 0;
      }
    } else if (win && !S.solved[c.id]) {
      // cracked on a replay or after the clock ran out: counts toward completion, no XP
      delete S.failed[c.id];
      S.solved[c.id] = { p: 0, t: Math.round(t * 10) / 10, clue: play.clue, at: Date.now(), practice: true };
    }
    const detProg = win ? unlockProgress("detective", play.detLevel || Math.min(6, Math.max(1, c.difficulty * 2 - 1)), true, 1) : { unlockedNext: null, nextLevel: null };
    fresh = checkAch({ win, t });
    save();
    const rankAfter = rankOf(S.xp);
    showVerdict(result, pts, parts, fresh, rankAfter.i > rankBefore.i ? rankAfter : null, detProg);
  }

  function showVerdict(result, pts, parts, fresh, promoted, detProg = {}) {
    const c = play.c, win = result === "win";
    const late = play.timedOut;
    const stamp = win && late ? "SOLVED LATE" : win ? "CASE CLOSED" : result === "timeout" ? "TIME’S UP" : result === "gaveup" ? "CASE COLD" : "WRONG SUSPECT";
    const sub = win && late
      ? "Cracked after the clock ran out. Sharp, but no XP."
      : result === "timeout" && late ? "You opened the sealed file after time ran out."
      : win
      ? `Solved in <b>${fmtT(play.elapsed)}</b>${play.clue ? " with a clue" : ""}`
      : result === "timeout" ? "The trail went cold." : result === "gaveup" ? "You opened the sealed file." : "The real culprit walks free… for now.";
    const unlocks = [
      detProg && detProg.unlockedNext ? `<div class="unlock"><div class="a-ico">🔓</div><div><div class="eyebrow gold">Level unlocked</div><b>Detective Level ${detProg.unlockedNext} is now open!</b></div></div>` : "",
      promoted ? `<div class="unlock"><div class="a-ico rank-emblem" style="width:44px;height:44px;border-radius:13px">${emblem(promoted.i)}</div><div><div class="eyebrow gold">Promotion</div><b>You’re now a ${promoted.name}!</b></div></div>` : "",
      ...fresh.map((a) => `<div class="unlock"><div class="a-ico">${svg(a.icon)}</div><div><div class="eyebrow gold">Commendation unlocked</div><b>${a.name}</b> <span class="muted" style="font-size:13px">· ${a.desc}</span></div></div>`),
    ].join("");
    const next = nextUnattempted(c.no, ui.returnTo === "cases" && ui.cat !== "all" ? ui.cat : null) || nextUnattempted(c.no);
    const scoreBlock = play.practice || late
      ? `<div class="breakdown"><span class="badge dim">${play.practice ? "Practice replay" : "Time ran out"} · no XP</span></div>`
      : `<div class="points"><b id="pts">0</b><span>XP</span></div>
         <div class="breakdown">${parts.map(([k, v]) => `<span class="badge ${v < 0 ? "red" : "dim"}">${k} ${v < 0 ? "−" + Math.abs(v) : "+" + v}</span>`).join("") || `<span class="badge dim">No XP this time</span>`}</div>`;

    const primaryCaseBtn = play.detLevel
      ? (detProg && detProg.unlockedNext
        ? `<button class="btn btn-gold btn-block" data-act="playdet" data-lvl="${detProg.unlockedNext}">Play Level ${detProg.unlockedNext} ${svg("arrow")}</button>`
        : `<button class="btn btn-gold btn-block" data-act="playdet" data-lvl="${play.detLevel}">Next Level ${play.detLevel} case ${svg("arrow")}</button>`)
      : (next
        ? `<button class="btn btn-gold btn-block" data-act="play" data-id="${next.id}">Next case ${caseNo(next)} ${svg("arrow")}</button>`
        : `<button class="btn btn-gold btn-block" data-act="done">Every case attempted — back to HQ</button>`);

    openOverlay(`<div class="sheet verdict" role="dialog" aria-label="Verdict">
      <div class="grabber"></div>
      <div class="stamp ${win ? "win" : "lose"}">${stamp}</div>
      <div class="v-title">Case ${caseNo(c)} · ${esc(c.title)}</div>
      <div class="muted" style="font-size:14px;margin-top:2px">${sub}</div>
      ${scoreBlock}
      ${unlocks}
      ${play.typedFinal ? `<div class="ai-verdict"><div class="eyebrow">Your answer</div><p>“${esc(play.guess)}”</p>${play.aiFeedback ? `<p class="muted">✨ Gemini: ${esc(play.aiFeedback)}</p>` : ""}</div>` : ""}
      <div class="solution">
        <div class="eyebrow">The truth</div>
        <div class="ans">${esc(c.options[0])}</div>
        <p>${esc(c.solution)}</p>
      </div>
      <div class="verdict-actions">
        ${primaryCaseBtn}
        <div class="row">
          <button class="btn btn-ghost" data-act="share">${svg("share")} Challenge</button>
          <button class="btn btn-ghost" data-act="done">${ui.playReturnTo === "levels" ? "All levels" : ui.returnTo === "cases" ? "Case files" : "Home"}</button>
        </div>
      </div>
    </div>`, { dismiss: false });

    setTimeout(() => { SFX.stamp(); haptic(30); }, 380);
    if (win) setTimeout(() => confetti(), 420);
    if (fresh.length || promoted) setTimeout(() => SFX.unlockAch(), 1100);
    if (!play.practice && !late && pts) countUp($("#pts"), pts);
  }

  function countUp(el, to) {
    if (!el) return;
    const t0 = performance.now(), dur = 900;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 450);
  }

  function leavePlay() {
    if (!play) return;
    if (play.done) { history.back(); return; }
    confirmQuit();
  }
  function confirmQuit() {
    pauseTimer();
    play.modal = true;
    openOverlay(`<div class="modal" style="text-align:center">
      <div class="a-ico" style="width:56px;height:56px;margin:0 auto 14px">${svg("hourglass")}</div>
      <h2 class="serif" style="font-size:22px;margin-bottom:6px">Walk away from the case?</h2>
      <p class="muted" style="margin:0 0 20px">${play.practice ? "This is a practice replay — nothing is lost." : play.timedOut ? "Time already ran out, so nothing more is lost." : "The file will go cold and count as a miss."}</p>
      <div class="verdict-actions"><div class="row">
        <button class="btn btn-ghost" data-act="quit">Walk away</button>
        <button class="btn btn-gold" data-act="stay">Keep going</button>
      </div></div></div>`, { center: true, onDismiss: stay });
  }
  function stay() { closeOverlay(); if (play) { play.modal = false; resumeTimer(); } }
  function quit() {
    if (play && !play.done) {
      play.done = true;
      if (!play.practice && !play.timedOut) { S.attempts++; S.failed[play.c.id] = Date.now(); S.run = 0; save(); }
    }
    closeOverlay();
    history.back();
  }
  function exitPlay() {
    if (play) { cancelAnimationFrame(play.raf); play.running = false; }
    play = null;
    closeOverlay();
    const target = ui.playReturnTo === "levels" && ui.levelGameId ? "levels" : (ui.returnTo || "home");
    ui.playReturnTo = null;
    go(target);
  }

  function shareCase() {
    const c = play ? play.c : null;
    if (!c) return;
    const s = S.solved[c.id];
    const brag = s && !s.practice ? `I cracked it in ${fmtT(s.t)}. Can you? 🔍` : "Can you crack it in 60 seconds? 🔍";
    const text = `🕵️ Case ${caseNo(c)}: “${c.title}”\n\n${c.story}\n\n${c.question}\n\n${brag}\n— 1 Minute Mysteries`;
    const url = location.protocol.startsWith("http") ? location.origin + location.pathname : undefined;
    if (navigator.share) navigator.share({ title: "1 Minute Mysteries", text, url }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text + (url ? "\n" + url : "")).then(() => toast("Case copied — send it to a friend!"), () => toast("Couldn’t copy"));
  }

  /* ---------------- Overlays ---------------- */
  const root = $("#overlay-root");
  let overlayOpts = {};
  function openOverlay(html, opts = {}) {
    overlayOpts = opts;
    root.innerHTML = `<div class="overlay ${opts.center ? "center" : ""}" data-overlay>${html}</div>`;
  }
  function closeOverlay() { root.innerHTML = ""; overlayOpts = {}; }
  root.addEventListener("click", (e) => {
    if (e.target.matches("[data-overlay]") && overlayOpts.dismiss !== false) {
      if (overlayOpts.onDismiss) overlayOpts.onDismiss(); else closeOverlay();
    }
  });

  const ONBOARD = [
    { icon: "folder", title: "Read the file", text: "Every case is a short story with one fatal flaw — a lie, a slip, a clue left behind." },
    { icon: "hourglass", title: "60 seconds", text: "The clock starts when the file opens. Spot the flaw and pick the truth before time runs out." },
    { icon: "crown", title: "Rise through the ranks", text: "Faster solves earn more XP. Clues cost half. Climb from Rookie to Myth." },
  ];
  function onboarding(step = 0) {
    const s = ONBOARD[step], last = step === ONBOARD.length - 1;
    openOverlay(`<div class="modal onboard">
      <div class="ob-art">${svg(s.icon)}</div>
      <h2>${s.title}</h2><p>${s.text}</p>
      <div class="dots">${ONBOARD.map((_, i) => `<i class="${i === step ? "on" : ""}"></i>`).join("")}</div>
      <button class="btn btn-gold btn-block" data-act="ob" data-step="${step + 1}">${last ? "Start investigating" : "Next"}</button>
    </div>`, { center: true, dismiss: false });
  }
  function howTo() {
    openOverlay(`<div class="sheet">
      <div class="grabber"></div>
      <h2 class="h-display" style="font-size:26px;margin-bottom:14px">How to play</h2>
      <div class="settings">
        <div class="set-row"><span>Read the case<small>Every detail matters. The flaw is always in the text.</small></span></div>
        <div class="set-row"><span>Beat the clock<small>60 seconds per case. If time runs out, the answer stays hidden. Keep thinking (no XP) or tap Reveal. Relaxed mode turns the timer off.</small></span></div>
        <div class="set-row"><span>Scoring<small>Easy 100 · Medium 200 · Hard 300 XP, plus 3 XP for every second left.</small></span></div>
        <div class="set-row"><span>Typed answers<small>Online with Gemini set up, you type the answer instead of picking one: +50% XP. Gemini forgives spelling and Tanglish. Stuck? Show the options for half XP. Offline, it's multiple choice.</small></span></div>
        <div class="set-row"><span>Clues<small>Stuck? A clue nudges you but halves the case’s XP.</small></span></div>
        <div class="set-row"><span>Daily case<small>A new featured case every midnight, worth double XP.</small></span></div>
        <div class="set-row"><span>Replays<small>Missed one? Reopen it any time for practice — no XP, but it counts toward completion.</small></span></div>
      </div>
      <button class="btn btn-gold btn-block" style="margin-top:16px" data-act="close">Got it</button>
    </div>`);
  }
  function confirmReset() {
    openOverlay(`<div class="modal" style="text-align:center">
      <h2 class="serif" style="font-size:22px;margin-bottom:6px">Reset all progress?</h2>
      <p class="muted" style="margin:0 0 20px">Your XP, solved cases, streaks and commendations will be erased. This can’t be undone.</p>
      <div class="verdict-actions"><div class="row">
        <button class="btn btn-ghost" data-act="close">Cancel</button>
        <button class="btn btn-gold" style="background:var(--red);color:#fff;box-shadow:none" data-act="doreset">Reset</button>
      </div></div></div>`, { center: true });
  }

  /* ---------------- Confetti ---------------- */
  const fx = $("#fx");
  const fctx = fx.getContext("2d");
  let parts = [], fxRaf = 0;
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    fx.width = innerWidth * dpr; fx.height = innerHeight * dpr;
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = ["#f6d78c", "#e0b453", "#f1e7d3", "#3ecf8e", "#ffffff"];
    const cx = innerWidth / 2, cy = innerHeight * 0.28;
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 8;
      parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 3 + Math.random() * 4, c: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 1 });
    }
    cancelAnimationFrame(fxRaf);
    const step = () => {
      fctx.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.vy += 0.22; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.009;
        fctx.save(); fctx.globalAlpha = Math.max(0, p.life); fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        fctx.fillStyle = p.c; fctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); fctx.restore();
      }
      if (parts.length) fxRaf = requestAnimationFrame(step); else fctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    step();
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("click", (e) => {
    SFX.unlock();
    const gel = e.target.closest("[data-g]");
    if (gel && gs && ui.view === "game") { if (!gel.disabled) gameAct(gel); return; }
    const tab = e.target.closest("[data-tab]");
    if (tab && !e.target.closest("[data-act]")) {
      SFX.tap();
      if (ui.view === "play") return;
      closeOverlay();
      go(tab.dataset.tab);
      return;
    }
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    switch (act) {
      case "play": startCase(el.dataset.id); break;
      case "playdet": startDetectiveLevel(+el.dataset.lvl || 1); break;
      case "levels": openLevels(el.dataset.id); break;
      case "playlvl": startGame(el.dataset.id, +el.dataset.lvl || 1, { src: ui.levelSrc }); break;
      case "playendless": startGame(el.dataset.id, 1, { endless: true }); break;
      case "lockedlvl":
        el.classList.remove("shake");
        void el.offsetWidth;
        el.classList.add("shake");
        haptic([20, 30, 20]);
        toast(el.dataset.req || "Complete the previous level to unlock");
        break;
      case "lvlsrc": SFX.tap(); ui.levelSrc = el.dataset.v || "curated"; render(); break;
      case "lvlhelp": gameHelp((games(), GBY[ui.levelGameId])); break;
      case "lvlback": SFX.tap(); if (history.state && history.state.levels) history.back(); else go(ui.returnTo || "home"); break;
      case "hcat": SFX.tap(); ui.homeCat = el.dataset.cat || "all"; render(); break;
      case "game": openLevels(el.dataset.id); break;
      case "gexit": history.back(); break;
      case "ghelp": gameHelp(); break;
      case "random": {
        const pool = CASES.filter((c) => statusOf(c) === "new");
        const pick = (pool.length ? pool : CASES)[Math.floor(Math.random() * (pool.length || N))];
        if (pick) startCase(pick.id);
        break;
      }
      case "cat": SFX.tap(); ui.cat = el.dataset.cat; ui.diff = 0; go("cases"); break;
      case "fcat": SFX.tap(); ui.cat = el.dataset.cat; render(); break;
      case "fdiff": SFX.tap(); ui.diff = +el.dataset.diff; render(); break;
      case "answer": answer(+el.dataset.i); break;
      case "clue": useClue(); break;
      case "giveup": giveUp(); break;
      case "leave": leavePlay(); break;
      case "stay": stay(); break;
      case "tu-keep": keepThinking(); break;
      case "showopts": showOptions(); break;
      case "aisetup": aiSetup(); break;
      case "aiclear": { AI.clear(); const f = $("[data-aiform]"); if (f) { f.key.value = ""; f.model.value = ""; } $("#ai-test").innerHTML = '<div class="ai-msg">Key removed on this device.</div>'; if (ui.view === "profile") render(); break; }
      case "tu-reveal": revealAfterTimeout(); break;
      case "quit": quit(); break;
      case "done": history.back(); break;
      case "share": shareCase(); break;
      case "sound":
        S.settings.sound = !S.settings.sound; SFX.enabled = S.settings.sound; save();
        el.innerHTML = svg(S.settings.sound ? "vol" : "mute");
        break;
      case "toggle": {
        const k = el.dataset.key;
        S.settings[k] = !S.settings[k];
        if (k === "sound") SFX.enabled = S.settings.sound;
        save(); SFX.tap(); haptic(8);
        $(".switch", el).classList.toggle("on", S.settings[k]);
        if (k === "typed") render();
        break;
      }
      case "howto": howTo(); break;
      case "close": closeOverlay(); break;
      case "reset": confirmReset(); break;
      case "doreset": {
        const keep = S.settings;
        S = DEFAULT(); S.settings = keep; S.onboarded = true; save();
        closeOverlay(); render(); toast("Progress wiped. Fresh badge, fresh cases.");
        break;
      }
      case "ob": {
        const n = +el.dataset.step;
        if (n >= ONBOARD.length) { S.onboarded = true; save(); closeOverlay(); } else onboarding(n);
        break;
      }
      case "install":
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; render(); }); }
        break;
    }
  });

  document.addEventListener("submit", (e) => {
    const pf = e.target.closest("form[data-pform]");
    if (pf) { e.preventDefault(); submitTyped(pf); return; }
    const af = e.target.closest("form[data-aiform]");
    if (af) { e.preventDefault(); aiSave(af); return; }
    const f = e.target.closest("form[data-gform]");
    if (!f) return;
    e.preventDefault();
    if (!gs || !gs.g.submit) return;
    const st = gs.st;
    const r = gs.g.submit(st, f.dataset.gform, Object.fromEntries(new FormData(f)));
    if (r !== false && gs && gs.st === st) renderGame();
  });
  document.addEventListener("change", (e) => {
    if (!gs || ui.view !== "game" || !gs.g.change) return;
    if (gs.g.change(gs.st, e.target)) renderGame();
  });

  window.addEventListener("popstate", () => {
    if (ui.view === "game") { exitGame(); return; }
    if (ui.view === "play") {
      if (play && !play.done) { history.pushState({ play: 1 }, ""); if (!play.modal) confirmQuit(); }
      else exitPlay();
      return;
    }
    if (ui.view === "levels") {
      if (root.innerHTML) closeOverlay();
      else go(ui.returnTo || "home");
      return;
    }
    if (root.innerHTML) closeOverlay();
  });

  document.addEventListener("keydown", (e) => {
    if (ui.view === "game" && gs) {
      if (root.innerHTML) { if (e.key === "Escape") closeOverlay(); return; }
      if (e.target.matches && e.target.matches("input, select, textarea")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (gs.g.key && gs.g.key(gs.st, e.key)) { e.preventDefault(); renderGame(); }
      return;
    }
    if (ui.view !== "play" || !play) return;
    if (e.target.matches && e.target.matches("input, textarea, select")) {
      if (e.key === "Enter" && !e.shiftKey && e.target.name === "a") { e.preventDefault(); e.target.form.requestSubmit(); }
      return;
    }
    if (play.modal) { if (e.key === "Escape") (play.timedOut && !$('[data-act="stay"]') ? keepThinking : stay)(); return; }
    const k = e.key.toLowerCase();
    const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
    if (!play.done && k in map) answer(map[k]);
    else if (k === "h" && !play.done) useClue();
    else if (k === "escape" && !play.done) leavePlay();
    else if ((k === "enter" || k === "n") && play.done) { const n = $('.verdict [data-act="play"]'); if (n) n.click(); }
  });

  document.addEventListener("visibilitychange", () => { if (document.hidden) pauseTimer(); else resumeTimer(); });

  // Keep the daily countdown fresh while sitting on the home screen.
  setInterval(() => { if (ui.view === "home" && !root.innerHTML) render(); }, 60000);

  window.addEventListener("online", () => setTimeout(() => { if (ui.view === "profile" && !root.innerHTML) render(); }, 1500));
  window.addEventListener("offline", () => { if (ui.view === "profile" && !root.innerHTML) render(); });

  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; if (ui.view === "profile") render(); });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  /* ---------------- Boot ---------------- */
  history.replaceState({ root: 1 }, "");
  render();
  const splash = document.createElement("div");
  splash.className = "splash";
  splash.innerHTML = `<div class="s-inner"><div class="s-mark">${LOGO}</div><div class="s-name">Minute Mysteries</div><div class="s-tag">60 seconds. One truth.</div></div>`;
  $("#shell").appendChild(splash);
  setTimeout(() => { splash.remove(); if (!S.onboarded) onboarding(0); }, 1850);
})();
