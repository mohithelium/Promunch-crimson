# Promunch — Crimson Set (static site)

Pure HTML / CSS / JS. No build step, no React, no dependencies. All images are local in `assets/`.

## Run
Any static server from this folder, e.g.:

    python3 -m http.server 8000

then open http://localhost:8000 — or just open `index.html` in a browser.

## Structure
- `index.html` — redirects to the homepage
- `crimson/Promunch Home v2.html` — homepage (desktop / responsive)
- `crimson/Promunch Home Mobile.html` — mobile-tuned homepage
- `crimson/Promunch Collection.html` — collection page
- `Promunch PDP Desktop.html` — product page (desktop layout)
- `crimson/Promunch PDP v7.html` — product page (mobile layout)
- `crimson/Promunch PDP Indori Chatka.html`, `… Himalayan Rock Salt.html` — flavor variants
- `crimson/home-v2.css` / `home-v2.js` — homepage styles + scroll-hero, bento, game logic
- `crimson/home-mobile.css` / `home-mobile.js` — mobile homepage
- `assets/` — all images

The crimson-and-white palette and solid nav are baked into each page (see the `#pm-baked` style block in each file).
