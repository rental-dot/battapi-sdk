# Vom Lagerplatz zum richtigen Batteriepass

[English](README.md) · [API kostenlos ausprobieren](https://battapi.eu/batteriepass/api) · [Dokumentation](https://battapi.eu/docs)

Im Lager liegen drei Akkus desselben Modells. Alle tragen dieselbe EAN. Für die Etiketten zählt, welche Seriennummer auf welchen Pass verweist. Der Abgleich verknüpft den Kaufland-Katalog mit der Bestandsliste und dem BattAPI-Standardexport. Die drei Ausgangsdateien bleiben unverändert.

## In einer Minute ausprobieren

1. Öffnen Sie **BattAPI-Kaufland-CSV.html** im Browser und wählen Sie in der Abbildung ein Lagerfach aus. Ein Konto oder eine Installation brauchen Sie dafür nicht.
2. Klicken Sie auf **Drei Muster prüfen**. Für Fach **B-17** steht in der Ergebnisliste die Seriennummer **VL-DEMO-003** mit Passzeile **4**. Die Dateireihenfolge allein würde hier zum falschen Etikett führen.
3. Speichern Sie die interne Prüfliste. Die drei Musterdateien finden Sie unter „Welche Spalten brauche ich?“ und im Ordner `examples`.
4. Ändern Sie in einer Kopie des Musterbestands nur die letzte Ziffer einer Seriennummer. Wählen Sie unter **Dateien abgleichen** den Musterkatalog, Ihre geänderte Liste und den Musterexport aus. Die Meldung verweist auf die fehlerhafte Zeile. Nach der Korrektur können Sie die einzelne Datei ersetzen und erneut prüfen.

Die Seite arbeitet lokal. Sie öffnet keine Links aus Ihren Dateien. Wenn Sie den API-Link anklicken oder einen Muster-QR mit dem Handy scannen, öffnen Sie die öffentliche BattAPI-Seite. Ihre Dateien werden dabei nicht übertragen. Ein gespeicherter Export bleibt nach dem Zurücksetzen auf dem Gerät.

## Eigene Dateien abgleichen

Alle Dateien verwenden UTF-8 und Semikolon. Die Kopfzeile zählt als erster Datensatz. Felder mit Semikolon, Zeilenumbruch oder Anführungszeichen in doppelte Anführungszeichen setzen. Ein enthaltenes Anführungszeichen doppelt schreiben. Kennungen in der Tabellenkalkulation als Text einlesen.

| Datei | Inhalt |
| --- | --- |
| [Katalog](examples/kaufland.csv) | `ean` ist Pflicht. Bei mehreren Sprachen pro Artikel unterscheiden Sie die Zeilen mit `locale`, etwa `de-DE`. Mehrere `picture`-Spalten sind erlaubt. |
| [Bestand](examples/stock.csv) | `gtin` und `serial`. Optional `bin` oder `sku`. Bei mehreren Sprachen für dieselbe EAN auch `locale` ergänzen. Je Akku eine Zeile. |
| [BattAPI](examples/export-test.csv) | `gtin`, `serial`, `environment`, `battery_passport_url`, `battery_info_url`. Nur einen Arbeitsbereich und eine Umgebung nutzen. Falls `uid` vorhanden ist, darf eine befüllte UID nur einmal vorkommen. |

**Einzelpass** verwendet die Seriennummer im Bestand und im Export. Groß- und Kleinschreibung beachten. Der Export enthält ausschließlich den Passlink in `battery_passport_url`.

**QR-Light** gilt für ein Modell. Die Spalte `serial` bleibt in beiden Dateien leer. Je GTIN nur eine Zeile mit dem Informationslink in `battery_info_url` verwenden. Beide Linkarten für dieselbe GTIN gleichzeitig sind ausgeschlossen.

**Ergebnis** – Die Prüfung kontrolliert die Prüfziffer von GTIN-8, -12, -13 oder -14, ergänzt führende Nullen bis zur Länge 14 und vergleicht GTIN, Seriennummer und URL. Die Zeilenfolge entspricht dem Lagerbestand. Die Vorschau zeigt höchstens 20 Zeilen, die Prüf-CSV alle Treffer. Nicht verwendete Katalogzeilen und Links werden separat gezählt. Bei uneindeutigen oder fehlenden Zuordnungen entsteht keine Teilliste.

Je Datei gelten 8 MiB, 50.000 Datenzeilen, 400 Spalten und 1.500.000 Zellen als Obergrenzen. Größere Listen nach GTIN aufteilen. Zusammengehörige Zeilen dabei in derselben Gruppe lassen. Der Export stellt formelähnlichen Inhalten ein Apostroph voran. Beim Einlesen Textformat verwenden und keine Formeln oder Makros aktivieren.

## Für einen automatisierten Prüfablauf

Node.js ab Version 22 genügt. Es gibt keine Paketinstallation.

```sh
node cli.mjs examples/kaufland.csv examples/stock.csv examples/export-test.csv --dry-run
node cli.mjs examples/kaufland.csv examples/stock.csv examples/export-test.csv --out pruefliste.csv
node checks.mjs
```

Der erste Aufruf meldet nur Summen. Der zweite legt genau eine neue Prüfdatei an. Bereits vorhandene Dateien werden nicht überschrieben. Rückgabewert 2 signalisiert einen Fehler. Die optionale Datei `marketplace-csv-export.ts` lässt sich mit Node 22.18+ oder ab 24 aufrufen. Der Schalter `--en` ändert die Sprache. `--live` erlaubt lediglich, einen getrennten Live-Export lokal zu vergleichen. Es erfolgt weder ein Upload noch eine Bestellung oder Freigabe. Die HTML-Datei lässt sich mit `python build.py` ab Python 3.10 neu erzeugen.

## Vor dem Etikettendruck

Die Prüf-CSV ist ausschließlich für die interne Kontrolle bestimmt. **Niemals als Kaufland-Import hochladen.** Die URL einer einzelnen Batterie gehört nicht in ein gemeinsames Datenfeld für alle Einheiten eines Artikels. Die Angabe `battery_participation` betrifft die Angebotsdaten und bleibt unverändert. Ob ein Link erreichbar, ein Pass registriert, ein Artikel zulässig oder ein Pass vorgeschrieben ist, wird hier nicht geprüft.

Maßgeblich für die Schnittstelle sind das [Produktdatenformat von Kaufland](https://sellerapi.kaufland.com/?page=product-data-files) und die [Hinweise zur Batterieverordnung](https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/epr-richtlinien/eu-batterieverordnung/). Das unabhängige Werkzeug stammt von BattAPI, YourFavoriteBed GmbH. Es besteht keine Aussage über eine Partnerschaft oder Freigabe durch Kaufland.

Für wiederkehrende Serien können Sie den [API-Ablauf mit Musterdaten](https://battapi.eu/batteriepass/api) oder das [SDK](https://github.com/rental-dot/battapi-sdk) prüfen. Im öffentlichen Pilot bitte nur fiktive Daten verwenden. Die Preise sind eine Vorschau.

Der Code steht unter der [MIT-Lizenz](LICENSE). Für Instrument Sans und IBM Plex Mono gelten die beigefügten SIL Open Font Licenses. Markenrechte bleiben unberührt.
