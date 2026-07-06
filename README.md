# Portfolio (React)

## Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Vite dev server |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm run sync-images` | Download raster assets from production into `public/images` (see below) |
| `npm run build:gh-pages` | Production build with base `/PortfolioBulichbka/` for GitHub Project Pages |

## Deploy (GitHub Pages)

1. **Base URL**
   - **Project site** (`https://<user>.github.io/<repo>/`): run `npm run build:gh-pages` so assets and `import.meta.env.BASE_URL` match the repo path (here: `/PortfolioBulichbka/`). If your repo name differs, run  
     `npm run build -- --base=/<repo>/` instead.
   - **Root site** (user pages `username.github.io` or custom domain at `/`): use `npm run build` (default base `/` in `vite.config.ts`).

2. **Build output**  
   Upload the contents of `dist/` to the hosting branch (often `gh-pages`) or use [GitHub Actions `actions/upload-pages-artifact`](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

3. **SPA routing**  
   `public/404.html` is copied into `dist` by Vite. GitHub Pages serves it for unknown URLs; it redirects the browser to `index.html` with the path preserved in the query string. The snippet in `index.html` restores the real path so React Router can render the correct page (including `NotFoundPage` for unknown client routes).

4. **`404.html` and repo name**  
   The redirect script uses `pathSegmentsToKeep = 1` for a project URL like `/PortfolioBulichbka/...`. For a site at the domain root, set `pathSegmentsToKeep` to `0` in `public/404.html` before building.

## Case study images (`public/images`)

Raster files used in `caseStudies.json` (PNG/JPG/WebP) are **not** committed by default. The folder may contain only shared SVG icons until you sync.

**To fill or refresh assets**, from this directory run:

```bash
npm run sync-images
```

Equivalent: `node scripts/sync-images.mjs`  
Source URLs: `https://anastasiakobeleva.com/images/<filename>` (list is in `scripts/sync-images.mjs`).

---

## Task 6 — T-bank benchmarking (parity with Webflow source)

The exported case page  
`kobelevaanastasia.webflow (2)/t-bank-call-center-operator-interface/index.html`  
does **not** include a separate benchmarking or UX-assessment block. In-page navigation covers: О проекте, Задача, Юзер стори, Гипотезы, Персона, Решение, Результат.

Other cases (e.g. Fintrack, Freshmart, Мой О!) include benchmarking in both Webflow and React; T-bank does not in source, so **`TBankPage` correctly omits a benchmarking section** and `caseStudies.json` needs no `benchmarking` field for `t-bank`. **Task 6 is complete** for T-bank under content-parity rules.

### Snapshot: `public/images` (SVG-only checkout)

After a fresh clone you may see only:

- `1.svg`, `e3283f8b-eeb6-4471-9ea7-965ff52435f1.svg`, `Frame-960.svg`
- `icon-back.svg`, `Icon-arrow-top.svg`, `icon-download.svg`
- `LinkedIn.svg`, `logo.svg`, `message-text.svg`, `Sms.svg`, `Telegram.svg`

Run `npm run sync-images` to pull PNG/JPG/WebP referenced by case studies and the home page.
