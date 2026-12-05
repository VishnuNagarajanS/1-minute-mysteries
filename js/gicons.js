/* ==========================================================
   Game art: one drawn icon per game (48×48, 2.4 stroke, duotone)
   and a two-stop colour theme. app.js reads window.GART.
   ========================================================== */
window.GART = (function () {
  "use strict";
  const f = 'fill="currentColor" fill-opacity=".22"'; // duotone fill
  const ICONS = {
    songs: `<path d="M18 33V12.5l20-4.5v21" /><circle cx="13" cy="33" r="5.2" ${f}/><circle cx="33" cy="29" r="5.2" ${f}/><path d="M18 18.5l20-4.5" />`,
    emoji: `<rect x="6" y="9" width="36" height="30" rx="8" ${f}/><circle cx="18" cy="21" r="2.2" fill="currentColor" stroke="none"/><circle cx="30" cy="21" r="2.2" fill="currentColor" stroke="none"/><path d="M16.5 28.5c4.2 4.4 10.8 4.4 15 0" /><path d="M6 15h36" stroke-dasharray="3 4" />`,
    dialogues: `<path d="M8 10h22a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H17l-6 5v-5H8a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" ${f}/><path d="M38 19h2a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-2v4.5L32.5 35H24a4 4 0 0 1-4-4" /><path d="M12 17.5h14M12 21.5h9" />`,
    ladder: `<path d="M15 5v38M33 5v38" /><path d="M15 12h18M15 20h18M15 28h18M15 36h18" /><rect x="15" y="20" width="18" height="8" ${f} stroke="none"/>`,
    number: `<rect x="7" y="7" width="34" height="34" rx="10" ${f}/><path d="M21 14.5l-3.2 19M31.2 14.5l-3.2 19M14.5 21h21M13 27.5h21" />`,
    twenty: `<path d="m24 5 5.3 11 12 1.7-8.7 8.4 2.1 11.9L24 32.3 13.3 38l2.1-11.9-8.7-8.4 12-1.7z" ${f}/><path d="M20.8 19.6a3.4 3.4 0 1 1 4.6 3.2c-.9.4-1.4 1.1-1.4 2v.8" /><circle cx="24" cy="29.6" r="1.4" fill="currentColor" stroke="none"/>`,
    wordle: `<rect x="6" y="6" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/><rect x="19" y="6" width="10" height="10" rx="2.5" /><rect x="32" y="6" width="10" height="10" rx="2.5" ${f}/><rect x="6" y="19" width="10" height="10" rx="2.5" ${f}/><rect x="19" y="19" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/><rect x="32" y="19" width="10" height="10" rx="2.5" /><rect x="6" y="32" width="10" height="10" rx="2.5" /><rect x="19" y="32" width="10" height="10" rx="2.5" ${f}/><rect x="32" y="32" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/>`,
    bulls: `<circle cx="24" cy="24" r="17" ${f}/><circle cx="24" cy="24" r="7" /><path d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l2.8 2.8M33.2 33.2 36 36M36 12l-2.8 2.8M14.8 33.2 12 36" /><path d="M24 24l4-4" />`,
    degrees: `<path d="M20.5 27.5a7 7 0 0 1 0-9.9l5-5a7 7 0 0 1 9.9 9.9l-2.6 2.6" /><path d="M27.5 20.5a7 7 0 0 1 0 9.9l-5 5a7 7 0 0 1-9.9-9.9l2.6-2.6" /><circle cx="38" cy="10" r="3.4" ${f}/><circle cx="10" cy="38" r="3.4" ${f}/>`,
    plots: `<path d="M7 20h34v18a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" ${f}/><path d="M7 20 6 12.5a3 3 0 0 1 2.5-3.4l27-4a3 3 0 0 1 3.4 2.5L40 14" /><path d="M14.5 8.3l4 9.6M24.5 6.8l4 9.6" /><path d="M15 29h18M15 34h11" />`,
    truths: `<rect x="5" y="11" width="13" height="18" rx="3" ${f}/><rect x="17.5" y="15" width="13" height="18" rx="3" /><rect x="30" y="11" width="13" height="18" rx="3" ${f}/><path d="M8.5 20l2.6 2.6 4-4.6M33.5 20l2.6 2.6 4-4.6M20.5 20.5l7 7M27.5 20.5l-7 7" /><path d="M14 40h20" />`,
    odd: `<circle cx="14" cy="14" r="6.5" ${f}/><circle cx="34" cy="14" r="6.5" ${f}/><circle cx="14" cy="34" r="6.5" ${f}/><path d="M34 27.5l7.5 13h-15z" fill="currentColor" stroke-linejoin="round"/>`,
    detective: `<circle cx="20" cy="20" r="12" ${f}/><path d="M29 29l12 12" stroke-width="4.4" /><path d="M14.5 17.5a6.5 6.5 0 0 1 6-4.5" />`,
    atlas: `<path d="M6 30c8-14 28-14 36-2" /><path d="M8.5 34.5c7.5-12.5 25.5-12.5 32.5-2" opacity=".5"/><rect x="9" y="8" width="30" height="13" rx="3" ${f}/><path d="M15 8v13M21 8v13M27 8v13M33 8v13" /><circle cx="24" cy="38.5" r="3" fill="currentColor" stroke="none"/>`,
  };
  const THEME = {
    songs: ["#ff3d9a", "#ff8a3d"],
    emoji: ["#ffc23d", "#ff6a3d"],
    dialogues: ["#9b6bff", "#ff3d9a"],
    ladder: ["#26d9ff", "#2ee6a6"],
    number: ["#ffc23d", "#a6e83a"],
    twenty: ["#ff8a3d", "#ff3d6e"],
    wordle: ["#2ee6a6", "#a6e83a"],
    bulls: ["#ff4d6d", "#9b6bff"],
    degrees: ["#9b6bff", "#26d9ff"],
    plots: ["#ff6a3d", "#ffc23d"],
    truths: ["#26d9ff", "#9b6bff"],
    odd: ["#a6e83a", "#26d9ff"],
    detective: ["#ffc23d", "#ff3d9a"],
    atlas: ["#ff3d9a", "#9b6bff"],
  };
  const icon = (id, cls = "") =>
    `<svg class="gart ${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id] || ICONS.detective}</svg>`;
  return { icon, THEME, has: (id) => !!ICONS[id] };
})();
