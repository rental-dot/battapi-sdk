# BattAPI | Integrationsbeispiele

[Warenwirtschaft und PIM testen](ERP.md) · [Run the stock test](ERP.md#english) · [API](https://battapi.eu/en/docs)

Alle Vorlagen sind unverbunden. Sie erzeugen keinen Termin und versenden keine Nachrichten. Für den kostenlosen Pilot ausschließlich die fiktiven Datensätze verwenden.

## Ein Produkt prüfen

```sh
node --test shop.test.mjs wire.test.mjs erp.test.mjs
node --input-type=module -e "import {sample,localDraft} from './shop.mjs';console.log(localDraft(sample('shopware')))"
```

Der lokale Test nutzt das mitgelieferte SDK neben diesem Ordner und benötigt Node.js 22.12 oder neuer. Ein Datensatz wird einem Modell mit GTIN zugeordnet. Die Seriennummer bleibt separat. Der Entwurf darf keine Registermeldung und keinen kostenpflichtigen Mehrverbrauch anfordern. Bei Konflikten stoppt die Zuordnung.

## Webhook-Vorlagen

Jeweils genau eines dieser Testobjekte im JSON-Format senden. Die Vorlagen wählen intern fest vorgegebene Musterdaten und reichen keine beliebigen Produktobjekte durch.

```json
{"sample":"bike"}
```

| Wert | Erwartung | Vergleich |
|---|---|---|
| bike | passport | 0,54 kWh, LV |
| storage | passport | 4,8 kWh, Industrie |
| limit | light | 2,0 kWh, Industrie |

- **Make** · In einem eigenen leeren Szenario die Datei `make.blueprint.json` importieren, einen neuen geschützten Custom Webhook mit eigenem API-Schlüssel und Datenstruktur gemäß `webhook.schema.json` binden. Der Platzhalter für die Hook-ID bleibt in der Datei leer. Den zweiten Schritt als HTTP Version 3 prüfen. Das Modul gibt nur die vordefinierten Werte weiter. Unbekannte Werte werden ausgefiltert. Eine Empfangsbestätigung allein ist kein positives Prüfergebnis. Kein Zeitplan und keine produktiven Eingänge. [Blaupausen](https://help.make.com/blueprints) · [Webhook-Schutz](https://apps.make.com/gateway) · [HTTP](https://apps.make.com/http).
- **n8n** · `n8n.workflow.json` importieren. Header-Authentifizierung im eigenen Secret-Speicher zuordnen. Ausschließlich die Test-URL des inaktiven Workflows verwenden. Bei einem Fehler den Eingabefilter, die eigene Header-Freigabe und den Ergebnisblock prüfen. [Import](https://docs.n8n.io/workflows/export-import/) · [Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/).
- **Prüfstand** · Die gemappten Werte und Antwortregeln wurden lokal geprüft. Sieben passende öffentliche Beispielanfragen liefen mit Newman gegen die Test-API. Ein Import in ein konkretes Make- oder n8n-Konto ist gesondert zu prüfen. Ausführungen dort können abhängig vom gebuchten Tarif Kontingente verbrauchen.

## Shops und Warenwirtschaft

Die Adapter verarbeiten aufbereitete Produktdaten nach dem authentifizierten Eingang. Vor einer produktiven Nutzung müssen Signaturen, API-Version, Berechtigungen und eindeutige Varianten im Kundensystem feststehen. Es gibt keine automatische Veröffentlichung oder Shopinstallation.

| System | Eingabe in den Adapter | Vorkehrung |
|---|---|---|
| Shopify | Variante mit SKU, Barcode und dem JSON-Metafeld battapi.draft | [Produktvariante](https://shopify.dev/docs/api/admin-graphql/latest/objects/ProductVariant) und [Metafeld](https://shopify.dev/docs/api/admin-graphql/latest/objects/Metafield) nach dem Ereignis gezielt abrufen |
| Shopware | Produktnummer, EAN und customFields.battapi_draft | Nach [product.written](https://developer.shopware.com/docs/guides/development/integrations-api/webhooks.html) nur geänderte Produkt-IDs lesen, Schleifen durch eigene Updates vermeiden |
| WooCommerce | SKU, _battapi_gtin und _battapi_draft in meta_data | [Webhook](https://woocommerce.com/document/webhooks/) prüfen, Felder müssen in der konkreten API-Ansicht verfügbar sein |
| JTL-Wawi | Artikelnummer, EAN und EigeneFelder.BattAPI | [Eigene Felder](https://guide.jtl-software.com/jtl-wawi/global/eigene-felder-anlegen/) für einen definierten JSON-Export abbilden |

Die Funktion `pilot` gestattet nur die vier unveränderten fiktiven Lieferobjekte und den BattAPI-Testserver. Ein Klick auf eine Druck- oder Produktvorschau gehört immer zur passenden Einzelseriennummer. Eine öffentliche Sammelseite muss die richtige Einzelbatterie auswählen lassen. Bei Wechsel von Modell, Seriennummer oder Passversion sind alte Etiketten zu überprüfen. Auf echten Batterien keine Testetiketten verwenden. Die Testlinks eines Gastkontos sind zeitlich begrenzt.

## API-Beispiele

- [Postman API Network](https://learning.postman.com/docs/postman-api-network/showcase/publish/overview/) · Datei `BattAPI.postman_collection.json`, sieben schlüssellose Anfragen, je sechs Prüfschritte. Die [zweite Sammlung](../discovery/battery-passport.postman_collection.json) verwendet die Hauptdomain.
- [RapidAPI](https://docs.rapidapi.com/docs/add-api-getting-started) · `marketplace.openapi.json` als eingeschränkter Vertragsentwurf. Nutzungskontingent, limitierter Proxyzugang, Anbieterbedingungen, Support und Missbrauchsschutz vor einem Eintrag gesondert prüfen. Diese Datei enthält keine Zugangsdaten. Die Nutzung im Pilot ist kostenlos.
- In den öffentlich vorbereiteten Beispielen verweist `check.version` auf die kompakte technische EU-Semantik. Der zeitliche Lückenbericht in Dateicheck und SDK verwendet das separate Kommissionsprofil Version 5.

# English quick start

Import either inactive workflow in a sandbox, bind a fresh authenticated test webhook and send one of the sample selectors above. The sample records contain fictional data. No document, login credential or payment request is part of the call. The public endpoint returns validation gaps. Consult the local SDK for the version 5 timing model. The adapter inputs are product projections after webhook verification, not raw event bodies. These are integration examples. A shop installation, marketplace launch or registry submission has not been performed.
