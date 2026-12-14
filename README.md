# Cost of living compare

A web page that converts a salary in one US place into the salary that buys the same lifestyle in another, for any zip code, city or metro area.

- `site/` is the page: `index.html`, `app.js` and the data files in `site/data/`.
- `pipeline/build_data.py` downloads public data (HUD rents, Zillow rents and home values, Census property taxes and population, BEA price levels, DOL childcare prices, GeoNames zip list) and writes `site/data/zips.json`, `metros.json` and `meta.json`.
- `site/data/states.json` is hand-maintained (gas, electricity, sales tax, home insurance by state). Update it a few times a year.
- `.github/workflows/data.yml` reruns the pipeline on the 3rd of every month and commits fresh data. Run it any time from the Actions tab with "Run workflow".

Taxes (federal, state, local, 2026 rules) live in `site/app.js`; update the brackets each January.
