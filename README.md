# makefun-stats-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nocteaquilaeking/makefun-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nocteaquilaeking/makefun-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Statlas** — an atlas of national statistics that lines twelve countries up on identical yardsticks, so the differences mean something. Not a single-country dashboard: **12 countries** (Indonesia, Vietnam, India, Japan, Germany, France, the United Kingdom, the United States, Brazil, Nigeria, Australia, Singapore) × **5 long-run indicators** (population, GDP, GDP per person, life expectancy, internet users) with history from **2000 to 2023**, every figure carrying its source and year — World Bank World Development Indicators and UN estimates, rounded for comparison and defined on a full Sources & method page.

What's inside:

- **A profile per country** — a twelve-figure at-a-glance panel (capital, land area, density, median age, urban share, fertility, infant mortality, literacy, health spending, CO₂ per person, unemployment), two trend charts, and ranked bars showing where the country stands against the other eleven on wealth, lifespan and connectivity.
- **A comparison studio that actually works** — pick any of the five indicators, tap up to four countries, switch the time range (2000–2023 / 2010–2023 / 2015–2023); the multi-line chart and its data table re-draw together, ranked, with change over the range.
- **A sortable data table** — every headline figure for all twelve countries; click any column to sort, click again to reverse.
- **A printed-atlas identity** — cream paper, ink navy, signal orange, hairline rules, tabular numerals, and a phone layout that stays readable at 390 px (the cover screenshot is the phone view).
- **Fast and self-contained** — the whole app is 7 files, 59 KB raw / 19 KB gzip on first load, no network calls, works fully offline.

## Run it

```
node serve.ts
```

then open http://localhost:8080 — or serve `app/` with any static file server. Routes: `#/` the country index, `#/country/JPN` (any of the twelve codes) a profile, `#/compare` the comparison studio, `#/data` the table, `#/method` sources & method.

To assemble the hand-in exactly as the grader runs it:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

which copies `app/` and `screenshots/` into `out/`, writes `out/dossier.json` with the vendored make.fun library, and verifies the assembled entry against the competition's size caps.

<sub>Entered on [make.fun](https://make.fun/?ref=bncbbbfe&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
