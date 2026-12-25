# Wasteland Portfolio

This repository is the GitHub user site for `YashrajMohanty`, published at `https://yashrajmohanty.github.io/`. Keep the repository name `yashrajmohanty.github.io` so GitHub Pages serves it at the root domain. The site is a build-free React portfolio. Edit `portfolio.json` to change the displayed name, bio, tags, project cards, and resume PDF filename. Keep the PDF in the repository root.

## Preview locally

Serve the repository over HTTP so the browser can load the React modules and `portfolio.json`. Do not open `index.html` directly with `file://`; browsers block the JSON request in that mode.

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. React and React DOM are loaded from esm.sh; Barlow fonts are loaded from Google Fonts.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` stages the site and deploys it on pushes to `main` or `master`.

1. Push the repository to GitHub.
2. Open **Settings → Pages** for the repository.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Push to `main` or `master`, or run **Deploy static portfolio to GitHub Pages** from the Actions tab.

The workflow publishes `index.html`, `styles.css`, `script.js`, `portfolio.json`, the PDF named by `resumePdf`, and the four car images used by the page.
