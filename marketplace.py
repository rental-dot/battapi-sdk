"""Join a BattAPI export to inventory without losing leading zeros."""

import argparse, csv


def rows(file):
    fh = open(file, encoding="utf-8-sig", newline="")
    first = fh.readline()
    fh.seek(0)
    with fh:
        yield from csv.DictReader(fh, delimiter=";" if first.count(";") > first.count(",") else ",")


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
        if row["environment"] != ("TEST" if test else "LIVE"):
            continue
        key = (row["gtin"], row["serial"])
        if key in lookup:
            raise ValueError("Doppelter Schlüssel")
        lookup[key] = row
    name = (
        "battery_passport_url"
        if platform == "kaufland"
        else "Metafield: custom.battery_passport_url [url]"
    )
    for line in catalog:
        link = lookup.get((line["gtin"], safe(line["serial"])))
        if not link:
            raise ValueError(
                "Kein eindeutiger aktiver Link für " + line["gtin"] + " / " + line["serial"]
            )
        if name in line or "battery_info_url" in line:
            raise ValueError("Zielspalte bereits belegt")
        line[name] = link["battery_passport_url"]
        line["battery_info_url"] = link["battery_info_url"]
        if test:
            line["BattAPI_Test"] = "NICHT HOCHLADEN"
    with open(out, "x", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(
            f, fieldnames=catalog[0].keys(), delimiter=";" if platform == "kaufland" else ","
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
    p.add_argument("--platform", choices=["kaufland", "shopify"], default="kaufland")
    p.add_argument("--test", action="store_true")
    print(merge(**vars(p.parse_args())), "Zeilen exportiert")
