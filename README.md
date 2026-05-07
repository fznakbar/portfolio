# Fauzan Akbar — From Cockpit to Codebase

A side-scrolling portfolio telling my career path: fixed-wing pilot cadet (STPI Curug) → B737 type-rated first officer → frontend engineer → IT EPO Section Head at SiCepat Ekspres.

Built as a static site (React via CDN, Babel-standalone, plain CSS). No build step.

## Run locally

Just serve the folder:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Or any static server (`npx serve`, `caddy file-server`, etc.).

## Deploy to GitHub Pages

Two options:

### Option A — user site (recommended, root domain)

1. Create a repo named exactly `<your-username>.github.io` (e.g. `fznakbar.github.io`).
2. Push this folder's contents to the `main` branch.
3. In **Settings → Pages**, set Source = `Deploy from a branch`, Branch = `main` / `/ (root)`.
4. Live at `https://<your-username>.github.io`.

### Option B — project site (subpath)

1. Push this folder to any repo (e.g. `fauzan-web`).
2. In **Settings → Pages**, set Source = `Deploy from a branch`, Branch = `main` / `/ (root)`.
3. Live at `https://<your-username>.github.io/fauzan-web/`.

The `.nojekyll` file disables Jekyll processing so all assets (including any underscore-prefixed paths) serve correctly.

## Files

- `index.html` — entry point, loads React + Babel from CDN
- `style.css` — all styling (palette, layout, animations)
- `app.jsx` — root component, chapter state machine, navigation
- `chapters.jsx` — the 7 career chapters' content
- `scenes.jsx` — backdrop scenes (runway, campus, B737, café, truck, org-network, graduation)
- `character.jsx` — walking character with outfit morph per chapter
- `transitions.jsx` — cinematic chapter-to-chapter motifs
- `tweaks-panel.jsx` — debug/preference panel (palette, speed, parallax depth, etc.)
