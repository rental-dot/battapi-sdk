# BattAPI SDK

Run a battery data check, review missing fields and link a sample QR code to stock by GTIN and serial number. The Python and Node.js clients use the standard library. The API is a public sandbox for **fictional data only**. It does not take payments or submit records to the EU registry.

[Deutsche Anleitung](ANLEITUNG.md) · [Try the demo](https://battapi.eu/en/pilot) · [OpenAPI](openapi.json) · [MIT license](LICENSE)

## Try a data check without an account

Download the repository and run either command from its root. Use Python 3.11+ or Node.js 22+.

```sh
python examples/validate.py
node examples/validate.mjs
```

Each example downloads the same fictional e-bike battery and posts it to `/v1/validate`. The output shows the category, the number of answered fields and the first gaps. The sample intentionally omits information. A completed check does not establish legal compliance. Neither example creates an account, publishes a passport or reads an API key.

## Create test links in a sandbox workspace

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

```sh
python marketplace.py examples/stock.csv examples/links.csv result.csv --test --platform shopify
```

The example files contain a reserved example.org URL. The script runs locally and adds a test warning to the output. It preserves leading zeros in the CSV, rejects missing matches and refuses to overwrite an existing output file. Import GTIN and serials as text. Use `--platform kaufland` for the alternative column format. Check column names against the current shop template before any use. Do not upload test files to a store.

## Integration files

| File | Purpose |
| --- | --- |
| [battapi.py](battapi.py) and [battapi.mjs](battapi.mjs) | Model, PDF extraction, batch, QR-Light, QR retrieval, dynamic update and supplier invitation |
| [OpenAPI](openapi.json) | Public sandbox contract. Set the server to `https://battapi.eu` when importing it |
| [Postman collection](BattAPI.postman_collection.json) | Ten sample requests. The first is anonymous. Other requests can write test data |
| [n8n](n8n.json) | Inactive manual workflow. Configure the model and a credential in n8n before testing |
| [Make, n8n and CSV notes](ANLEITUNG.md) | Configuration and retry examples in German |

## Lizenz und Einsatzbereich

Der eigene Code und die Beispiele dieses Repositorys stehen unter der [MIT-Lizenz](LICENSE). Die öffentliche Sandbox ist ausschließlich für erfundene Daten freigegeben. Der Quellcode des gehosteten Dienstes gehört nicht zum SDK. Produktnamen Dritter gehören den jeweiligen Rechteinhabern.

The MIT license covers the code and examples in this repository. It grants no access to hosted infrastructure or third-party accounts.
