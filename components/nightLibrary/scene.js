// Nachtbibliothek: imperative scene (plain DOM, built from art.js strings) mounted by NightLibrary.jsx.
// mountNightLibrary(host, opts) builds the room, wires the props and returns a destroy() function.
// Layouts: "wide" (3 shelves) and "tall" (4 shelves, phones, host < 760 px). The scene is drawn at a fixed design
// size and scaled to the host width. Known subjects have hand-placed slots in ROWS; subjects added later are
// appended as extra shelves automatically (cabinet and room grow by one shelf height per row).

import * as A from "./art";

const SHELF_H = 160;          // px per shelf row (design size)
const TALL_BELOW = 760;       // host width below which the portrait layout is used
const LONG_TITLE = 9;         // display names longer than this stand face-out (cover visible)
const EXTRA_PER_ROW = { wide: 5, tall: 3 };

// Object items: these subjects are things, not books. Everything else is a spine or a cover.
const OBJECTS = { Chemie: A.flask, Erdkunde: A.globe, Musik: A.uke, Games: A.handheld };
const BOOK_SIZE = {
  Mathematik: { w: 104, h: 128 }, Physik: { w: 42, h: 122 }, Biologie: { w: 44, h: 126 }, Deutsch: { w: 44, h: 128 },
  Englisch: { w: 46, h: 120 }, Allgemein: { w: 50, h: 130 }, "AI für Kinder": { w: 112, h: 128 },
};
const DECOR = new Set(["flower", "deco", "robot"]); // non-subject shelf slots
const LAYOUTS = {
  wide: { W: 940, H: 740, cab: [300, 150, 590], win: [40, 76, 210, 260], lamp: 535, cone: [325, 540, 560], web: [318, 0], plant: 735, monstera: [650, 30], dog: 20, ball: 262, rug: [0, 340], floor: 90,
    rows: [["Mathematik", "Physik", "Chemie", "Biologie", "robot", "deco"], ["Erdkunde", "Deutsch", "Englisch", "flower", "Musik"], ["Allgemein", "AI für Kinder", "Games"]] },
  tall: { W: 420, H: 1080, cab: [16, 230, 388], win: [18, 40, 124, 150], lamp: 150, cone: [30, 360, 700], web: [272, 0], plant: -24, monstera: [262, 0], dog: -6, ball: 236, rug: [-40, 330], floor: 150,
    rows: [["Mathematik", "Physik", "Biologie", "robot"], ["Chemie", "Erdkunde", "Deutsch"], ["Englisch", "flower", "Musik", "Allgemein"], ["AI für Kinder", "Games", "deco"]] },
};

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fmt = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function mountNightLibrary(host, { panels, meta, lang, t, icons, fallbackIcon }) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = new Set();
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };

  // Subject data (only subjects that have pages)
  const bySubject = new Map();
  for (const p of panels) (bySubject.get(p.subject) || bySubject.set(p.subject, []).get(p.subject)).push(p);
  for (const list of bySubject.values()) list.sort((a, b) => (b.addedAt || "").localeCompare(a.addedAt || "") || a.title[lang].localeCompare(b.title[lang], lang));
  const name = (k) => meta[k]?.[lang] || k;
  const blurb = (k) => meta[k]?.blurb?.[lang] || "";
  const count = (k) => bySubject.get(k).length;

  // Subject colours come from the .subject-tag binding in globals.css (single source of truth)
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
  host.append(probe);
  const COLOR = {};
  for (const k of bySubject.keys()) {
    probe.innerHTML = `<div data-subject="${esc(k)}"><span class="subject-tag"></span></div>`;
    COLOR[k] = getComputedStyle(probe.querySelector(".subject-tag")).getPropertyValue("--tag-text").trim() || "#b8c7d9";
  }
  probe.remove();

  const iconSvg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k] || fallbackIcon}</svg>`;
  const label = (k) => fmt(t.openSubject, { name: name(k), n: count(k) });
  const attrs = (k) => `data-k="${esc(k)}" aria-label="${esc(label(k))}"`;

  function item(k) {
    if (k === "flower") return `<button type="button" class="prop flower js-plant js-flower" aria-label="${esc(t.flower)}">${A.flower}</button>`;
    if (k === "robot") return `<button type="button" class="prop robot js-robot" aria-label="${esc(t.robot)}">${A.robot}</button>`;
    if (k === "deco") return `<div class="prop deco-stack" aria-hidden="true">${A.bookStack}</div>`;
    if (!bySubject.has(k)) return "";
    if (OBJECTS[k]) return `<button type="button" class="book obj" ${attrs(k)} style="--c:${COLOR[k]}">${OBJECTS[k]}<span class="tag">${esc(name(k))}</span></button>`;
    const n = name(k), size = BOOK_SIZE[k];
    if (n.length > LONG_TITLE) {
      const w = Math.max(size?.w ?? 0, 104), h = size?.h ?? 128;
      return `<button type="button" class="book cover" ${attrs(k)} style="--c:${COLOR[k]};--w:${w}px;--h:${h}px"><span class="cv-icon">${iconSvg(k)}</span><span class="cv-title">${esc(n)}</span><span class="cv-deco">${A.deco(k, "#0c0b1c", 34, 30)}</span></button>`;
    }
    const w = size && size.w < 90 ? size.w : 46, h = size?.h ?? 126;
    return `<button type="button" class="book spine" ${attrs(k)} style="--c:${COLOR[k]};--w:${w}px;--h:${h}px"><span class="sp-deco">${A.deco(k, "#0c0b1c", 22, 30)}</span><span class="sp-title">${esc(n)}</span></button>`;
  }

  // ---- Open-book dialog (appended to <body>, top layer) ----
  let order = [];
  const dlg = document.createElement("dialog");
  dlg.className = "nl-dlg";
  dlg.setAttribute("closedby", "any");
  dlg.setAttribute("aria-labelledby", "nl-tome-title");
  dlg.innerHTML = `<div class="tome"><div class="leafpage left"></div><div class="leafpage right"></div><div class="flap" aria-hidden="true"></div></div>
    <button class="tome-close" type="button" aria-label="${esc(t.closeBook)}">×</button>`;
  document.body.append(dlg);
  const supportsExit = () => {
    if (!(CSS.supports?.("overlay", "auto") && CSS.supports?.("transition-behavior", "allow-discrete"))) return false;
    const p = document.createElement("div");
    p.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.append(p); getComputedStyle(p).display; p.style.display = "none";
    const ok = getComputedStyle(p).display === "block"; p.remove(); return ok;
  };
  async function closeTome() {
    if (!dlg.open) return;
    if (!supportsExit()) {
      dlg.setAttribute("data-closing", "");
      const a = dlg.getAnimations({ subtree: true });
      if (a.length) await Promise.race([Promise.allSettled(a.map((x) => x.finished)), new Promise((r) => setTimeout(r, 600))]);
      dlg.removeAttribute("data-closing");
    }
    dlg.close();
  }
  dlg.querySelector(".tome-close").addEventListener("click", closeTome);
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeTome(); });
  if (!("closedBy" in HTMLDialogElement.prototype)) dlg.addEventListener("click", (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeTome();
  });

  function renderTome(k, turn = false) {
    const i = order.indexOf(k), prev = order[(i + order.length - 1) % order.length], next = order[(i + 1) % order.length];
    const pages = bySubject.get(k), n = pages.length;
    dlg.querySelector(".tome").style.setProperty("--c", COLOR[k]);
    dlg.querySelector(".flap").textContent = name(k);
    dlg.querySelector(".left").innerHTML = `<div class="t-icon">${iconSvg(k)}</div><p class="t-kicker">${esc(fmt(t.subjectOf, { i: String(i + 1).padStart(2, "0"), n: order.length }))}</p>
      <h2 class="t-title" id="nl-tome-title">${esc(name(k))}</h2><p class="t-blurb">${esc(blurb(k))}</p><div class="t-art" aria-hidden="true">${A.deco(k, COLOR[k], 120, 170)}</div>
      <div class="t-nav"><button type="button" data-go="${esc(prev)}" aria-label="${esc(t.prevSubject)}: ${esc(name(prev))}">‹ ${esc(name(prev))}</button><button type="button" data-go="${esc(next)}" aria-label="${esc(t.nextSubject)}: ${esc(name(next))}">${esc(name(next))} ›</button></div>`;
    const right = dlg.querySelector(".right");
    right.innerHTML = `<span class="ribbon" aria-hidden="true"></span><p class="t-h">${esc(t.contents)} · ${n} ${esc(n === 1 ? t.page : t.pages)}</p>
      <ol class="t-list">${pages.map((p) => `<li><a href="${esc(p.href)}" target="_blank" rel="noopener noreferrer"><span class="pt">${esc(p.title[lang])}</span><span class="pb"><span>${esc(p.lang)}</span>${p.apiNeeded ? '<span class="api">API</span>' : ""}</span><span class="pd">${esc(p.desc[lang])}</span></a></li>`).join("")}</ol>`;
    dlg.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => renderTome(b.dataset.go, true)));
    if (turn) { right.classList.remove("turn"); void right.offsetWidth; right.classList.add("turn"); }
  }
  function openTome(k) { renderTome(k); dlg.showModal(); dlg.querySelector(".tome-close").focus(); }

  // ---- Props ----
  function bubble(el, text) {
    const b = document.createElement("span");
    b.className = "bubble"; b.textContent = text; el.append(b);
    later(() => b.remove(), 1700);
  }
  function pulse(el, cls, ms) {
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    clearTimeout(el._nlt?.[cls]); (el._nlt ||= {})[cls] = later(() => el.classList.remove(cls), ms);
  }

  // ---- Root + layout ----
  const root = document.createElement("div");
  root.className = "nl";
  root.dataset.light = "on";
  root.innerHTML = `<div class="nl-stage"><div class="nl-scene"></div></div><p class="nl-hint">${esc(t.libraryHint)}</p>`;
  host.append(root);
  const stage = root.querySelector(".nl-stage"), sc = root.querySelector(".nl-scene");
  let current = null, L = null;
  let geo = null, globeEl = null, raf = 0, last = 0, lam = -10, alive = true; // globe state (see below)

  function build(layoutName) {
    const base = LAYOUTS[layoutName];
    const placed = new Set(base.rows.flat());
    const extra = [...bySubject.keys()].filter((k) => !placed.has(k)).sort((a, b) => name(a).localeCompare(name(b), lang));
    const rows = base.rows.map((r) => r.filter((k) => DECOR.has(k) || bySubject.has(k)));
    for (let i = 0; i < extra.length; i += EXTRA_PER_ROW[layoutName]) rows.push(extra.slice(i, i + EXTRA_PER_ROW[layoutName]));
    const grow = (rows.length - base.rows.length) * SHELF_H;
    L = { ...base, H: base.H + grow };
    order = rows.flat().filter((k) => bySubject.has(k));
    const vars = { W: L.W, H: L.H, "cab-x": L.cab[0], "cab-y": L.cab[1], "cab-w": L.cab[2], "win-x": L.win[0], "win-y": L.win[1], "win-w": L.win[2], "win-h": L.win[3], "lamp-x": L.lamp,
      "cone-x": L.cone[0], "cone-w": L.cone[1], "cone-h": L.cone[2] + grow, "dog-x": L.dog, "ball-x": L.ball, "rug-x": L.rug[0], "rug-w": L.rug[1], floor: L.floor };
    for (const [k, v] of Object.entries(vars)) sc.style.setProperty("--" + k, v + "px");
    const on = root.dataset.light !== "off";
    sc.innerHTML = `
      <div class="abs floor"></div><div class="abs rug"></div>
      <button type="button" class="abs prop window js-window" aria-label="${esc(t.window)}">${A.stars}<span class="moon"></span></button>
      <button type="button" class="abs prop pendant js-lamp" aria-label="${esc(t.lamp)}" aria-pressed="${on}">${A.shade}</button><div class="abs cone"></div>
      <div class="abs cabinet">${rows.map((r) => `<div class="cab-shelf">${r.map(item).join("")}</div>`).join("")}</div>
      <button type="button" class="abs prop spider js-spider" style="left:${L.web[0]}px;top:${L.web[1]}px" aria-label="${esc(t.spider)}">${A.web(L.cab[1] - 18 - L.web[1])}</button>
      <button type="button" class="abs prop js-plant" style="left:${L.plant}px;top:${L.cab[1] - 60}px" aria-label="${esc(t.hangingPlant)}">${A.hangingPlant}</button>
      <button type="button" class="abs prop js-plant" style="left:${L.monstera[0]}px;bottom:${L.monstera[1]}px" aria-label="${esc(t.monstera)}">${A.monstera}</button>
      <div class="abs dog-wrap"><div class="dog-bed">${A.basket}<button type="button" class="prop dog js-dog" data-sleep aria-label="${esc(t.dog)}">${A.dog}<span class="zzz" aria-hidden="true"><span>z</span><span>z</span><span>z</span></span></button></div></div>
      <button type="button" class="abs prop ball js-ball" aria-label="${esc(t.ball)}">${A.ball}</button>
      <div class="abs night"></div>`;
    wire();
    globeEl = sc.querySelector('[data-k="Erdkunde"] svg');
    if (globeEl && geo) drawGlobe(performance.now(), true);
  }

  function wire() {
    const dog = sc.querySelector(".js-dog");
    const wake = () => {
      dog.removeAttribute("data-sleep"); clearTimeout(dog._nap); dog._nap = later(() => dog.setAttribute("data-sleep", ""), 6000);
      pulse(dog, "blink", 750); pulse(dog, "wag", 1500); bubble(dog, pick(t.dogSays));
    };
    dog.addEventListener("click", wake);
    sc.querySelector(".js-ball").addEventListener("click", (e) => { pulse(e.currentTarget, "roll", 1450); later(wake, 550); });
    sc.querySelector(".js-robot").addEventListener("click", (e) => { pulse(e.currentTarget, "spin", 1300); bubble(e.currentTarget, pick(t.robotSays)); });
    const spider = sc.querySelector(".js-spider");
    const shoo = () => { // climbs out of view, comes back down after 4.5 s
      spider.classList.add("hide"); clearTimeout(spider._back); spider._back = later(() => spider.classList.remove("hide"), 4500);
    };
    spider.addEventListener("click", shoo); spider.querySelector(".sp-bob").addEventListener("pointerenter", shoo);
    sc.querySelectorAll(".js-plant").forEach((p) => {
      const go = () => pulse(p, "rustle", 1250);
      p.addEventListener("click", go); p.addEventListener("pointerenter", go);
    });
    sc.querySelectorAll(".js-flower").forEach((f) => f.addEventListener("click", () => pulse(f, "bloom", 3000))); // touch: tap makes it bloom
    const lamp = sc.querySelector(".js-lamp");
    lamp.addEventListener("click", () => {
      const on = root.dataset.light === "off";
      root.dataset.light = on ? "on" : "off"; lamp.setAttribute("aria-pressed", String(on)); pulse(lamp, "swing", 1900);
    });
    sc.querySelector(".js-window").addEventListener("click", (e) => {
      const w = e.currentTarget, st = document.createElement("span"), a = 14 + Math.random() * 22;
      st.className = "shoot"; st.style.left = -10 + Math.random() * 40 + "%"; st.style.top = 5 + Math.random() * 35 + "%";
      st.style.setProperty("--a", a + "deg"); st.style.setProperty("--dx", w.clientWidth * .9 + "px"); st.style.setProperty("--dy", w.clientWidth * .9 * Math.tan((a * Math.PI) / 180) + "px");
      st.addEventListener("animationend", () => st.remove()); w.append(st);
    });
    sc.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => openTome(b.dataset.k)));
  }

  function fit() {
    const hw = host.clientWidth;
    if (!hw) return;
    const want = hw < TALL_BELOW ? "tall" : "wide";
    if (want !== current) { current = want; build(want); }
    const z = Math.min(1, hw / L.W);
    sc.style.transform = z < 1 ? `scale(${z})` : "";
    sc.style.marginLeft = z < 1 ? "0" : "";
    stage.style.height = L.H * z + "px";
  }
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();

  // ---- Globe: Natural Earth 110m land (public domain, via world-atlas 2.0.2, ISC), simplified to 0.1°.
  // Orthographic projection with d3-geo; axis tilted 23.44°; continents move west → east (left → right).
  // 1 turn per 24 s, 1 turn per 3 s while hovered/focused. Reduced motion: one still frame.
  function drawGlobe(now, still = false) {
    if (!alive) return;
    if (globeEl?.isConnected && geo) {
      const fast = globeEl.parentElement.matches(":hover, :focus-visible");
      if (!still && last) lam = (lam + ((now - last) / 1000) * (fast ? 120 : 15)) % 360;
      geo.proj.rotate([lam, 0, -A.TILT]);
      globeEl.querySelector(".g-land").setAttribute("d", geo.path(geo.land));
      globeEl.querySelector(".g-ice").setAttribute("d", geo.path(geo.ice));
      globeEl.querySelector(".g-grat").setAttribute("d", geo.path(geo.grat));
    }
    if (!still) { last = now; if (!reduced) raf = requestAnimationFrame(drawGlobe); }
  }
  Promise.all([import("d3-geo"), import("./land-110m.json")]).then(([d3, data]) => {
    if (!alive) return;
    const d = data.default || data;
    const proj = d3.geoOrthographic().scale(40).translate([52, 52]).clipAngle(90).precision(.4);
    geo = { proj, path: d3.geoPath(proj), land: { type: "MultiPolygon", coordinates: d.land }, ice: { type: "MultiPolygon", coordinates: d.ice }, grat: d3.geoGraticule10() };
    globeEl = sc.querySelector('[data-k="Erdkunde"] svg');
    if (reduced) drawGlobe(0, true); else raf = requestAnimationFrame(drawGlobe);
  });

  return function destroy() {
    alive = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    timers.forEach(clearTimeout);
    if (dlg.open) dlg.close();
    dlg.remove();
    root.remove();
  };
}
