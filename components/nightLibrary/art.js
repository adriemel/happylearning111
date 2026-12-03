// SVG art for the Nachtbibliothek (NightLibrary). All strings, injected by scene.js.
// Colours either fixed (props) or passed in (subject colour). Tokens like var(--leaf-1) live on .nl in nightLibrary.css.

export const PATTERN = { Mathematik: "grid", Physik: "orbit", Chemie: "bubbles", Biologie: "leafy", Erdkunde: "waves", Deutsch: "lines", Englisch: "stripes", Musik: "notes", Allgemein: "dots", "AI für Kinder": "circuit", Games: "pixels" };
const PATTERN_FALLBACK = ["grid", "dots", "stripes", "waves", "lines"];

// Small spine/cover ornament per subject (28 x 40 grid)
export function deco(key, c, w = 28, h = 40) {
  const st = `fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"`;
  const f = `fill="${c}"`;
  const type = PATTERN[key] || PATTERN_FALLBACK[[...key].reduce((s, ch) => s + ch.charCodeAt(0), 0) % PATTERN_FALLBACK.length];
  const p = {
    grid: [0, 1, 2, 3, 4].map((i) => `<path ${st} d="M${2 + i * 6} 2V38M2 ${2 + i * 9}H26"/>`).join(""),
    orbit: `<ellipse ${st} cx="14" cy="20" rx="12" ry="5" transform="rotate(30 14 20)"/><ellipse ${st} cx="14" cy="20" rx="12" ry="5" transform="rotate(-30 14 20)"/><circle ${f} cx="14" cy="20" r="2.4"/>`,
    bubbles: `<circle ${st} cx="9" cy="30" r="5"/><circle ${st} cx="19" cy="18" r="4"/><circle ${f} cx="11" cy="10" r="2.5"/><circle ${st} cx="21" cy="33" r="2"/>`,
    leafy: `<path ${st} d="M14 38C14 26 14 14 14 4"/><path ${f} d="M14 22C6 22 4 14 6 10c6 0 9 5 8 12zM14 16c7 0 10-6 8-10-6 0-9 4-8 10z"/>`,
    waves: [8, 18, 28].map((y) => `<path ${st} d="M1 ${y}q3.5-5 7 0t7 0 7 0 6 0"/>`).join(""),
    lines: [6, 12, 18, 24, 30].map((y, i) => `<path ${st} d="M3 ${y}H${i % 2 ? 19 : 25}"/>`).join(""),
    stripes: `<path ${st} stroke-width="3" d="M-4 14 18-8M-4 28 32-8M-4 42 32 6M10 42 32 20"/>`,
    notes: `<path ${st} d="M10 30V8l12-4v22"/><circle ${f} cx="7" cy="31" r="3.5"/><circle ${f} cx="19" cy="27" r="3.5"/>`,
    dots: [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => `<circle ${f} cx="${6 + i * 8}" cy="${8 + j * 12}" r="2.2"/>`)).join(""),
    circuit: `<path ${st} d="M4 4v10h10v12h10M14 26v10M4 30h6"/><circle ${f} cx="4" cy="4" r="2.4"/><circle ${f} cx="24" cy="26" r="2.4"/><circle ${f} cx="14" cy="36" r="2.4"/><circle ${f} cx="10" cy="30" r="2"/>`,
    pixels: [[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2], [1, 3], [3, 3], [0, 4], [2, 4]].map(([x, y]) => `<rect ${f} x="${2 + x * 6}" y="${4 + y * 7}" width="5" height="5"/>`).join(""),
  }[type];
  return `<svg width="${w}" height="${h}" viewBox="0 0 28 40" aria-hidden="true">${p}</svg>`;
}

