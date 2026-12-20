# BattAPI · One SKU, three QR labels

[Try the sample online](https://battapi.eu/en/battery-passport/api) · [Postman](https://www.postman.com/rental-c5983bbb-6718767/battapi-eu-battery-passport-api/overview) · [API docs](https://battapi.eu/en/docs) · [Pilot for integration teams](https://battapi.eu/en/battery-passport/api#start-partner)

This sample reads already published test links. It never writes to a tenant, registers a battery or uploads to a marketplace. Keep all data fictional. Do not put these labels on real batteries.

## Run one example

| Tool | Start | Inspect |
| --- | --- | --- |
| Browser | [Open the sample CSV](https://battapi.eu/demo/en/bike/links.csv) | [Print test labels](https://battapi.eu/demo/en/bike/etiketten.pdf) |
| Python 3.11+ | `python examples/serials.py` | Three rows, B-08 ends in 002 |
| Node.js 22+ | `node examples/serials.mjs` | Same output as Python |
| Postman | Import `BattAPI-Quickstart.postman_collection.json` | Run with no environment. All 24 checks should pass |
| n8n | Import `n8n-quickstart.json` and run manually | Inspect the three items and the binary CSV output |

Keep the integration scripts unchanged for this trial. You can append a new output filename to either command. Existing files are protected. The scripts fetch the English QR targets and verify all three scans. The n8n sample checks the CSV rows locally without requesting the scan pages.

## Offline test

The included snapshots reproduce the join without network access.

```sh
python marketplace.py examples/bins.csv examples/export-test.csv matched.csv --test --platform inventory
```

Open `matched.csv` as UTF-8. B-08 must have a single link ending in `VL-DEMO-002` and the warning `NICHT HOCHLADEN`. Delete one line from a copy of the input export to see how a missing link stops the run.

## Decide where to store the link

| Source | Match on | Store on | Output field |
| --- | --- | --- | --- |
| [E-bike batteries](https://battapi.eu/demo/en/bike/links.csv) | GTIN + serial | Unit or serial record | `battery_passport_url` |
| [Portable battery example](https://battapi.eu/demo/en/light/links.csv) | GTIN | Model record | `battery_info_url` |

Keep identifiers as text. Read UTF-8 with optional BOM and a semicolon delimiter. The example uses fixed URLs and three known serials. Treat duplicates, extra rows or missing matches as data review cases. Every result here is `TEST`. A shop field shared by a product cannot identify a specific unit. Verify the destination's current schema separately. These CSV files are designed for mapping and do not implement a marketplace submission.

## Deutsch · Ein Artikel, drei Etiketten

[Im Browser testen](https://battapi.eu/batteriepass/api) · [API-Dokumentation](https://battapi.eu/docs) · [Integrationspilot planen](https://battapi.eu/batteriepass/api#start-partner)

Im entpackten Verzeichnis `python examples/serials.py` oder `node examples/serials.mjs` starten. Ein neuer Dateiname am Ende speichert das Ergebnis. Im Lager stehen die Akkus in der Reihenfolge **003, 001, 002**. Die Quelle liefert **001, 002, 003**. Das Etikett für Lagerplatz **B-08** muss [VL-DEMO-002](https://battapi.eu/demo/de/bike/01/04012345678901/21/VL-DEMO-002) öffnen.

Alternativ die Datei `BattAPI-Quickstart.postman_collection.json` in Postman importieren und ohne Umgebung ausführen. Für n8n die Datei `n8n-quickstart.json` importieren, manuell ausführen und die CSV beim letzten Knoten herunterladen. Der Code-Knoten prüft die drei Zuordnungen lokal. Eine Aktivierung ist unnötig.

1. [Muster-CSV](https://battapi.eu/demo/de/bike/links.csv) als UTF-8 mit Semikolon einlesen. GTIN und Seriennummer als Text behandeln.
2. Serienbezogene Links am einzelnen Akku ablegen. [Modellinformationen](https://battapi.eu/demo/de/light/links.csv) bleiben in einer eigenen Spalte am Artikel.
3. Bei doppelten, unbekannten oder fehlenden Seriennummern stoppen. Das [Muster-PDF](https://battapi.eu/demo/de/bike/etiketten.pdf) ist ausschließlich für einen Testdruck bestimmt.

Für den Offline-Test den Befehl im Abschnitt „Offline test“ nutzen. Die Beispieldatei enthält die Warnung „NICHT HOCHLADEN“. Die Beispiele dienen dem technischen Abgleich. Keine echten Produktdaten, keine Marktplatzübertragung und keine EU-Registrierung. Vor einer Integration das aktuelle Zielformat prüfen.

BattAPI · YourFavoriteBed GmbH · [MIT](LICENSE)
