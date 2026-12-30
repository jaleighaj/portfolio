# Jaleigha B. Jones — Portfolio

Static storytelling site for Jaleigha B. Jones. No build step: Netlify publishes the repository root.

## Files

- `index.html` — chapter structure and content
- `style.css` — mauve palette, story thread, and responsive layout
- `script.js` — chapter rail, path filters, and scroll reveals
- `netlify.toml` — publish the repo root on Netlify

## Adding work later

1. Duplicate a `.story-moment` article in `#visuals` and drop in a new embed.
2. Duplicate a `.bts-photo` figure inside the matching story moment’s `.bts-grid` and drop in a new production still. Name the project in the caption only when it is confirmed.
3. For a treatment or deck, add page previews in `.treatment-gallery` and link the PDF from `assets/docs/`.
4. After each piece of work, keep a `.skills-in-action` row with only skills that work actually demonstrates.
5. Add a chapter object to `CHAPTERS` in `script.js`, then add a matching node and card in `#story`.
6. Keep facts limited to confirmed credits, dates, and links.

Open `index.html` locally, or serve the folder with any static server.
