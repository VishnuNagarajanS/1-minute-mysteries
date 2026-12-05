/* Tiny synthesized sound kit — no audio files needed. */
window.SFX = (function () {
  let ctx = null;
  let enabled = true;

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, { type = "sine", vol = 0.15, at = 0, slide = 0, attack = 0.005 } = {}) {
    const a = ac();
    if (!a || !enabled) return;
    const t = a.currentTime + at;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise(dur, { vol = 0.2, at = 0, freq = 800 } = {}) {
    const a = ac();
    if (!a || !enabled) return;
    const t = a.currentTime + at;
    const len = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = a.createBufferSource();
    src.buffer = buf;
    const f = a.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = freq;
    const g = a.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(a.destination);
    src.start(t);
  }

  return {
    set enabled(v) { enabled = !!v; },
    get enabled() { return enabled; },
    unlock() { ac(); },
    tap() { tone(520, 0.06, { type: "triangle", vol: 0.06 }); },
    tick(urgent) { tone(urgent ? 1100 : 880, 0.05, { type: "square", vol: urgent ? 0.05 : 0.025 }); },
    open() { noise(0.25, { vol: 0.15, freq: 1800 }); tone(220, 0.3, { type: "sine", vol: 0.08, slide: 110 }); },
    clue() { tone(660, 0.12, { type: "triangle", vol: 0.08 }); tone(990, 0.2, { type: "triangle", vol: 0.06, at: 0.08 }); },
    correct() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.35, { type: "triangle", vol: 0.1, at: i * 0.07 }));
    },
    wrong() { tone(196, 0.4, { type: "sawtooth", vol: 0.07, slide: -80 }); tone(185, 0.4, { type: "square", vol: 0.04, at: 0.05, slide: -60 }); },
    stamp() { noise(0.18, { vol: 0.5, freq: 400 }); tone(90, 0.2, { type: "sine", vol: 0.25, slide: -40 }); },
    unlockAch() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.25, { type: "sine", vol: 0.08, at: i * 0.09 })); },
    timeout() { [440, 349, 262].forEach((f, i) => tone(f, 0.3, { type: "square", vol: 0.05, at: i * 0.18 })); },
  };
})();
