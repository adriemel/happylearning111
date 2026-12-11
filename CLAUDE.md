# HappyLearning — Lernhub

## Purpose
Personal learning hub for interactive HTML pages covering school subjects (Physik, Chemie, Mathematik, Deutsch) and general topics. Landing page at the root shows cards grouped by subject; each card opens the full HTML page in a new tab.

## Git & Deployment
- **GitHub repo:** `github.com/adriemel/happylearning111`
- **Deployed on:** Vercel (connected to `happylearning111`, auto-deploys on every push to `main`)
- Push workflow: `git add -A && git commit -m "..." && git push`

## Adding a New HTML Page
Two steps only:

1. Drop the `.html` file into `/public/pages/`
2. Add one entry to the `PANELS` array in `/lib/pages.js`:

```js
{
  id: "short-unique-id",          // lowercase, no spaces, used as React key
  subject: "Physik",              // one of: Mathematik | Physik | Chemie | Biologie | Erdkunde | Deutsch | Englisch | Musik | Allgemein | AI für Kinder | Games
  file: "filename.html",          // must match the file in /public/pages/ exactly
  href: "/pages/filename.html",   // same as file, prefixed with /pages/
  lang: "DE",                     // language of the target page: "DE" or "EN"
  addedAt: "2026-09-16",           // first publication date, YYYY-MM-DD; keep unchanged on edits
  apiNeeded: false,               // set true if the page requires an API key (shows "API" badge)
  title: {
    de: "Deutscher Titel",
    en: "English Title",
  },
  desc: {
    de: "Eine Satz Beschreibung auf Deutsch.",
    en: "One sentence description in English.",
  },
}
```

That's it — the card appears automatically in the correct subject section with the right tag color, language badge, and bilingual text.

The homepage shows the three newest dated entries above a collapsed topic library. Keep `addedAt` unchanged when updating a page; it means first publication, not last edit. Existing dates were backfilled from the first catalog registration in Git history. Undated entries remain discoverable in their topic and search but are excluded from Recently added.

Topics sort alphabetically by the current DE/EN display name. "Deine Themen" has two views, toggled with `Raum | Liste` in its header (the `view` tweak): **Raum** shows the Nachtbibliothek (`NightLibrary`, a night-time room with a cabinet holding one book or object per subject), **Liste** the accordion, where only one topic opens at a time. The library reveals 12 topics at a time, each topic reveals 6 pages at a time, and global search and the additions archive reveal 12 pages at a time. Search covers the whole catalog, including collapsed or not-yet-shown topics. The palette is a midnight-blue dark theme with neon subject colors (retuned 2026-11 so that no two subjects look alike); see Design System.

### Adding a new subject
If the subject doesn't exist yet, also:
- Add it to `SUBJECT_ORDER` in `/lib/subjects.js`
- Add a metadata entry to `SUBJECT_META` in `/lib/subjects.js` (de/en name + blurb)
- Add CSS color tokens to the `:root` block in `globals.css` (`--tag-X-bg`, `--tag-X-text`, `--tag-X-border`)
- Add a `[data-subject="X"] .subject-tag { ... }` binding in `globals.css`

The Nachtbibliothek needs nothing extra: a new subject appears automatically as a book on an extra shelf (sorted by display name; the cabinet and room grow by one shelf), and its colour is read from the `.subject-tag` binding. Optionally add an icon in `components/SubjectIcon.jsx` (paste the inner SVG of a Lucide icon from lucide.dev; without one the cover and book page show a generic book icon), or give it a hand-placed slot in `LAYOUTS` in `components/nightLibrary/scene.js`.