// Leaf pointing up from its base; the outer <g> places it, the inner path sways (CSS transform on .leaf)
export function leaf(x, y, a, s, color, d = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path class="leaf" style="--d:${d.toFixed(2)}s;--dur:${(3.8 + (d % 1.5)).toFixed(2)}s" fill="${color}" d="M0 0C${-s * .62} ${-s * .28} ${-s * .52} ${-s * .9} 0 ${-s}C${s * .52} ${-s * .9} ${s * .62} ${-s * .28} 0 0Z"/></g>`;
}
function vine(x, len, step = 15, seed = 0, size = 15) {
  let out = `<g class="vine" style="--d:${(seed * .7).toFixed(2)}s"><path d="M${x} 0 ${Array.from({ length: Math.ceil(len / 20) }, (_, i) => `Q${x + (i % 2 ? 7 : -7)} ${i * 20 + 10} ${x} ${(i + 1) * 20}`).join(" ")}" fill="none" stroke="var(--leaf-2)" stroke-width="1.6"/>`;
  const cols = ["var(--leaf-1)", "var(--leaf-2)", "var(--leaf-3)"];
  for (let i = 1, y = step; y < len; i++, y += step) out += leaf(x + (i % 2 ? 2 : -2), y, i % 2 ? 125 : -125, size - (i % 3), cols[(i + seed) % 3], (i * .37 + seed) % 2.5);
  return out + "</g>";
}

export const dog = `<svg width="200" viewBox="0 0 210 118" aria-hidden="true">
  <path class="tail" d="M40 70C22 76 12 96 18 128" fill="none" stroke="var(--fur)" stroke-width="10" stroke-linecap="round"/>
  <g class="breath"><ellipse cx="92" cy="80" rx="64" ry="27" fill="var(--fur)"/><ellipse cx="78" cy="70" rx="22" ry="12" fill="var(--fur-dark)" opacity=".55"/><ellipse cx="100" cy="96" rx="44" ry="9" fill="var(--fur-light)" opacity=".5"/></g>
  <ellipse cx="128" cy="103" rx="17" ry="7.5" fill="var(--fur-light)"/><ellipse cx="166" cy="103" rx="17" ry="7.5" fill="var(--fur-light)"/>
  <path d="M140 66q8 10 0 22" stroke="#b5f23d" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="143" cy="88" r="4" fill="#b5f23d"/>
  <circle cx="166" cy="62" r="27" fill="var(--fur)"/>
  <ellipse cx="186" cy="73" rx="18" ry="12" fill="var(--fur-light)"/><ellipse cx="200" cy="67" rx="5.5" ry="4.5" fill="#1b1935"/>
  <path d="M190 82q5 4 10 0" stroke="#1b1935" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path class="ear" d="M150 38C136 44 134 74 146 88C156 84 160 60 157 40Z" fill="var(--fur-dark)"/>
  <ellipse class="eye-open" cx="174" cy="56" rx="3.6" ry="4.2" fill="#1b1935"/><circle class="eye-open" cx="175.3" cy="54.6" r="1.1" fill="#fff"/>
  <path class="eye-closed" d="M169 57q5 4 10 0" stroke="#1b1935" stroke-width="2" fill="none" stroke-linecap="round"/>
  <ellipse cx="180" cy="66" rx="5" ry="3" fill="#ff6b9d" opacity=".35"/></svg>`;

const heart = (cx) => `<path class="heart" d="M${cx} 39.5l-4.2-4.1a2.6 2.6 0 0 1 4.2-3 2.6 2.6 0 0 1 4.2 3z" fill="#ff6b9d"/>`;
export const robot = `<svg width="76" viewBox="0 0 80 112" aria-hidden="true">
  <rect class="r-arm" x="4" y="64" width="9" height="26" rx="4.5" fill="#15142f" stroke="#b5f23d" stroke-width="2"/>
  <rect class="r-arm r-arm-r" x="67" y="64" width="9" height="26" rx="4.5" fill="#15142f" stroke="#b5f23d" stroke-width="2"/>
  <rect x="15" y="60" width="50" height="38" rx="9" fill="#15142f" stroke="#b5f23d" stroke-width="2"/>
  <circle cx="30" cy="76" r="4" fill="#ff8a2e"/><rect x="40" y="72" width="16" height="3" rx="1.5" fill="#5b8cff"/><rect x="40" y="79" width="11" height="3" rx="1.5" fill="#5ddc95"/>
  <rect x="18" y="98" width="44" height="10" rx="5" fill="#272548"/><circle cx="26" cy="103" r="3" fill="#0c0b1c"/><circle cx="40" cy="103" r="3" fill="#0c0b1c"/><circle cx="54" cy="103" r="3" fill="#0c0b1c"/>
  <rect x="34" y="53" width="12" height="8" fill="#272548"/>
  <g class="r-head">
    <line x1="40" y1="16" x2="40" y2="6" stroke="#b5f23d" stroke-width="2"/><circle class="r-ant" cx="40" cy="5" r="3.6" fill="#ff4f38"/>
    <rect x="10" y="16" width="60" height="38" rx="12" fill="#15142f" stroke="#b5f23d" stroke-width="2"/>
    <rect x="16" y="22" width="48" height="24" rx="8" fill="#0c0b1c"/>
    <g><circle class="eye-dot" cx="30" cy="34" r="4.2" fill="#9ff3ff"/><circle class="eye-dot" cx="50" cy="34" r="4.2" fill="#9ff3ff"/>${heart(30)}${heart(50)}</g>
    <path d="M34 50h12" stroke="#b5f23d" stroke-width="2" stroke-linecap="round"/>
    <rect x="5" y="28" width="5" height="14" rx="2" fill="#272548"/><rect x="70" y="28" width="5" height="14" rx="2" fill="#272548"/>
  </g></svg>`;

export const flask = `<svg class="fl" width="78" viewBox="0 0 78 112" aria-hidden="true"><defs><clipPath id="nl-flask"><path d="M30 8h18v30l24 58a8 8 0 0 1-7 12H13a8 8 0 0 1-7-12l24-58z"/></clipPath></defs>
  <g clip-path="url(#nl-flask)"><rect x="0" y="58" width="78" height="60" fill="#5ddc95" opacity=".85"/><path class="fl-surf" d="M-20 58q10-5 20 0t20 0 20 0 20 0 20 0v6H-20z" fill="#9df5c4"/>
  ${[[28, 96, 3, 0], [44, 100, 4, .8], [36, 90, 2.5, 1.6], [52, 94, 2, 2.1]].map(([x, y, r, d]) => `<circle class="bub" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#e4ffef"/>`).join("")}
  ${[[22, 104, 2.5, 0], [33, 106, 3.5, .25], [40, 102, 2, .5], [48, 105, 3, .15], [56, 103, 2.5, .4], [30, 98, 2, .65], [46, 96, 2.5, .8]].map(([x, y, r, d]) => `<circle class="fl-boil" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#e4ffef"/>`).join("")}</g>
  ${[[39, 3, 0, -4], [36, 2.5, .35, 5], [42, 2, .7, -7], [38, 3.5, 1.05, 3]].map(([x, r, d, dx]) => `<circle class="fl-fizz" style="animation-delay:${d}s;--fx:${dx}px" cx="${x}" cy="6" r="${r}" fill="none" stroke="#9df5c4" stroke-width="1.5"/>`).join("")}
  <path d="M30 8h18v30l24 58a8 8 0 0 1-7 12H13a8 8 0 0 1-7-12l24-58z" fill="none" stroke="#e4ddd4" stroke-width="2.5"/><rect x="26" y="2" width="26" height="7" rx="2" fill="#e4ddd4"/></svg>`;

// Globe frame; the land/ice/graticule paths are filled each frame by scene.js (d3-geo orthographic projection)
export const TILT = 23.44; // Earth's axial tilt in degrees
const tr = (TILT * Math.PI) / 180;
export const globe = `<svg width="104" viewBox="0 0 104 132" aria-hidden="true"><radialGradient id="nl-globe-shade" cx="35%" cy="30%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient>
  <path d="M52 112Q${(52 + 44 * Math.cos(tr) + 6).toFixed(1)} 110 ${(52 + 44 * Math.cos(tr)).toFixed(1)} ${(52 + 44 * Math.sin(tr)).toFixed(1)}" fill="none" stroke="#b8c7d9" stroke-width="3"/>
  <circle cx="52" cy="52" r="40" fill="#2a8fc0"/><path class="g-grat" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".5"/>
  <path class="g-land" fill="#5ddc95"/><path class="g-ice" fill="#eef4f7"/><circle cx="52" cy="52" r="40" fill="url(#nl-globe-shade)"/>
  <g transform="rotate(${TILT} 52 52)"><path d="M52 8a44 44 0 0 1 0 88" fill="none" stroke="#b8c7d9" stroke-width="3"/><circle cx="52" cy="10" r="2.6" fill="#b8c7d9"/><circle cx="52" cy="94" r="2.6" fill="#b8c7d9"/></g>
  <path d="M30 126h44l-6-14H36z" fill="#b8c7d9"/></svg>`;

export const uke = `<span class="notes" aria-hidden="true"><i style="--nx:-34px">♪</i><i style="--nx:28px">♫</i><i style="--nx:-14px">♪</i><i style="--nx:40px">♬</i></span><svg width="58" viewBox="0 0 70 160" aria-hidden="true"><rect x="30" y="4" width="12" height="26" rx="3" fill="#8a5a3b"/><rect x="31" y="28" width="10" height="64" fill="#c9954a"/>
  ${[40, 52, 64, 76].map((y) => `<rect x="31" y="${y}" width="10" height="1.5" fill="#e4ddd4"/>`).join("")}
  <path d="M36 84c-16 0-22 12-16 22-12 4-16 18-12 30 6 16 50 16 56 0 4-12 0-26-12-30 6-10 0-22-16-22z" fill="#ff6b9d"/><circle cx="36" cy="116" r="9" fill="#2a1430"/><rect x="24" y="138" width="24" height="5" rx="2" fill="#2a1430"/>
  ${[33, 35, 37, 39].map((x) => `<rect class="str" x="${x - .4}" y="12" width=".9" height="128" fill="#f6f1e8"/>`).join("")}</svg>`;

// Tetris loop for the handheld screen (shown on hover, CSS-animated in nightLibrary.css). 8 x 7 cells of 6 px from (22, 14):
// a T drops onto the left of the stack, an O fills the gap in the bottom row, the row flashes and clears, the rest drops one row.
const cell = (c, r, fill) => `<rect x="${22 + c * 6}" y="${14 + r * 6}" width="5" height="5"${fill ? ` fill="${fill}"` : ""}/>`;
const cells = (list, fill) => list.map(([c, r]) => cell(c, r, fill)).join("");
const tetris = `<g class="gb-tt"><clipPath id="nl-tt-clip"><rect x="22" y="14" width="48" height="42"/></clipPath><rect x="20" y="57" width="52" height="2" fill="#272548"/>
  <g clip-path="url(#nl-tt-clip)">
    <g class="tt-row">${cells([[0, 6], [1, 6], [2, 6], [5, 6], [6, 6], [7, 6]], "#2fb0c9")}</g>
    <g class="tt-above">${cells([[0, 5], [7, 5]], "#2fb0c9")}<g class="tt-t">${cells([[0, 4], [1, 4], [2, 4], [1, 5]], "#c77dff")}</g></g>
    <g class="tt-o"><g class="tt-row">${cells([[3, 6], [4, 6]], "#f5e642")}</g><g class="tt-above">${cells([[3, 5], [4, 5]], "#f5e642")}</g></g>
  </g></g>`;

export const handheld = `<svg width="92" viewBox="0 0 92 124" aria-hidden="true"><rect x="4" y="2" width="84" height="120" rx="10" fill="#ff4f38"/><rect x="14" y="12" width="64" height="48" rx="4" fill="#0c0b1c"/>
  <g class="gb-idle"><g fill="#b5f23d"><rect x="40" y="26" width="6" height="6"/><rect x="34" y="32" width="18" height="6"/><rect class="px" x="34" y="38" width="6" height="6"/><rect x="46" y="38" width="6" height="6"/></g><rect x="20" y="50" width="52" height="3" fill="#272548"/></g>
  ${tetris}
  <path d="M18 82h20M28 72v20" stroke="#12112a" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="86" r="6" fill="#12112a"/><circle cx="74" cy="76" r="6" fill="#12112a"/><rect x="34" y="106" width="10" height="4" rx="2" fill="#12112a"/><rect x="50" y="106" width="10" height="4" rx="2" fill="#12112a"/></svg>`;

export const basket = `<svg width="250" viewBox="0 0 250 110" aria-hidden="true"><ellipse cx="125" cy="40" rx="120" ry="26" fill="#2c2a55"/><ellipse cx="125" cy="42" rx="104" ry="18" fill="#3c2a6a"/>
  <path d="M5 40q0 60 120 64 120-4 120-64" fill="#c9954a"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${18 + i * 21} 52q4 22 0 42" stroke="#8a5a3b" stroke-width="2" fill="none"/>`).join("")}<path d="M10 58q115 30 230 0" stroke="#8a5a3b" stroke-width="2" fill="none"/></svg>`;

export const ball = `<svg width="46" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="21" fill="#ff4f38"/><path d="M4 18q19 10 38 0M4 28q19 10 38 0" stroke="#f6f1e8" stroke-width="3" fill="none"/></svg>`;

export const flower = (() => {
  const head = (x, y, c, d) => `<g><circle class="bud" cx="${x}" cy="${y}" r="4.5" fill="#46b97f"/><g class="petals" style="transition-delay:${d}s">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="${x}" cy="${y - 7}" rx="4.6" ry="7.5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="4" fill="#f5e642"/></g></g>`;
  return `<svg width="62" viewBox="0 0 62 112" aria-hidden="true"><g class="leaf" style="--d:.2s"><path d="M31 86Q26 60 16 34M31 86Q33 50 33 18M31 86Q38 64 47 40" stroke="#2e9466" stroke-width="2" fill="none"/>
    ${leaf(24, 66, -50, 14, "var(--leaf-1)", .4)}${leaf(36, 60, 48, 13, "var(--leaf-2)", 1.1)}${leaf(32, 44, -30, 11, "var(--leaf-3)", 1.7)}
    ${head(16, 34, "#ff6b9d", 0)}${head(33, 18, "#c77dff", .12)}${head(47, 40, "#ff8a2e", .24)}</g>
    <path d="M14 86h34l-4 24H18z" fill="#2fb0c9"/><rect x="11" y="82" width="40" height="7" rx="2" fill="#5fd0e4"/></svg>`;
})();

export const bookStack = `<svg width="70" viewBox="0 0 70 60" aria-hidden="true"><rect x="0" y="44" width="70" height="14" rx="2" fill="#c77dff" opacity=".5"/><rect x="6" y="30" width="58" height="14" rx="2" fill="#5b8cff" opacity=".5"/><path d="M20 30l8-18 8 18" fill="#e4ddd4" opacity=".6"/></svg>`;

export const shade = `<svg width="120" viewBox="0 0 120 150" aria-hidden="true"><path d="M60 0v70" stroke="#7d7898" stroke-width="2"/><path d="M24 118 44 70h32l20 48z" fill="#e4ddd4"/><ellipse class="bulb" cx="60" cy="120" rx="16" ry="8" fill="#fff1b8"/></svg>`;

export const stars = Array.from({ length: 26 }, (_, i) => `<span class="star" style="left:${(i * 37) % 94 + 2}%;top:${(i * 53) % 86 + 4}%;animation-delay:${(i % 7) * .4}s"></span>`).join("");

export const hangingPlant = `<svg width="150" viewBox="0 0 150 300" aria-hidden="true"><g transform="translate(0 40)">${vine(30, 260, 15, 0)}${vine(56, 190, 14, 2, 13)}${vine(80, 120, 15, 1, 12)}</g>
  ${[[-50, 26], [-20, 32], [10, 30], [40, 26], [-35, 20], [25, 20]].map(([a, s], i) => leaf(60 + i * 3, 40, a, s, ["var(--leaf-1)", "var(--leaf-2)", "var(--leaf-3)"][i % 3], i * .4)).join("")}
  <path d="M30 38h64l-6 22H36z" fill="#d9d2c8"/></svg>`;

export const monstera = `<svg width="190" viewBox="0 0 190 300" aria-hidden="true">${[[-55, 120, 0], [-25, 150, 1], [5, 165, 2], [32, 140, 0], [58, 115, 1], [-80, 90, 2], [80, 92, 0]].map(([a, l, c], i) => {
  const r = (a * Math.PI) / 180, x = 95 + Math.sin(r) * l, y = 236 - Math.cos(r) * l;
  return `<g class="leaf" style="--d:${i * .4}s"><path d="M95 236Q${95 + Math.sin(r) * l * .3} ${236 - l * .6} ${x} ${y}" stroke="#2e9466" stroke-width="3" fill="none"/><g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 22C-30 16-34-20 0-36 34-20 30 16 0 22Z" fill="${["#5ddc95", "#2e9466", "#46b97f"][c]}"/><path d="M0 20V-34M0-8-18-18M0-8 18-18M0 6-20 0M0 6 20 0" stroke="#0c0b1c" stroke-width="3" opacity=".5"/></g></g>`;
}).join("")}
  <path d="M58 232h74l-10 64H68z" fill="#d9d2c8"/><rect x="54" y="226" width="82" height="10" rx="3" fill="#ece6dc"/></svg>`;

// Spider web on the wall above the cabinet (anchored to the ceiling; long anchor threads reach the cabinet top at y = h).
// The spider hangs in the middle on a thread that runs up past the ceiling, so it can climb out of view (.hide).
export function web(h) {
  const C = [70, 58];
  const ends = [[6, 0], [46, 0], [96, 0], [136, 0], [140, 56], [128, 118], [74, 124], [18, 116], [0, 64]]
    .sort((a, b) => Math.atan2(a[1] - C[1], a[0] - C[0]) - Math.atan2(b[1] - C[1], b[0] - C[0]));
  const at = (p, f) => [C[0] + (p[0] - C[0]) * f, C[1] + (p[1] - C[1]) * f];
  const ring = (f) => ends.map((p, i) => {
    const a = at(p, f), b = at(ends[(i + 1) % ends.length], f), m = at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 1.08); // control point sags toward the centre
    const q = [C[0] + (m[0] - C[0]) * .9, C[1] + (m[1] - C[1]) * .9];
    return `${i ? "" : `M${a[0].toFixed(1)} ${a[1].toFixed(1)}`}Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }).join("");
  const spokes = ends.map(([x, y]) => `M${C[0]} ${C[1]}L${x} ${y}`).join("");
  const anchors = ends.filter(([, y]) => y > 100).map(([x, y]) => `M${x} ${y}L${x + (x - C[0]) * .08} ${h}`).join("");
  const legs = [[-1, -6, -12, -12, -16, -4], [-1, -2, -14, -4, -18, 4], [-1, 2, -13, 6, -16, 13], [-1, 5, -9, 12, -10, 19]]
    .flatMap(([s, y1, x2, y2, x3, y3]) => [[s, y1, x2, y2, x3, y3], [-s, y1, -x2, y2, -x3, y3]])
    .map(([s, y1, x2, y2, x3, y3]) => `M${s * 3} ${y1}L${x2} ${y2}L${x3} ${y3}`).join("");
  return `<svg width="140" height="${h}" viewBox="0 0 140 ${h}" aria-hidden="true">
  <g fill="none" stroke="#e4ddd4" stroke-opacity=".32" stroke-width=".8"><path d="${spokes}${anchors}"/>${[.22, .4, .58, .76, .94].map((f) => `<path d="${ring(f)}"/>`).join("")}</g>
  <g class="sp-move"><line x1="${C[0]}" y1="-200" x2="${C[0]}" y2="${C[1] - 6}" stroke="#e4ddd4" stroke-opacity=".5" stroke-width=".8"/>
    <g class="sp-bob" transform="translate(${C[0]} ${C[1]})"><circle r="20" fill="transparent" class="sp-hit"/>
      <path class="sp-legs" d="${legs}" fill="none" stroke="#8f88c8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cy="6" rx="7" ry="8.5" fill="#3b3670" stroke="#8f88c8" stroke-width="1.2"/><circle cy="-5" r="4.6" fill="#3b3670" stroke="#8f88c8" stroke-width="1.2"/>
      <circle cx="-1.8" cy="-5.6" r="1.3" fill="#b5f23d"/><circle cx="1.8" cy="-5.6" r="1.3" fill="#b5f23d"/><path d="M-2.5 6h5M-1.8 9.5h3.6" stroke="#ff6b9d" stroke-width="1" stroke-opacity=".7"/>
    </g></g></svg>`;
}
