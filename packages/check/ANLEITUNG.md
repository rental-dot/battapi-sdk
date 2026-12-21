# BattAPI  /  Lokaler Datencheck für Entwickler

Ein Händler erhält Produktdaten auf Chinesisch, Deutsch und Englisch. Die drei Beispiele in `fixtures` beschreiben denselben fiktiven Speicher. Die Werte werden auf 48 V, 100 Ah und 4,8 kWh vereinheitlicht. Ein Blick in `issues` zeigt unbekannte Felder und Konflikte.

## Direkt testen

Mit Node.js ab 22.12 direkt in diesem Ordner starten.

```sh
node cli.mjs --de
node cli.mjs --cn
node cli.mjs --api-key
```

Alternativ [das npm-Paket herunterladen](https://battapi.eu/battapi-check-0.5.0-rc.1.tgz) und in einem leeren Testprojekt installieren.

```sh
npm install --ignore-scripts ./battapi-check-0.5.0-rc.1.tgz
npx --offline battapi-check --de
npx --offline battapi-check --cn
npx --offline battapi-check --schema
npx --offline battapi-check --api-key
```

Die Paketdatei ist zum lokalen Test vorbereitet. Die Schlüsseloption zeigt die [Adresse für den Testzugang](https://app.battapi.eu/app/keys). Schlüssel niemals als Konsolenargument übergeben.

## Das Ergebnis lesen

1. `check(...)` liefert die aufbereiteten Daten, offene Fragen, Anwendungsbereich und Fundstellen im Arbeitsprofil. Typ `BatteryDraft` und das [JSON-Schema](dist/battery-passport.schema.json) dienen dem Datenaustausch. Für das Schema Einheiten vorher vereinheitlichen.
2. `energy` enthält die ausdrücklich angegebene Energie in kWh. `estimateWh` ist ein Rechenwert. Für die fertige Industriebatterie zählt im Prüfmodell mehr als 2 kWh. Bei fehlender Energie bleibt die Einstufung offen. Für LV- und Elektrofahrzeugbatterien gilt die Schwelle nicht. Bauteile über `endProduct: false` getrennt prüfen.
3. `groups.initial` enthält die zum Start zu prüfenden Felder. `conditional` hängt von Merkmalen ab, `operating` betrifft die Nutzung und `deferred` weitere Fristen. Die übrigen Gruppen und der freiwillige Punkt 72 bleiben separat. Maßgeblich sind die Rechtsakte und der Einzelfall. [Quellen und Datumsstand](NOTICE.md).
4. Für Unterlagen [den Dateicheck öffnen](https://app.battapi.eu/dateicheck?lang=de&src=sdk). Die Originale werden im Browser ausgewertet. Für gehostete Tests nur Muster verwenden. Der Pilot prüft und erzeugt Entwürfe. Abrechnung, dauerhaftes Passhosting, Freigabe und Registeranbindung sind gesonderte Schritte.
5. [API-Referenz](https://battapi.eu/docs) und [Tarifvorschau](https://app.battapi.eu/preise). Der geplante Verbrauch bezieht sich auf neu ausgestellte Pässe. Im kostenlosen Pilot fallen keine Nutzungsgebühren an.
