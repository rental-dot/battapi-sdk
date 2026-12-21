# BattAPI | Kaufland CSV check

[Deutsch](ANLEITUNG.md) · [Test the API with sample batteries](https://battapi.eu/en/battery-passport/api) · [API reference](https://battapi.eu/en/docs)

One listing may cover thousands of batteries. A passport URL tied to one serial number should never silently become the link for every unit on that listing.

This tool joins a Kaufland product file to warehouse serials and a standard BattAPI export. It keeps the original files unchanged and outputs an **internal review list**, ordered like the stock file. No account, packages, website access or credentials are required.

## Try it in a minute

1. Save `BattAPI-Kaufland-CSV.html` to your device and open it in a current desktop browser. There is no installer. Press **EN** to switch languages.
2. Select a bin to see the matching sample label. Click **Check three samples**. Bin **B-17** points to **VL-DEMO-003**, the fourth record counting the header, even though it is the first stock row.
3. Save the review CSV. To simulate a correction, open the examples in a text editor, change one serial only in `examples/stock.csv` in a working copy, and repeat the check with the three files. The error indicates the source and record number. No partial review is offered.

The standalone page embeds all necessary code, typefaces and sample data. The optional API link opens BattAPI in a new tab. Scanning a sample QR opens its public example. No file contents or results are sent by the tool. A saved CSV remains on your device.

## File contract

Three UTF-8 CSV files, semicolon delimiter. The header counts as record 1. Quote fields containing a semicolon, line break or quote. Double literal quotes inside quoted fields. Import codes as **text** in your spreadsheet so leading zeros survive.

| Input | Required keys | Behaviour |
| --- | --- | --- |
| [Product data](examples/kaufland.csv) | `ean` | `locale` such as `de-DE` is optional with one row per EAN. Repeated attributes like `picture` remain untouched. |
| [Stock](examples/stock.csv) | `gtin`, `serial` | Optional `bin` or `sku`. Add matching `locale` where multiple locales exist for an EAN. Each physical unit appears once. |
| [BattAPI](examples/export-test.csv) | `gtin`, `serial`, `environment`, `battery_passport_url`, `battery_info_url` | Select a single workspace and environment. Fill exactly one URL field per row. Optional non-empty `uid` values must be unique. |

Passports use a case-sensitive serial and the passport URL. A model-level QR Light entry leaves both corresponding serial cells blank, has one row per GTIN and uses only the information URL. A single GTIN must use one type. The tool checks GTIN-8/12/13/14 check digits, left-pads to 14 digits, verifies the expected BattAPI URL structure and compares its embedded identifiers. It never follows a link. An unused product row or a spare export link is counted separately. Missing or ambiguous matches stop the entire review. The in-browser preview shows up to 20 results. The review CSV contains all matched rows.

Per input file the limits are 8 MiB, 50,000 data records, 400 columns and 1,500,000 cells. Split larger lists by GTIN, keeping related records together. Formula-like cells are prefixed with an apostrophe in the output. Use a text importer and do not enable spreadsheet macros or formulas.

## Command line

Node.js 22+ for the JavaScript entry point. No package installation.

```sh
node cli.mjs examples/kaufland.csv examples/stock.csv examples/export-test.csv --dry-run --en
node cli.mjs examples/kaufland.csv examples/stock.csv examples/export-test.csv --out review.csv --en
node checks.mjs
```

A dry run prints aggregate counts only. The output path must be a **new** CSV file. Test links are the default. Add `--live` solely for local inspection of a separate live export. This switch cannot submit, buy, activate or publish anything. Exit status 2 means the check failed. The optional TypeScript entry point `marketplace-csv-export.ts` works with Node 22.18+ or 24+. To rebuild the offline HTML after changes, use `python build.py` with Python 3.10+ and the supplied assets.

## What this check means

The output is **not a Kaufland import file**. No seller feed, offer or product is changed. The offer field `battery_participation` is a separate matter. This tool cannot verify a legal obligation, uniqueness outside the supplied files, actual link availability, registered status or data quality beyond the specified consistency checks. It is an independent utility from BattAPI by YourFavoriteBed GmbH, with no endorsement from Kaufland.

See the [official product data file format](https://sellerapi.kaufland.com/?page=product-data-files) and [Kaufland's battery guidance](https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/epr-richtlinien/eu-batterieverordnung/).

For automated imports, test the [free API sample](https://battapi.eu/en/battery-passport/api) or the [SDK](https://github.com/rental-dot/battapi-sdk). Use fictional data in the public pilot. Commercial pricing is a preview.

The utility is [MIT licensed](LICENSE). Instrument Sans and IBM Plex Mono use the SIL Open Font License included in `assets`. Brand and trademark rights remain with their holders.