## Project Structure
```
HappyLearning/
├── app/
│   ├── layout.js               # Root layout — next/font fonts loaded here
│   ├── page.js                 # Thin server component — renders <LernhubApp />
│   └── globals.css             # All styles and design tokens (CSS vars)
├── components/
│   ├── LernhubApp.jsx          # "use client" root — all state (search, lang, tweaks, filtering)
│   ├── TopBar.jsx              # Sticky top bar: brand, search (⌘K / /), lang toggle, tweaks btn
│   ├── Hero.jsx                # Badge + title row ("Lern" + ParticleTitle-wrapped .title-hub + StickFigure) + subtitle + divider
│   ├── StickFigure.jsx         # Waving stick figure SVG — do NOT merge the two nested <g>s
│   ├── ParticleTitle.jsx       # "use client" one-time canvas particle intro for "hub" (vortex spiral, ~3.7 s; module flag, skips on reduced motion)
│   ├── SubjectNav.jsx          # Legacy chip bar (not used by the homepage)
│   ├── Section.jsx             # Accessible collapsible topic + batched card grid
│   ├── PageCard.js             # Card: subject tag, lang badge, title, desc, Öffnen/Open, API badge
│   ├── Tweaks.jsx              # Floating panel: density (Compact/Cozy/Spacious) + descriptions on/off
│   ├── NightLibrary.jsx        # "use client" Raum view: thin wrapper that mounts the Nachtbibliothek scene
│   ├── nightLibrary/
│   │   ├── scene.js            # Imperative scene: layouts, books/objects, props, open-book <dialog>, globe animation
│   │   ├── art.js              # SVG art as strings (dog, robot, plants, globe frame, flask, ukulele, …)
│   │   ├── nightLibrary.css    # All styles, scoped to .nl (scene) and .nl-dlg (dialog)
│   │   └── land-110m.json      # Natural Earth 110m land (public domain, via world-atlas 2.0.2), simplified, ice split off
│   ├── SubjectIcon.jsx         # Lucide SVG icons per subject (exports ICONS/FALLBACK; ISC license notice inside)
│   └── hooks/
│       ├── useTweaks.js        # Reads/writes localStorage "lernhub-tweaks"; defaults cozy/show/de, view by motion preference
│       └── useSearch.js        # ⌘K / / / Escape keyboard shortcuts for the search input
├── lib/
│   ├── pages.js                # SOURCE OF TRUTH — PANELS array + legacy PAGES + SUBJECT_COLORS
│   ├── subjects.js             # SUBJECT_ORDER + SUBJECT_META (de/en names + blurbs)
│   └── i18n.js                 # T dictionary — all UI strings in de + en
├── public/
│   └── pages/                  # Raw HTML files — never touch these when adding a new page
├── next.config.mjs
└── package.json
```

## Design System
- **Fonts:** Instrument Serif (title/card titles) · Syne (UI/body) · DM Mono (tags/labels/mono)
- **Key colors:** `#0c0b1c` bg (midnight) · `#12112a` card · `#181736` card hover · `#15142f` elevated · `#272548` border · `#e4ddd4` text · `#b5f23d` lime accent (the single UI accent)
- **Subject tag colors:** Mathematik `#ff8a2e` · Physik `#5b8cff` · Chemie `#5ddc95` · Biologie `#c9954a` · Erdkunde `#2fb0c9` · Deutsch `#c77dff` · Englisch `#f5e642` · Musik `#ff6b9d` · Allgemein `#b8c7d9` · AI für Kinder `#9ff3ff` · Games `#ff4f38`
- Each subject has `--tag-X-text` plus `--tag-X-bg` / `--tag-X-border` (same RGB at 0.10 / 0.30 alpha). Every text color keeps ≥ 5.9:1 contrast on `--bg` (lowest: Games 5.95, Physik 6.15). The sticky top bar uses `--bg` as `rgba(12, 11, 28, 0.82)`; keep it in sync if `--bg` changes.
- **CSS variables** defined in `:root` in `globals.css` — change there to retheme
- Dark theme throughout; cards lift on hover with lime border glow
- `data-density` on `<html>` drives grid columns + card padding (set by `LernhubApp` via `useEffect`)
- `data-descriptions` on `<html>` shows/hides `.card-desc` globally

## Tweaks panel (localStorage key: `lernhub-tweaks`)
Persists `{ density: "cozy", descriptions: "show", lang: "de", view: null }`. Toggled from the top bar; `view` is set by the `Raum | Liste` toggle in the "Deine Themen" header.
- **view** — `"room"` or `"list"`. While unset (`null`) it defaults to `"room"`, or `"list"` when `prefers-reduced-motion: reduce` matches; the derived default is not persisted. While the search field is non-empty, search results replace both views.
- **Compact** — 4 cols, hides desc + footer
- **Cozy** — 3 cols (default)
- **Spacious** — 3 cols with more gap/padding

## Nachtbibliothek (`NightLibrary.jsx` + `components/nightLibrary/`)
- A room drawn at a fixed design size and scaled to the section width: `wide` layout (940 px, 3 shelves) and, below 760 px host width, `tall` (420 px, 4 shelves, so phones show it at ~85 % instead of shrinking it). Hand-placed slots per layout live in `LAYOUTS.rows` in `scene.js`; `flower`, `deco` and `robot` are non-subject slots (`DECOR`; the robot stands on the top shelf next to Biologie).
- Items: Chemie = flask, Erdkunde = globe, Musik = ukulele, Games = handheld console (objects with a name tag); all other subjects are books. Display names longer than 9 characters (`LONG_TITLE`) stand face-out as a cover; shorter ones are spines. Names follow the DE/EN toggle.
- Clicking a subject opens a `<dialog>` styled as an open book (cover flips open; page list on the right, newest first; ‹ › flip to the neighbouring subject; Esc / backdrop / × close). Pages open in a new tab.
- Props: lamp = light switch (dark mode makes the books glow), window = shooting star, sleeping dog wakes on click or when the ball is thrown, robot waves and says a random line (`robotSays` in `i18n.js`), plants rustle, the flower blooms on hover (tap on touch), the ukulele shows notes on hover, the flask boils on hover, the handheld plays a Tetris-style loop on hover (idle sprite under reduced motion).
- Spider web (`A.web(h)`, wall above the cabinet, position `LAYOUTS.web`): hovering the spider or clicking/tapping the web makes it climb out of view; it drops back after 4.5 s.
- Shelf items lift 10 px on hover; a `::after` strip below each lifted item keeps the hover stable at its lower edge (otherwise items wobble). Keep `overflow` off `.spine` itself (it sits on `.sp-title`), or the strip is clipped.
- Globe: real coastlines (`land-110m.json`), orthographic projection with `d3-geo` (lazy import), axis tilted 23.44°, turns west → east (1 turn / 24 s, 3 s on hover). Reduced motion: still frame, no animations.
- The scene is plain DOM built from strings (`mountNightLibrary(host, opts)` returns `destroy()`); React only remounts it when `PANELS` or the language changes.

