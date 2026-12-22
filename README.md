# BattAPI · EU Battery Passport API

A warehouse receives three e-bike batteries. All three have GTIN `04012345678901`. Which QR label goes on the battery in bin **B-08**?

[Try in your browser](https://battapi.eu/en/battery-passport/api) · [Open in Postman](https://www.postman.com/rental-c5983bbb-6718767/battapi-eu-battery-passport-api/overview) · [API reference](https://battapi.eu/en/docs) · [Deutsch](ANLEITUNG.md)

## Pick your first test

| You have | Try first | What to look for |
| --- | --- | --- |
| A supplier PDF or a photo | [Check a file in your browser](https://app.battapi.eu/dateicheck?lang=en&src=sdk) | Inspect source values and gaps before exporting anything. |
| A product catalogue | [Xentral, PlentyONE or Akeneo](integrations/ERP.md) | Match six units in stock to three product records, offline. |
| Kaufland offers and a BattAPI plan | [Write `dpp_link` to your own offers](kaufland_dpp.py) | See every change first, then add `--write`. Prices and stock are never sent. |
| A marketplace export | [Kaufland CSV tool](tools/kaufland/README.md) | Keep a listing from inheriting one customer's serial link. |
| A store or a workflow | [Shopify, Shopware, WooCommerce, JTL, n8n and Make](integrations/README.md) | Inspect field mappings and run fictional examples. |
| An HTTP client | [Import the small OpenAPI file](discovery/battery-passport.openapi.json) or [run seven Postman checks](discovery/battery-passport.postman_collection.json) | Compare a 0.54 kWh e-bike pack with two stationary industrial batteries. |
| A Node.js service | [Local version 5 checklist, schema and types](packages/check/README.md) | Review a Chinese, German or English example with no network access. |

**Try the local examples** with Node.js 22.12 or newer in a copy of this repository. No build or API key is required.

```sh
node integrations/review.mjs xentral
node packages/check/cli.mjs --cn
```

The stock example routes four batteries to individual records and two to one shared model page. It creates a review list only. The version 5 working reference carries the date 23 December 2026. [Check its status and limitations](packages/check/NOTICE.md) before relying on any field list.

**Planning a rollout?** [Estimate the monthly price](https://battapi.eu/preise?lang=en) from the number of models and individual passports per 12-month term. API calls and scans have no separate unit price. [Try a free pilot](https://battapi.eu/en/pilot) or [discuss an integration](https://battapi.eu/en/meeting) if your workflow needs another mapping. The sandbox is for fictional data only.

## Match three serial numbers without a key

[Download the repository](https://github.com/rental-dot/battapi-sdk/archive/refs/heads/main.zip), extract it, then use **one** of these commands from its root. Python 3.11+ and Node.js 22+ use only their standard libraries.

```sh
python examples/serials.py
```

```sh
node examples/serials.mjs
```

Each example downloads a public CSV and matches it to a deliberately shuffled stock list by **GTIN and serial number**. It checks the three links as JSON before printing the result. Add a new filename such as `sample.csv` to save a copy. Existing files are left untouched.

| Bin | Serial | Expected scan |
| --- | --- | --- |
| B-17 | VL-DEMO-003 | [Open unit 003](https://battapi.eu/demo/en/bike/01/04012345678901/21/VL-DEMO-003) |
| A-03 | VL-DEMO-001 | [Open unit 001](https://battapi.eu/demo/en/bike/01/04012345678901/21/VL-DEMO-001) |
| B-08 | VL-DEMO-002 | **[Open unit 002](https://battapi.eu/demo/en/bike/01/04012345678901/21/VL-DEMO-002)** |

**Want to see the failure case?** Run requests 02 and 03 in [Postman](https://www.postman.com/rental-c5983bbb-6718767/battapi-eu-battery-passport-api/collection/60976437-69bebcdf-6a0a-4b47-8ccd-2a73d6528dde). Both return HTTP 200. Only 03 reports a missing manufacturer. Check `check.missing` and `errors` before using a result.

- **Postman** · Import [the keyless collection](BattAPI-Quickstart.postman_collection.json) with no environment. Seven requests include 24 checks and saved examples.
- **n8n** · Import [the manual workflow](n8n-quickstart.json) and select **Execute workflow**. Inspect the three matched items and download the last node's binary CSV. One public GET, no credentials. Requires the built-in Code node.
- **ERP and shop integrations** · [Compare the two link types](QUICKSTART.md). Preserve the leading zero. A product-level attribute cannot distinguish three different units.

[Plan a free integration pilot](https://battapi.eu/en/battery-passport/api#start-partner) with a fictional data set. The hosted sandbox has no paid checkout or EU registry submission. Never enter real customer information, production identifiers or private documents.

## Try a data check without an account

To check the model before looking at serial numbers, run one of these examples.

```sh
python examples/validate.py
node examples/validate.mjs
```

Each example downloads the same fictional e-bike battery and posts it to `/v1/validate`. The output shows the category, the number of answered fields and the first gaps. The sample intentionally omits information. A completed check does not establish legal compliance. Neither example creates an account, publishes a passport or reads an API key.

## Optional write operations in a separate sandbox workspace

1. Open [BattAPI](https://battapi.eu) and create a write key in your own test workspace under **API & Zugänge**.
2. Set `BATTAPI_ORIGIN` to `https://battapi.eu` and supply `BATTAPI_KEY` through your local secret manager. Keep the key out of source control, workflow exports and logs. A key belongs only to its issuing server.
3. Review the model and serials first. With `confirm_public` the public fields of each trial passport become visible to anyone with its link. Use made-up data throughout.

```python
from battapi import BattAPI

api = BattAPI()
model = api.model({"model": "Test 720", "category": "LMT", "gtin": "04012345678901"})
batch = api.batch(model["id"], ["A001", "A002"], "example-001", confirm_public=True)
print(batch["preview"][0]["url"])
with open("links.csv", "xb") as file:
    file.write(api.call(batch["csv"]))
```

```js
import { BattAPI } from "./battapi.mjs";
import { writeFile } from "node:fs/promises";

const api = new BattAPI();
const model = await api.model({ model: "Demo 480", category: "LMT", gtin: "04012345678918" });
const batch = await api.batch(model.id, ["B001", "B002"], "example-002", { confirm_public: true });
console.log(batch.preview[0].url);
await writeFile("links-node.csv", await api.call(batch.csv), { flag: "wx" });
```

Keep the model ID, serials and idempotency key together. To retry a batch, reuse that ID and the original request body and key. Creating another model is a separate operation. Use a fresh key for a new series. The CSV contains the full batch, while `preview` contains up to 30 entries.

## Map inventory without sending it to a marketplace

For an offline test with the same three batteries, use the included snapshots. The command keeps bin order and writes a new file. A missing match, a duplicate unit in stock or an ambiguous export stops the run.

```sh
python marketplace.py examples/bins.csv examples/export-test.csv matched.csv --test --platform inventory
```

For a separate, single-record format example, run the following.

```sh
python marketplace.py examples/stock.csv examples/links.csv result.csv --test --platform shopify
```

The example files contain a reserved example.org URL. The script runs locally and adds a test warning to the output. It preserves leading zeros in the CSV, rejects missing matches and refuses to overwrite an existing output file. Import GTIN and serials as text. Use `--platform kaufland` for the alternative column format. Check column names against the current shop template before any use. Do not upload test files to a store.

## Integration files

| File | Purpose |
| --- | --- |
| [battapi.py](battapi.py) and [battapi.mjs](battapi.mjs) | Model, PDF extraction, batch, QR-Light, QR retrieval, dynamic update and supplier invitation |
| [OpenAPI](openapi.json) | Public sandbox contract. Set the server to `https://battapi.eu` when importing it |
| [Postman with write examples](BattAPI.postman_collection.json) | Ten sample requests. The first is anonymous. Other requests can write test data |
| [n8n with a write key](n8n.json) | Inactive manual workflow. Configure the model and a credential in n8n before testing |
| [Make, n8n and CSV notes](ANLEITUNG.md) | Configuration and retry examples in German |

## License and scope

Der eigene Code und die Beispiele dieses Repositorys stehen unter der [MIT-Lizenz](LICENSE). Die öffentliche Sandbox ist ausschließlich für erfundene Daten freigegeben. Der Quellcode des gehosteten Dienstes gehört nicht zum SDK. Produktnamen Dritter gehören den jeweiligen Rechteinhabern.

The MIT license covers original code and synthetic examples. [EU material and sources](packages/check/NOTICE.md) and [bundled fonts](tools/kaufland/README.md) retain their own licences. Hosted infrastructure, trademarks and third-party accounts are outside the licence. These adapters are independent examples. No vendor affiliation is implied.
