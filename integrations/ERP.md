# Warenbestand für Batteriepass und Modell-QR prüfen

[English](#english) · [Preis berechnen](https://battapi.eu/preise) · [API-Beispiele](../discovery/battery-passport.openapi.json)

**Ziel** ist eine prüfbare Zuordnung von Artikel, GTIN und Seriennummer, bevor Etiketten gedruckt werden. Der lokale Abgleich benötigt weder API-Schlüssel noch Kundenzugang. Die drei Beispiele sind unabhängige Zuordnungen für vorbereitete Exporte. Sie lassen sich ohne Installation im ERP ausprobieren.

## In einer Minute zum Ergebnis

Mit Node.js ab 22.12 im Stammordner des Downloads ausführen.

```sh
node integrations/review.mjs xentral
node integrations/review.mjs plentyone --csv
node integrations/review.mjs akeneo
```

Jeder Befehl bearbeitet dieselben drei fiktiven Modelle. Die Ausgabe behält die Reihenfolge der [sechs Lagerzeilen](samples/stock.csv) bei. `--csv` schreibt nur eine interne Prüfliste auf die Standardausgabe. Die JSON-Ansicht nennt zusätzlich die fehlenden Angaben. Es werden keine Dateien überschrieben, Daten hochgeladen oder Registermeldungen erzeugt.

| Bestand | Erwartetes Ergebnis | Warum |
| --- | --- | --- |
| B-17, A-03, B-08 | Drei Einzelzuordnungen | Die austauschbaren E-Bike-Akkus sind im Beispiel LV-Batterien. Die Stücke haben dieselbe GTIN. B-08 gehört zur Seriennummer VL-DEMO-002. |
| S-04 | Eine Einzelzuordnung | Die Industriebatterie hat eine angegebene Energie von 4,8 kWh. |
| S-05, S-06 | Eine gemeinsame Modellseite | Dieses Industriemodell hat genau 2 kWh. Für diese Kategorie greift die Pass-Schwelle erst oberhalb von 2 kWh. |

Das Beispiel setzt jeweils eine fertige Batterie im Anwendungsbereich und das erstmalige Inverkehrbringen ab dem 18. Februar 2027 voraus. Sonderfälle, Herstellerrolle und Nachweise bitte im [Pflicht-Check](https://battapi.eu/pflicht-check) prüfen. [Artikel 13 und 77 der Verordnung (EU) 2023/1542](https://eur-lex.europa.eu/eli/reg/2023/1542/2026-08-13/deu) regeln die Kennzeichnung und den Batteriepass. Die vorläufigen Feldgruppen des SDK sind im [Quellenhinweis](../packages/check/NOTICE.md) erklärt.

## Daten aus der eigenen Warenwirtschaft zuordnen

| System | Was Sie vorbereiten | Nutzen bei der Übernahme |
| --- | --- | --- |
| [Xentral](https://help.xentral.biz/de/articles/820474-artikelstammdaten-exportieren) | Artikelstamm exportieren. Artikelnummer, EAN und die zugehörigen Produktfelder den [neun CSV-Spalten](samples/xentral.csv) zuordnen. | Der Lagerabgleich kann die Artikelnummer weiterverwenden. Bei fehlender Deklaration stoppt die betroffene Lieferung vor der Etikettierung. |
| [PlentyONE](https://knowledge.plentyone.com/de-de/manual/main/daten/standardformate-exportieren.html) | Im Katalog die [Export Keys](samples/plentyone.csv) eindeutig belegen. Für jede Variante den zutreffenden Barcode und die [Artikeleigenschaften](https://knowledge.plentyone.com/de-de/manual/main/daten/artikel.html) verwenden. | Verschiedene Speicherkapazitäten behalten ihre eigene Variantenkennung. Eine Sammelnummer des Hauptartikels reicht dafür nicht aus. |
| [Akeneo](https://api.akeneo.com/concepts/products.html) | Die benötigten Attribute pro [Produkt](samples/akeneo.ndjson) in einer Zeile als JSON bereitstellen. Für den Test gelten die abgebildeten Attributcodes und skalare Werte in festgelegten Einheiten. | Übersetzungen und Vertriebskanäle bleiben getrennt. Bei unklarer Auswahl stoppt der Import. |

Die Feldnamen sind eine vereinbarte Projektion für dieses Beispiel. Sie können von einem Standardexport abweichen. Nur die benötigten Produktdaten übernehmen. Bei CSV genau die angegebenen Spalten einmalig verwenden, UTF-8 und Semikolon wählen und GTIN sowie Seriennummer als Text schützen. Keine Kundendaten aufnehmen. Messwerte als Dezimalzahlen ohne Tausendertrennzeichen liefern, mit Volt, Amperestunden und Wattstunden als festen Spalteneinheiten. Akeneo-Messobjekte vorher unter Beachtung ihrer Einheit umwandeln. Ein fehlender deklarierter Energiewert wird niemals automatisch durch Volt mal Amperestunden ersetzt.

Die Akeneo-Datei enthält pro Zeile ein Produkt mit `values`. Die CLI nutzt neutrale Werte mit `locale: null` und `scope: null`. Für lokalisierte oder kanalspezifische Werte können Entwickler über die JS-Funktion explizit einen Markt wählen. Die Codes im folgenden Beispiel sind im eigenen PIM abzugleichen.

```js
import { review } from './integrations/erp.mjs'
const result = review('akeneo', productsText, stockText, { locale: 'de_DE', scope: 'ecommerce' })
console.log(result.passportUnits, result.lightModels)
```

## Gegenprobe mit lokalen Kopien

```sh
node integrations/review.mjs xentral integrations/samples/xentral.csv integrations/samples/stock.csv
node --test integrations/erp.test.mjs
```

In einer Arbeitskopie die dritte Seriennummer durch die erste ersetzen. Der doppelte Schlüssel aus GTIN und Seriennummer führt zum Abbruch. Erst nach der Korrektur erscheint die gesamte Liste. Weitere Prüfungen betreffen Kontrollziffern, Spalten, fehlende Artikel, uneindeutige PIM-Werte und widersprüchliche Energieangaben. Grenzen pro Lauf sind 1.000 Modelle, 50.000 Lagerzeilen und 8 MiB je Datei. Die Prüfung umfasst die übergebenen Werte. Sie erkennt keine extern vergebenen IDs oder nicht exportierten Datensätze.

## English

Use a stock file to connect purchase, product and warehouse data before printing a label. From the repository root, run any of the three commands at the top with Node.js 22.12 or newer. The first run uses bundled records only. Use `--csv` for the six-row review file or omit it to inspect gaps. All three mappings produce four individual records and a shared information page for the two 2 kWh industrial batteries. Bin B-08 belongs to serial VL-DEMO-002. The local program never connects to a shop, assigns identifiers or publishes a passport.

- **Xentral** maps the product number and EAN from an article export to model fields. Prepare the exact columns in [the example](samples/xentral.csv).
- **PlentyONE** uses [unique export keys](samples/plentyone.csv) for the variation number, barcode and associated attributes. Keep GTINs as strings.
- **Akeneo** maps selected entries in [product values](samples/akeneo.ndjson). Use one product per line. Only neutral data goes through the CLI. Use the JS call above when explicit channel or locale selection is needed. Convert measurement objects upstream after checking their units.

To test a prepared export, pass the product path and the stock path after the system name. CSV files are semicolon-separated UTF-8 with unique headers. Provide voltage in V, capacity in Ah and declared energy in Wh without grouping separators. Use SKU and serial text, with no buyer data. Keep input to 1,000 models and 50,000 stock rows and each file to 8 MiB. A duplicate unit, unknown SKU or ambiguous value stops the review. No vendor has certified these examples.

[Check scope](https://battapi.eu/pflicht-check?lang=en) · [Try the API with sample batteries](https://battapi.eu/en/battery-passport/api) · [Discuss a specific ERP project](https://battapi.eu/en/meeting)
