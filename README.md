# felipekjr.github.io

Personal site. Static HTML, no build step.

- `index.html` — home page. Left column: photo, bio, a small skills word cloud and the LinkedIn and Gmail icons (Gmail copies the e-mail address). Right column: apps, experience, education and articles. Portuguese is the text in the HTML; English lives in the `EN` object in `assets/home.js`.
- `apps.json` — the apps: name, launch year, icon, PT/EN text and links (each with its own icon; `"links": []` shows the card with no link). The app cards are drawn from it, so adding an app means adding an entry here and its icon in `assets/apps/`. Keep each description short enough for two lines in the card (about 60 characters). `index.html` carries a copy of this file in `#apps-data`, used only when it can't be fetched (page opened straight from disk); `apps.json` always wins.
- `assets/theme.js` — light/dark theme for every page: light is the default, whatever the system uses, and the choice made on the button is remembered. The colours of both themes are the tokens at the top of `assets/style.css`.
- `assets/cube.js` — the line-drawn magic cube. It turns slowly all the time it is on screen, faster under the pointer; with "reduce motion" on it stays still. `FACES` says which stickers are filled.
- `assets/favicon.svg`, `favicon.png`, `apple-touch-icon.png` — the magic cube icon.
- `assets/home.js` — texts, app cards and the copy e-mail button.
- `iniciativas/*.html` — one page per initiative, linked from the experience section. Each one tells the challenge, a simplified architecture drawing and three decisions. `pix-automatico` also explains the product, the four journeys and the project timeline; its regulatory facts come only from public Central Bank documents.
- `artigos/*.html` — articles, on the same layout as the initiatives. `flutter-flavors.html` was first published on Medium in March 2022; its images are in `assets/artigos/flutter-flavors/`. The "(Sem AI)" / "(No AI)" label on the home (`art.note`) covers every article listed there: keep it only while they are written without AI.
- `assets/style.css` — styles shared by every page. `assets/detail.js` — PT/EN toggle for the initiative pages.
- `assets/fonts/geist.woff2` — Geist (Open Font License), served by the site itself.

## Preview locally

    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy to GitHub Pages

Replace the contents of the `felipekjr.github.io` repo with this folder and push to the default branch.
