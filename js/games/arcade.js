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

  const optBtn = (i, html, cls = "", act = "pick", dis = false) =>
    `<button class="opt ${cls}" data-g="${act}" data-i="${i}" ${dis ? "disabled" : ""}><span class="key">${"ABCD"[i] || i + 1}</span><span>${html}</span></button>`;

  /* ---------- shared end-of-game ---------- */
  function done(st, id, r) {
    st.over = true;
    st.win = !!r.win;
    st.res = api.finish(id, r);
    if (r.win) { api.sfx.correct(); api.haptic([18, 40, 18]); setTimeout(api.confetti, 250); } else { api.sfx.wrong(); api.haptic([60, 40, 60]); }
  }
  function endHTML(st, stamp, title, body = "") {
    const r = st.res || { xp: 0 };
    return `<div class="g-end">
      <div class="stamp ${st.win ? "win" : "lose"}">${stamp}</div>
      <div class="g-end-title">${title}</div>
      ${body}
      <div class="points"><b>+${r.xp}</b><span>XP</span></div>
      ${r.newBest ? `<div style="margin:-2px 0 12px"><span class="badge gold">New personal best</span></div>` : ""}
      ${api.unlocks(r)}
      <div class="verdict-actions" style="margin-top:8px">
        <button class="btn btn-gold btn-block" data-g="again">Play again</button>
        <button class="btn btn-ghost btn-block" data-g="exit">Back to arcade</button>
      </div></div>`;
  }
  const hud = (left, right) => `<div class="g-hud"><span>${left}</span><span>${right}</span></div>`;
  const msgBox = (m, tone = "") => (m ? `<div class="g-msg ${tone}">${m}</div>` : "");
  const yesNo = (v) => (v ? "Yes" : "No");

  /* ==========================================================
     Quiz engine with Easy / Moderate / Hard selector & Live Gemini
     games 1, 2, 3, 10, 11, 12
     ========================================================== */
  function quiz(meta, cfg) {
    return Object.assign({}, meta, {
      start() {
        return {
          d: null, qs: null, loading: false, src: "curated", fromAI: false,
          i: 0, score: 0, pts: 0, step: 0, picks: [], hinted: false, revealed: false,
          log: [], typed: api.typed(), useOpts: false, checking: false, aiMsg: "", draft: "",
        };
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
          st.score++; st.pts += p;
          api.sfx.correct(); api.haptic([18, 40, 18]);
        } else { api.sfx.wrong(); api.haptic([60, 40, 60]); }
        st.log.push({ ok, label: q.label });
        st.revealed = true;
      },
      launchCurated(st, d, extraItems = []) {
        const tier = cfg.bank.filter((x) => (x.d || 1) === d);
        const need = Math.max(0, cfg.count - extraItems.length);
        const rawCurated = need > 0 ? api.fresh(`${meta.id}:${d}`, tier, need, cfg.keyFn, cfg.movieFn) : [];
        const items = [...extraItems, ...rawCurated];
        if (extraItems.length) {
          api.markSeen(`${meta.id}:${d}`, extraItems.map(cfg.keyFn));
          if (cfg.movieFn) extraItems.forEach((x) => api.markMovie(cfg.movieFn(x)));
        }
        st.qs = items.map((x) => cfg.map(x, items));
        st.loading = false;
      },
      beginTier(st, d) {
        st.d = d;
        const tier = cfg.bank.filter((x) => (x.d || 1) === d);
        const unseen = api.unseenCount(`${meta.id}:${d}`, tier, cfg.keyFn);
        const wantAI = api.aiReady() && (st.src === "ai" || unseen === 0);
        if (!wantAI) {
          this.launchCurated(st, d);
          return true;
        }
        st.loading = true;
        const autoEmpty = unseen === 0 && st.src !== "ai";
        st.loadingMsg = autoEmpty
          ? `All curated ${DIFF_NAMES[d]} questions cleared! ✨ Generating fresh ${DIFF_NAMES[d]} questions with Gemini…`
          : `✨ Crafting fresh ${DIFF_NAMES[d]} questions with Gemini…`;
        api.ai.generateQuiz({
          game: meta.id,
          difficulty: DIFF_NAMES[d],
          count: cfg.count,
          exclude: api.seenKeys(meta.id),
        }).then((gen) => {
          if (!api.isActive(st) || !st.loading) return;
          st.fromAI = gen && gen.length > 0;
          this.launchCurated(st, d, gen || []);
          api.rerender();
        }).catch(() => {
          if (!api.isActive(st) || !st.loading) return;
          api.toast("Gemini was busy — using curated questions instead.");
          this.launchCurated(st, d);
          api.rerender();
        });
        return true;
      },
      render(st) {
        if (st.loading) {
          return `<div class="g-card" style="text-align:center;padding:28px 18px">
            <div class="eyebrow">${DIFF_NAMES[st.d]} mode</div>
            <div class="g-prompt" style="margin-top:10px"><span class="spin" style="width:18px;height:18px"></span></div>
            <p class="muted" style="margin:12px 0 0">${esc(st.loadingMsg)}</p>
          </div>`;
        }
        if (!st.qs) {
          const canAI = api.aiReady();
          const srcBar = canAI ? `<div class="seg" style="grid-template-columns:1fr 1fr;margin:0 0 14px">
              <button class="${st.src === "curated" ? "is-on" : ""}" data-g="src" data-v="curated">Curated classics</button>
              <button class="${st.src === "ai" ? "is-on" : ""}" data-g="src" data-v="ai">✨ Fresh Gemini AI</button>
            </div>` : "";
          const tiers = [1, 2, 3].map((d) => {
            const total = cfg.bank.filter((x) => (x.d || 1) === d).length;
            const unseen = api.unseenCount(`${meta.id}:${d}`, cfg.bank.filter((x) => (x.d || 1) === d), cfg.keyFn);
            const subTxt = st.src === "ai" && canAI
              ? `${cfg.diffs[d]} · Gemini live generation`
              : `${cfg.diffs[d]} · ${unseen ? `${unseen}/${total} unseen` : canAI ? "Bank cleared → AI fresh ready" : `${total} replay ready`}`;
            return `<button class="opt diff-opt" data-g="diff" data-d="${d}">
              <span class="key">${d}</span>
              <span><b>${DIFF_NAMES[d]}</b><small class="opt-sub">${esc(subTxt)}</small></span>
              <span class="xp-tag">${DIFF_XP[d]} XP</span>
            </button>`;
          }).join("");
          return `<div class="g-card"><div class="eyebrow">Choose difficulty</div><div class="g-prompt">${esc(meta.name)}</div>
              <p class="g-note">${esc(meta.sub)}.${api.typed() ? " Online typed mode active (+50% XP bonus)." : ""}</p>
            </div>${srcBar}<div class="diff-pick">${tiers}</div>`;
        }
        if (st.over) {
          const recap = `<div class="g-recap">${st.log.map((l) => `<div class="${l.ok ? "ok" : "bad"}"><i>${l.ok ? "✓" : "✗"}</i><span>${l.label}</span></div>`).join("")}</div>`;
          return endHTML(st, `${st.score}/${st.qs.length}`, `${DIFF_NAMES[st.d]} · ${meta.name}`, recap);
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
        return `${hud(`<b>${DIFF_NAMES[st.d]}</b> · Round ${st.i + 1} / ${st.qs.length}`, `Score <b>${st.score}</b>`)}
          <div class="g-card"><div class="eyebrow">${q.kicker}${st.fromAI ? " · ✨ Gemini" : ""}</div><div class="g-prompt ${q.big ? "big" : ""}">${q.prompt}</div></div>
          ${hintBox}${typing ? typedBox : steps}
          ${st.revealed
            ? `<div class="g-reveal ${st.ok ? "ok" : "bad"}"><div class="eyebrow">${st.ok ? "Correct" : "Not quite"}</div>${typedReveal}${q.reveal}</div>
               <button class="btn btn-gold btn-block" data-g="next">${st.i < st.qs.length - 1 ? "Next" : "See results"}</button>`
            : q.hint && !st.hinted ? `<button class="btn btn-ghost btn-block" style="margin-top:14px" data-g="hint">${ICON_BULB} Hint <span class="muted" style="font-weight:500">−50%</span></button>` : ""}`;
      },
      act(st, a, el) {
        if (a === "src") { st.src = el.dataset.v; return; }
        if (a === "diff") { this.beginTier(st, +el.dataset.d); return; }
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
          if (st.i < st.qs.length - 1) { Object.assign(st, { i: st.i + 1, step: 0, picks: [], hinted: false, revealed: false, useOpts: false, freeOpts: false, aiMsg: "", draft: "", typedInfo: null }); api.top(); return; }
          done(st, meta.id, { xp: st.pts, win: st.score >= Math.ceil(st.qs.length * 0.6), score: st.score });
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
        if (st.over || st.loading) return false;
        if (!st.qs) { if (["1", "2", "3"].includes(k)) { this.beginTier(st, +k); return true; } return false; }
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
    id: "dialogues", name: "Literal English Dialogues", group: "kolly", icon: "💬", color: "#e0b453", sub: "Iconic Tamil comedy punchlines disguised in formal English",
    how: ["Pick Easy, Moderate, or Hard before starting.", "Vadivelu, Goundamani-Senthil, Vivek, Santhanam & co. translated into deadpan formal English.", "Online, type the original line (Tanglish is fine!) for +50% XP.", "6 rounds per game."],
  }, {
    bank: D.dialogues, count: 6, keyFn: (x) => x.ta, movieFn: (x) => x.movie,
    diffs: { 1: "Classic viral punchlines", 2: "Sarcastic & disguised Tanglish", 3: "Academic deep-cut comedy" },
    map(d, batch) {
      const pool = [...D.dialogues, ...batch].filter((x) => x.ta !== d.ta);
      const opts = shuffle([d, ...sample(pool, 3)]);
      return {
        kicker: "Translate it back to Tamil", prompt: `“${esc(d.lit)}”`,
        hint: esc(`From ${d.movie} (${d.who})`),
        typed: { label: "Type the original line (Tanglish is fine)", ph: "e.g. Aaniye pudunga vendaam", judge: { kind: "famous Tamil comedy dialogue typed in Tamil script or Tanglish", question: `What is the original Tamil comedy dialogue whose witty formal English version is: "${d.lit}"?`, answer: `${d.ta} (from ${d.movie})`, extra: "Accept the dialogue in Tamil script or Tanglish with minor spelling differences. Naming only the movie without the line is 'close'.", accept: [d.ta] } },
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
  function ladderPuzzle() {
    for (const [a, b] of shuffle(PAIRS.slice())) {
      const p = wpath(a, b);
      if (p && p.length - 1 >= 3 && p.length - 1 <= 7) return { a, b, par: p.length - 1 };
    }
    const all = [...W4];
    for (let t = 0; t < 50; t++) {
      const a = pick(all), b = pick(all), p = wpath(a, b);
      if (p && p.length - 1 >= 4 && p.length - 1 <= 6) return { a, b, par: p.length - 1 };
    }
    return { a: "rice", b: "food", par: 7 };
  }
  const gLadder = {
    id: "ladder", name: "4-Letter Word Ladder", group: "duel", icon: "🪜", color: "#5ec8e5", sub: "Build a word bridge, one letter a turn",
    how: ["Get from the start word to the target word.", "You and I take turns. Each turn changes exactly one letter to make a real 4-letter word.", "Letters keep their positions: no rearranging, adding or dropping.", "Reach the target in as few steps as you can. Par is the shortest possible bridge."],
    start() { const p = ladderPuzzle(); return { a: p.a, b: p.b, par: p.par, chain: [{ w: p.a, who: "start" }], turn: "you", msg: "", pending: null, hints: 0 }; },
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
  const gNumber = {
    id: "number", name: "1–100 Number Duel", group: "duel", icon: "🔢", color: "#e0b453", sub: "Race to find each other's number",
    how: ["We each lock a secret number from 1 to 100.", "Fair-play seal: I show my number × 13 + 7 upfront, so you can check after the reveal that I didn't change it.", "Each turn, ask one yes/no question or make an exact guess. Then answer mine honestly.", "First to guess the other's exact number wins."],
    start() { const mine = 1 + Math.floor(Math.random() * 100); return { mine, yours: null, turn: "you", log: [], myC: range(1, 100), yourC: range(1, 100), ask: null, qt: "gt" }; },
    render(st) {
      const logHTML = st.log.length ? `<div class="g-log">${st.log.map((l) => `<div class="${l.who}"><span>${l.who === "you" ? "You" : "Me"}</span><span>${esc(l.q)}</span><b>${l.a}</b></div>`).join("")}</div>` : "";
      if (st.over) return endHTML(st, st.win ? "YOU WIN" : "I WIN", st.win ? `You found my number in ${st.log.filter((l) => l.who === "you").length} questions` : `I found your ${st.yours}`,
        `<div class="g-seal">My number was <b>${st.mine}</b> · check: ${st.mine} × 13 + 7 = <b>${seal(st.mine)}</b> ✓</div>${logHTML}`);
      if (st.yours == null) return `<div class="g-card"><div class="eyebrow">Step 1</div><div class="g-prompt">Lock your secret number</div>
          <p class="muted" style="margin:6px 0 0">I won't peek: the app only uses it to keep both of us honest.</p></div>
        <div class="g-seal">🔒 My seal: <b>#${seal(st.mine)}</b></div>
        <form class="g-form" data-gform="lock" autocomplete="off"><input name="n" type="number" min="1" max="100" inputmode="numeric" placeholder="1–100" data-autofocus /><button class="btn btn-gold">Lock it</button></form>`;
      const qtOpts = [["gt", "Greater than…"], ["lt", "Less than…"], ["even", "Is it even?"], ["mult", "Multiple of…"], ["guess", "Guess exactly…"]].map(([k, t]) => `<option value="${k}" ${st.qt === k ? "selected" : ""}>${t}</option>`).join("");
      return `${hud(`🔒 My seal <b>#${seal(st.mine)}</b>`, `Your number: <b>${st.yours}</b>`)}
        <div class="g-meters"><div><b>${st.yourC.length}</b><span>numbers mine could still be</span></div><div><b>${st.myC.length}</b><span>numbers yours could still be</span></div></div>
        ${st.turn === "you" ? `<div class="g-card"><div class="eyebrow">Your turn</div><div class="g-prompt">Ask me one question</div>
            <form class="g-form col" data-gform="ask" autocomplete="off">
              <select name="t">${qtOpts}</select>
              <input name="n" type="number" min="1" max="100" inputmode="numeric" placeholder="Number" ${st.qt === "even" ? "disabled" : ""} data-autofocus />
              <button class="btn btn-gold">Ask</button></form></div>`
          : st.ask ? `<div class="g-card"><div class="eyebrow">My turn</div><div class="g-prompt">${esc(st.ask.text)}</div>
            <div class="row2"><button class="btn btn-gold" data-g="ans" data-v="1">Yes</button><button class="btn btn-ghost" data-g="ans" data-v="0">No</button></div></div>`
          : `<div class="g-msg">Thinking…</div>`}
        ${logHTML}`;
    },
    submit(st, name, v) {
      if (name === "lock") {
        const n = Math.round(+v.n);
        if (!(n >= 1 && n <= 100)) { api.toast("Pick a whole number from 1 to 100"); return false; }
        st.yours = n; api.sfx.stamp(); return;
      }
      const t = v.t || st.qt, n = Math.round(+v.n);
      st.qt = t;
      if (t !== "even" && !(n >= 1 && n <= 100)) { api.toast("Enter a number from 1 to 100"); return false; }
      if (t === "mult" && n < 2) { api.toast("Use a number of 2 or more"); return false; }
      const yes = NQ[t].f(st.mine, n);
      st.log.unshift({ who: "you", q: NQ[t].t(n), a: yesNo(yes) });
      st.yourC = st.yourC.filter((x) => NQ[t].f(x, n) === yes);
      if (t === "guess" && yes) { done(st, "number", { xp: 150, win: true, score: st.log.filter((l) => l.who === "you").length, low: true }); return; }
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

  const g20 = {
    id: "twenty", name: "20 Questions Duel", group: "duel", icon: "⭐", color: "#ff9f5a", sub: "Unmask each other's Tamil star within 20 questions",
    how: [
      "Online with Gemini: type ANY Tamil actor/actress manually, ask your own free-form Yes/No questions, and answer Gemini's dynamic detective questions inside a 20-question limit.",
      "Offline (or switched to Offline Mode): pick from the app's curated list of " + STARS.length + " stars and use preset filter questions.",
      "Fair-play seal: my star's initials are sealed upfront (each letter's position × 13 + 7).",
      "First player to guess the other's secret star inside 20 questions wins!",
    ],
    start() {
      const online = api.aiReady();
      if (!online) return { mode: "offline", mine: pick(STARS), yours: null, turn: "you", log: [], myC: STARS.slice(), yourC: STARS.slice(), myAsked: new Set(), ask: null, show: false };
      return {
        mode: "online", picking: true, mineName: null, seal: "", yoursName: null,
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
      Object.assign(st, { mode: "offline", picking: false, mine: pick(STARS), yours: null, turn: "you", log: [], myC: STARS.slice(), yourC: STARS.slice(), myAsked: new Set(), ask: null, show: false, busy: false, msg: "" });
    },
    render(st) {
      const logHTML = st.log.length ? `<div class="g-log">${st.log.map((l) => `<div class="${l.who}"><span>${l.who === "you" ? "You" : "Me"}</span><span>${esc(l.q)}</span><b>${esc(l.a)}</b></div>`).join("")}</div>` : "";
      if (st.mode === "online") {
        if (st.over) {
          const title = st.outOfQs ? `Out of 20 questions! My star was ${esc(st.mineName)}`
            : st.win ? `You unmasked ${esc(st.mineName)} in ${st.youQs} questions!` : `I guessed your ${esc(st.yoursName)} in ${st.meQs} questions!`;
          return endHTML(st, st.win ? "YOU WIN" : st.outOfQs ? "20/20 LIMIT" : "I WIN", title,
            `<div class="g-seal">My star: <b>${esc(st.mineName)}</b> → <b>#${st.seal}</b> ✓<br><span class="muted">Your star: <b>${esc(st.yoursName)}</b></span></div>${logHTML}`);
        }
        if (st.picking) {
          return `<div class="g-card" style="text-align:center"><div class="eyebrow">Online Duel · Gemini</div>
            <div class="g-prompt"><span class="spin"></span> Locking my secret Tamil star…</div></div>`;
        }
        if (!st.yoursName) {
          return `<div class="g-card"><div class="eyebrow">Online · Step 1</div><div class="g-prompt">Type any Tamil star</div>
              <p class="g-note">Enter any actor, actress, comedian, or veteran star. Gemini checks it fairly without letting me peek.</p></div>
            <div class="g-seal">🔒 My seal: <b>#${st.seal}</b></div>
            ${msgBox(st.msg, "warn")}
            <form class="g-form" data-gform="olock" autocomplete="off">
              <input name="actor" placeholder="e.g. Vadivelu, Laila, Nagesh, Vijay…" data-autofocus ${st.busy ? "disabled" : ""} />
              <button class="btn btn-gold" ${st.busy ? "disabled" : ""}>${st.busy ? '<span class="spin"></span>' : "Lock star"}</button>
            </form>
            <button class="link-btn" data-g="gooffline" ${st.busy ? "disabled" : ""}>Switch to offline ${STARS.length}-star list</button>`;
        }
        const youLeft = MAX_20Q - st.youQs, meLeft = MAX_20Q - st.meQs;
        return `${hud(`🔒 <b>#${st.seal}</b>`, `Your star: <b>${esc(st.yoursName)}</b>`)}
          <div class="g-meters"><div><b>${youLeft}<span style="font-size:13px;color:var(--text-3)">/${MAX_20Q}</span></b><span>your questions left</span></div><div><b>${meLeft}<span style="font-size:13px;color:var(--text-3)">/${MAX_20Q}</span></b><span>my questions left</span></div></div>
          ${msgBox(st.msg, "warn")}
          ${st.turn === "you" ? `<div class="g-card">
              <div class="eyebrow">Your turn ${st.youQs + 1}/${MAX_20Q} · ✨ Ask anything</div>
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
            : st.ask ? `<div class="g-card"><div class="eyebrow">My turn ${st.meQs + 1}/${MAX_20Q} · ✨ Gemini</div><div class="g-prompt">${esc(st.ask.text)}</div>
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
        return endHTML(st, st.win ? "YOU WIN" : "I WIN", st.win ? `You unmasked ${esc(st.mine.name)}!` : `I guessed ${esc(st.yours.name)}`,
          `<div class="g-seal">My star: <b>${esc(st.mine.name)}</b> · initials ${initials(st.mine.name).split("").join(", ")} → <b>#${sealStr}</b> ✓</div><details class="g-facts"><summary>My file on ${esc(st.mine.name)}</summary>${facts}</details>${logHTML}`);
      }
      if (!st.yours) {
        return `<div class="g-card"><div class="eyebrow">Step 1</div><div class="g-prompt">Pick your secret star</div><p class="muted" style="margin:6px 0 0">The app checks your answers against its files, so neither of us can bluff.</p></div>
          <div class="g-seal">🔒 My seal: <b>#${sealStr}</b></div>
          <form class="g-form col" data-gform="lock"><select name="s">${STARS.map((s) => s.name).sort().map((n) => `<option>${esc(n)}</option>`).join("")}</select><button class="btn btn-gold">Lock my star</button></form>`;
      }
      const askable = SQ.filter((q) => !st.log.some((l) => l.who === "you" && l.k === q.k));
      return `${hud(`🔒 <b>#${sealStr}</b>`, `You picked <b>${esc(st.yours.name)}</b>`)}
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
      if (st.youQs >= MAX_20Q && st.meQs >= MAX_20Q) {
        st.outOfQs = true;
        done(st, "twenty", { xp: 35, win: false });
        return;
      }
      if (st.meQs >= MAX_20Q) { st.turn = "you"; return; }
      st.turn = "me"; st.ask = null; st.msg = "";
      api.ai.q20Next({ history: st.aiHist, questionsLeft: MAX_20Q - st.meQs }).then((r) => {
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
            done(st, "twenty", { xp: 180, win: true, score: st.youQs, low: true });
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
              done(st, "twenty", { xp: 180, win: true, score: st.youQs, low: true });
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
        st.log.unshift({ who: "you", q: `Is it ${g.name}?`, a: yesNo(yes) });
        if (yes) { done(st, "twenty", { xp: 150, win: true, score: st.log.filter((l) => l.who === "you").length, low: true }); return; }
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
          if (st.youQs >= MAX_20Q && st.meQs >= MAX_20Q) { st.outOfQs = true; done(st, "twenty", { xp: 35, win: false }); return; }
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
          if (st.youQs >= MAX_20Q && st.meQs >= MAX_20Q) { st.outOfQs = true; done(st, "twenty", { xp: 35, win: false }); return; }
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
          st.turn = st.youQs >= MAX_20Q && st.meQs >= MAX_20Q ? (st.outOfQs = true, done(st, "twenty", { xp: 35, win: false }), "you") : "you";
          api.rerender();
        });
        return true;
      }

      if (a === "sus") { st.show = !st.show; return; }
      if (a === "ask" && st.turn === "you") {
        const q = SQ.find((x) => x.k === el.dataset.k), yes = sAns(st.mine, q.k);
        st.log.unshift({ who: "you", k: q.k, q: q.q, a: yesNo(yes) });
        st.yourC = st.yourC.filter((s) => sAns(s, q.k) === yes);
        this.myTurn(st);
        return;
      }
      if (a === "ans" && st.ask) {
        const said = el.dataset.v === "1";
        if (st.ask.guess) {
          const truth = st.ask.guess === st.yours;
          if (said !== truth) { api.toast(`You locked ${st.yours.name}. Answer honestly!`); return false; }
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
        st.ask = null; st.turn = "you";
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
  const gWordle = {
    id: "wordle", name: "5-Letter Wordle", group: "duel", icon: "🟩", color: "#3ecf8e", sub: "Six tries at a hidden word",
    how: ["I lock a common 5-letter word and show its seal: each letter's alphabet position × 13 + 7.", "You get 6 guesses. Words I don't know get a free redo.", "🟩 right letter, right spot · 🟨 right letter, wrong spot · ⬜ not in the word."],
    start() { return { secret: pick(A5), rows: [], cur: "", keys: {}, shake: false, redos: 0 }; },
    render(st) {
      const rowHTML = (w, res, cls = "") => `<div class="wd-row ${cls}">${range(0, 4).map((i) => `<i class="${res ? res[i] : w[i] ? "f" : ""}">${w[i] || ""}</i>`).join("")}</div>`;
      const board = range(0, 5).map((r) => st.rows[r] ? rowHTML(st.rows[r].w, st.rows[r].res) : r === st.rows.length && !st.over ? rowHTML(st.cur, null, st.shake ? "shake" : "") : rowHTML("", null)).join("");
      st.shake = false;
      const sealStr = sealLetters(st.secret);
      if (st.over) {
        const grid = st.rows.map((r) => r.res.map((x) => ({ g: "🟩", y: "🟨", b: "⬜" }[x])).join("")).join("<br>");
        return endHTML(st, st.win ? `${st.rows.length}/6` : "X/6", `The word was ${st.secret.toUpperCase()}`,
          `<div class="wd-board small">${board}</div><div class="g-seal">Seal check: ${st.secret.toUpperCase().split("").join("-")} → <b>#${sealStr}</b> ✓</div><p class="muted" style="font-size:20px;line-height:1.1">${grid}</p>`);
      }
      const kb = KB.map((row, ri) => `<div class="kb-row">${ri === 2 ? `<button class="kb wide" data-g="k" data-k="enter">Enter</button>` : ""}${[...row].map((ch) => `<button class="kb ${st.keys[ch] || ""}" data-g="k" data-k="${ch}">${ch}</button>`).join("")}${ri === 2 ? `<button class="kb wide" data-g="k" data-k="back">⌫</button>` : ""}</div>`).join("");
      return `${hud(`🔒 <b>#${sealStr}</b>`, `Guess ${Math.min(6, st.rows.length + 1)} / 6`)}<div class="wd-board">${board}</div><div class="kb-wrap">${kb}</div>`;
    },
    press(st, k) {
      if (st.over) return false;
      if (k === "enter") {
        if (st.cur.length < 5) { st.shake = true; api.toast("Not enough letters"); return true; }
        if (!V5.has(st.cur)) { st.shake = true; st.redos++; api.toast("Not in my word list. Free redo!"); return true; }
        const res = scoreWord(st.cur, st.secret);
        st.rows.push({ w: st.cur, res });
        const rank = { b: 1, y: 2, g: 3 };
        [...st.cur].forEach((ch, i) => { if (!st.keys[ch] || rank[res[i]] > rank[st.keys[ch]]) st.keys[ch] = res[i]; });
        const won = st.cur === st.secret;
        st.cur = "";
        if (won) done(st, "wordle", { xp: 40 + (7 - st.rows.length) * 25, win: true, score: st.rows.length, low: true });
        else if (st.rows.length >= 6) done(st, "wordle", { xp: 10, win: false });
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
  const bc = (g, s) => { let b = 0, c = 0; for (let i = 0; i < 4; i++) { if (g[i] === s[i]) b++; else if (s.includes(g[i])) c++; } return [b, c]; };
  const fb = (b, c) => `${"🔥".repeat(b)}${"🟡".repeat(c)}` || "—";
  const gBulls = {
    id: "bulls", name: "4-Digit Code Breaker", group: "duel", icon: "🔐", color: "#ff6b7a", sub: "Bulls & cows with digits",
    how: ["The code is 4 different digits (0–9, no repeats). Guesses with repeats get a free redo.", "🔥 = right digit, right position · 🟡 = right digit, wrong position. You only get the counts, not which ones.", "Crack mine (sealed with each digit × 13 + 7), or let me crack yours."],
    start() { return { mode: null }; },
    render(st) {
      if (!st.mode) return `<div class="g-card"><div class="eyebrow">Choose a side</div><div class="g-prompt">Who sets the code?</div></div>
        <div class="options"><button class="opt" data-g="mode" data-m="crack"><span class="key">🔓</span><span><b>You crack my code</b><small class="opt-sub">I lock a secret code, and you guess it</small></span></button>
        <button class="opt" data-g="mode" data-m="setter"><span class="key">🤖</span><span><b>I crack yours</b><small class="opt-sub">Think of a code and score my guesses</small></span></button></div>`;
      const rowsArr = st.guesses.map((g, i) => `<div class="bc-row"><span class="n">${i + 1}</span><span class="code">${g.g.split("").join(" ")}</span><span class="fb">${fb(g.b, g.c)}</span></div>`);
      const list = rowsArr.join("");
      if (st.mode === "crack") {
        const sealStr = st.secret.split("").map((d) => seal(+d)).join("-");
        if (st.over) return endHTML(st, "CRACKED", `${st.secret.split("").join(" ")} in ${st.guesses.length} guesses`, `<div class="g-seal">Seal check: ${st.secret.split("").join("-")} → <b>#${sealStr}</b> ✓</div><div class="bc-list">${list}</div>`);
        return `${hud(`🔒 <b>#${sealStr}</b>`, `Guesses ${st.guesses.length}`)}
          <form class="g-form" data-gform="guess" autocomplete="off"><input name="g" maxlength="4" inputmode="numeric" placeholder="4 different digits" data-autofocus /><button class="btn btn-gold">Try</button></form>
          <div class="bc-list">${rowsArr.slice().reverse().join("")}</div>
          <div class="play-actions" style="grid-template-columns:1fr"><button class="btn btn-ghost" data-g="giveup">Reveal the code</button></div>`;
      }
      if (st.over) return endHTML(st, st.broken ? "MIXED UP" : "I GOT IT", st.broken ? "Those scores contradict each other" : `Your code is ${st.guesses[st.guesses.length - 1].g.split("").join(" ")}`, `<p class="muted">${st.broken ? "No 4-digit code fits all the scores. Check one of them next time!" : `Cracked in ${st.guesses.length} guesses.`}</p><div class="bc-list">${list}</div>`);
      const sel = (n, v) => `<select name="${n}">${range(0, 4).map((x) => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("")}</select>`;
      return `${hud("Think of a code with 4 different digits", `Guess ${st.guesses.length + 1}`)}
        <div class="g-card" style="text-align:center"><div class="eyebrow">My guess</div><div class="bc-big">${st.cur.split("").join(" ")}</div>
          <form class="g-form col" data-gform="score"><div class="bc-score"><label>🔥 ${sel("b", 0)}</label><label>🟡 ${sel("c", 0)}</label></div><button class="btn btn-gold">Score it</button></form>
          <p class="muted" style="font-size:12px;margin:10px 0 0">${st.cands.length} codes still possible</p></div>
        <div class="bc-list">${list}</div>`;
    },
    act(st, a, el) {
      if (a === "mode") {
        st.mode = el.dataset.m; st.guesses = [];
        if (st.mode === "crack") st.secret = pick(ALLCODES);
        else { st.cands = ALLCODES.slice(); st.cur = pick(st.cands); }
        return;
      }
      if (a === "giveup" && st.mode === "crack") { st.gaveUp = true; done(st, "bulls", { xp: 0, win: false }); }
    },
    submit(st, name, v) {
      if (name === "guess") {
        const g = (v.g || "").trim();
        if (!/^\d{4}$/.test(g) || new Set(g).size !== 4) { api.toast("Use 4 different digits. Free redo!"); return false; }
        const [b, c] = bc(g, st.secret);
        st.guesses.push({ g, b, c });
        if (b === 4) done(st, "bulls", { xp: Math.max(40, 220 - 15 * (st.guesses.length - 1)), win: true, score: st.guesses.length, low: true });
        else api.sfx.tap();
        return;
      }
      if (name === "score") {
        const b = +v.b, c = +v.c;
        if (b + c > 4 || (b === 3 && c === 1)) { api.toast("That score isn't possible"); return false; }
        st.guesses.push({ g: st.cur, b, c });
        if (b === 4) { done(st, "bulls", { xp: 40, win: false }); st.win = false; return; }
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
  function degreesPuzzle() {
    const seenPairs = new Set(api.seenKeys("degrees"));
    let fallback = null;
    for (let t = 0; t < 120; t++) {
      const a = pick(HUBS), d = distances(a);
      const far = [...d].filter(([x, n]) => n >= 2 && n <= 4 && CAST[x].length >= 2).map(([x]) => x);
      const three = far.filter((x) => d.get(x) >= 3);
      if (far.length) {
        const b = pick(three.length && Math.random() < 0.7 ? three : far);
        const pk = [a, b].sort().join("|");
        const pair = { a, b, par: d.get(b), pk };
        if (!fallback) fallback = pair;
        if (!seenPairs.has(pk)) { api.markSeen("degrees", [pk]); return pair; }
      }
    }
    return fallback || { a: "Vadivelu", b: "Sai Pallavi", par: 3 };
  }
  const chainHTML = (c) => `<div class="cx-chain">${c.map((x, i) => `${i ? `<span class="cx-film">${esc(x.film)}${x.year ? ` (${x.year})` : ""}</span>` : ""}<span class="cx-actor">${esc(x.actor)}</span>`).join("")}</div>`;

  const gDegrees = {
    id: "degrees", name: "Tamil Cinema Connection", group: "cine", icon: "🔗", color: "#c08cff", sub: "Six degrees of Kollywood",
    how: [
      "Link Actor A to Actor B through shared feature films (including cameos!): A → (film) → X → (film) → B.",
      "Online with Gemini: type your own explanation using ANY Tamil movies you know—different valid routes are accepted and explained factually.",
      "Offline (or when switched to reel mode): build links step by step from the app's curated " + Object.keys(FILMS).length + "-film reel.",
      "Use “Stump me” to make the app link any two Tamil actors you choose.",
    ],
    start() {
      const p = degreesPuzzle();
      return {
        mode: "solve", useText: api.aiReady(), a: p.a, b: p.b, par: p.par,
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
  const TURN_S = 30;
  const gAtlas = {
    id: "atlas", name: "Tamil Movie Atlas Chain", group: "cine", icon: "🎞️", color: "#e0b453", sub: "Antakshari with film titles",
    how: ["Take turns naming real Tamil films. No repeats, no short films, songs or dubbed imports.", "Your film must start with the last letter of the previous one. Digits are skipped.", "Trap me with rare endings like Y, U, I, L or H.", "You get " + TURN_S + " seconds a turn (Relaxed mode turns the timer off). I know " + TITLES.length + " titles. If I don't know yours, you can vouch for it."],
    start() { return { chain: [], used: new Set(), need: null, turn: "you", pending: null, hints: 0, msg: "", deadline: api.relaxed() ? 0 : Date.now() + TURN_S * 1000 }; },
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
      done(st, "atlas", { xp: mine * 8 + (win ? 100 : 0), win, score: st.chain.length });
    },
    render(st) {
      const list = st.chain.map((c, i) => `<div class="at-row ${c.who}"><span class="n">${i + 1}</span><span class="t">${esc(c.t)}${c.honor ? ' <span class="muted" title="Vouched for">*</span>' : ""}</span><span class="who">${c.who === "you" ? "You" : "Me"}</span></div>`).reverse().join("");
      if (st.over) {
        const why = st.win ? "I'm out of titles. You trapped me!" : st.timeout ? "Time ran out." : "You passed the turn.";
        return endHTML(st, st.win ? "YOU WIN" : "I WIN", `${st.chain.length} films in the chain`, `<p class="muted">${why}</p><div class="at-list">${list}</div>`);
      }
      const L = st.need ? st.need.toUpperCase() : null;
      return `${hud(st.need ? `Starts with <b class="at-letter">${L}</b>` : "Name any Tamil film to start", st.deadline ? `<span class="at-timer">⏱ <b id="atl-t">${Math.max(0, Math.ceil((st.deadline - Date.now()) / 1000))}</b>s</span>` : `${st.chain.length} films`)}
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
      if (st.deadline) { st.deadline = Date.now() + TURN_S * 1000; this.tick(st); }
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
     13 · 1-Minute Detective Mysteries (opens the case files)
     ========================================================== */
  const gDetective = { id: "detective", name: "1-Minute Detective Mysteries", group: "cine", icon: "🕵️", color: "#e0b453", sub: "The game that started this app", link: true };

  return [gSongs, gEmoji, gDialogues, gLadder, gNumber, g20, gWordle, gBulls, gDegrees, gPlots, gTruths, gOdd, gDetective, gAtlas];
};
