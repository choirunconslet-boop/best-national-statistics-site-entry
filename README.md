# StatNusa — Portal Statistik Indonesia

A working national statistics site for Indonesia, built as plain static files
under `app/` with no build step and no network request: every script,
stylesheet, font, image and figure it loads is a file under `app/`.

Open `app/index.html` in a desktop browser or on a phone (or serve `app/` with
any static server, e.g. `node serve.ts` then http://localhost:8080).

## What is inside

- **Beranda** — headline indicators (population, GDP, growth, inflation,
  unemployment, poverty) with a switchable trend chart (GDP / inflation /
  unemployment), the most populous provinces, and the latest releases.
- **Penduduk** — population trend, age structure, population by island, and a
  working unit toggle (millions / thousands).
- **Ekonomi** — GDP by sector, GDP / inflation / unemployment trends, and a
  foreign-trade table (exports, imports, balance 2020–2024).
- **Provinsi** — all 38 provinces, filterable by island group, with a top-10
  chart and a density table.
- **Penjelajah Data** — a searchable, filterable, sortable table of all 38
  provinces; click a row for a detail panel.

All figures are real public figures from Badan Pusat Statistik (BPS) and Bank
Indonesia publications, rounded and labelled with their year and source under
every chart and table. Charts are drawn by the site's own SVG code
(`app/charts.js`); there is no external library.

## Controls that work

- Hash-routed navigation (Beranda, Penduduk, Ekonomi, Provinsi, Penjelajah Data)
- Light/dark theme toggle
- Metric switcher on the home trend chart
- Population unit toggle (juta / ribu jiwa)
- Island filter on the Provinces page
- Search, island filter, column sorting, row detail and reset in the Data Explorer

## Files

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — all styling, including the phone layout and dark theme
- `app/main.js` — hash router, theme toggle, and all control wiring
- `app/views.js` — one render function per page
- `app/charts.js` — the site's own SVG chart builders (bar, horizontal bar, line, donut)
- `app/data.js` — the figures, each with its source and year
- `app/favicon.svg` — site icon
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes
  `/output/dossier.json` with the vendored make.fun library
- `vendor/makefun-frontend.ts` — the kit's library, unchanged
- `screenshots/` — real renders of the site in headless Chrome (desktop
  overview, economy, data explorer, and a phone-size overview)

## License

MIT — see `LICENSE`.
