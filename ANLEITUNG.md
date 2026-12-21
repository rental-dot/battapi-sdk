# BattAPI · Batteriepass-API für ERP und Shop

Drei E-Bike-Akkus haben dieselbe GTIN. Welche Seriennummer gehört zu Lagerplatz **B-08**? Die Zuordnung läuft mit frei zugänglichen Mustern. Für den ersten Test ist kein API-Schlüssel nötig.

[Im Browser ausprobieren](https://battapi.eu/batteriepass/api) · [In Postman öffnen](https://www.postman.com/rental-c5983bbb-6718767/battapi-eu-battery-passport-api/overview) · [API-Dokumentation](https://battapi.eu/docs) · [English](README.md)

## Was möchten Sie prüfen?

| Ausgangspunkt | Einstieg | Ergebnis |
| --- | --- | --- |
| Lieferanten-PDF oder Foto | [Dateicheck im Browser](https://app.battapi.eu/dateicheck?lang=de&src=sdk) | Fundstellen und fehlende Angaben prüfen |
| Warenwirtschaft oder PIM | [Xentral, PlentyONE und Akeneo](integrations/ERP.md) | Sechs Akkus drei Artikeln zuordnen |
| Marktplatzangebot | [Kaufland-CSV](tools/kaufland/ANLEITUNG.md) | Serienlink und gemeinsame Modellseite auseinanderhalten |
| Shop oder Workflow | [Shopify, Shopware, WooCommerce, JTL, n8n und Make](integrations/README.md) | Feldzuordnung mit Testdaten ausführen |
| HTTP-Client | [OpenAPI](discovery/battery-passport.openapi.json) oder [Postman](discovery/battery-passport.postman_collection.json) | Sieben schlüssellose Testanfragen ausprobieren |
| Eigene Anwendung | [V5-Prüfung mit TypeScript und JSON Schema](packages/check/ANLEITUNG.md) | Deutsche, englische oder chinesische Stammdaten lokal prüfen |

Nach dem Entpacken im Stammordner mit Node.js ab 22.12 ausführen. Für diese beiden Beispiele genügt der Download.

```sh
node integrations/review.mjs xentral
node packages/check/cli.mjs --cn
```

Im Lagerbeispiel führen vier Akkus zu Einzelpässen. Zwei weitere teilen sich eine Modellseite. Das Ergebnis dient der Prüfung. Die zugrunde gelegte Arbeitsfassung V5 ist auf den 23. Dezember 2026 datiert. Bitte den [Stand und die Einschränkungen](packages/check/NOTICE.md) berücksichtigen.

Die [Monatsrate](https://battapi.eu/preise) richtet sich nach Modellen und Einzelpässen pro Vertragsjahr. Scans und API-Aufrufe kosten nichts extra. [Kostenloser Pilot mit Mustern](https://battapi.eu/pilot) · [Termin für eine konkrete Anbindung](https://battapi.eu/termin).

## Vom Wareneingang zum passenden QR-Code

Das [Paket laden](https://github.com/rental-dot/battapi-sdk/archive/refs/heads/main.zip) und entpacken. Im entpackten Ordner **einen** der folgenden Befehle mit Python ab 3.11 oder Node.js ab 22 starten.

```sh
python examples/serials.py
```

```sh
node examples/serials.mjs
```

Die Beispiele lesen die Test-CSV, verbinden die Datensätze über GTIN und Seriennummer und prüfen alle drei Links als JSON. Optional einen neuen Dateinamen wie `test.csv` anhängen. Eine vorhandene Datei bleibt unberührt.

| Lagerplatz | Seriennummer | Passansicht |
| --- | --- | --- |
| B-17 | VL-DEMO-003 | [Akku 003](https://battapi.eu/demo/de/bike/01/04012345678901/21/VL-DEMO-003) |
| A-03 | VL-DEMO-001 | [Akku 001](https://battapi.eu/demo/de/bike/01/04012345678901/21/VL-DEMO-001) |
| B-08 | VL-DEMO-002 | **[Akku 002](https://battapi.eu/demo/de/bike/01/04012345678901/21/VL-DEMO-002)** |

- **Postman** · [Schnellstart](BattAPI-Quickstart.postman_collection.json) importieren und ohne Umgebung starten. Die sieben Anfragen enthalten 24 Prüfungen. Bei 03 fehlt der Hersteller, obwohl der HTTP-Status wie bei 02 erfolgreich ist.
- **n8n** · [Manuelle Vorlage](n8n-quickstart.json) importieren und **Execute workflow** wählen. Im dritten Schritt die drei Zuordnungen prüfen. Am Ende die CSV unter „Binary“ laden. Ein öffentlicher GET-Aufruf, keine Zugangsdaten. Der integrierte Code-Knoten muss verfügbar sein.
- **Warenwirtschaft** · [Zuordnung und Spalten prüfen](QUICKSTART.md). Die Beispieldateien verlinken die englischen Ansichten. Die deutschen Ansichten oben zeigen dieselben fiktiven Akkus.

[Kostenlosen Integrationspilot planen](https://battapi.eu/batteriepass/api#start-partner). Nur erfundene Daten verwenden. Käufe und EU-Einreichungen sind gesperrt.

## Optional mit Schreibzugriff im eigenen Testbereich arbeiten

Die Bibliotheken für Python 3.11+ und Node.js 22+ benötigen keine externen Pakete. Im Portal unter „API & Zugänge“ einen Schreibschlüssel anlegen. Als BATTAPI_KEY im Secret Store speichern. Als BATTAPI_ORIGIN die vollständige HTTPS-Adresse des eigenen BattAPI-Servers setzen. Für die öffentliche Sandbox gilt `https://battapi.eu`. Dort ausschließlich fiktive Daten und Schlüssel aus der Sandbox verwenden. Für lokale Entwicklung ist `http://127.0.0.1:8765` erlaubt. Zugangsdaten nur für den jeweils passenden Server verwenden. Die Beispiele veröffentlichen die freigegebenen Felder als Testpass.

```python
from battapi import BattAPI

api = BattAPI()
m = api.model({"model": "Testrad", "category": "LMT", "gtin": "04012345678901"})
r = api.batch(m["id"], ["A001", "A002"], "beispiel-001", confirm_public=True)
print(r["preview"][0]["url"])
```

```js
import {BattAPI} from './battapi.mjs'
const api = new BattAPI()
const m = await api.model({model:'Testrad',category:'LMT',gtin:'04012345678901'})
const r = await api.batch(m.id,['B001','B002'],'beispiel-002',{confirm_public:true})
console.log(r.preview[0].url)
```

Für den erneuten Versand derselben Serie Modell-ID und Idempotency-Key wiederverwenden. Die Vorschau enthält bis zu 30 Einträge. Alle Links über den relativen Pfad im Feld csv abrufen. Der vollständige OpenAPI-Vertrag ist im Download enthalten und unter /openapi.json erreichbar.

## Postman mit Schreibzugriff

`BattAPI.postman_collection.json` importieren. Ein lokales, sensibles Umgebungsfeld `BATTAPI_KEY` mit dem passenden Sandbox-Schlüssel anlegen. Den Host `origin` vor dem ersten Aufruf prüfen. Die Testabfolge legt zwei Modelle, je einen Musterpass und einen QR-Light-Link an. Die PDF-Abfrage erfordert eine separat ausgewählte Beispieldatei. Für eine neue Serie `serial` und `batch_key` ändern. Der Beispiel-PATCH setzt Version 1 voraus. Bei einem Konflikt die tatsächliche Version im Pass nachlesen.

## n8n und Make mit Schreibzugriff

Die Vorlage n8n.json ist deaktiviert. Nach Import im HTTP-Knoten Host und Modell-ID ersetzen. Als Header Auth den Namen Authorization und den Wert Bearer gefolgt von einem Leerzeichen und dem Schlüssel hinterlegen. Jede neue Serie erhält ihren eigenen Idempotency-Key. Bei n8n im Container bezeichnet 127.0.0.1 nur den Container. Make benötigt eine erreichbare HTTPS-Instanz. Dort „HTTP → Make a request“ mit denselben Headern, POST an /v1/passports/batch und JSON gemäß dem Beispiel einrichten. Keine privaten Schlüssel in Workflow-Exporte schreiben.

## Lokaler Abgleich und Marktplatzformate

Für einen vollständigen Offline-Test mit denselben drei Akkus die zwei mitgelieferten CSV-Dateien verwenden. Bei einer fehlenden oder doppelten Zuordnung stoppt das Skript.

```sh
python marketplace.py examples/bins.csv examples/export-test.csv matched.csv --test --platform inventory
```

Bestand als UTF-8-CSV mit gtin und serial als Text speichern. Für QR-Light bleibt serial leer. Den Standardexport aus BattAPI als links.csv speichern.

```bash
python marketplace.py bestand.csv links.csv ergebnis.csv --platform kaufland
python marketplace.py bestand.csv links.csv test.csv --platform shopify --test
```

Das Skript ergänzt Zuordnungsspalten. Es stoppt bei Lücken und überschreibt keine Ausgabedatei. Den Feldnamen auf die aktuelle Kategorie- oder Metafeldvorlage des Shops abbilden. Die Beispiele führen keinen Marktplatz-Upload aus. Testlinks sind für den Verkauf ungeeignet.
