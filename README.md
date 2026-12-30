# Jaleigha B. Jones — Portfolio

Static storytelling site for Jaleigha B. Jones. No build step: Netlify publishes the repository root.

## Files

- `index.html` — film-scene structure and content
- `style.css` — mauve palette, scene layout, and responsive rules
- `script.js` — chapter rail, path filters, scene numbers, and scroll reveals
- `netlify.toml` — publish the repo root on Netlify

## Adding a later year

1. Duplicate the commented **SCENE TEMPLATE** in `index.html` and place the new `.film-scene` in timeline order.
2. Use only confirmed facts. Do not leave an empty placeholder scene on the page.
3. Scene numbers update automatically from document order. Add the same scene to `SCENES` in `script.js` as a checklist.
4. Set `data-theme-section` and `data-rail` so the color shift and chapter rail stay in sync.

## Adding work later

1. Duplicate a `.player` facade in a work scene. The play button swaps in the iframe. Keep a Watch link beside it.
2. Duplicate a `.bts-photo` figure inside the matching story moment’s `.bts-grid` and drop in a new production still. Name the project in the caption only when it is confirmed.
3. For a treatment or deck, add page previews in `.treatment-gallery` and link the PDF from `assets/docs/`.
4. After each piece of work, keep a `.skills-in-action` row with only skills that work actually demonstrates.
5. Add a chapter object to `CHAPTERS` in `script.js`, then add a matching node and card in `#connect-path`.
6. Keep facts limited to confirmed credits, dates, and links.

Open `index.html` locally, or serve the folder with any static server.
