# Repository Guidelines

## Project Structure

This repository is the build-free React user site `yashrajmohanty.github.io`, served at the domain root through GitHub Pages.

- `index.html` contains the semantic page structure and module entry point.
- `script.js` loads `portfolio.json`, renders the React bio, tags, and project cards, and handles scrolling controls and sticky navigation.
- `portfolio.json` is the editable source for the name, bio copy, project details, and resume PDF filename. Keep each project’s `name`, `type`, `description`, and `link` fields as strings.
- The resume PDF named by `resumePdf` in `portfolio.json` is opened by the resume panel and staged automatically by the Pages workflow.
- `portfolio.json` also contains the `tags` string array shown in the bio dossier. Keep all editable page copy in this file and validate it as JSON after changes.
- `styles.css` contains the page theme, responsive layout, and reduced-motion rules.
- `Reference pics/` holds the supplied art; car images are used as subdued section backdrops, while project cards use CSS insignias.

## Run Locally

Serve the repository root over HTTP; browser module imports do not run reliably from `file://`:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. Google Fonts supplies Barlow and Barlow Condensed; system fallbacks are defined. No package manager, build, lint, or test command is configured.

## GitHub Pages

`.github/workflows/pages.yml` deploys the static site on pushes to `main` or `master`. Enable **Settings → Pages → Build and deployment → GitHub Actions** once in the GitHub repository. The workflow stages only the page files and car images; it does not publish this guide or the reference screenshots.

The workflow stages `index.html`, `script.js`, `styles.css`, `portfolio.json`, the PDF named by `resumePdf`, and the four car backdrops. It does not publish `AGENTS.md` or unused reference images.

The canonical site URL is `https://yashrajmohanty.github.io/`. Keep the repository name exactly `yashrajmohanty.github.io`; the existing Pages workflow deploys to the root domain without a project-path setting.

## Style and Naming

Use semantic HTML and keep editable content in `portfolio.json`, not duplicated in `script.js`. Use two spaces for indentation, PascalCase for React components, camelCase for JavaScript variables, and lowercase kebab-case for CSS classes. Keep behavior focused and responsive rules near the stylesheet’s end. Preserve keyboard access, descriptive labels, and `prefers-reduced-motion` support.

## Manual Checks

After visual changes, serve the page over HTTP and inspect desktop and mobile widths. Check JSON content loading, sticky header compaction, anchor links, project cards and scrollbar (including pointer and keyboard use), project links, and the resume button opening the configured PDF. Check the browser console for JavaScript errors. No automated test framework is configured.

## Commits and Pull Requests

Use concise imperative commit subjects, for example `Refine the dossier layout`. Pull requests should summarize visible changes, list manual checks, link related issues when applicable, and include screenshots for visual changes.
