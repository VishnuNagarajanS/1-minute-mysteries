/* ==========================================================
   Games arcade — 13 mini-games + a link to the detective cases.
   app.js calls GAMES_INIT(api) once and hosts whichever game is open.
   ========================================================== */
window.GAMES_INIT = function (api) {
  "use strict";
  const { esc, shuffle, sample, pick } = api;
  const D = window.GDATA || {};
  const XPQ = 25; // XP per correct quiz answer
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
     Quiz engine (games 1, 2, 3, 10, 11, 12)
     question: { kicker, prompt, big, hint, steps:[{label, options, answer}], reveal, label }
     ========================================================== */
  function quiz(meta, build) {
    return Object.assign({}, meta, {
      start() { return { qs: build(), i: 0, score: 0, pts: 0, step: 0, picks: [], hinted: false, revealed: false, log: [], typed: api.typed(), useOpts: false, checking: false, aiMsg: "", draft: "" }; },
      typing(st) { const q = st.qs[st.i]; return !!(st.typed && q.typed && !st.useOpts); },
      resolve(st, ok, info) {
        const q = st.qs[st.i];
        st.ok = ok;
        st.typedInfo = info || null;
        if (ok) {
          let p = info ? Math.round(XPQ * 1.5) : st.useOpts && st.typed && q.typed && !st.freeOpts ? Math.round(XPQ / 2) : XPQ;
          if (st.hinted) p = Math.round(p / 2);
          st.score++; st.pts += p;
          api.sfx.correct(); api.haptic([18, 40, 18]);
        } else { api.sfx.wrong(); api.haptic([60, 40, 60]); }
        st.log.push({ ok, label: q.label });
        st.revealed = true;
      },
      render(st) {
        if (st.over) {
          const recap = `<div class="g-recap">${st.log.map((l) => `<div class="${l.ok ? "ok" : "bad"}"><i>${l.ok ? "✓" : "✗"}</i><span>${l.label}</span></div>`).join("")}</div>`;
          return endHTML(st, `${st.score}/${st.qs.length}`, meta.name, recap);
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
        return `${hud(`Round ${st.i + 1} / ${st.qs.length}`, `Score <b>${st.score}</b>`)}
          <div class="g-card"><div class="eyebrow">${q.kicker}</div><div class="g-prompt ${q.big ? "big" : ""}">${q.prompt}</div></div>
          ${hintBox}${typing ? typedBox : steps}
          ${st.revealed
            ? `<div class="g-reveal ${st.ok ? "ok" : "bad"}"><div class="eyebrow">${st.ok ? "Correct" : "Not quite"}</div>${typedReveal}${q.reveal}</div>
               <button class="btn btn-gold btn-block" data-g="next">${st.i < st.qs.length - 1 ? "Next" : "See results"}</button>`
            : q.hint && !st.hinted ? `<button class="btn btn-ghost btn-block" style="margin-top:14px" data-g="hint">${ICON_BULB} Hint <span class="muted" style="font-weight:500">−50%</span></button>` : ""}`;
      },
      act(st, a, el) {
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
        if (name !== "typed" || st.checking || st.revealed) return false;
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
        if (st.over) return false;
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
    const opts = shuffle([correct, ...sample([...new Set(pool)].filter((x) => x !== correct), n)]);
    return { options: opts.map(esc), answer: opts.indexOf(correct) };
  };
  const MOVIES = [...new Set([...(D.emoji || []).map((x) => x.m), ...(D.plots || []).map((x) => x.m)])];

  const gSongs = quiz({
    id: "songs", name: "Tamil Song Titles, Literally", group: "kolly", icon: "🎵", color: "#c08cff", sub: "Song titles in word-for-word English",
    how: ["You get a famous Tamil song title translated word for word into English.", "Online, type the song name and Gemini checks it for +50% points. Offline, you pick from four options.", "Name the original song. Use a hint for a scene clue, but it halves your points.", "6 rounds. 25 XP per correct answer."],
  }, () => api.fresh("songs", D.songs, 6, (x) => x.song).map((s) => {
    const opts = shuffle([s, ...sample(D.songs.filter((x) => x !== s), 3)]);
    return {
      kicker: "Literal English title", prompt: `“${esc(s.lit)}”`, hint: esc(s.hint || `Music by ${s.music}, released in ${s.year}.`),
      typed: { label: "Name the song", ph: "Song title", judge: { kind: "Tamil film song guessed from its title translated literally into English", question: `Which Tamil song's title literally means "${s.lit}"?`, answer: s.song, extra: `From ${s.movie} (${s.year}), music by ${s.music}.`, accept: [s.song] } },
      steps: [{ label: "Which song is it?", options: opts.map((o) => esc(o.song)), answer: opts.indexOf(s) }],
      reveal: `<b>${esc(s.song)}</b> · ${esc(s.movie)} (${s.year})<br><span class="muted">Music: ${esc(s.music)}</span>`, label: esc(s.song),
    };
  }));

  const gEmoji = quiz({
    id: "emoji", name: "Emoji Movie Clues", group: "kolly", icon: "🎬", color: "#ff9f5a", sub: "A whole film in 4 emojis",
    how: ["Four emojis stand for the key plot props, places or twists of a Tamil film.", "Name the movie as fast as you can.", "8 rounds. 25 XP per correct answer."],
  }, () => api.fresh("emoji", D.emoji, 8, (x) => x.m).map((x) => ({
    kicker: "Name the film", prompt: x.e, big: true,
    typed: { label: "Name the movie", ph: "Movie title", judge: { kind: "Tamil movie guessed from four emojis", question: `Which Tamil film do these emojis describe? ${x.e}`, answer: x.m, accept: [x.m] } }, steps: [{ label: "Which movie?", ...mcq(x.m, MOVIES) }],
    reveal: `It's <b>${esc(x.m)}</b>: ${x.e}`, label: `${x.e} ${esc(x.m)}`,
  })));

  const gDialogues = quiz({
    id: "dialogues", name: "Literal English Dialogues", group: "kolly", icon: "💬", color: "#e0b453", sub: "Punchlines in overly formal English",
    how: ["An iconic comedy or mass dialogue is translated straight into stiff, formal English.", "Pick the original Tamil line and its movie.", "6 rounds. 25 XP per correct answer."],
  }, () => api.fresh("dialogues", D.dialogues, 6, (x) => x.ta).map((d) => {
    const opts = shuffle([d, ...sample(D.dialogues.filter((x) => x !== d), 3)]);
    return {
      kicker: "Say it in Tamil", prompt: `“${esc(d.lit)}”`,
      typed: { label: "Type the original line (Tanglish is fine)", ph: "e.g. En vazhi thani vazhi", judge: { kind: "famous Tamil film dialogue typed in Tamil script or romanised Tamil (Tanglish)", question: `What is the original Tamil dialogue whose literal English translation is: "${d.lit}"?`, answer: `${d.ta} (from ${d.movie})`, extra: "Accept the line in Tamil script or romanised Tamil with small wording differences. Naming only the movie is not enough: say close.", accept: [d.ta] } },
      steps: [{ label: "Which is the original?", options: opts.map((o) => `${esc(o.ta)}<small class="opt-sub">${esc(o.movie)}</small>`), answer: opts.indexOf(d) }],
      reveal: `<b>“${esc(d.ta)}”</b><br>${esc(d.movie)} · <span class="muted">${esc(d.who)}</span>`, label: esc(d.ta),
    };
  }));

  const gPlots = quiz({
    id: "plots", name: "Plots, Badly Explained", group: "cine", icon: "🤦", color: "#ff6b7a", sub: "Hit films in one twisted sentence",
    how: ["A hit Tamil film's real plot squeezed into one deliberately unhelpful sentence.", "Guess the movie.", "6 rounds. 25 XP per correct answer."],
  }, () => api.fresh("plots", D.plots, 6, (x) => x.m).map((x) => ({
    kicker: "Badly explained", prompt: esc(x.p),
    typed: { label: "Name the movie", ph: "Movie title", judge: { kind: "Tamil movie guessed from a deliberately unhelpful one-line plot", question: x.p, answer: x.m, accept: [x.m] } }, steps: [{ label: "Which movie is this?", ...mcq(x.m, MOVIES) }],
    reveal: `That's <b>${esc(x.m)}</b>.`, label: esc(x.m),
  })));

  const gTruths = quiz({
    id: "truths", name: "2 Truths & 1 Lie", group: "cine", icon: "🤥", color: "#5ec8e5", sub: "Spot the fake among real facts",
    how: ["Three statements: two are real facts that sound unbelievable, and one is made up.", "Read carefully and call out the lie.", "5 rounds. 25 XP per correct answer."],
  }, () => api.fresh("truths", D.truths, 5, (x) => x.l).map((x) => {
    const opts = shuffle([...x.t, x.l]);
    return {
      kicker: x.topic, prompt: "Two of these are true. Which one is the lie?",
      steps: [{ label: "The lie is…", options: opts.map(esc), answer: opts.indexOf(x.l) }],
      reveal: `<b>The lie:</b> ${esc(x.l)}<br><span class="muted">${esc(x.why)}</span>`, label: `${esc(x.topic)}: ${esc(x.l)}`,
    };
  }));

  const gOdd = quiz({
    id: "odd", name: "Odd One Out", group: "cine", icon: "🧩", color: "#6fdc9c", sub: "Find the misfit, name the rule",
    how: ["Four items: three share an exact link, and one doesn't fit.", "To win the point, pick the odd one out and then the rule linking the other three.", "6 rounds. 25 XP per round you get fully right."],
  }, () => api.fresh("odd", D.odd, 6, (x) => x.items.join("|")).map((x) => {
    const items = shuffle(x.items.slice());
    const rules = shuffle(x.rules.slice());
    return {
      typed: { label: "Which one doesn't belong, and why?", ph: "e.g. Tomato: the others grow underground", judge: { kind: "odd-one-out puzzle: the player must name the odd item AND the rule linking the other three", question: `Items: ${x.items.join(", ")}. Which one is the odd one out, and what links the other three?`, answer: `${x.odd}, because: ${x.rules[0]}`, extra: "Mark correct only if the odd item is right AND the rule given means the same as the correct rule. If only the item is right, say close.", accept: [] } },
      kicker: "Odd one out", prompt: items.map((i) => `<span class="g-tag">${esc(i)}</span>`).join(" "),
      steps: [
        { label: "Which one doesn't belong?", options: items.map(esc), answer: items.indexOf(x.odd) },
        { label: "What links the other three?", options: rules.map(esc), answer: rules.indexOf(x.rules[0]) },
      ],
      reveal: `<b>${esc(x.odd)}</b>: ${esc(x.rules[0])}.`, label: esc(x.odd),
    };
  }));

  /* ==========================================================
     4 · Word Ladder (you and the app take turns)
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
     6 · 20 Questions Duel (Tamil stars)
     ========================================================== */
  const STARS = (D.stars || []).map(([name, a]) => ({ name, a: Object.assign({}, a, { era0: a.era === 0, era2: a.era === 2 }) }));
  const STAR_BY = Object.fromEntries(STARS.map((s) => [s.name, s]));
  const SQ = D.starQs || [];
  const sAns = (s, k) => !!s.a[k];
  const g20 = {
    id: "twenty", name: "20 Questions Duel", group: "duel", icon: "⭐", color: "#ff9f5a", sub: "Unmask each other's Tamil star",
    how: ["We each secretly pick a Tamil star from the same list of " + STARS.length + ".", "Fair-play seal: my star's initials are locked upfront, each letter's alphabet position × 13 + 7.", "Take turns: ask one yes/no question or guess, then answer mine.", "First to name the other's star wins. Answers come from the app's star files, so tap “Suspects” to see who still fits."],
    start() { return { mine: pick(STARS), yours: null, turn: "you", log: [], myC: STARS.slice(), yourC: STARS.slice(), myAsked: new Set(), ask: null, show: false }; },
    render(st) {
      const logHTML = st.log.length ? `<div class="g-log">${st.log.map((l) => `<div class="${l.who}"><span>${l.who === "you" ? "You" : "Me"}</span><span>${esc(l.q)}</span><b>${l.a}</b></div>`).join("")}</div>` : "";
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
    submit(st, name, v) {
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
     9 · Tamil Cinema Connection (Six Degrees)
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
    for (let t = 0; t < 80; t++) {
      const a = pick(HUBS), d = distances(a);
      const far = [...d].filter(([x, n]) => n >= 2 && n <= 4 && CAST[x].length >= 2).map(([x]) => x);
      const three = far.filter((x) => d.get(x) >= 3);
      if (far.length) { const b = pick(three.length && Math.random() < 0.7 ? three : far); return { a, b, par: d.get(b) }; }
    }
    return { a: "Vadivelu", b: "Sai Pallavi", par: 3 };
  }
  const chainHTML = (c) => `<div class="cx-chain">${c.map((x, i) => `${i ? `<span class="cx-film">${esc(x.film)}</span>` : ""}<span class="cx-actor">${esc(x.actor)}</span>`).join("")}</div>`;
  const gDegrees = {
    id: "degrees", name: "Tamil Cinema Connection", group: "cine", icon: "🔗", color: "#c08cff", sub: "Six degrees of Kollywood",
    how: ["Link Actor A to Actor B through a chain of shared films: A → (film) → X → (film) → B.", "Any credited role or cameo in the same film counts as a link.", "Pick a film from the current actor's list, then a co-star to hop to. Par is the shortest chain in the app's reel of " + Object.keys(FILMS).length + " films.", "Switch to “Stump me” to make me connect any two stars."],
    start() { const p = degreesPuzzle(); return { mode: "solve", a: p.a, b: p.b, par: p.par, chain: [{ actor: p.a, film: null }], film: null, msg: "", hints: 0, sx: "", sy: "", spath: undefined }; },
    render(st) {
      const tabs = `<div class="seg" style="grid-template-columns:1fr 1fr;margin:0 0 14px"><button class="${st.mode === "solve" ? "is-on" : ""}" data-g="mode" data-m="solve">Solve my chain</button><button class="${st.mode === "stump" ? "is-on" : ""}" data-g="mode" data-m="stump">Stump me</button></div>`;
      if (st.over) {
        const best = chainBFS(st.a, st.b);
        return endHTML(st, st.win ? "CONNECTED" : "UNLINKED", `${esc(st.a)} → ${esc(st.b)}`, `${st.win ? `<p class="muted">${st.chain.length - 1} links · par ${st.par}</p>${chainHTML(st.chain)}` : ""}<div class="eyebrow" style="margin-top:12px">A shortest chain</div>${chainHTML(best || [])}`);
      }
      if (st.mode === "stump") {
        const sel = (n, v) => `<select name="${n}">${ACTORS.map((x) => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
        return `${tabs}<div class="g-card"><div class="eyebrow">Your challenge</div><div class="g-prompt">Name two stars. I'll link them.</div>
          <form class="g-form col" data-gform="stump">${sel("x", st.sx || "Sivaji Ganesan")}${sel("y", st.sy || "Sivakarthikeyan")}<button class="btn btn-gold">Connect them</button></form></div>
          ${st.spath === null ? `<div class="g-msg warn">No link in my reel between those two. You stumped me!</div>` : st.spath ? `<div class="g-reveal ok"><div class="eyebrow">${st.spath.length - 1} link${st.spath.length === 2 ? "" : "s"}</div>${chainHTML(st.spath)}</div>` : ""}`;
      }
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
        <div class="play-actions" style="grid-template-columns:1fr 1fr 1fr"><button class="btn btn-ghost" data-g="undo">Undo</button><button class="btn btn-ghost" data-g="hint">${ICON_BULB} Hint</button><button class="btn btn-ghost" data-g="giveup">Give up</button></div>`;
    },
    act(st, a, el) {
      if (a === "mode") { st.mode = el.dataset.m; return; }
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
