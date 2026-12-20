"""Join a BattAPI export to inventory without losing leading zeros."""

import argparse
import csv
from urllib.parse import urlsplit


def rows(file):
    with open(file, encoding="utf-8-sig", newline="") as fh:
        first = fh.readline()
        fh.seek(0)
        sep = ";" if first.count(";") > first.count(",") else ","
        reader = csv.DictReader(fh, delimiter=sep, strict=True)
        headers = reader.fieldnames or []
        if not headers or len(headers) != len(set(headers)) or any(not h or safe(h) != h for h in headers):
            raise ValueError("Leere, doppelte oder unsichere Spaltenüberschrift")
        for row in reader:
            if None in row or None in row.values():
                raise ValueError("Ungültige Spaltenanzahl")
            yield row


def safe(v):
    if not isinstance(v, str):
        raise ValueError("Ungültige Spaltenanzahl")
    return "'" + v if v.lstrip().startswith(("=", "+", "-", "@")) else v


def merge(stock, links, out, platform, test=False):
    catalog = list(rows(stock))
    if not catalog or not {"gtin", "serial"} <= catalog[0].keys():
        raise ValueError("Spalten gtin und serial erforderlich")
    lookup = {}
    for row in rows(links):
        if not {"gtin", "serial", "environment", "battery_passport_url", "battery_info_url"} <= row.keys():
            raise ValueError("Standardexport von BattAPI erforderlich")
        if row["environment"] != ("TEST" if test else "LIVE"):
            continue
        key = (row["gtin"], row["serial"])
        if not key[0] or key[0].strip() != key[0]:
            raise ValueError("GTIN fehlt oder enthält Randabstände")
        passport, info = row["battery_passport_url"], row["battery_info_url"]
        if (bool(key[1]), bool(passport), bool(info)) not in ((True, True, False), (False, False, True)):
            raise ValueError("Seriennummer und Linktyp passen nicht zusammen")
        url = passport or info
        target = urlsplit(url)
        if (target.scheme != "https" or not target.hostname or target.username is not None
                or target.password is not None or any(c.isspace() or ord(c) < 32 for c in url)):
            raise ValueError("HTTPS-Link ohne Zugangsdaten erforderlich")
        if key in lookup:
            raise ValueError("Doppelter Schlüssel")
        lookup[key] = row
    name = (
        "battery_passport_url"
        if platform != "shopify"
        else "Metafield: custom.battery_passport_url [url]"
    )
    occupied = {name, "battery_info_url"}
    if test:
        occupied.add("BattAPI_Test")
    seen = set()
    for line in catalog:
        key = (line["gtin"], safe(line["serial"]))
        if key[1] and key in seen:
            raise ValueError("Doppelte Seriennummer im Bestand für dieselbe GTIN")
        seen.add(key)
        link = lookup.get(key)
        if not link:
            raise ValueError(
                "Kein eindeutiger aktiver Link für " + line["gtin"] + " / " + line["serial"]
            )
        if occupied.intersection(line):
            raise ValueError("Zielspalte bereits belegt")
        line[name] = link["battery_passport_url"]
        line["battery_info_url"] = link["battery_info_url"]
        if test:
            line["BattAPI_Test"] = "NICHT HOCHLADEN"
    with open(out, "x", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(
            f, fieldnames=catalog[0].keys(), delimiter=";" if platform != "shopify" else ","
        )
        writer.writeheader()
        for row in catalog:
            writer.writerow({k: safe(v) for k, v in row.items()})
    return len(catalog)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("stock")
    p.add_argument("links")
    p.add_argument("out")
    p.add_argument("--platform", choices=["inventory", "kaufland", "shopify"], default="kaufland")
    p.add_argument("--test", action="store_true")
    print(merge(**vars(p.parse_args())), "Zeilen exportiert")
