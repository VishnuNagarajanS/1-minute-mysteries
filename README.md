# 1 Minute Mysteries

A premium detective puzzle game: read a short case file, spot the flaw, accuse the truth — all inside 60 seconds.

## Run it

```powershell
node server.js
```

Then open http://localhost:5173. No install, no build step, no dependencies.

**Play on your phone:** connect the phone to the same Wi‑Fi, open `http://<your-PC-IP>:5173`, then use **Add to Home screen**. It installs like an app and works offline. Chrome needs HTTPS for install from another device, so for real installs, host the folder on any static host such as GitHub Pages, Netlify or Vercel.

## Features

- **199 cases** in 6 divisions: Broken Alibis, Science Slips, Dying Messages, Pure Deduction, Heists & Frauds and Crime Scenes
- 60-second countdown ring with ticking and haptics in the last 10 seconds
- **Scoring:** Easy 100, Medium 200 and Hard 300 XP, plus 3 XP for every second left. A clue costs half the XP.
- **Daily Case** worth 2× XP, with a day-streak flame
- **10 detective ranks** from Rookie to Myth, and 21 commendations
- Verdict stamp, confetti, the solution revealed, and a **Challenge** button that shares the case with friends without the answer
- Relaxed mode with no timer, practice replays and a case-file archive with filters
- Synthesised sound effects (no audio files), offline PWA, keyboard shortcuts (`1`–`4` / `A`–`D`, `H` for a clue)

## Games arcade

The **Games** tab holds 14 games, and every win earns rank XP:

- **Kollywood Guessing Mix:** Tamil Song Titles (literal English), Emoji Movie Clues, Literal English Comedy Dialogues — each with **Easy, Moderate, and Hard** modes
- **Word, Number & Logic Duels:** 4-Letter Word Ladder (you and the app take turns), 1–100 Number Duel, 20 Questions with Tamil stars (typed free-form actor & custom Yes/No questions online via Gemini inside 20 questions, or offline preset list), 5-Letter Wordle, 4-Digit Code Breaker (either side sets the code)
- **Cinema, Trivia & Brainteasers:** Tamil Cinema Connection (typed free-text connection paths verified by Gemini online, or offline film reel), Plots Badly Explained (Easy/Moderate/Hard), 2 Truths & 1 Lie (Easy/Moderate/Hard), Odd One Out (Easy/Moderate/Hard), 1-Minute Detective Mysteries (opens the cases), Tamil Movie Atlas Chain

**Levels grow with the question bank.** Each quiz game cuts every difficulty tier into separate sets of about 6 questions, one set per level, so adding questions automatically adds levels (Emoji has 14, Plots 17, Detective cases 19). Levels are shown as a map you unlock one stop at a time, and each cleared level earns up to 3 stars. Quiz games also have an **Endless run**: questions keep coming from Easy to Hard until you miss three. Word, number and logic duels keep 6 difficulty levels, and every play is a fresh puzzle.

Duels use a fair-play seal (number × 13 + 7) that you can check after the reveal. To add content, edit the data in `js/games/data-cine.js` (songs, emojis, dialogues, plots, truths, odd-one-out, stars, films, Atlas titles) or `js/games/data-words.js` (word lists). The game logic is in `js/games/arcade.js`. Extra questions live in `js/games/data-more.js`. Within a game, a question doesn't repeat until you've seen the whole bank.

## Typed answers with Google Gemini (online mode)

When the phone is online and Gemini is set up, detective cases and the Songs, Emoji, Dialogues, Plots and Odd One Out games hide the options. The player types an answer and Gemini checks it: **correct**, **close** (try again) or **wrong**. A typed win earns +50% XP. Tapping "show options" switches back to multiple choice for half points. Offline, or with no Gemini set up, the options appear as usual. If Gemini can't be reached mid-question, the options appear with no penalty.

There are two ways to connect:

1. **Your own key, on this phone only:** Profile → Gemini AI. Paste a key from [Google AI Studio](https://aistudio.google.com/apikey), then tap Save & test. The key is saved only in this browser and is sent only to Google. You can change the model id there; the default is `gemini-3.5-flash-lite` (fast enough for quick checks), with `gemini-flash-lite-latest` and `gemini-3.8-flash` as fallbacks.
2. **A server key for everyone (Netlify):** `netlify/functions/judge.mjs` serves `/api/judge`. In Netlify → Site configuration → Environment variables, set `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`). Deploy with Git or `netlify deploy`, because drag-and-drop deploys don't build functions. The app finds the proxy automatically, so players don't need a key.

`js/ai.js` holds the client code. Exact answers (for example, the right film title) are accepted on the device without calling Gemini.

## Add more mysteries

Create a new pack such as `js/cases/pack-h.js`. Don’t start IDs with `f`, which is reserved for the founding cases:

```js
window.CASES = (window.CASES || []).concat([
  {
    id: "h01",                // unique
    title: "Short Title",
    category: "alibi",        // alibi | science | message | logic | heist | scene
    difficulty: 2,            // 1 easy · 2 medium · 3 hard
    setting: "Place · Time",
    story: "…",
    question: "…?",
    options: ["CORRECT", "wrong", "wrong", "wrong"], // first = correct; the app shuffles them
    clue: "…",
    solution: "…"
  }
]);
```

Add a `<script>` tag for the new pack in `index.html`, add the pack to `SHELL` in `sw.js` and bump `VERSION` there. Then run `node tools/validate.js` to check every pack.

## Ship to the Play Store / App Store

The app is a plain web app, so you can wrap it with [Capacitor](https://capacitorjs.com):

```powershell
npm init -y; npm i @capacitor/core @capacitor/cli @capacitor/android; npx cap init "1 Minute Mysteries" com.yourname.mysteries --web-dir .
```

Then `npx cap add android` and `npx cap open android` to build in Android Studio. For a cleaner setup, copy the web files into a `www/` folder first.
