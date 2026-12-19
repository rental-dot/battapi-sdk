# BattAPI integrieren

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

## Postman

`BattAPI.postman_collection.json` importieren. Ein lokales, sensibles Umgebungsfeld `BATTAPI_KEY` mit dem passenden Sandbox-Schlüssel anlegen. Den Host `origin` vor dem ersten Aufruf prüfen. Die Testabfolge legt zwei Modelle, je einen Musterpass und einen QR-Light-Link an. Die PDF-Abfrage erfordert eine separat ausgewählte Beispieldatei. Für eine neue Serie `serial` und `batch_key` ändern. Der Beispiel-PATCH setzt Version 1 voraus. Bei einem Konflikt die tatsächliche Version im Pass nachlesen.

## n8n und Make

Die Vorlage n8n.json ist deaktiviert. Nach Import im HTTP-Knoten Host und Modell-ID ersetzen. Als Header Auth den Namen Authorization und den Wert Bearer gefolgt von einem Leerzeichen und dem Schlüssel hinterlegen. Jede neue Serie erhält ihren eigenen Idempotency-Key. Bei n8n im Container bezeichnet 127.0.0.1 nur den Container. Make benötigt eine erreichbare HTTPS-Instanz. Dort „HTTP → Make a request“ mit denselben Headern, POST an /v1/passports/batch und JSON gemäß dem Beispiel einrichten. Keine privaten Schlüssel in Workflow-Exporte schreiben.

## Marktplätze

Bestand als UTF-8-CSV mit gtin und serial als Text speichern. Für QR-Light bleibt serial leer. Den Standardexport aus BattAPI als links.csv speichern.

```bash
python marketplace.py bestand.csv links.csv ergebnis.csv --platform kaufland
python marketplace.py bestand.csv links.csv test.csv --platform shopify --test
```

Das Skript ergänzt Zuordnungsspalten. Es stoppt bei Lücken und überschreibt keine Ausgabedatei. Den Feldnamen auf die aktuelle Kategorie- oder Metafeldvorlage des Shops abbilden. Die Beispiele führen keinen Marktplatz-Upload aus. Testlinks sind für den Verkauf ungeeignet.
