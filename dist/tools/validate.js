// node tools/validate.js — sanity-check every case pack
const fs = require("fs");
const path = require("path");
global.window = {};
const dir = path.join(__dirname, "..", "js", "cases");
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort()) require(path.join(dir, f));

const CATS = ["alibi", "science", "message", "logic", "heist", "scene"];
const cases = window.CASES || [];
const ids = new Set(), titles = new Map();
let problems = 0;
const bad = (c, msg) => { problems++; console.log(`✗ ${c.id || "?"} ${c.title || ""}: ${msg}`); };

for (const c of cases) {
  if (ids.has(c.id)) bad(c, "duplicate id");
  ids.add(c.id);
  const t = (c.title || "").toLowerCase();
  if (titles.has(t)) bad(c, `duplicate title (also ${titles.get(t)})`);
  titles.set(t, c.id);
  if (!CATS.includes(c.category)) bad(c, `unknown category ${c.category}`);
  if (![1, 2, 3].includes(c.difficulty)) bad(c, "difficulty must be 1-3");
  for (const k of ["title", "setting", "story", "question", "clue", "solution"]) if (!c[k] || typeof c[k] !== "string") bad(c, `missing ${k}`);
  if (!Array.isArray(c.options) || c.options.length !== 4) bad(c, "needs exactly 4 options");
  else if (new Set(c.options).size !== 4) bad(c, "duplicate options");
  else {
    const others = c.options.slice(1).map((o) => o.length);
    const avg = others.reduce((a, b) => a + b, 0) / 3;
    if (c.options[0].length > Math.max(...others) * 1.35 && c.options[0].length - avg > 15)
      console.log(`! ${c.id} ${c.title}: correct answer is much longer than the others (${c.options[0].length} vs ~${Math.round(avg)})`);
  }
}

const by = (k) => CATS.map((x) => `${x}:${cases.filter((c) => c[k] === x).length}`).join("  ");
console.log(`\n${cases.length} cases · ${problems} problems`);
console.log(by("category"));
console.log([1, 2, 3].map((d) => `diff${d}:${cases.filter((c) => c.difficulty === d).length}`).join("  "));
process.exit(problems ? 1 : 0);