## HTML Files
All 27 HTML files are fully self-contained (inline CSS/JS, some use Google Fonts CDN). No local assets.

| File | DE Title | Subject | Lang | API |
|------|----------|---------|------|-----|
| BrownMovement.html | Brownsche Molekularbewegung | Chemie | DE | |
| schatten_v2.html | Licht & Schatten | Physik | DE | |
| bruchrechnung-v5.html | Bruchrechnung | Mathematik | DE | |
| zuordnungen-dreisatz.html | Zuordnungen & Dreisatz | Mathematik | DE | |
| mondphasen.html | Mondphasen | Physik | DE | |
| trennverfahren-labor.html | Trennverfahren-Labor | Chemie | DE | |
| stoffgemische-labor.html | Heterogene Stoffgemische | Chemie | DE | |
| quiz-Chemie.html | Quiz: Chemie-Klassenarbeit | Chemie | DE | |
| pflanzenzelle-fotosynthese.html | Pflanzenzelle & Fotosynthese | Biologie | DE | |
| blut-zusammensetzung.html | Zusammensetzung des Blutes | Biologie | DE (EN toggle) | |
| wetter-klima.html | Wetter & Klima Kompass | Erdkunde | DE | |
| wind-passat.html | Winde & Passat | Erdkunde | DE | |
| Fabulator.html | Fabulator | Deutsch | DE | ✓ |
| pangaea_ai_training_wiki.html | KI-Training & Pangaea | Allgemein | EN | |
| html-lernen.html | HTML Lernen | Allgemein | DE | |
| PythonExplainer.html | Python Explainer | Allgemein | EN | ✓ |
| my-day-planner.html | My Day Planner | Allgemein | DE | |
| CalCom.html | CalCom Kalorientabelle | Allgemein | DE | |
| AI_course_kids_ChatGPT_de.html | KI-Grundlagen für Kinder | AI für Kinder | DE | |
| AI_course_kids_ChatGPT_en.html | KI-Grundlagen für Kinder | AI für Kinder | EN | |
| AI_course_kids_Claude_de.html | KI für junge Wissenschaftler | AI für Kinder | DE | |
| AI_course_kids_Claude_en.html | KI für junge Wissenschaftler | AI für Kinder | EN | |
| musik-orchester1.html | Musik-Lernen: Orchester, Chor & Ukulele | Musik | DE | |
| musik-orchester2.html | Musik-Training: Orchester, Chor & Ukulele | Musik | DE | |
| valorant-shooter.html | Taktik-Shooter | Games | EN | |
| basic-shooter.html | Klassischer Shooter | Games | EN | |
| english-grammar-gym-7.html | Grammar Gym: Englisch Klasse 7 | Englisch | EN | |

Multi-file pages live in their own folder under `/public/pages/` with a README (`file`/`href` point to the folder's `index.html`):
- `backrooms/` — Vocab Escape (Games, DE), vendored Three.js.
- `how-ai-works/` — Wie KI denkt (listed twice: Allgemein with `addedAt`, AI für Kinder without, so Recently added shows it once; DE/EN toggle; catalog `lang` is "DE"). Synthwave z-axis flight: scrolling moves a camera forward through stations (GSAP + ScrollTrigger, vendored). Art (`assets/*.svg` + `scenes.js`), text (`content.js`), demo numbers (`model-data.js`) and animation logic (`engine.js`, `story.js`, `widgets.js`) are separate; see its README before editing.

## Notes
- `npm run dev` to run locally at `localhost:3000`
- `npm run build` to verify before pushing
- The stick figure SVG in `StickFigure.jsx` uses two nested `<g>` elements for the waving arm — outer `<g>` has the SVG `transform="translate(...)"`, inner `<g>` has the CSS `wave-arm` animation. Never merge them or the animation breaks.
- `Hero.jsx` and `SubjectNav.jsx` are not marked `"use client"` — they're used inside `LernhubApp.jsx` which is already a client component, so they inherit that context.
