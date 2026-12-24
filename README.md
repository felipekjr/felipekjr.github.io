# felipekjr.github.io

Personal site. Static HTML, no build step.

- `index.html` — home page. Left column: photo, bio, a small skills word cloud and the LinkedIn and Gmail icons (Gmail copies the e-mail address). Right column: apps, experience, education and articles. Portuguese is the text in the HTML; English lives in the `EN` object in `assets/home.js`.
- `apps.json` — the apps: name, launch year, icon, PT/EN text and links (each with its own icon; `"links": []` shows the card with no link). The app cards are drawn from it, so adding an app means adding an entry here and its icon in `assets/apps/`. Keep each description short enough for two lines in the card (about 60 characters). `index.html` carries a copy of this file in `#apps-data`, used only when it can't be fetched (page opened straight from disk); `apps.json` always wins.
- `agents.md`, `agents.en.md` — the site written for AIs, as one Markdown file per language. The mode switch next to the photo (or `?view=agent`) shows it in place of the home page. They are written by hand: when the texts of the home or of an initiative change, update both, and the date at the top. `llms.txt` is the index AIs look for.
- `assets/theme.js` — light/dark theme for every page: light is the default, whatever the system uses, and the choice made on the button is remembered. The colours of both themes are the tokens at the top of `assets/style.css`.
- `assets/cube.js` — the line-drawn magic cube. It turns slowly all the time it is on screen, faster under the pointer; with "reduce motion" on it stays still. `FACES` says which stickers are filled.
- `assets/favicon.svg`, `favicon.png`, `apple-touch-icon.png` — the magic cube icon.
- `assets/home.js` — texts, app cards, the AI mode and the copy e-mail button.
- `iniciativas/*.html` — one page per initiative, linked from the experience section. Each one tells the challenge, a simplified architecture drawing and three decisions. `pix-automatico` also explains the product, the four journeys and the project timeline; its regulatory facts come only from public Central Bank documents.
- `artigos/*.html` — articles, on the same layout as the initiatives. `flutter-flavors.html` was first published on Medium in March 2022; its images are in `assets/artigos/flutter-flavors/`. The "(Sem AI)" / "(No AI)" label on the home (`art.note`) covers every article listed there: keep it only while they are written without AI.
- `assets/style.css` — styles shared by every page. It also holds the fade-in that opens each page (`fade-in`), which is off with "reduce motion". `assets/detail.js` — PT/EN toggle for the initiative pages.
- `assets/fonts/geist.woff2` — Geist (Open Font License), served by the site itself.

## Preview locally

    python3 -m http.server 8000   # then open http://localhost:8000

## Images

WebP, at most three times the size they are shown at: photo 240 px, app icons 128 px.

## Deploy to GitHub Pages

Full addresses live in `agents.md`, `agents.en.md`, `llms.txt` and in `og:url` (`index.html`): change them if the domain changes.

Replace the contents of the `felipekjr.github.io` repo with this folder and push to the default branch.
