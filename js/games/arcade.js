/* ==========================================================
   Games arcade — 13 mini-games + link to detective cases.
   app.js calls GAMES_INIT(api) once and hosts whichever game is open.
   ========================================================== */
window.GAMES_INIT = function (api) {
  "use strict";
  const { esc, shuffle, sample, pick } = api;
  const D = window.GDATA || {};
  const DIFF_NAMES = { 1: "Easy", 2: "Moderate", 3: "Hard" };
  const DIFF_XP = { 1: 25, 2: 35, 3: 50 };
  const seal = (n) => n * 13 + 7;
  const sealLetters = (s) => s.toUpperCase().replace(/[^A-Z]/g, "").split("").map((ch) => seal(ch.charCodeAt(0) - 64)).join("-");
  const initials = (name) => name.split(/[\s.]+/).filter(Boolean).map((w) => w[0].toUpperCase()).join("");
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ICON_BULB = '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>';
  const ICON_OK = '<svg viewBox="0 0 24 24" class="i-ok"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
  const ICON_NO = '<svg viewBox="0 0 24 24" class="i-no"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const ICON_ARROW = '<svg viewBox="0 0 24 24" class="i-arrow"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ICON_FLAME = '<svg viewBox="0 0 24 24" class="i-flame"><path d="M12 22c4.4 0 7-2.9 7-6.6 0-3.9-2.6-6.2-4.4-8.9-.4 1.9-1.3 3-2.6 3.7.2-3.2-1.2-6.1-4-8.2.2 3.4-1.5 5.4-3 7.4C3.8 11.3 5 12.6 5 15.4 5 19.1 7.6 22 12 22z"/></svg>';
  const ICON_HEART = '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.4-9.2-9.4C1.6 7.5 4 4.2 7.4 4.2c2 0 3.6 1.1 4.6 2.7 1-1.6 2.6-2.7 4.6-2.7 3.4 0 5.8 3.3 4.6 6.9-1.7 5-9.2 9.4-9.2 9.4z"/></svg>';
  const ICON_STAR = '<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>';
  const ICON_INF = '<svg viewBox="0 0 24 24" class="i-inf"><path d="M7 8.5c-2 0-3.5 1.6-3.5 3.5s1.5 3.5 3.5 3.5c3.5 0 6.5-7 10-7 2 0 3.5 1.6 3.5 3.5s-1.5 3.5-3.5 3.5c-3.5 0-6.5-7-10-7z"/></svg>';
  const ICON_UNLOCK = '<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/></svg>';

  const optBtn = (i, html, cls = "", act = "pick", dis = false) =>
    `<button class="opt ${cls}" style="--oi:${i}" data-g="${act}" data-i="${i}" ${dis ? "disabled" : ""}><span class="key">${"ABCD"[i] || i + 1}</span><span>${html}</span></button>`;

  /* ---------- shared end-of-game ---------- */
  function done(st, id, r) {
    st.over = true;
    st.win = !!r.win;
    // Endless runs report level 0 so they never count as clearing a level.
    st.res = api.finish(id, Object.assign({ level: st.endless ? 0 : st.level || 1 }, r));
    if (r.win) { api.sfx.correct(); api.haptic([18, 40, 18]); setTimeout(api.confetti, 250); } else { api.sfx.wrong(); api.haptic([60, 40, 60]); }
  }
  function endHTML(st, stamp, title, body = "", meter = null) {
    const r = st.res || { xp: 0 };
    const lvl = st.level || 1;
    const unlockBanner = r.unlockedNext
      ? `<div class="unlock lvl-unlock"><div class="a-ico">${ICON_UNLOCK}</div><div><b>Level ${r.unlockedNext} unlocked</b><small>The next stop on the map is open.</small></div></div>`
      : "";
    const primaryBtn = st.endless
      ? `<button class="btn btn-gold btn-block" data-g="again">${ICON_INF} Run it again</button>`
      : r.nextLevel
      ? `<button class="btn btn-gold btn-block" data-g="nextlvl" data-lvl="${r.nextLevel}">Play Level ${r.nextLevel} ${ICON_ARROW}</button>
         <button class="btn btn-ghost btn-block" data-g="again">Replay Level ${lvl}</button>`
      : `<button class="btn btn-gold btn-block" data-g="again">Play Level ${lvl} again</button>`;
    // Stars: 1 for a pass, 2 for one miss or fewer, 3 for a perfect round.
    const stars = meter ? (meter.score >= meter.of ? 3 : meter.score >= meter.of - 1 ? 2 : meter.score >= meter.pass ? 1 : 0) : st.win ? 3 : 0;
    const starRow = `<div class="end-stars s${stars}" aria-label="${stars} of 3 stars">${[1, 2, 3].map((k) => `<i class="${k <= stars ? "on" : ""}" style="--k:${k}">${ICON_STAR}</i>`).join("")}</div>`;
    return `<div class="g-end ${st.win ? "is-win" : "is-lose"}">
      ${starRow}
      <div class="stamp ${st.win ? "win" : "lose"}">${stamp}</div>
      <div class="g-end-title">${title}</div>
      ${body}
      <div class="points"><b data-count="${r.xp}">+${r.xp}</b><span>XP</span></div>
      ${r.newBest ? `<div style="margin:-2px 0 12px"><span class="badge gold">New personal best</span></div>` : ""}
      ${unlockBanner}
      ${api.unlocks(r)}
      <div class="verdict-actions" style="margin-top:8px">
        ${primaryBtn}
        <div class="row">
          <button class="btn btn-ghost" data-g="levels">All levels</button>
          <button class="btn btn-ghost" data-g="exit">Done</button>
        </div>
      </div></div>`;
  }
  const hud = (left, right) => `<div class="g-hud"><span>${left}</span><span>${right}</span></div>`;
  const msgBox = (m, tone = "") => (m ? `<div class="g-msg ${tone}">${m}</div>` : "");
  const yesNo = (v) => (v ? "Yes" : "No");

  /* ==========================================================
     Quiz engine with 6-Level progression & Live Gemini
     games 1, 2, 3, 10, 11, 12
     ========================================================== */
  /* Levels come from the real question bank: each difficulty tier is cut into
     non-overlapping sets of about `count` questions, so every level asks
     different questions and the number of levels grows with the bank. */
  function buildLevels(meta, cfg, passNeed) {
    const names = cfg.levels || [];
    const tierName = (d) => (names[(d - 1) * 2] || DIFF_NAMES[d]).replace(/\s+I+$/, "");
    const out = [];
    for (let d = 1; d <= 3; d++) {
      const pool = cfg.bank.filter((x) => (x.d || 1) === d);
      if (!pool.length) continue;
      const parts = Math.max(1, Math.floor(pool.length / cfg.count));
      for (let p = 0; p < parts; p++) {
        const slice = pool.slice(Math.floor((p * pool.length) / parts), Math.floor(((p + 1) * pool.length) / parts));
        const lvl = out.length + 1;
        out.push({
          level: lvl, d, slice, tier: tierName(d), part: p + 1, parts,
          name: `${tierName(d)} ${p + 1}`,
          xp: DIFF_XP[d] * cfg.count,
          sub: `${cfg.count} rounds · ${slice.length} questions`,
          req: lvl === 1 ? "" : `Score ${passNeed}/${cfg.count} on Level ${lvl - 1} to unlock`,
        });
      }
    }
    return out;
  }
  function quiz(meta, cfg) {
    const passNeed = Math.ceil(cfg.count * 0.6);
    const levels = buildLevels(meta, cfg, passNeed);
    const levelSlice = (bank, lvl) => (levels[(lvl || 1) - 1] || levels[0]).slice;
    const levelD = (lvl) => (levels[(lvl || 1) - 1] || levels[0]).d;
    const total = cfg.bank.length;
    return Object.assign({}, meta, {
      levels, total, endless: true, rounds: cfg.count,
      /* Endless run: questions keep coming (Easy → Moderate → Hard) until 3 misses. */
      endlessBatch(st) {
        const d = st.i < 5 ? 1 : st.i < 12 ? 2 : 3;
        const pool = cfg.bank.filter((x) => (x.d || 1) === d);
        const items = api.fresh(`${meta.id}:endless:d${d}`, pool.length ? pool : cfg.bank, 5, cfg.keyFn);
        st.qs.push(...items.map((x) => cfg.map(x, items)));
        st.d = d;
      },
      start(level = 1, opts = {}) {
        if (opts.endless) {
          const st = {
            endless: true, level: 0, lives: 3, d: 1, qs: [], loading: false, src: "curated", fromAI: false,
            i: 0, score: 0, pts: 0, streak: 0, bestStreak: 0, step: 0, picks: [], hinted: false, revealed: false,
            log: [], typed: api.typed(), useOpts: false, checking: false, aiMsg: "", draft: "",
          };
          this.endlessBatch(st);
          return st;
        }
        const lvl = Math.min(levels.length, Math.max(1, +level || 1));
        const d = levelD(lvl);
        const st = {
          level: lvl, d, qs: null, loading: false, loadingMsg: "", src: opts.src || "curated", fromAI: false,
          i: 0, score: 0, pts: 0, streak: 0, bestStreak: 0, step: 0, picks: [], hinted: false, revealed: false,
          log: [], typed: api.typed(), useOpts: false, checking: false, aiMsg: "", draft: "",
        };
        const pool = levelSlice(cfg.bank, lvl);
        const unseen = api.unseenCount(`${meta.id}:L${lvl}`, pool, cfg.keyFn);
        const wantAI = api.aiReady() && (st.src === "ai" || unseen === 0);
        if (wantAI) {
          st.loading = true;
          st.pendingAI = true;
          st.loadingMsg = unseen === 0 && st.src !== "ai"
            ? `Level ${lvl} bank cleared! ✨ Generating fresh ${DIFF_NAMES[d]} questions with Gemini…`
            : `✨ Crafting fresh Level ${lvl} (${DIFF_NAMES[d]}) questions with Gemini…`;
        } else {
          this.launchCurated(st, lvl);
        }
        return st;
      },
      mount(st) {
        if (!st.pendingAI || !st.loading) return;
        st.pendingAI = false;
        api.ai.generateQuiz({
          game: meta.id,
          difficulty: DIFF_NAMES[st.d],
          count: cfg.count,
          exclude: api.seenKeys(meta.id),
        }).then((gen) => {
          if (!api.isActive(st) || !st.loading) return;
          st.fromAI = gen && gen.length > 0;
          this.launchCurated(st, st.level, gen || []);
          api.rerender();
        }).catch(() => {
          if (!api.isActive(st) || !st.loading) return;
          api.toast("Gemini was busy — using curated questions instead.");
          this.launchCurated(st, st.level);
          api.rerender();
        });
      },
      typing(st) { const q = st.qs && st.qs[st.i]; return !!(q && st.typed && q.typed && !st.useOpts); },
      xpBase(st) { return DIFF_XP[st.d || 1] || 25; },
      resolve(st, ok, info) {
        const q = st.qs[st.i];
        const base = this.xpBase(st);
        st.ok = ok;
        st.typedInfo = info || null;
        if (ok) {
          let p = info ? Math.round(base * 1.5) : st.useOpts && st.typed && q.typed && !st.freeOpts ? Math.round(base / 2) : base;
          if (st.hinted) p = Math.round(p / 2);
          st.streak = (st.streak || 0) + 1;
          st.bestStreak = Math.max(st.bestStreak || 0, st.streak);
          if (st.streak >= 3) p += 5 * Math.min(st.streak - 2, 5); // streak bonus
          st.score++; st.pts += p; st.lastPts = p;
          api.sfx.correct(); api.haptic([18, 40, 18]);
        } else {
          st.streak = 0; st.lastPts = 0;
          if (st.endless) st.lives = Math.max(0, st.lives - 1);
          api.sfx.wrong(); api.haptic([60, 40, 60]);
        }
        st.fx = ok ? "ok" : "bad"; // one-shot feedback animation on the next render
        st.log.push({ ok, label: q.label });
        st.revealed = true;
      },
      launchCurated(st, lvl, extraItems = []) {
        const pool = levelSlice(cfg.bank, lvl);
        const need = Math.max(0, cfg.count - extraItems.length);
        const rawCurated = need > 0 ? api.fresh(`${meta.id}:L${lvl}`, pool, need, cfg.keyFn, cfg.movieFn) : [];
        const items = [...extraItems, ...rawCurated];
        if (extraItems.length) {
          api.markSeen(`${meta.id}:L${lvl}`, extraItems.map(cfg.keyFn));
          if (cfg.movieFn) extraItems.forEach((x) => api.markMovie(cfg.movieFn(x)));
        }
        st.qs = items.map((x) => cfg.map(x, items));
        st.loading = false;
      },
      beginTier(st, d) {
        const first = levels.find((L) => L.d === d) || levels[0];
        const lvl = first.level;
        st.level = lvl; st.d = first.d;
        this.launchCurated(st, lvl);
        return true;
      },
      render(st) {
        if (st.loading) {
          return `<div class="g-card" style="text-align:center;padding:28px 18px">
            <div class="eyebrow">Level ${st.level} · ${DIFF_NAMES[st.d]}</div>
            <div class="g-prompt" style="margin-top:10px"><span class="spin" style="width:18px;height:18px"></span></div>
            <p class="muted" style="margin:12px 0 0">${esc(st.loadingMsg)}</p>
          </div>`;
        }
        if (st.over) {
          const recap = `<div class="g-recap">${st.log.map((l, i) => `<div class="${l.ok ? "ok" : "bad"}" style="--i:${i}"><i>${l.ok ? ICON_OK : ICON_NO}</i><span>${l.label}</span></div>`).join("")}</div>`;
          if (st.endless) {
            return endHTML(st, `${st.score}`, `Endless run · ${st.score} correct`, `<p class="g-end-sub">Best streak ${st.bestStreak} · reached ${DIFF_NAMES[st.d]} questions</p>${recap}`);
          }
          const L = levels[st.level - 1] || {};
          return endHTML(st, `${st.score}/${st.qs.length}`, `Level ${st.level} · ${esc(L.name || DIFF_NAMES[st.d])}`, recap, { score: st.score, of: st.qs.length, pass: passNeed });
        }
        const q = st.qs[st.i];
        const steps = q.steps.slice(0, st.step + 1).map((s, si) => {
          const locked = si < st.step || st.revealed;
          const opts = s.options.map((o, oi) => {
            let cls = "";
            if (locked) {
              if (oi === s.answer && (si < st.step || st.revealed)) cls = "is-right";
              else if (oi === st.picks[si]) cls = "is-wrong";
              else cls = "is-dim";
            }
            return optBtn(oi, o, cls, "pick", locked);
          }).join("");
          return `<div class="g-step"><div class="eyebrow">${s.label}</div><div class="options">${opts}</div></div>`;
        }).join("");
        const hintBox = q.hint && (st.hinted || st.revealed) ? `<div class="clue-box">${ICON_BULB}<span>${q.hint}</span></div>` : "";
        const typing = this.typing(st);
        const typedBox = typing && !st.revealed ? `<form class="g-form col" data-gform="typed" autocomplete="off" style="margin-top:14px">
            <div class="eyebrow">${q.typed.label} <span class="muted" style="letter-spacing:0;text-transform:none;font-weight:600">· Gemini checks it</span></div>
            <input name="a" placeholder="${esc(q.typed.ph)}" value="${esc(st.draft)}" data-autofocus ${st.checking ? "disabled" : ""} spellcheck="false" />
            ${st.aiMsg ? `<div class="ai-msg ${st.aiTone || ""}">${st.aiMsg}</div>` : ""}
            <button class="btn btn-gold" ${st.checking ? "disabled" : ""}>${st.checking ? '<span class="spin"></span> Checking…' : "Check answer"}</button>
          </form>
          <button class="link-btn" data-g="opts" ${st.checking ? "disabled" : ""}>Show options instead (half points)</button>` : "";
        const typedReveal = st.typedInfo ? `<div class="muted" style="font-size:13px;margin-bottom:6px">You typed: “${esc(st.typedInfo.guess)}”${st.typedInfo.feedback ? `<br>✨ ${esc(st.typedInfo.feedback)}` : ""}</div>` : "";
        const fx = st.fx || ""; st.fx = "";
        const L = levels[st.level - 1] || {};
        const track = st.endless
          ? `<div class="qz-lives" aria-label="${st.lives} lives left">${[0, 1, 2].map((k) => `<i class="${k < st.lives ? "on" : "lost"} ${fx === "bad" && k === st.lives ? "pop" : ""}">${ICON_HEART}</i>`).join("")}<span>Question ${st.i + 1}</span></div>`
          : `<div class="qz-track" style="--n:${st.qs.length}" aria-label="Round ${st.i + 1} of ${st.qs.length}">${st.qs.map((_, k) => {
              const lg = st.log[k];
              return `<i class="${lg ? (lg.ok ? "ok" : "bad") : k === st.i ? "now" : ""}"></i>`;
            }).join("")}</div>`;
        const streakOn = (st.streak || 0) >= 2;
        const head = `<div class="qz-hud">
            <div class="qz-row">
              <span class="qz-tier d${st.d}">${st.endless ? `${ICON_INF} Endless` : `Lvl ${st.level}`} <b>${DIFF_NAMES[st.d]}</b></span>
              <span class="qz-streak ${streakOn ? "on" : ""} ${fx === "ok" && streakOn ? "bump" : ""}" title="Streak">${ICON_FLAME}<b>${st.streak || 0}</b></span>
              <span class="qz-score ${fx === "ok" ? "bump" : ""}"><b>${st.pts}</b> XP</span>
            </div>
            ${track}
          </div>`;
        const floatPts = fx === "ok" && st.lastPts ? `<span class="qz-float">+${st.lastPts}</span>` : "";
        return `${head}
          <div class="g-card qz-card ${fx ? "fx-" + fx : ""} ${q.big ? "is-big" : ""}" style="--qi:${st.i}">
            <div class="qz-kicker">${q.kicker}${st.fromAI ? ` <span class="qz-ai">Gemini</span>` : ""}</div>
            <div class="g-prompt ${q.big ? "big" : ""}">${q.prompt}</div>
            ${floatPts}
          </div>
          ${hintBox}${typing ? typedBox : steps}
          ${st.revealed
            ? `<div class="g-reveal ${st.ok ? "ok" : "bad"}"><div class="g-reveal-head">${st.ok ? ICON_OK : ICON_NO}<b>${st.ok ? (st.streak >= 3 ? `${st.streak} in a row!` : "Correct") : "Not quite"}</b></div>${typedReveal}${q.reveal}</div>
               <button class="btn btn-gold btn-block btn-next" data-g="next">${st.endless ? (st.lives > 0 ? "Next question" : "See results") : st.i < st.qs.length - 1 ? "Next" : "See results"} ${ICON_ARROW}</button>`
            : q.hint && !st.hinted ? `<button class="btn btn-ghost btn-block" style="margin-top:14px" data-g="hint">${ICON_BULB} Hint <span class="muted" style="font-weight:500">−50%</span></button>` : ""}`;
      },
      act(st, a, el) {
        if (!st.qs || st.loading) return false;
        const q = st.qs[st.i];
        if (a === "hint") { st.hinted = true; api.sfx.clue(); return; }
        if (a === "opts") { if (st.checking) return false; st.useOpts = true; return; }
        if (a === "pick") {
          if (st.revealed || st.over) return false;
          const s = q.steps[st.step], i = +el.dataset.i;
          st.picks[st.step] = i;
          if (i === s.answer && st.step < q.steps.length - 1) { st.step++; api.sfx.tap(); return; }
          this.resolve(st, i === s.answer);
          return;
        }
        if (a === "next") {
          const reset = { i: st.i + 1, step: 0, picks: [], hinted: false, revealed: false, useOpts: false, freeOpts: false, aiMsg: "", draft: "", typedInfo: null };
          if (st.endless) {
            if (st.lives <= 0) { done(st, meta.id, { xp: st.pts, win: st.score >= 10, score: st.score }); return; }
            if (st.i >= st.qs.length - 1) this.endlessBatch(st);
            Object.assign(st, reset); api.top(); return;
          }
          if (st.i < st.qs.length - 1) { Object.assign(st, reset); api.top(); return; }
          done(st, meta.id, { xp: st.pts, win: st.score >= passNeed, score: st.score });
        }
      },
      submit(st, name, v) {
        if (name !== "typed" || !st.qs || st.checking || st.revealed) return false;
        const guess = String(v.a || "").trim();
        if (!guess) { api.toast("Type an answer first"); return false; }
        const q = st.qs[st.i], qi = st.i;
        st.draft = guess; st.checking = true; st.aiMsg = "";
        api.judge(Object.assign({ guess }, q.typed.judge)).then((r) => {
          if (!api.isActive(st) || st.i !== qi || st.revealed) return;
          st.checking = false;
          if (r.verdict === "close") { st.aiMsg = "🔎 " + esc(r.feedback || "Close! Try again."); st.aiTone = "close"; api.sfx.clue(); api.rerender(); return; }
          this.resolve(st, r.verdict === "correct", { guess, feedback: r.feedback });
          api.rerender();
        }).catch((e) => {
          if (!api.isActive(st)) return;
          st.checking = false; st.typed = false; st.freeOpts = true;
          api.toast((e && e.message ? e.message : "Couldn't reach Gemini") + ". Showing options instead.");
          api.rerender();
        });
      },
      key(st, k) {
        if (st.over || st.loading || !st.qs) return false;
        if (this.typing(st) && !st.revealed) return false;
        const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
        const kk = k.toLowerCase();
        if (!st.revealed && kk in map && map[kk] < st.qs[st.i].steps[st.step].options.length) return this.act(st, "pick", { dataset: { i: map[kk] } }) !== false;
        if (st.revealed && (kk === "enter" || kk === "n")) { this.act(st, "next"); return true; }
        if (kk === "h" && !st.revealed && st.qs[st.i].hint) { this.act(st, "hint"); return true; }
        return false;
      },
    });
  }

  const mcq = (correct, pool, n = 3) => {
    const cleanPool = [...new Set(pool)].filter((x) => x && x !== correct);
    const opts = shuffle([correct, ...sample(cleanPool, n)]);
    return { options: opts.map(esc), answer: opts.indexOf(correct) };
  };
  const MOVIES = [...new Set([...(D.emoji || []).map((x) => x.m), ...(D.plots || []).map((x) => x.m)])];

  const gSongs = quiz({
    id: "songs", name: "Tamil Song Titles, Literally", group: "kolly", icon: "🎵", color: "#c08cff", sub: "Creative literal English clues for iconic Tamil songs",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Read a natural literal English translation of a Tamil song title or iconic line.", "Online, type the song title (+50% XP) or switch to 4 options. Hints halve points.", "6 rounds per game. Songs won't repeat until you clear that tier."],
  }, {
    bank: D.songs, count: 6, keyFn: (x) => x.song, movieFn: (x) => x.movie,
    levels: ["Chartbusters I", "Chartbusters II", "Poetic Hooks I", "Poetic Hooks II", "Deep Verses I", "Deep Verses II"],
    diffs: { 1: "Popular pure-Tamil hooks", 2: "Poetic opening phrases", 3: "Charanam & deep metaphors" },
    map(s, batch) {
      const pool = [...D.songs, ...batch].filter((x) => x.song !== s.song);
      const opts = shuffle([s, ...sample(pool, 3)]);
      return {
        kicker: "Literal English song clue", prompt: `“${esc(s.lit)}”`,
        hint: esc(`Music: ${s.music} · Film: ${s.movie} (${s.year})`),
        typed: { label: "Name the song", ph: "Song title", judge: { kind: "Tamil film song guessed from its literal English title/line", question: `Which Tamil song does this literal English clue describe? "${s.lit}"`, answer: s.song, extra: `From ${s.movie} (${s.year}), music by ${s.music}. ${s.note || ""}`, accept: [s.song] } },
        steps: [{ label: "Which song is it?", options: opts.map((o) => esc(o.song)), answer: opts.indexOf(s) }],
        reveal: `<b>${esc(s.song)}</b> · ${esc(s.movie)} (${s.year})<br><span class="muted">Music: ${esc(s.music)}${s.note ? " · " + esc(s.note) : ""}</span>`,
        label: esc(s.song),
      };
    },
  });

  const gEmoji = quiz({
    id: "emoji", name: "Emoji Movie Clues", group: "kolly", icon: "🎬", color: "#ff9f5a", sub: "A whole film in 4 logical emojis",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Every 4-emoji set maps to real plot elements, roles, or twists of a Tamil film.", "Online, type the movie title for +50% XP, or switch to options.", "6 rounds per game."],
  }, {
    bank: D.emoji, count: 6, keyFn: (x) => x.m, movieFn: (x) => x.m,
    levels: ["Mass Hits I", "Mass Hits II", "Plot Beats I", "Plot Beats II", "Brain Twisters I", "Brain Twisters II"],
    diffs: { 1: "Clear visual hooks", 2: "Four plot beats combined", 3: "Lateral & twisted clues" },
    map(x, batch) {
      const pool = [...MOVIES, ...batch.map((b) => b.m)];
      return {
        kicker: "Name the film", prompt: x.e, big: true,
        typed: { label: "Name the movie", ph: "Movie title", judge: { kind: "Tamil movie guessed from four plot emojis", question: `Which Tamil film do these emojis represent? ${x.e}`, answer: x.m, extra: x.why || "", accept: [x.m] } },
        steps: [{ label: "Which movie?", ...mcq(x.m, pool) }],
        reveal: `It's <b>${esc(x.m)}</b>: ${x.e}${x.why ? `<br><span class="muted">${esc(x.why)}</span>` : ""}`,
        label: `${x.e} ${esc(x.m)}`,
      };
    },
  });

  const gDialogues = quiz({
    id: "dialogues", name: "Literal English Dialogues", group: "kolly", icon: "💬", color: "#e0b453", sub: "Classic Tamil comedy lines in everyday English",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Vadivelu, Goundamani-Senthil, Vivek, Santhanam & co. translated into simple, natural literal English.", "Online, type the original line (Tanglish is fine!) for +50% XP.", "6 rounds per game."],
  }, {
    bank: D.dialogues, count: 6, keyFn: (x) => x.ta, movieFn: (x) => x.movie,
    levels: ["Meme Classics I", "Meme Classics II", "Comedy Setups I", "Comedy Setups II", "Deep Cuts I", "Deep Cuts II"],
    diffs: { 1: "Popular everyday punchlines", 2: "Funny setups & idioms", 3: "Tricky literal translations" },
    map(d, batch) {
      const pool = [...D.dialogues, ...batch].filter((x) => x.ta !== d.ta);
      const opts = shuffle([d, ...sample(pool, 3)]);
      return {
        kicker: "Translate it back to Tamil", prompt: `“${esc(d.lit)}”`,
        hint: esc(`From ${d.movie} (${d.who})`),
        typed: { label: "Type the original line (Tanglish is fine)", ph: "e.g. Aaniye pudunga vendaam", judge: { kind: "famous Tamil comedy dialogue typed in Tamil script or Tanglish", question: `What is the original Tamil comedy dialogue whose literal English version is: "${d.lit}"?`, answer: `${d.ta} (from ${d.movie})`, extra: "Accept the dialogue in Tamil script or Tanglish with minor spelling differences. Naming only the movie without the line is 'close'.", accept: [d.ta] } },
        steps: [{ label: "Which is the original?", options: opts.map((o) => `${esc(o.ta)}<small class="opt-sub">${esc(o.movie)}</small>`), answer: opts.indexOf(d) }],
        reveal: `<b>“${esc(d.ta)}”</b><br>${esc(d.movie)} · <span class="muted">${esc(d.who)}</span>`,
        label: esc(d.ta),
      };
    },
  });

  const gPlots = quiz({
    id: "plots", name: "Plots, Badly Explained", group: "cine", icon: "🤦", color: "#ff6b7a", sub: "Hit films disguised in one dry, twisted sentence",
    how: ["Pick Easy, Moderate, or Hard before starting.", "A real Tamil film's story reframed sideways without obvious names or spoilers.", "Hard mode hides behind sub-plots & deadpan twists—think past the surface!", "6 rounds per game with zero duplicate movies."],
  }, {
    bank: D.plots, count: 6, keyFn: (x) => x.m, movieFn: (x) => x.m,
    levels: ["Blockbusters I", "Blockbusters II", "Twisted Plots I", "Twisted Plots II", "Clever Disguises I", "Clever Disguises II"],
    diffs: { 1: "Playful blockbuster reframings", 2: "Sideways without keywords", 3: "Sneaky chat-style disguises" },
    map(x, batch) {
      const pool = [...MOVIES, ...batch.map((b) => b.m)];
      return {
        kicker: "Badly explained", prompt: esc(x.p),
        typed: { label: "Name the movie", ph: "Movie title", judge: { kind: "Tamil movie guessed from a badly explained sideways one-line plot", question: x.p, answer: x.m, accept: [x.m] } },
        steps: [{ label: "Which movie is this?", ...mcq(x.m, pool) }],
        reveal: `That's <b>${esc(x.m)}</b>.`,
        label: esc(x.m),
      };
    },
  });

  const gTruths = quiz({
    id: "truths", name: "2 Truths & 1 Lie", group: "cine", icon: "🤥", color: "#5ec8e5", sub: "Spot the fabricated claim hiding beside wild real facts",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Two statements are factually true; one is an invented bluff.", "Call out the 1 lie.", "5 rounds per game."],
  }, {
    bank: D.truths, count: 5, keyFn: (x) => x.l,
    levels: ["Pop Culture I", "Pop Culture II", "Strange Facts I", "Strange Facts II", "Secret Records I", "Secret Records II"],
    diffs: { 1: "Clear pop-culture myths", 2: "Surprising science & film facts", 3: "Wild records & history bluffs" },
    map(x) {
      const opts = shuffle([...x.t, x.l]);
      return {
        kicker: x.topic, prompt: "Two of these are true. Which one is the lie?",
        steps: [{ label: "The lie is…", options: opts.map(esc), answer: opts.indexOf(x.l) }],
        reveal: `<b>The lie:</b> ${esc(x.l)}<br><span class="muted">${esc(x.why)}</span>`,
        label: `${esc(x.topic)}: ${esc(x.l)}`,
      };
    },
  });

  const gOdd = quiz({
    id: "odd", name: "Odd One Out", group: "cine", icon: "🧩", color: "#6fdc9c", sub: "Look past the decoy link—spot the real misfit",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Three items share one exact rule, while one doesn't belong.", "Moderate & Hard mix shared directors, stars, and composers so superficial guesses fail.", "6 rounds per game. Online, explain both the odd item and why!"],
  }, {
    bank: D.odd, count: 6, keyFn: (x) => x.items.slice().sort().join("|"),
    levels: ["Clear Splits I", "Clear Splits II", "Director Traps I", "Director Traps II", "Kollywood Deep I", "Kollywood Deep II"],
    diffs: { 1: "Clear film & trivia splits", 2: "Director / hero / composer traps", 3: "Deep Kollywood & sports links" },
    map(x) {
      const items = shuffle(x.items.slice());
      const rules = shuffle(x.rules.slice());
      return {
        typed: {
          label: "Which one doesn't belong, and why?",
          ph: "e.g. Ko: Suriya stars in the other three",
          judge: {
            kind: "odd-one-out puzzle: player must identify BOTH the odd item AND the valid shared link uniting the other three",
            question: `Items: ${x.items.join(", ")}. Which one is the odd one out, and what links the other three?`,
            answer: `${x.odd}, because: ${x.rules[0]}`,
            extra: "Mark correct only if BOTH the odd item is right AND the explanation expresses the same true bond uniting the other three. If only the odd item is named, mark close.",
            accept: [],
          },
        },
        kicker: "Odd one out", prompt: items.map((i) => `<span class="g-tag">${esc(i)}</span>`).join(" "),
        steps: [
          { label: "Which one doesn't belong?", options: items.map(esc), answer: items.indexOf(x.odd) },
          { label: "What links the other three?", options: rules.map(esc), answer: rules.indexOf(x.rules[0]) },
        ],
        reveal: `<b>${esc(x.odd)}</b>: ${esc(x.rules[0])}.`,
        label: esc(x.odd),
      };
    },
  });

  /* ==========================================================
     4 · Word Ladder
     ========================================================== */
  const W4 = new Set((D.words4 || "").split(/\s+/).filter((w) => /^[a-z]{4}$/.test(w)));
  const nbrs = (w) => {
    const out = [];
    for (let i = 0; i < 4; i++) for (let c = 97; c < 123; c++) {
      const ch = String.fromCharCode(c);
      if (ch === w[i]) continue;
      const x = w.slice(0, i) + ch + w.slice(i + 1);
      if (W4.has(x)) out.push(x);
    }
    return out;
  };
  function wpath(a, b) {
    if (a === b) return [a];
    const prev = new Map([[a, null]]), q = [a];
    while (q.length) {
      const w = q.shift();
      for (const n of nbrs(w)) {
        if (prev.has(n)) continue;
        prev.set(n, w);
        if (n === b) { const p = [b]; for (let x = w; x; x = prev.get(x)) p.unshift(x); return p; }
        q.push(n);
      }
    }
    return null;
  }
  const oneOff = (a, b) => a.length === b.length && [...a].filter((ch, i) => ch !== b[i]).length === 1;
  const PAIRS = [["rice", "food"], ["cold", "warm"], ["head", "tail"], ["love", "hate"], ["work", "play"], ["fish", "bird"], ["lion", "bear"], ["hand", "foot"], ["rain", "snow"], ["moon", "star"], ["milk", "cake"], ["wolf", "lamb"], ["boat", "ship"], ["gold", "mine"], ["fire", "cold"], ["sand", "rock"], ["wind", "rain"], ["book", "page"], ["poor", "rich"], ["slow", "fast"], ["dark", "glow"], ["hide", "seek"]];
  function ladderPuzzle(minPar = 3, maxPar = 7) {
    for (const [a, b] of shuffle(PAIRS.slice())) {
      const p = wpath(a, b);
      if (p && p.length - 1 >= minPar && p.length - 1 <= maxPar) return { a, b, par: p.length - 1 };
    }
    const all = [...W4];
    for (let t = 0; t < 30; t++) {
      const a = pick(all);
      const prev = new Map([[a, null]]), dist = new Map([[a, 0]]), q = [a];
      const hits = [];
      while (q.length) {
        const w = q.shift(), d = dist.get(w);
        if (d >= minPar && d <= maxPar) hits.push({ a, b: w, par: d });
        if (d >= maxPar) continue;
        for (const n of nbrs(w)) {
          if (prev.has(n)) continue;
          prev.set(n, w); dist.set(n, d + 1); q.push(n);
        }
      }
      if (hits.length) return pick(hits);
    }
    return { a: "rice", b: "food", par: 7 };
  }
  const LADDER_LVLS = [
    { level: 1, name: "Short Hop", d: 1, min: 3, max: 3, xp: 90, sub: "Easy · 3-step word bridge", req: "" },
    { level: 2, name: "Quick Bridge", d: 1, min: 4, max: 4, xp: 110, sub: "Easy · 4-step word bridge", req: "Finish Level 1 to unlock" },
    { level: 3, name: "City Crossing", d: 2, min: 5, max: 5, xp: 130, sub: "Moderate · 5-step word bridge", req: "Finish Level 2 to unlock" },
    { level: 4, name: "Valley Span", d: 2, min: 5, max: 6, xp: 150, sub: "Moderate · 5–6 step bridge", req: "Finish Level 3 to unlock" },
    { level: 5, name: "Mountain Pass", d: 3, min: 6, max: 6, xp: 170, sub: "Hard · 6-step word bridge", req: "Finish Level 4 to unlock" },
    { level: 6, name: "Summit Climb", d: 3, min: 6, max: 7, xp: 200, sub: "Hard · 6–7 step master bridge", req: "Finish Level 5 to unlock" },
  ];
  const gLadder = {
    id: "ladder", name: "4-Letter Word Ladder", group: "duel", icon: "🪜", color: "#5ec8e5", sub: "Build a word bridge, one letter a turn",
    levels: LADDER_LVLS,
    how: ["Get from the start word to the target word.", "You and I take turns. Each turn changes exactly one letter to make a real 4-letter word.", "Letters keep their positions: no rearranging, adding or dropping.", "Reach the target in as few steps as you can. Par is the shortest possible bridge."],
    start(level = 1) {
      const cfg = LADDER_LVLS[Math.min(LADDER_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      const p = ladderPuzzle(cfg.min, cfg.max);
      return { level: cfg.level, a: p.a, b: p.b, par: p.par, chain: [{ w: p.a, who: "start" }], turn: "you", msg: "", pending: null, hints: 0 };
    },
    render(st) {
      const rows = st.chain.map((c, i) => {
        const prev = i ? st.chain[i - 1].w : null;
        const tiles = [...c.w].map((ch, j) => `<i class="${prev && prev[j] !== ch ? "chg" : ""} ${c.w === st.b ? "hit" : ""}">${ch}</i>`).join("");
        return `<div class="lad-row"><span class="who">${c.who === "start" ? "Start" : c.who === "you" ? "You" : "Me"}</span><span class="tiles4">${tiles}</span></div>`;
      }).join("");
      const target = `<div class="lad-row target"><span class="who">Target</span><span class="tiles4">${[...st.b].map((ch) => `<i>${ch}</i>`).join("")}</span></div>`;
      if (st.over) {
        const body = `<div class="lad">${rows}</div>${st.win ? `<p class="muted">${st.chain.length - 1} steps · par ${st.par}</p>` : `<p class="muted">One shortest bridge: <b>${(wpath(st.a, st.b) || []).join(" → ").toUpperCase()}</b></p>`}`;
        return endHTML(st, st.win ? "BRIDGED" : "GAVE UP", `${st.a.toUpperCase()} → ${st.b.toUpperCase()}`, body);
      }
      const last = st.chain[st.chain.length - 1].w;
      return `${hud(`<b>${st.a.toUpperCase()}</b> → <b>${st.b.toUpperCase()}</b>`, `Steps ${st.chain.length - 1} · par ${st.par}`)}
        <div class="lad">${rows}${target}</div>
        ${msgBox(st.msg)}
        ${st.pending ? `<div class="g-msg warn"><b>${esc(st.pending.toUpperCase())}</b> isn't in my dictionary.
            <div class="row2"><button class="btn btn-ghost btn-sm" data-g="honor">It's a real word: use it</button><button class="btn btn-ghost btn-sm" data-g="unpend">Try another</button></div></div>` : ""}
        ${st.turn === "you" && !st.pending ? `<form class="g-form" data-gform="word" autocomplete="off">
            <input name="w" maxlength="4" placeholder="Change one letter of ${last.toUpperCase()}" data-autofocus autocapitalize="off" spellcheck="false" />
            <button class="btn btn-gold">Play</button></form>` : st.turn === "me" ? `<div class="g-msg">Thinking…</div>` : ""}
        <div class="play-actions"><button class="btn btn-ghost" data-g="hint">${ICON_BULB} Hint</button><button class="btn btn-ghost" data-g="giveup">Give up</button></div>`;
    },
    accept(st, w, who) {
      st.chain.push({ w, who });
      st.pending = null;
      if (w === st.b) {
        const steps = st.chain.length - 1;
        const xp = 60 + (steps <= st.par ? 60 : steps <= st.par + 2 ? 30 : 0) - Math.min(30, st.hints * 10);
        done(st, "ladder", { xp: Math.max(20, xp), win: true });
        return;
      }
      if (who === "you") {
        st.turn = "me"; st.msg = "";
        api.later(st, () => {
          const cur = st.chain[st.chain.length - 1].w, p = wpath(cur, st.b);
          st.turn = "you";
          if (p && p.length > 1) { api.sfx.tap(); this.accept(st, p[1], "me"); if (!st.over) st.msg = `I changed ${cur.toUpperCase()} to <b>${p[1].toUpperCase()}</b>. Your turn.`; }
          else st.msg = "I can't find a bridge from here. Your move again.";
        }, 650);
      }
    },
    submit(st, name, v) {
      const w = (v.w || "").trim().toLowerCase();
      const last = st.chain[st.chain.length - 1].w;
      if (!/^[a-z]{4}$/.test(w)) { api.toast("Use exactly 4 letters"); return false; }
      if (!oneOff(last, w)) { api.toast(`Change exactly one letter of ${last.toUpperCase()}, keeping the others in place`); return false; }
      if (st.chain.some((c) => c.w === w)) { api.toast("Already in the ladder"); return false; }
      if (!W4.has(w)) { st.pending = w; return; }
      this.accept(st, w, "you");
    },
    act(st, a) {
      if (a === "honor" && st.pending) { W4.add(st.pending); this.accept(st, st.pending, "you"); return; }
      if (a === "unpend") { st.pending = null; return; }
      if (a === "hint") {
        if (st.turn !== "you") return false;
        const cur = st.chain[st.chain.length - 1].w, p = wpath(cur, st.b);
        st.hints++;
        st.msg = p && p.length > 1 ? `Try <b>${p[1].toUpperCase()}</b>.` : "No bridge from here. Try changing a different letter.";
        api.sfx.clue();
        return;
      }
      if (a === "giveup") done(st, "ladder", { xp: 0, win: false });
    },
  };

  /* ==========================================================
     5 · 1–100 Number Guessing Duel
     ========================================================== */
  const NQ = {
    gt: { t: (n) => `Is it greater than ${n}?`, f: (x, n) => x > n },
    lt: { t: (n) => `Is it less than ${n}?`, f: (x, n) => x < n },
    even: { t: () => "Is it even?", f: (x) => x % 2 === 0 },
    mult: { t: (n) => `Is it a multiple of ${n}?`, f: (x, n) => x % n === 0 },
    guess: { t: (n) => `Is it ${n}?`, f: (x, n) => x === n },
  };
  const NUM_LVLS = [
    { level: 1, name: "Sprint 1–25", d: 1, max: 25, xp: 90, sub: "Easy · Range 1 to 25", req: "" },
    { level: 2, name: "Warm-Up 1–50", d: 1, max: 50, xp: 120, sub: "Easy · Range 1 to 50", req: "Win Level 1 to unlock" },
    { level: 3, name: "Classic 1–100", d: 2, max: 100, xp: 150, sub: "Moderate · Range 1 to 100", req: "Win Level 2 to unlock" },
    { level: 4, name: "Wide Scan 1–250", d: 2, max: 250, xp: 190, sub: "Moderate · Range 1 to 250", req: "Win Level 3 to unlock" },
    { level: 5, name: "High Stakes 1–500", d: 3, max: 500, xp: 230, sub: "Hard · Range 1 to 500", req: "Win Level 4 to unlock" },
    { level: 6, name: "Grand Vault 1–1000", d: 3, max: 1000, xp: 280, sub: "Hard · Range 1 to 1000", req: "Win Level 5 to unlock" },
  ];
  const gNumber = {
    id: "number", name: "Number Guessing Duel", group: "duel", icon: "🔢", color: "#e0b453", sub: "Race to find each other's secret number",
    levels: NUM_LVLS,
    how: ["We each lock a secret number in the level's range (1–25 up to 1–1000).", "Fair-play seal: I show my number × 13 + 7 upfront, so you can check after the reveal that I didn't change it.", "Each turn, ask one yes/no question or make an exact guess. Then answer mine honestly.", "First to guess the other's exact number wins."],
    start(level = 1) {
      const cfg = NUM_LVLS[Math.min(NUM_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      const mine = 1 + Math.floor(Math.random() * cfg.max);
      return { level: cfg.level, max: cfg.max, baseXp: cfg.xp, mine, yours: null, turn: "you", log: [], myC: range(1, cfg.max), yourC: range(1, cfg.max), ask: null, qt: "gt" };
    },
    render(st) {
      const logHTML = st.log.length ? `<div class="g-log">${st.log.map((l) => `<div class="${l.who}"><span>${l.who === "you" ? "You" : "Me"}</span><span>${esc(l.q)}</span><b>${l.a}</b></div>`).join("")}</div>` : "";
      if (st.over) return endHTML(st, st.win ? "YOU WIN" : "I WIN", st.win ? `You found my number in ${st.log.filter((l) => l.who === "you").length} questions` : `I found your ${st.yours}`,
        `<div class="g-seal">My number was <b>${st.mine}</b> · check: ${st.mine} × 13 + 7 = <b>${seal(st.mine)}</b> ✓</div>${logHTML}`);
      if (st.yours == null) return `<div class="g-card"><div class="eyebrow">Level ${st.level} · 1–${st.max}</div><div class="g-prompt">Lock your secret number</div>
          <p class="muted" style="margin:6px 0 0">I won't peek: the app only uses it to keep both of us honest.</p></div>
        <div class="g-seal">🔒 My seal: <b>#${seal(st.mine)}</b></div>
        <form class="g-form" data-gform="lock" autocomplete="off"><input name="n" type="number" min="1" max="${st.max}" inputmode="numeric" placeholder="1–${st.max}" data-autofocus /><button class="btn btn-gold">Lock it</button></form>`;
      const qtOpts = [["gt", "Greater than…"], ["lt", "Less than…"], ["even", "Is it even?"], ["mult", "Multiple of…"], ["guess", "Guess exactly…"]].map(([k, t]) => `<option value="${k}" ${st.qt === k ? "selected" : ""}>${t}</option>`).join("");
      return `${hud(`🔒 Seal <b>#${seal(st.mine)}</b> · Lvl ${st.level} (1–${st.max})`, `Your number: <b>${st.yours}</b>`)}
        <div class="g-meters"><div><b>${st.yourC.length}</b><span>numbers mine could still be</span></div><div><b>${st.myC.length}</b><span>numbers yours could still be</span></div></div>
        ${st.turn === "you" ? `<div class="g-card"><div class="eyebrow">Your turn</div><div class="g-prompt">Ask me one question</div>
            <form class="g-form col" data-gform="ask" autocomplete="off">
              <select name="t">${qtOpts}</select>
              <input name="n" type="number" min="1" max="${st.max}" inputmode="numeric" placeholder="1–${st.max}" ${st.qt === "even" ? "disabled" : ""} data-autofocus />
              <button class="btn btn-gold">Ask</button></form></div>`
          : st.ask ? `<div class="g-card"><div class="eyebrow">My turn</div><div class="g-prompt">${esc(st.ask.text)}</div>
            <div class="row2"><button class="btn btn-gold" data-g="ans" data-v="1">Yes</button><button class="btn btn-ghost" data-g="ans" data-v="0">No</button></div></div>`
          : `<div class="g-msg">Thinking…</div>`}
        ${logHTML}`;
    },
    submit(st, name, v) {
      if (name === "lock") {
        const n = Math.round(+v.n);
        if (!(n >= 1 && n <= st.max)) { api.toast(`Pick a whole number from 1 to ${st.max}`); return false; }
        st.yours = n; api.sfx.stamp(); return;
      }
      const t = v.t || st.qt, n = Math.round(+v.n);
      st.qt = t;
      if (t !== "even" && !(n >= 1 && n <= st.max)) { api.toast(`Enter a number from 1 to ${st.max}`); return false; }
      if (t === "mult" && n < 2) { api.toast("Use a number of 2 or more"); return false; }
      const yes = NQ[t].f(st.mine, n);
      st.log.unshift({ who: "you", q: NQ[t].t(n), a: yesNo(yes) });
      st.yourC = st.yourC.filter((x) => NQ[t].f(x, n) === yes);
      if (t === "guess" && yes) { done(st, "number", { xp: st.baseXp || 150, win: true, score: st.log.filter((l) => l.who === "you").length, low: true }); return; }
      st.turn = "me";
      api.later(st, () => this.think(st), 600);
    },
    think(st) {
      const c = st.myC;
      let t, n;
      if (c.length <= 2) { t = "guess"; n = pick(c); }
      else if (c.length > 8 && Math.random() < 0.15) { t = "even"; n = 0; }
      else { t = "gt"; n = c[Math.floor(c.length / 2) - 1]; }
      st.ask = { t, n, text: NQ[t].t(n) };
    },
    act(st, a, el) {
      if (a === "qt") return false;
      if (a !== "ans" || !st.ask) return false;
      const said = el.dataset.v === "1", truth = NQ[st.ask.t].f(st.yours, st.ask.n);
      if (said !== truth) { api.toast(`That's not true for your locked number (${st.yours}). Answer honestly!`); api.haptic(80); return false; }
      st.log.unshift({ who: "me", q: st.ask.text, a: yesNo(said) });
      st.myC = st.myC.filter((x) => NQ[st.ask.t].f(x, st.ask.n) === said);
      if (st.ask.t === "guess" && said) { done(st, "number", { xp: 25, win: false }); return; }
      st.ask = null; st.turn = "you";
    },
    change(st, el) { if (el.name === "t") { st.qt = el.value; return true; } return false; },
  };

  /* ==========================================================
     6 · 20 Questions Duel — Online (Gemini free-text) + Offline (preset list)
     ========================================================== */
  const STARS = (D.stars || []).map(([name, a]) => ({ name, a: Object.assign({}, a, { era0: a.era === 0, era2: a.era === 2 }) }));
  const STAR_BY = Object.fromEntries(STARS.map((s) => [s.name, s]));
  const SQ = D.starQs || [];
  const sAns = (s, k) => !!s.a[k];
  const MAX_20Q = 20;
  const RECENT_20Q = [];

  const Q20_LVLS = [
    { level: 1, name: "Beginner Duel", d: 1, maxQ: 20, xp: 120, sub: "Easy · 20 questions limit", req: "" },
    { level: 2, name: "Sharp Sleuth", d: 1, maxQ: 16, xp: 150, sub: "Easy · 16 questions limit", req: "Win Level 1 to unlock" },
    { level: 3, name: "Focused Hunt", d: 2, maxQ: 14, xp: 180, sub: "Moderate · 14 questions limit", req: "Win Level 2 to unlock" },
    { level: 4, name: "Tight Grid", d: 2, maxQ: 12, xp: 210, sub: "Moderate · 12 questions limit", req: "Win Level 3 to unlock" },
    { level: 5, name: "Speed Unmask", d: 3, maxQ: 10, xp: 250, sub: "Hard · 10 questions limit", req: "Win Level 4 to unlock" },
    { level: 6, name: "Master Mind", d: 3, maxQ: 8, xp: 300, sub: "Hard · Only 8 questions!", req: "Win Level 5 to unlock" },
  ];
  const g20 = {
    id: "twenty", name: "20 Questions Duel", group: "duel", icon: "⭐", color: "#ff9f5a", sub: "Unmask each other's Tamil star within the question cap",
    levels: Q20_LVLS,
    how: [
      "Online with Gemini: type ANY Tamil actor/actress manually, ask your own free-form Yes/No questions, and answer Gemini's dynamic detective questions inside the level's question cap.",
      "Offline (or switched to Offline Mode): pick from the app's curated list of " + STARS.length + " stars and use preset filter questions.",
      "Fair-play seal: my star's initials are sealed upfront (each letter's position × 13 + 7).",
      "First player to guess the other's secret star inside the limit wins!",
    ],
    start(level = 1) {
      const cfg = Q20_LVLS[Math.min(Q20_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      const online = api.aiReady();
      if (!online) return { level: cfg.level, maxQ: cfg.maxQ, baseXp: cfg.xp, mode: "offline", mine: pick(STARS), yours: null, turn: "you", youQs: 0, meQs: 0, log: [], myC: STARS.slice(), yourC: STARS.slice(), myAsked: new Set(), ask: null, show: false };
      return {
        level: cfg.level, maxQ: cfg.maxQ, baseXp: cfg.xp, mode: "online", picking: true, mineName: null, seal: "", yoursName: null,
        turn: "you", youQs: 0, meQs: 0, log: [], aiHist: [], ask: null, busy: false, msg: "", outOfQs: false,
      };
    },
    mount(st) {
      if (st.mode !== "online" || !st.picking) return;
      api.ai.q20Pick({ avoid: RECENT_20Q }).then((r) => {
        if (!api.isActive(st) || st.mode !== "online") return;
        st.mineName = r.star;
        st.seal = sealLetters(r.initials || initials(r.star));
        RECENT_20Q.unshift(r.star);
        if (RECENT_20Q.length > 20) RECENT_20Q.length = 20;
        st.picking = false;
        api.rerender();
      }).catch(() => {
        if (!api.isActive(st) || st.mode !== "online") return;
        const fbStar = pick(STARS).name;
        st.mineName = fbStar;
        st.seal = sealLetters(initials(fbStar));
        st.picking = false;
        api.rerender();
      });
    },
    toOffline(st) {
      Object.assign(st, { mode: "offline", picking: false, mine: pick(STARS), yours: null, turn: "you", youQs: 0, meQs: 0, log: [], myC: STARS.slice(), yourC: STARS.slice(), myAsked: new Set(), ask: null, show: false, busy: false, msg: "" });
    },
    render(st) {
      const cap = st.maxQ || MAX_20Q;
      const logHTML = st.log.length ? `<div class="g-log">${st.log.map((l) => `<div class="${l.who}"><span>${l.who === "you" ? "You" : "Me"}</span><span>${esc(l.q)}</span><b>${esc(l.a)}</b></div>`).join("")}</div>` : "";
      if (st.mode === "online") {
        if (st.over) {
          const title = st.outOfQs ? `Out of ${cap} questions! My star was ${esc(st.mineName)}`
            : st.win ? `You unmasked ${esc(st.mineName)} in ${st.youQs} questions!` : `I guessed your ${esc(st.yoursName)} in ${st.meQs} questions!`;
          return endHTML(st, st.win ? "YOU WIN" : st.outOfQs ? `${cap}/${cap} LIMIT` : "I WIN", title,
            `<div class="g-seal">My star: <b>${esc(st.mineName)}</b> → <b>#${st.seal}</b> ✓<br><span class="muted">Your star: <b>${esc(st.yoursName)}</b></span></div>${logHTML}`);
        }
        if (st.picking) {
          return `<div class="g-card" style="text-align:center"><div class="eyebrow">Level ${st.level || 1} · Online Duel · ✨ Gemini</div>
            <div class="g-prompt"><span class="spin"></span> Locking my secret Tamil star…</div></div>`;
        }
        if (!st.yoursName) {
          return `<div class="g-card"><div class="eyebrow">Level ${st.level || 1} (${cap} Q limit) · Step 1</div><div class="g-prompt">Type any Tamil star</div>
              <p class="g-note">Enter any actor, actress, comedian, or veteran star. Gemini checks it fairly without letting me peek.</p></div>
            <div class="g-seal">🔒 My seal: <b>#${st.seal}</b></div>
            ${msgBox(st.msg, "warn")}
            <form class="g-form" data-gform="olock" autocomplete="off">
              <input name="actor" placeholder="e.g. Vadivelu, Laila, Nagesh, Vijay…" data-autofocus ${st.busy ? "disabled" : ""} />
              <button class="btn btn-gold" ${st.busy ? "disabled" : ""}>${st.busy ? '<span class="spin"></span>' : "Lock star"}</button>
            </form>
            <button class="link-btn" data-g="gooffline" ${st.busy ? "disabled" : ""}>Switch to offline ${STARS.length}-star list</button>`;
        }
        const youLeft = cap - st.youQs, meLeft = cap - st.meQs;
        return `${hud(`🔒 <b>#${st.seal}</b> · Lvl ${st.level || 1}`, `Your star: <b>${esc(st.yoursName)}</b>`)}
          <div class="g-meters"><div><b>${youLeft}<span style="font-size:13px;color:var(--text-3)">/${cap}</span></b><span>your questions left</span></div><div><b>${meLeft}<span style="font-size:13px;color:var(--text-3)">/${cap}</span></b><span>my questions left</span></div></div>
          ${msgBox(st.msg, "warn")}
          ${st.turn === "you" ? `<div class="g-card">
              <div class="eyebrow">Your turn ${st.youQs + 1}/${cap} · ✨ Ask anything</div>
              ${st.busy ? `<div class="g-msg" style="margin:10px 0 0"><span class="spin"></span> Checking with Gemini…</div>` : `
              <form class="g-form" data-gform="oask" autocomplete="off" style="margin-top:10px">
                <input name="q" placeholder="Any Yes/No question (e.g. Shared screen with Kamal?)" data-autofocus />
                <button class="btn btn-gold">Ask</button>
              </form>
              <div class="eyebrow" style="margin-top:10px">…or name the star</div>
              <form class="g-form" data-gform="oguess" autocomplete="off" style="margin:8px 0 0">
                <input name="g" placeholder="Type actor name to guess…" />
                <button class="btn btn-ghost">Guess</button>
              </form>`}
            </div>`
            : st.ask ? `<div class="g-card"><div class="eyebrow">My turn ${st.meQs + 1}/${cap} · ✨ Gemini</div><div class="g-prompt">${esc(st.ask.text)}</div>
              ${st.busy ? `<div class="g-msg" style="margin-top:10px"><span class="spin"></span> Checking…</div>` : `
              <div class="row2"><button class="btn btn-gold" data-g="oans" data-v="1">Yes</button><button class="btn btn-ghost" data-g="oans" data-v="0">No</button></div>`}
            </div>`
            : `<div class="g-msg"><span class="spin"></span> Thinking of my next question…</div>`}
          ${logHTML}`;
      }

      /* ---- Offline Mode (original curated flow preserved intact) ---- */
      const sealStr = sealLetters(initials(st.mine.name));
      if (st.over) {
        const facts = SQ.map((q) => `<div><span>${esc(q.q)}</span><b>${yesNo(sAns(st.mine, q.k))}</b></div>`).join("");
        const title = st.outOfQs ? `Out of ${cap} questions! My star was ${esc(st.mine.name)}`
          : st.win ? `You unmasked ${esc(st.mine.name)}!` : `I guessed ${esc(st.yours.name)}`;
        return endHTML(st, st.win ? "YOU WIN" : st.outOfQs ? `${cap}/${cap} LIMIT` : "I WIN", title,
          `<div class="g-seal">My star: <b>${esc(st.mine.name)}</b> · initials ${initials(st.mine.name).split("").join(", ")} → <b>#${sealStr}</b> ✓</div><details class="g-facts"><summary>My file on ${esc(st.mine.name)}</summary>${facts}</details>${logHTML}`);
      }
      if (!st.yours) {
        return `<div class="g-card"><div class="eyebrow">Level ${st.level || 1} (${cap} Q limit) · Step 1</div><div class="g-prompt">Pick your secret star</div><p class="muted" style="margin:6px 0 0">The app checks your answers against its files, so neither of us can bluff.</p></div>
          <div class="g-seal">🔒 My seal: <b>#${sealStr}</b></div>
          <form class="g-form col" data-gform="lock"><select name="s">${STARS.map((s) => s.name).sort().map((n) => `<option>${esc(n)}</option>`).join("")}</select><button class="btn btn-gold">Lock my star</button></form>`;
      }
      const askable = SQ.filter((q) => !st.log.some((l) => l.who === "you" && l.k === q.k));
      return `${hud(`🔒 <b>#${sealStr}</b> · Lvl ${st.level || 1} (${cap - (st.youQs || 0)} left)`, `You picked <b>${esc(st.yours.name)}</b>`)}
        <div class="g-meters"><button data-g="sus"><b>${st.yourC.length}</b><span>stars mine could be · ${st.show ? "hide" : "show"}</span></button><div><b>${st.myC.length}</b><span>stars yours could be</span></div></div>
        ${st.show ? `<div class="g-sus">${st.yourC.map((s) => `<span class="g-tag">${esc(s.name)}</span>`).join(" ")}</div>` : ""}
        ${st.turn === "you" ? `<div class="g-card"><div class="eyebrow">Your turn · ask</div>
            <div class="g-qlist">${askable.map((q) => `<button class="chip" data-g="ask" data-k="${q.k}">${esc(q.q)}</button>`).join("") || '<span class="muted">No questions left. Time to guess!</span>'}</div>
            <div class="eyebrow" style="margin-top:14px">…or guess</div>
            <form class="g-form" data-gform="guess"><select name="s">${st.yourC.map((s) => `<option>${esc(s.name)}</option>`).join("")}</select><button class="btn btn-gold">Guess</button></form></div>`
          : st.ask ? `<div class="g-card"><div class="eyebrow">My turn</div><div class="g-prompt">${esc(st.ask.text)}</div>
            <div class="row2"><button class="btn btn-gold" data-g="ans" data-v="1">Yes</button><button class="btn btn-ghost" data-g="ans" data-v="0">No</button></div></div>`
          : `<div class="g-msg">Thinking…</div>`}
        ${logHTML}`;
    },
    onlineNextTurn(st) {
      const cap = st.maxQ || MAX_20Q;
      if (st.youQs >= cap && st.meQs >= cap) {
        st.outOfQs = true;
        done(st, "twenty", { xp: 35, win: false });
        return;
      }
      if (st.meQs >= cap) { st.turn = "you"; return; }
      st.turn = "me"; st.ask = null; st.msg = "";
      api.ai.q20Next({ history: st.aiHist, questionsLeft: cap - st.meQs }).then((r) => {
        if (!api.isActive(st) || st.over || st.turn !== "me") return;
        st.ask = { type: r.type, text: r.text, target: r.target || "" };
        api.rerender();
      }).catch((e) => {
        if (!api.isActive(st) || st.over) return;
        st.turn = "you";
        api.toast((e && e.message) || "Gemini connection hiccup — ask another question.");
        api.rerender();
      });
    },
    submit(st, name, v) {
      if (st.mode === "online") {
        if (st.busy) return false;
        if (name === "olock") {
          const actor = String(v.actor || "").trim();
          if (actor.length < 2) { api.toast("Type a Tamil star's name"); return false; }
          st.busy = true; st.msg = "";
          api.ai.q20ValidateActor({ actor, forbidden: st.mineName }).then((r) => {
            if (!api.isActive(st) || st.mode !== "online") return;
            st.busy = false;
            if (!r.valid) { st.msg = r.note || "Please type a recognizable Tamil cinema star."; api.rerender(); return; }
            if (r.conflict) { st.msg = "Haha, you happened to match the same star I locked! Pick another star without peeking."; api.rerender(); return; }
            st.yoursName = r.canonical || actor;
            api.sfx.stamp();
            api.rerender();
          }).catch((e) => {
            if (!api.isActive(st)) return;
            st.busy = false;
            api.toast((e && e.message) || "Couldn't reach Gemini");
            api.rerender();
          });
          return true;
        }
        if (name === "oask" || name === "oguess") {
          const text = String(name === "oguess" ? v.g : v.q || "").trim();
          if (text.length < 2) { api.toast("Type your question or guess first"); return false; }
          const query = name === "oguess" ? `Is the star ${text}?` : text;
          if (name === "oguess" && api.ai.norm(text) === api.ai.norm(st.mineName)) {
            st.youQs++;
            st.log.unshift({ who: "you", q: query, a: "Yes! 🎉" });
            done(st, "twenty", { xp: st.baseXp || 180, win: true, score: st.youQs, low: true });
            return true;
          }
          st.busy = true; st.msg = "";
          api.ai.q20Answer({ secretActor: st.mineName, question: query, history: st.log.filter((l) => l.who === "you").map((l) => `${l.q} -> ${l.a}`) }).then((r) => {
            if (!api.isActive(st) || st.over) return;
            st.busy = false;
            if (r.outcome === "clarify") {
              st.msg = r.note || "Please ask a clear Yes/No question (no turn lost!).";
              api.sfx.clue();
              api.rerender();
              return;
            }
            st.youQs++;
            if (r.outcome === "guess_win") {
              st.log.unshift({ who: "you", q: query, a: "Yes! 🎉" });
              done(st, "twenty", { xp: st.baseXp || 180, win: true, score: st.youQs, low: true });
              api.rerender();
              return;
            }
            const ansTxt = r.outcome === "yes" ? "Yes" : "No";
            st.log.unshift({ who: "you", q: query, a: ansTxt });
            if (r.note) st.msg = r.note;
            this.onlineNextTurn(st);
            api.rerender();
          }).catch((e) => {
            if (!api.isActive(st)) return;
            st.busy = false;
            api.toast((e && e.message) || "Couldn't reach Gemini");
            api.rerender();
          });
          return true;
        }
        return false;
      }

      if (name === "lock") { st.yours = STAR_BY[v.s]; api.sfx.stamp(); return; }
      if (name === "guess") {
        const g = STAR_BY[v.s];
        if (!g) return false;
        const yes = g === st.mine;
        st.youQs = (st.youQs || 0) + 1;
        st.log.unshift({ who: "you", q: `Is it ${g.name}?`, a: yesNo(yes) });
        if (yes) { done(st, "twenty", { xp: st.baseXp || 150, win: true, score: st.youQs, low: true }); return; }
        if (st.youQs >= (st.maxQ || MAX_20Q) && st.meQs >= (st.maxQ || MAX_20Q)) { st.outOfQs = true; done(st, "twenty", { xp: 25, win: false }); return; }
        st.yourC = st.yourC.filter((s) => s !== g);
        this.myTurn(st);
      }
    },
    myTurn(st) { st.turn = "me"; api.later(st, () => this.think(st), 650); },
    think(st) {
      const c = st.myC;
      let best = null, bestScore = Infinity;
      for (const q of SQ) {
        if (st.myAsked.has(q.k)) continue;
        const y = c.filter((s) => sAns(s, q.k)).length;
        if (y === 0 || y === c.length) continue;
        const sc = Math.abs(c.length / 2 - y);
        if (sc < bestScore) { bestScore = sc; best = q; }
      }
      if (c.length <= 1 || !best) { const g = pick(c.length ? c : STARS); st.ask = { guess: g, text: `Is it ${g.name}?` }; }
      else st.ask = { k: best.k, text: best.q };
    },
    act(st, a, el) {
      if (a === "gooffline") { this.toOffline(st); return; }
      if (st.mode === "online") {
        if (a !== "oans" || !st.ask || st.busy) return false;
        const said = el.dataset.v === "1";
        if (st.ask.type === "guess") {
          const exact = api.ai.norm(st.ask.target) === api.ai.norm(st.yoursName);
          if (exact) {
            if (!said) { api.toast(`You locked ${st.yoursName} — answer honestly!`); api.haptic(80); return false; }
            st.meQs++;
            st.log.unshift({ who: "me", q: st.ask.text, a: "Yes" });
            done(st, "twenty", { xp: 35, win: false });
            return;
          }
          // Verify potential alias/spelling match via Gemini if player clicked Yes
          if (said) {
            st.busy = true;
            api.ai.q20Answer({ secretActor: st.yoursName, question: `Is the star ${st.ask.target}?`, history: [] }).then((r) => {
              if (!api.isActive(st)) return;
              st.busy = false;
              if (r.outcome === "guess_win") {
                st.meQs++;
                st.log.unshift({ who: "me", q: st.ask.text, a: "Yes" });
                done(st, "twenty", { xp: 35, win: false });
              } else {
                api.toast(`Your locked star is ${st.yoursName}, not ${st.ask.target}.`);
              }
              api.rerender();
            }).catch(() => { st.busy = false; api.rerender(); });
            return true;
          }
          st.meQs++;
          st.log.unshift({ who: "me", q: st.ask.text, a: "No" });
          st.aiHist.push(`Q: ${st.ask.text} -> A: No`);
          st.ask = null;
          const cap = st.maxQ || MAX_20Q;
          if (st.youQs >= cap && st.meQs >= cap) { st.outOfQs = true; done(st, "twenty", { xp: 35, win: false }); return; }
          st.turn = "you";
          return;
        }
        st.busy = true; st.msg = "";
        api.ai.q20Verify({ secretActor: st.yoursName, question: st.ask.text, said: yesNo(said) }).then((v) => {
          if (!api.isActive(st)) return;
          st.busy = false;
          if (!v.ok) { api.toast(v.reason || `Check your answer for ${st.yoursName}!`); api.haptic(80); api.rerender(); return; }
          st.meQs++;
          const ansTxt = yesNo(said);
          st.log.unshift({ who: "me", q: st.ask.text, a: ansTxt });
          st.aiHist.push(`Q: ${st.ask.text} -> A: ${ansTxt}`);
          st.ask = null;
          const cap = st.maxQ || MAX_20Q;
          if (st.youQs >= cap && st.meQs >= cap) { st.outOfQs = true; done(st, "twenty", { xp: 35, win: false }); return; }
          st.turn = "you";
          api.rerender();
        }).catch(() => {
          if (!api.isActive(st)) return;
          st.busy = false;
          st.meQs++;
          const ansTxt = yesNo(said);
          st.log.unshift({ who: "me", q: st.ask.text, a: ansTxt });
          st.aiHist.push(`Q: ${st.ask.text} -> A: ${ansTxt}`);
          st.ask = null;
          const cap = st.maxQ || MAX_20Q;
          st.turn = st.youQs >= cap && st.meQs >= cap ? (st.outOfQs = true, done(st, "twenty", { xp: 35, win: false }), "you") : "you";
          api.rerender();
        });
        return true;
      }

      if (a === "sus") { st.show = !st.show; return; }
      if (a === "ask" && st.turn === "you") {
        const q = SQ.find((x) => x.k === el.dataset.k), yes = sAns(st.mine, q.k);
        st.youQs = (st.youQs || 0) + 1;
        st.log.unshift({ who: "you", k: q.k, q: q.q, a: yesNo(yes) });
        st.yourC = st.yourC.filter((s) => sAns(s, q.k) === yes);
        this.myTurn(st);
        return;
      }
      if (a === "ans" && st.ask) {
        const said = el.dataset.v === "1";
        st.meQs = (st.meQs || 0) + 1;
        if (st.ask.guess) {
          const truth = st.ask.guess === st.yours;
          if (said !== truth) { st.meQs--; api.toast(`You locked ${st.yours.name}. Answer honestly!`); return false; }
          st.log.unshift({ who: "me", q: st.ask.text, a: yesNo(said) });
          if (truth) { done(st, "twenty", { xp: 25, win: false }); return; }
          st.myC = st.myC.filter((s) => s !== st.ask.guess);
        } else {
          const truth = sAns(st.yours, st.ask.k);
          if (said !== truth) api.toast(`My files say “${yesNo(truth)}” for ${st.yours.name}, so I'll use that.`);
          st.log.unshift({ who: "me", q: st.ask.text, a: yesNo(truth) });
          st.myAsked.add(st.ask.k);
          st.myC = st.myC.filter((s) => sAns(s, st.ask.k) === truth);
        }
        st.ask = null;
        const cap = st.maxQ || MAX_20Q;
        if ((st.youQs || 0) >= cap && st.meQs >= cap) { st.outOfQs = true; done(st, "twenty", { xp: 25, win: false }); return; }
        st.turn = "you";
      }
    },
  };

  /* ==========================================================
     7 · 5-Letter Wordle
     ========================================================== */
  const A5 = [...new Set((D.answers5 || "").split(/\s+/).filter((w) => /^[a-z]{5}$/.test(w)))];
  const V5 = new Set([...A5, ...(D.extra5 || "").split(/\s+/).filter((w) => /^[a-z]{5}$/.test(w))]);
  function scoreWord(g, s) {
    const res = Array(5).fill("b"), left = {};
    for (let i = 0; i < 5; i++) { if (g[i] === s[i]) res[i] = "g"; else left[s[i]] = (left[s[i]] || 0) + 1; }
    for (let i = 0; i < 5; i++) if (res[i] !== "g" && left[g[i]]) { res[i] = "y"; left[g[i]]--; }
    return res;
  }
  const KB = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  const WD_LVLS = [
    { level: 1, name: "Warm-Up", d: 1, maxRows: 7, strict: false, xp: 100, sub: "Easy · 7 guesses allowed", req: "" },
    { level: 2, name: "Classic", d: 1, maxRows: 6, strict: false, xp: 130, sub: "Easy · 6 guesses allowed", req: "Solve Level 1 to unlock" },
    { level: 3, name: "Sharp Mind", d: 2, maxRows: 5, strict: false, xp: 165, sub: "Moderate · 5 guesses allowed", req: "Solve Level 2 to unlock" },
    { level: 4, name: "Strict Mode", d: 2, maxRows: 5, strict: true, xp: 200, sub: "Moderate · 5 tries, must reuse clues", req: "Solve Level 3 to unlock" },
    { level: 5, name: "Blitz", d: 3, maxRows: 4, strict: false, xp: 240, sub: "Hard · Only 4 guesses!", req: "Solve Level 4 to unlock" },
    { level: 6, name: "Grandmaster", d: 3, maxRows: 4, strict: true, xp: 300, sub: "Hard · 4 tries, strict clues", req: "Solve Level 5 to unlock" },
  ];
  const gWordle = {
    id: "wordle", name: "5-Letter Wordle", group: "duel", icon: "🟩", color: "#3ecf8e", sub: "Guess the hidden 5-letter word",
    levels: WD_LVLS,
    how: ["I lock a common 5-letter word and show its seal: each letter's alphabet position × 13 + 7.", "Your level sets how many guesses you get (4 to 7) and whether revealed hints stay mandatory.", "🟩 right letter, right spot · 🟨 right letter, wrong spot · ⬜ not in the word."],
    start(level = 1) {
      const cfg = WD_LVLS[Math.min(WD_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      return { level: cfg.level, maxRows: cfg.maxRows, strict: cfg.strict, baseXp: cfg.xp, secret: pick(A5), rows: [], cur: "", keys: {}, shake: false, redos: 0 };
    },
    render(st) {
      const maxRows = st.maxRows || 6;
      const rowHTML = (w, res, cls = "") => `<div class="wd-row ${cls}">${range(0, 4).map((i) => `<i class="${res ? res[i] : w[i] ? "f" : ""}">${w[i] || ""}</i>`).join("")}</div>`;
      const board = range(0, maxRows - 1).map((r) => st.rows[r] ? rowHTML(st.rows[r].w, st.rows[r].res) : r === st.rows.length && !st.over ? rowHTML(st.cur, null, st.shake ? "shake" : "") : rowHTML("", null)).join("");
      st.shake = false;
      const sealStr = sealLetters(st.secret);
      if (st.over) {
        const grid = st.rows.map((r) => r.res.map((x) => ({ g: "🟩", y: "🟨", b: "⬜" }[x])).join("")).join("<br>");
        return endHTML(st, st.win ? `${st.rows.length}/${maxRows}` : `X/${maxRows}`, `The word was ${st.secret.toUpperCase()}`,
          `<div class="wd-board small">${board}</div><div class="g-seal">Seal check: ${st.secret.toUpperCase().split("").join("-")} → <b>#${sealStr}</b> ✓</div><p class="muted" style="font-size:20px;line-height:1.1">${grid}</p>`);
      }
      const kb = KB.map((row, ri) => `<div class="kb-row">${ri === 2 ? `<button class="kb wide" data-g="k" data-k="enter">Enter</button>` : ""}${[...row].map((ch) => `<button class="kb ${st.keys[ch] || ""}" data-g="k" data-k="${ch}">${ch}</button>`).join("")}${ri === 2 ? `<button class="kb wide" data-g="k" data-k="back">⌫</button>` : ""}</div>`).join("");
      return `${hud(`🔒 <b>#${sealStr}</b> · Lvl ${st.level || 1}${st.strict ? " Strict" : ""}`, `Guess ${Math.min(maxRows, st.rows.length + 1)} / ${maxRows}`)}<div class="wd-board">${board}</div><div class="kb-wrap">${kb}</div>`;
    },
    press(st, k) {
      if (st.over) return false;
      const maxRows = st.maxRows || 6;
      if (k === "enter") {
        if (st.cur.length < 5) { st.shake = true; api.toast("Not enough letters"); return true; }
        if (!V5.has(st.cur)) { st.shake = true; st.redos++; api.toast("Not in my word list. Free redo!"); return true; }
        if (st.strict && st.rows.length) {
          for (const row of st.rows) {
            for (let i = 0; i < 5; i++) {
              if (row.res[i] === "g" && st.cur[i] !== row.w[i]) { st.shake = true; api.toast(`Strict mode: slot ${i + 1} must stay ${row.w[i].toUpperCase()}`); return true; }
              if (row.res[i] === "y" && !st.cur.includes(row.w[i])) { st.shake = true; api.toast(`Strict mode: word must include ${row.w[i].toUpperCase()}`); return true; }
            }
          }
        }
        const res = scoreWord(st.cur, st.secret);
        st.rows.push({ w: st.cur, res });
        const rank = { b: 1, y: 2, g: 3 };
        [...st.cur].forEach((ch, i) => { if (!st.keys[ch] || rank[res[i]] > rank[st.keys[ch]]) st.keys[ch] = res[i]; });
        const won = st.cur === st.secret;
        st.cur = "";
        if (won) done(st, "wordle", { xp: (st.baseXp || 80) + (maxRows - st.rows.length) * 20, win: true, score: st.rows.length, low: true });
        else if (st.rows.length >= maxRows) done(st, "wordle", { xp: 10, win: false });
        else api.sfx.tap();
        return true;
      }
      if (k === "back") { st.cur = st.cur.slice(0, -1); return true; }
      if (/^[a-z]$/.test(k) && st.cur.length < 5) { st.cur += k; return true; }
      return false;
    },
    act(st, a, el) { if (a === "k") return this.press(st, el.dataset.k) ? undefined : false; return false; },
    key(st, k) { const kk = k === "Enter" ? "enter" : k === "Backspace" ? "back" : k.toLowerCase(); return this.press(st, kk); },
  };

  /* ==========================================================
     8 · 4-Digit Code Breaker (Bulls & Cows)
     ========================================================== */
  const ALLCODES = (() => { const out = []; for (let n = 0; n <= 9999; n++) { const s = String(n).padStart(4, "0"); if (new Set(s).size === 4) out.push(s); } return out; })();
  const CODES3 = (() => { const out = []; for (let n = 0; n <= 999; n++) { const s = String(n).padStart(3, "0"); if (new Set(s).size === 3) out.push(s); } return out; })();
  const bc = (g, s) => { let b = 0, c = 0; for (let i = 0; i < s.length; i++) { if (g[i] === s[i]) b++; else if (s.includes(g[i])) c++; } return [b, c]; };
  const fb = (b, c) => `${"🔥".repeat(b)}${"🟡".repeat(c)}` || "—";
  const BULL_LVLS = [
    { level: 1, name: "Cadet 3-Digit", d: 1, digits: 3, maxTries: 10, xp: 110, sub: "Easy · 3 unique digits, 10 tries", req: "" },
    { level: 2, name: "Rookie Vault", d: 1, digits: 4, maxTries: 12, xp: 140, sub: "Easy · 4 unique digits, 12 tries", req: "Crack Level 1 to unlock" },
    { level: 3, name: "Standard Safe", d: 2, digits: 4, maxTries: 10, xp: 170, sub: "Moderate · 4 unique digits, 10 tries", req: "Crack Level 2 to unlock" },
    { level: 4, name: "Tight Lock", d: 2, digits: 4, maxTries: 8, xp: 210, sub: "Moderate · 4 unique digits, 8 tries", req: "Crack Level 3 to unlock" },
    { level: 5, name: "Master Vault", d: 3, digits: 4, maxTries: 7, xp: 250, sub: "Hard · 4 unique digits, 7 tries", req: "Crack Level 4 to unlock" },
    { level: 6, name: "Grand Safe", d: 3, digits: 4, maxTries: 6, xp: 300, sub: "Hard · Only 6 tries!", req: "Crack Level 5 to unlock" },
  ];
  const gBulls = {
    id: "bulls", name: "Code Breaker Vault", group: "duel", icon: "🔐", color: "#ff6b7a", sub: "Bulls & cows with unique digits",
    levels: BULL_LVLS,
    how: ["The code uses unique digits (0–9, no repeats). Repeated-digit guesses get a free redo.", "🔥 = right digit, right position · 🟡 = right digit, wrong position. You only get the counts, not which ones.", "Crack mine within the level's try limit, or flip sides and watch me crack yours."],
    start(level = 1) {
      const cfg = BULL_LVLS[Math.min(BULL_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      const pool = cfg.digits === 3 ? CODES3 : ALLCODES;
      return { level: cfg.level, digits: cfg.digits, maxTries: cfg.maxTries, baseXp: cfg.xp, mode: "crack", secret: pick(pool), guesses: [], cands: null, cur: null };
    },
    render(st) {
      const digs = st.digits || 4;
      const maxT = st.maxTries || 12;
      const rowsArr = st.guesses.map((g, i) => `<div class="bc-row"><span class="n">${i + 1}</span><span class="code">${g.g.split("").join(" ")}</span><span class="fb">${fb(g.b, g.c)}</span></div>`);
      const list = rowsArr.join("");
      if (st.mode === "crack") {
        const sealStr = st.secret.split("").map((d) => seal(+d)).join("-");
        if (st.over) return endHTML(st, st.win ? "CRACKED" : st.gaveUp ? "REVEALED" : "LOCKED OUT", st.win ? `${st.secret.split("").join(" ")} in ${st.guesses.length} guesses` : `Code was ${st.secret.split("").join(" ")}`, `<div class="g-seal">Seal check: ${st.secret.split("").join("-")} → <b>#${sealStr}</b> ✓</div><div class="bc-list">${list}</div>`);
        return `${hud(`🔒 <b>#${sealStr}</b> · Lvl ${st.level || 1} (${digs}-digit)`, `Tries ${st.guesses.length}/${maxT}`)}
          <form class="g-form" data-gform="guess" autocomplete="off"><input name="g" maxlength="${digs}" inputmode="numeric" placeholder="${digs} different digits" data-autofocus /><button class="btn btn-gold">Try</button></form>
          <div class="bc-list">${rowsArr.slice().reverse().join("")}</div>
          <div class="play-actions">
            ${st.guesses.length === 0 ? `<button class="btn btn-ghost" data-g="mode" data-m="setter">🤖 Let me crack yours</button>` : `<button class="btn btn-ghost" data-g="giveup">Reveal code</button>`}
            ${st.guesses.length === 0 ? `<button class="btn btn-ghost" data-g="giveup">Reveal code</button>` : `<button class="btn btn-ghost" data-g="mode" data-m="setter">Flip sides</button>`}
          </div>`;
      }
      if (st.over) return endHTML(st, st.broken ? "MIXED UP" : "I GOT IT", st.broken ? "Those scores contradict each other" : `Your code is ${st.guesses[st.guesses.length - 1].g.split("").join(" ")}`, `<p class="muted">${st.broken ? "No code fits all the scores. Check one of them next time!" : `Cracked in ${st.guesses.length} guesses.`}</p><div class="bc-list">${list}</div>`);
      const sel = (n, v) => `<select name="${n}">${range(0, digs).map((x) => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("")}</select>`;
      return `${hud(`Think of a ${digs}-digit code`, `Guess ${st.guesses.length + 1}`)}
        <div class="g-card" style="text-align:center"><div class="eyebrow">My guess</div><div class="bc-big">${st.cur.split("").join(" ")}</div>
          <form class="g-form col" data-gform="score"><div class="bc-score"><label>🔥 ${sel("b", 0)}</label><label>🟡 ${sel("c", 0)}</label></div><button class="btn btn-gold">Score it</button></form>
          <p class="muted" style="font-size:12px;margin:10px 0 0">${st.cands.length} codes still possible</p></div>
        <div class="bc-list">${list}</div>`;
    },
    act(st, a, el) {
      const pool = (st.digits || 4) === 3 ? CODES3 : ALLCODES;
      if (a === "mode") {
        st.mode = el.dataset.m; st.guesses = [];
        if (st.mode === "crack") st.secret = pick(pool);
        else { st.cands = pool.slice(); st.cur = pick(st.cands); }
        return;
      }
      if (a === "giveup" && st.mode === "crack") { st.gaveUp = true; done(st, "bulls", { xp: 0, win: false }); }
    },
    submit(st, name, v) {
      const digs = st.digits || 4, maxT = st.maxTries || 12;
      if (name === "guess") {
        const g = (v.g || "").trim();
        if (g.length !== digs || !/^\d+$/.test(g) || new Set(g).size !== digs) { api.toast(`Use ${digs} different digits. Free redo!`); return false; }
        const [b, c] = bc(g, st.secret);
        st.guesses.push({ g, b, c });
        if (b === digs) done(st, "bulls", { xp: Math.max(40, (st.baseXp || 200) - 10 * (st.guesses.length - 1)), win: true, score: st.guesses.length, low: true });
        else if (st.guesses.length >= maxT) done(st, "bulls", { xp: 15, win: false });
        else api.sfx.tap();
        return;
      }
      if (name === "score") {
        const b = +v.b, c = +v.c;
        if (b + c > digs || (b === digs - 1 && c === 1)) { api.toast("That score isn't possible"); return false; }
        st.guesses.push({ g: st.cur, b, c });
        if (b === digs) { done(st, "bulls", { xp: 40, win: false }); st.win = false; return; }
        st.cands = st.cands.filter((x) => { const [bb, cc] = bc(st.cur, x); return bb === b && cc === c; });
        if (!st.cands.length) { st.broken = true; done(st, "bulls", { xp: 10, win: false }); return; }
        st.cur = pick(st.cands);
        api.sfx.tap();
      }
    },
  };

  /* ==========================================================
     9 · Tamil Cinema Connection — Online (Free-text path evaluated by Gemini) + Offline (Reel)
     ========================================================== */
  const FILMS = {}, CAST = {};
  for (const [t, y, c] of D.films || []) {
    const cast = c.split("|");
    FILMS[t] = { t, y, cast };
    for (const a of cast) (CAST[a] = CAST[a] || []).push(t);
  }
  const ACTORS = Object.keys(CAST).sort();
  const HUBS = ACTORS.filter((x) => CAST[x].length >= 2);
  function chainBFS(a, b) {
    const prev = new Map([[a, null]]), q = [a];
    while (q.length) {
      const x = q.shift();
      if (x === b) break;
      for (const f of CAST[x] || []) for (const y of FILMS[f].cast) if (!prev.has(y)) { prev.set(y, { from: x, film: f }); q.push(y); }
    }
    if (!prev.has(b)) return null;
    const out = [];
    for (let x = b; x; x = prev.get(x) && prev.get(x).from) out.unshift({ actor: x, film: prev.get(x) ? prev.get(x).film : null });
    return out;
  }
  function distances(a) {
    const d = new Map([[a, 0]]), q = [a];
    while (q.length) { const x = q.shift(); for (const f of CAST[x]) for (const y of FILMS[f].cast) if (!d.has(y)) { d.set(y, d.get(x) + 1); q.push(y); } }
    return d;
  }
  function degreesPuzzle(minPar = 2, maxPar = 4) {
    const seenPairs = new Set(api.seenKeys("degrees"));
    let fallback = null;
    for (let t = 0; t < 140; t++) {
      const a = pick(HUBS), d = distances(a);
      const far = [...d].filter(([x, n]) => n >= minPar && n <= maxPar && CAST[x].length >= 2).map(([x]) => x);
      const upper = far.filter((x) => d.get(x) === maxPar);
      if (far.length) {
        const b = pick(upper.length && Math.random() < 0.65 ? upper : far);
        const pk = [a, b].sort().join("|");
        const pair = { a, b, par: d.get(b), pk };
        if (!fallback) fallback = pair;
        if (!seenPairs.has(pk)) { api.markSeen("degrees", [pk]); return pair; }
      }
    }
    return fallback || { a: "Vadivelu", b: "Sai Pallavi", par: 3 };
  }
  const chainHTML = (c) => `<div class="cx-chain">${c.map((x, i) => `${i ? `<span class="cx-film">${esc(x.film)}${x.year ? ` (${x.year})` : ""}</span>` : ""}<span class="cx-actor">${esc(x.actor)}</span>`).join("")}</div>`;

  const DEG_LVLS = [
    { level: 1, name: "Close Co-Stars", d: 1, min: 1, max: 2, xp: 110, sub: "Easy · 1–2 movie hops", req: "" },
    { level: 2, name: "Studio Pair", d: 1, min: 2, max: 2, xp: 130, sub: "Easy · 2 movie hops", req: "Connect Level 1 to unlock" },
    { level: 3, name: "Twin Reel", d: 2, min: 2, max: 3, xp: 160, sub: "Moderate · 2–3 movie hops", req: "Connect Level 2 to unlock" },
    { level: 4, name: "Deep Links", d: 2, min: 3, max: 3, xp: 190, sub: "Moderate · 3 movie hops", req: "Connect Level 3 to unlock" },
    { level: 5, name: "Era Jumper", d: 3, min: 3, max: 4, xp: 230, sub: "Hard · 3–4 movie hops", req: "Connect Level 4 to unlock" },
    { level: 6, name: "Grand Archive", d: 3, min: 3, max: 5, xp: 280, sub: "Hard · Far-apart stars", req: "Connect Level 5 to unlock" },
  ];
  const gDegrees = {
    id: "degrees", name: "Tamil Cinema Connection", group: "cine", icon: "🔗", color: "#c08cff", sub: "Six degrees of Kollywood",
    levels: DEG_LVLS,
    how: [
      "Link Actor A to Actor B through shared feature films (including cameos!): A → (film) → X → (film) → B.",
      "Online with Gemini: type your own explanation using ANY Tamil movies you know—different valid routes are accepted and explained factually.",
      "Offline (or when switched to reel mode): build links step by step from the app's curated " + Object.keys(FILMS).length + "-film reel.",
      "Use “Stump me” to make the app link any two Tamil actors you choose.",
    ],
    start(level = 1) {
      const cfg = DEG_LVLS[Math.min(DEG_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      const p = degreesPuzzle(cfg.min, cfg.max);
      return {
        level: cfg.level, mode: "solve", useText: api.aiReady(), a: p.a, b: p.b, par: p.par,
        chain: [{ actor: p.a, film: null }], film: null, msg: "", hints: 0,
        draft: "", checking: false, aiMsg: "", aiTone: "", evalNote: "", evalChain: "",
        sx: "", sy: "", spath: undefined, stumpNote: "",
      };
    },
    render(st) {
      const tabs = `<div class="seg" style="grid-template-columns:1fr 1fr;margin:0 0 14px"><button class="${st.mode === "solve" ? "is-on" : ""}" data-g="mode" data-m="solve">Solve my chain</button><button class="${st.mode === "stump" ? "is-on" : ""}" data-g="mode" data-m="stump">Stump me</button></div>`;
      if (st.over) {
        const best = chainBFS(st.a, st.b);
        const solvedBlock = st.win && st.evalChain
          ? `<div class="g-reveal ok" style="text-align:left"><div class="eyebrow">Your verified path</div><p style="margin:4px 0 0"><b>${esc(st.evalChain)}</b></p>${st.evalNote ? `<p class="muted" style="margin:6px 0 0;font-size:13.5px">✨ ${esc(st.evalNote)}</p>` : ""}</div>`
          : st.win ? `<p class="muted">${st.chain.length - 1} links · par ${st.par}</p>${chainHTML(st.chain)}` : "";
        return endHTML(st, st.win ? "CONNECTED" : "UNLINKED", `${esc(st.a)} → ${esc(st.b)}`, `${solvedBlock}<div class="eyebrow" style="margin-top:12px">A reference shortest chain</div>${chainHTML(best || [])}`);
      }
      if (st.mode === "stump") {
        if (st.useText) {
          return `${tabs}<div class="g-card"><div class="eyebrow">Online Stump Me · ✨ Gemini</div><div class="g-prompt">Type any two Tamil actors</div>
              <form class="g-form col" data-gform="ostump" autocomplete="off">
                <input name="x" placeholder="First actor (e.g. Sowcar Janaki)" value="${esc(st.sx)}" ${st.checking ? "disabled" : ""} />
                <input name="y" placeholder="Second actor (e.g. Yogi Babu)" value="${esc(st.sy)}" ${st.checking ? "disabled" : ""} />
                <button class="btn btn-gold" ${st.checking ? "disabled" : ""}>${st.checking ? '<span class="spin"></span> Searching reel…' : "Connect them"}</button>
              </form>
            </div>
            <button class="link-btn" data-g="reel" style="margin:-2px auto 12px" ${st.checking ? "disabled" : ""}>Switch to offline actor dropdowns</button>
            ${st.spath === null ? `<div class="g-msg warn">${esc(st.stumpNote || "No verified film link found between those two!")}</div>`
              : st.spath ? `<div class="g-reveal ok"><div class="eyebrow">${st.spath.length - 1} link${st.spath.length === 2 ? "" : "s"}</div>${chainHTML(st.spath)}${st.stumpNote ? `<p class="muted" style="margin:6px 0 0;font-size:13px">✨ ${esc(st.stumpNote)}</p>` : ""}</div>` : ""}`;
        }
        const sel = (n, v) => `<select name="${n}">${ACTORS.map((x) => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
        return `${tabs}<div class="g-card"><div class="eyebrow">Your challenge</div><div class="g-prompt">Name two stars. I'll link them.</div>
          <form class="g-form col" data-gform="stump">${sel("x", st.sx || "Sivaji Ganesan")}${sel("y", st.sy || "Sivakarthikeyan")}<button class="btn btn-gold">Connect them</button></form></div>
          ${api.aiReady() ? `<button class="link-btn" data-g="textmode" style="margin:-2px auto 12px">Type any actor freely (Online AI)</button>` : ""}
          ${st.spath === null ? `<div class="g-msg warn">No link in my reel between those two. You stumped me!</div>` : st.spath ? `<div class="g-reveal ok"><div class="eyebrow">${st.spath.length - 1} link${st.spath.length === 2 ? "" : "s"}</div>${chainHTML(st.spath)}</div>` : ""}`;
      }

      /* ---- Online Free-Text Solve Mode ---- */
      if (st.useText) {
        return `${tabs}${hud(`<b>${esc(st.a)}</b> → <b>${esc(st.b)}</b>`, `Online · any Tamil films`)}
          <div class="g-card">
            <div class="eyebrow">Explain your connection · ✨ Gemini</div>
            <div class="g-prompt">${esc(st.a)} → ${esc(st.b)}</div>
            <p class="g-note">Type how they connect using ANY real Tamil films (acting or cameo appearances count). Multiple valid routes are accepted!</p>
            <form class="g-form col" data-gform="oconnect" autocomplete="off">
              <textarea name="exp" rows="3" maxlength="700" placeholder="e.g. ${esc(st.a)} acted with Suriya in Aadhavan, and Suriya cameoed in Vikram with Vijay Sethupathi..." ${st.checking ? "disabled" : ""}>${esc(st.draft)}</textarea>
              ${st.aiMsg ? `<div class="ai-msg ${st.aiTone || ""}">${st.aiMsg}</div>` : ""}
              <button class="btn btn-gold" ${st.checking ? "disabled" : ""}>${st.checking ? '<span class="spin"></span> Verifying path…' : "Check my connection"}</button>
            </form>
          </div>
          <div class="play-actions">
            <button class="btn btn-ghost" data-g="reel" ${st.checking ? "disabled" : ""}>Offline film reel</button>
            <button class="btn btn-ghost" data-g="giveup" ${st.checking ? "disabled" : ""}>Reveal a path</button>
          </div>`;
      }

      /* ---- Offline Reel Mode (preserved unchanged) ---- */
      const cur = st.chain[st.chain.length - 1].actor;
      const used = new Set(st.chain.map((c) => c.film).filter(Boolean)), inChain = new Set(st.chain.map((c) => c.actor));
      let picker;
      if (!st.film) {
        const films = (CAST[cur] || []).filter((f) => !used.has(f));
        picker = `<div class="eyebrow">Films with ${esc(cur)}</div><div class="g-qlist">${films.map((f) => `<button class="chip" data-g="film" data-f="${esc(f)}">${esc(f)} <span class="muted">${FILMS[f].y}</span></button>`).join("") || '<span class="muted">No more films for this star. Undo a step.</span>'}</div>`;
      } else {
        const co = FILMS[st.film].cast.filter((x) => !inChain.has(x));
        picker = `<div class="eyebrow">Hop to a co-star from ${esc(st.film)}</div><div class="g-qlist">${co.map((x) => `<button class="chip ${x === st.b ? "is-on" : ""}" data-g="star" data-s="${esc(x)}">${esc(x)}</button>`).join("") || '<span class="muted">Nobody new in this one.</span>'}</div>`;
      }
      return `${tabs}${hud(`<b>${esc(st.a)}</b> → <b>${esc(st.b)}</b>`, `Links ${st.chain.length - 1} · par ${st.par}`)}
        <div class="g-card">${chainHTML(st.chain)}${st.film ? `<div class="cx-pending">→ ${esc(st.film)} → ?</div>` : ""}<div class="cx-target">Target: <b>${esc(st.b)}</b></div></div>
        ${msgBox(st.msg)}${picker}
        ${api.aiReady() ? `<button class="link-btn" data-g="textmode" style="margin-bottom:4px">Or type your own connection freely (Online AI)</button>` : ""}
        <div class="play-actions" style="grid-template-columns:1fr 1fr 1fr"><button class="btn btn-ghost" data-g="undo">Undo</button><button class="btn btn-ghost" data-g="hint">${ICON_BULB} Hint</button><button class="btn btn-ghost" data-g="giveup">Give up</button></div>`;
    },
    act(st, a, el) {
      if (st.checking) return false;
      if (a === "mode") { st.mode = el.dataset.m; return; }
      if (a === "reel") { st.useText = false; st.aiMsg = ""; return; }
      if (a === "textmode") { st.useText = api.aiReady(); return; }
      if (a === "film") { st.film = el.dataset.f; st.msg = ""; api.sfx.tap(); return; }
      if (a === "star") {
        const s = el.dataset.s;
        st.chain.push({ actor: s, film: st.film });
        st.film = null;
        if (s === st.b) { const links = st.chain.length - 1; done(st, "degrees", { xp: Math.max(40, 100 + (links <= st.par ? 60 : 0) - st.hints * 20), win: true }); return; }
        if (st.chain.length - 1 >= 7) st.msg = "That's a long chain. Undo and look for a shortcut?";
        api.sfx.tap();
        return;
      }
      if (a === "undo") { if (st.film) st.film = null; else if (st.chain.length > 1) st.chain.pop(); st.msg = ""; return; }
      if (a === "hint") {
        const p = chainBFS(st.chain[st.chain.length - 1].actor, st.b);
        st.hints++;
        st.msg = p && p[1] ? `Try <b>${esc(p[1].film)}</b> → <b>${esc(p[1].actor)}</b>` : "No route from here. Undo a step.";
        api.sfx.clue();
        return;
      }
      if (a === "giveup") done(st, "degrees", { xp: 0, win: false });
    },
    submit(st, name, v) {
      if (st.checking) return false;
      if (name === "oconnect") {
        const exp = String(v.exp || "").trim();
        if (exp.length < 4) { api.toast("Write your connection path first"); return false; }
        st.draft = exp; st.checking = true; st.aiMsg = "";
        api.ai.cinemaConnect({ actorA: st.a, actorB: st.b, explanation: exp }).then((r) => {
          if (!api.isActive(st) || st.over) return;
          st.checking = false;
          if (r.verdict === "correct") {
            st.evalNote = r.feedback;
            st.evalChain = r.summaryChain || exp;
            const bonus = r.hops && r.hops <= st.par ? 60 : 25;
            done(st, "degrees", { xp: 140 + bonus, win: true });
          } else if (r.verdict === "close") {
            st.aiMsg = "🔎 " + esc(r.feedback || "Almost there — complete the link to " + st.b + ".");
            st.aiTone = "close";
            api.sfx.clue();
          } else {
            st.aiMsg = "❌ " + esc(r.feedback || "One of those film links didn't check out factually. Try another path!");
            st.aiTone = "bad";
            api.sfx.wrong();
          }
          api.rerender();
        }).catch((e) => {
          if (!api.isActive(st)) return;
          st.checking = false;
          api.toast((e && e.message) || "Gemini connection hiccup — try offline reel or retry.");
          api.rerender();
        });
        return true;
      }
      if (name === "ostump") {
        const x = String(v.x || "").trim(), y = String(v.y || "").trim();
        if (x.length < 2 || y.length < 2) { api.toast("Enter two Tamil actor names"); return false; }
        st.sx = x; st.sy = y;
        if (api.ai.norm(x) === api.ai.norm(y)) { st.spath = [{ actor: x, film: null }]; st.stumpNote = "Same actor!"; api.sfx.tap(); return; }
        st.checking = true; st.stumpNote = "";
        api.ai.cinemaStump({ actorA: x, actorB: y }).then((r) => {
          if (!api.isActive(st)) return;
          st.checking = false;
          st.spath = r.connected && r.chain && r.chain.length >= 2 ? r.chain : null;
          st.stumpNote = r.note || "";
          api.sfx.tap();
          api.rerender();
        }).catch((e) => {
          if (!api.isActive(st)) return;
          st.checking = false;
          api.toast((e && e.message) || "Couldn't reach Gemini");
          api.rerender();
        });
        return true;
      }
      st.sx = v.x; st.sy = v.y;
      st.spath = v.x === v.y ? [{ actor: v.x, film: null }] : chainBFS(v.x, v.y);
      api.sfx.tap();
    },
  };

  /* ==========================================================
     14 · Tamil Movie Atlas Chain (Antakshari)
     ========================================================== */
  const akey = (t) => t.toLowerCase().replace(/[^a-z]/g, "").replace(/y$/, "i").replace(/([bcdgkpst])h/g, "$1").replace(/(.)\1+/g, "$1");
  const first = (t) => (t.toLowerCase().match(/[a-z]/) || [""])[0];
  const lastL = (t) => { const m = t.toLowerCase().match(/[a-z](?=[^a-z]*$)/); return m ? m[0] : ""; };
  const TITLES = [], TBY = new Map();
  for (const raw of (D.atlas || "").split("|")) {
    const t = raw.trim(), k = t && akey(t);
    if (k && !TBY.has(k)) { TBY.set(k, t); TITLES.push(t); }
  }
  const ATLAS_LVLS = [
    { level: 1, name: "Warm-Up", d: 1, turnS: 45, goal: 5, xp: 90, sub: "Easy · 45s/turn · Chain 5 films", req: "" },
    { level: 2, name: "Evening Show", d: 1, turnS: 35, goal: 7, xp: 120, sub: "Easy · 35s/turn · Chain 7 films", req: "Win Level 1 to unlock" },
    { level: 3, name: "Matinee Duel", d: 2, turnS: 30, goal: 9, xp: 150, sub: "Moderate · 30s/turn · Chain 9 films", req: "Win Level 2 to unlock" },
    { level: 4, name: "Night Show", d: 2, turnS: 20, goal: 12, xp: 190, sub: "Moderate · 20s/turn · Chain 12 films", req: "Win Level 3 to unlock" },
    { level: 5, name: "Box Office", d: 3, turnS: 15, goal: 15, xp: 240, sub: "Hard · 15s/turn · Chain 15 films", req: "Win Level 4 to unlock" },
    { level: 6, name: "Endless Master", d: 3, turnS: 12, goal: 0, xp: 300, sub: "Hard · 12s/turn · Trap me to win", req: "Win Level 5 to unlock" },
  ];
  const gAtlas = {
    id: "atlas", name: "Tamil Movie Atlas Chain", group: "cine", icon: "🎞️", color: "#e0b453", sub: "Antakshari with film titles",
    levels: ATLAS_LVLS,
    how: ["Take turns naming real Tamil films. No repeats, no short films, songs or dubbed imports.", "Your film must start with the last letter of the previous one. Digits are skipped.", "Reach your level's film chain goal (or trap me out of valid titles) before the turn timer hits 0.", "I know " + TITLES.length + " titles. If I don't know yours, you can vouch for it."],
    start(level = 1) {
      const cfg = ATLAS_LVLS[Math.min(ATLAS_LVLS.length - 1, Math.max(0, (+level || 1) - 1))];
      return { level: cfg.level, turnS: cfg.turnS, goal: cfg.goal, baseXp: cfg.xp, chain: [], used: new Set(), need: null, turn: "you", pending: null, hints: 0, msg: "", deadline: api.relaxed() ? 0 : Date.now() + cfg.turnS * 1000 };
    },
    mount(st) { this.tick(st); },
    tick(st) {
      clearInterval(st.iv);
      if (!st.deadline || st.over) return;
      st.iv = setInterval(() => {
        if (!api.isActive(st) || st.over || st.turn !== "you") { clearInterval(st.iv); return; }
        const left = Math.max(0, Math.ceil((st.deadline - Date.now()) / 1000));
        const el = document.getElementById("atl-t");
        if (el) { el.textContent = left; el.parentElement.classList.toggle("warn", left <= 5); }
        if (left <= 0) { clearInterval(st.iv); st.timeout = true; this.end(st, false); api.rerender(); }
      }, 250);
    },
    stop(st) { clearInterval(st.iv); },
    end(st, win) {
      clearInterval(st.iv);
      const mine = st.chain.filter((c) => c.who === "you").length;
      done(st, "atlas", { xp: mine * 8 + (win ? (st.baseXp || 100) : 0), win, score: st.chain.length });
    },
    render(st) {
      const list = st.chain.map((c, i) => `<div class="at-row ${c.who}"><span class="n">${i + 1}</span><span class="t">${esc(c.t)}${c.honor ? ' <span class="muted" title="Vouched for">*</span>' : ""}</span><span class="who">${c.who === "you" ? "You" : "Me"}</span></div>`).reverse().join("");
      const mine = st.chain.filter((c) => c.who === "you").length;
      if (st.over) {
        const why = st.win ? (st.goal && mine >= st.goal ? `You reached the ${st.goal}-film goal!` : "I'm out of titles. You trapped me!") : st.timeout ? "Time ran out." : "You passed the turn.";
        return endHTML(st, st.win ? "YOU WIN" : "I WIN", `${st.chain.length} films in the chain`, `<p class="muted">${why}</p><div class="at-list">${list}</div>`);
      }
      const L = st.need ? st.need.toUpperCase() : null;
      const rightHud = st.deadline
        ? `<span class="at-timer">⏱ <b id="atl-t">${Math.max(0, Math.ceil((st.deadline - Date.now()) / 1000))}</b>s${st.goal ? ` · ${mine}/${st.goal}` : ""}</span>`
        : st.goal ? `${mine}/${st.goal} films` : `${st.chain.length} films`;
      return `${hud(st.need ? `Lvl ${st.level || 1} · Starts with <b class="at-letter">${L}</b>` : `Lvl ${st.level || 1} · Name any Tamil film`, rightHud)}
        ${msgBox(st.msg)}
        ${st.pending ? `<div class="g-msg warn"><b>${esc(st.pending)}</b> isn't in my reel.<div class="row2"><button class="btn btn-ghost btn-sm" data-g="honor">It's a real Tamil film</button><button class="btn btn-ghost btn-sm" data-g="unpend">Try another</button></div></div>` : ""}
        ${st.turn === "you" && !st.pending ? `<form class="g-form" data-gform="title" autocomplete="off"><input name="t" placeholder="${L ? `A Tamil film starting with ${L}` : "e.g. Ghilli"}" data-autofocus spellcheck="false" /><button class="btn btn-gold">Play</button></form>` : st.turn === "me" ? `<div class="g-msg">Thinking…</div>` : ""}
        <div class="play-actions"><button class="btn btn-ghost" data-g="hint" ${st.hints >= 3 || !st.need ? "disabled" : ""}>${ICON_BULB} Hint (${3 - st.hints})</button><button class="btn btn-ghost" data-g="pass">I'm stuck</button></div>
        <div class="at-list">${list}</div>`;
    },
    accept(st, t, who, honor) {
      st.chain.push({ t, who, honor });
      st.used.add(akey(t));
      st.need = lastL(t);
      st.pending = null;
      if (who === "you") {
        const mine = st.chain.filter((c) => c.who === "you").length;
        if (st.goal && mine >= st.goal) { this.end(st, true); return; }
        st.turn = "me"; st.msg = ""; clearInterval(st.iv);
        api.later(st, () => this.reply(st), 700);
      }
    },
    reply(st) {
      const opts = TITLES.filter((t) => first(t) === st.need && !st.used.has(akey(t)));
      if (!opts.length) { this.end(st, true); return; }
      const left = (L) => TITLES.filter((t) => first(t) === L && !st.used.has(akey(t))).length;
      const ranked = opts.map((t) => ({ t, n: left(lastL(t)) - (first(t) === lastL(t) ? 1 : 0) })).sort((x, y) => x.n - y.n);
      const t = pick(ranked.slice(0, 3)).t;
      this.accept(st, t, "me");
      st.turn = "you";
      st.msg = `I play <b>${esc(t)}</b>. Your film starts with <b>${st.need.toUpperCase()}</b>.`;
      if (st.deadline) { st.deadline = Date.now() + (st.turnS || 30) * 1000; this.tick(st); }
      api.sfx.tap();
    },
    submit(st, name, v) {
      const raw = (v.t || "").trim().replace(/\s+/g, " ");
      const k = akey(raw);
      if (!k) return false;
      const t = TBY.get(k) || raw;
      if (st.need && first(t) !== st.need) { api.toast(`It has to start with ${st.need.toUpperCase()}`); return false; }
      if (st.used.has(k)) { api.toast("Already played. No repeats!"); return false; }
      if (!TBY.has(k)) { st.pending = raw; return; }
      this.accept(st, t, "you");
    },
    act(st, a) {
      if (a === "honor" && st.pending) { this.accept(st, st.pending, "you", true); return; }
      if (a === "unpend") { st.pending = null; return; }
      if (a === "hint" && st.need && st.hints < 3) {
        const opts = TITLES.filter((t) => first(t) === st.need && !st.used.has(akey(t)));
        st.hints++;
        st.msg = opts.length ? `How about <b>${esc(pick(opts))}</b>?` : "I can't think of one either!";
        api.sfx.clue();
        return;
      }
      if (a === "pass") this.end(st, false);
    },
  };

  /* ==========================================================
     13 · 1-Minute Detective Mysteries (links to levelled case files)
     ========================================================== */
  /* Case files split into sets of about 10 per difficulty: one level per set. */
  function detectiveLevels() {
    const C = window.CASES || [];
    const names = { 1: ["Rookie Beat", "Field Duty", "Night Patrol", "Street Smarts", "Beat Cop", "Precinct Pro", "Sharp Eye"], 2: ["Inspector Desk", "Cold Trail", "Second Look", "Hidden Motive", "Double Alibi", "Paper Trail", "Red Herring", "Inside Job", "Loose Thread"], 3: ["Senior Bureau", "Mastermind Vault", "Perfect Crime", "Locked Room", "Final Twist", "Grand Deduction"] };
    const xp = { 1: 100, 2: 200, 3: 300 };
    const out = [];
    for (let d = 1; d <= 3; d++) {
      const n = C.filter((c) => c.difficulty === d).length;
      const parts = Math.max(1, Math.round(n / 10));
      for (let p = 0; p < parts; p++) {
        const lvl = out.length + 1;
        out.push({ level: lvl, name: (names[d][p] || names[d][names[d].length - 1] + " " + (p + 1)), d, part: p, parts, xp: xp[d], sub: "", req: lvl === 1 ? "" : "Solve a Level " + (lvl - 1) + " case to unlock" });
      }
    }
    return out;
  }
  const gDetective = {
    id: "detective", name: "1-Minute Detective Mysteries", group: "cine", icon: "🕵️", color: "#e0b453", sub: "Crack a mystery case in 60 seconds", link: true,
    how: ["Read the short case file carefully — every clue is hidden right inside the story.", "Beat the 60-second clock to earn speed bonuses, or enable Relaxed mode in Profile.", "Solve a case at each level to unlock harder case files!"],
    levels: detectiveLevels(),
  };

  return [gSongs, gEmoji, gDialogues, gLadder, gNumber, g20, gWordle, gBulls, gDegrees, gPlots, gTruths, gOdd, gDetective, gAtlas];
};
