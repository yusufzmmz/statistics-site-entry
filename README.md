# statistics-site-entry

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yusufzmmz/statistics-site-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yusufzmmz/statistics-site-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**NusaData — Indonesia in Numbers.** A national statistics site for the Republic of Indonesia, built as plain static files that work fully offline. Seven sections, each reached from the top navigation: an **Overview** with the six headline indicators (population 284.44 million at mid-2025, GDP, growth, inflation, unemployment, poverty — each with its source and period); **People** (demography from the 2025 Intercensal Survey, the ten largest provinces, human development and poverty trends); **Economy** (GDP and sector shares, monthly inflation through 2025, trade, and an honest read of the jobs numbers); **Provinces** (all 34 provinces of the 2020 Population Census — searchable, sortable by population, area or density, with a two-province comparison and a page per province); **Prices** (seven years of inflation, a pay calculator that measures any monthly pay against the poverty line, the average wage and the provincial minimum wage, and the 2025 minimum-wage table); **World** (GDP per person against Indonesia's ASEAN neighbours, and ten years of change — 2015 against 2025 — in one table); and **Sources**, naming the BPS or World Bank release behind every figure. All charts are drawn in the site's own code (inline SVG, no libraries), and every number lives in one data file with its source attached.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8123 in a browser (any static server pointed at `app/` works just as well — there is no build step). The hand-in program that produces the entry's `/output` and `dossier.json` is `MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bnx8bqjv&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
