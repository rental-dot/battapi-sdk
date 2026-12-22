#!/usr/bin/env python3
"""Add battery passport links to your own Kaufland offers (field dpp.link, Seller API v2).

Runs on your computer or server with your own Kaufland keys. Python 3.9+, no packages.

  KAUFLAND_CLIENT_KEY, KAUFLAND_SECRET_KEY   Kaufland Seller Portal > Settings > API
  BATTAPI_KEY                                BattAPI read key, https://cloud.battapi.eu/app/keys

  python kaufland_dpp.py                     list what would change, nothing is written
  python kaufland_dpp.py --write             write missing links
  python kaufland_dpp.py --csv links.csv     use a file with the columns ean;dpp_link instead of BATTAPI_KEY

Only offers for the listed EANs are read. Orders and customers are never requested. Price and stock are never sent.
An offer that already has another link is left alone unless you add --replace.
"""
import argparse, csv, hashlib, hmac, json, os, sys, time, urllib.error, urllib.parse, urllib.request

KAUFLAND = "https://sellerapi.kaufland.com/v2"
BATTAPI = "https://cloud.battapi.eu"
FRONTS = ("de", "at", "cz", "sk", "pl", "fr", "it", "es", "nl")


def signature(secret, method, uri, body, stamp):
    return hmac.new(secret.encode(), "\n".join((method, uri, body, str(stamp))).encode(), hashlib.sha256).hexdigest()


def send(method, uri, headers, body=""):
    req = urllib.request.Request(uri, body.encode() or None, {"Accept": "application/json", **headers}, method=method)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read() or b"{}")


def kaufland(keys, method, path, query, payload=None):
    uri = KAUFLAND + path + "?" + urllib.parse.urlencode(query)
    body = json.dumps(payload, separators=(",", ":")) if payload else ""
    for attempt in range(4):
        now = int(time.time())
        head = {"User-Agent": "Inhouse_development", "Shop-Client-Key": keys[0], "Shop-Timestamp": str(now),
                "Shop-Signature": signature(keys[1], method, uri, body, now)}
        if body:
            head["Content-Type"] = "application/json"
        try:
            return send(method, uri, head, body)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < 3:
                time.sleep(2 ** attempt)
                continue
            raise


def read_links(path=None):
    if path:
        with open(path, encoding="utf-8-sig", newline="") as f:
            rows = [(r["ean"].strip(), r["dpp_link"].strip()) for r in csv.DictReader(f, delimiter=";")]
    else:
        key = os.environ.get("BATTAPI_KEY", "")
        if not key:
            sys.exit("Set BATTAPI_KEY or use --csv.")
        rows = [(r["ean"], r["link"]) for r in send("GET", BATTAPI + "/v1/marketplace/links", {"Authorization": "Bearer " + key}) if r["unique"]]
    out = {}
    for ean, link in rows:
        if not (ean.isdigit() and len(ean) in (13, 14) and link.startswith("https://")):
            sys.exit(f"Check this row: {ean} {link}")
        if out.setdefault(ean, link) != link:
            sys.exit(f"Two different links for EAN {ean}.")
    return out


def sync(keys, links, fronts, write=False, replace=False, api=kaufland, say=print):
    done = dict(changed=0, same=0, other=0, failed=0)
    for front in fronts:
        for ean, link in links.items():
            for unit in api(keys, "GET", "/units", {"storefront": front, "ean": ean, "limit": 100}).get("data") or []:
                have = (unit.get("dpp") or {}).get("link")
                name = f"{front} {unit.get('id_offer') or unit['id_unit']} {ean}"
                if have == link:
                    done["same"] += 1
                elif have and not replace and not have.startswith(BATTAPI + "/"):
                    done["other"] += 1
                    say("KEPT   ", name, "->", have)
                elif not write:
                    done["changed"] += 1
                    say("WOULD  ", name, "->", link)
                else:
                    try:
                        api(keys, "PATCH", f"/units/{int(unit['id_unit'])}", {"storefront": front}, {"dpp": {"link": link}})
                        done["changed"] += 1
                        say("WRITTEN", name, "->", link)
                    except urllib.error.HTTPError as e:
                        if e.code not in (400, 404):
                            raise
                        done["failed"] += 1
                        say("REFUSED", name, e.code)
    return done


def main():
    p = argparse.ArgumentParser(description="Battery passport links for Kaufland offers")
    p.add_argument("--csv")
    p.add_argument("--storefronts", default="de", help="comma separated: " + ",".join(FRONTS))
    p.add_argument("--write", action="store_true")
    p.add_argument("--replace", action="store_true")
    a = p.parse_args()
    fronts = [f.strip() for f in a.storefronts.split(",")]
    if not set(fronts) <= set(FRONTS):
        p.error("unknown storefront")
    keys = os.environ.get("KAUFLAND_CLIENT_KEY", ""), os.environ.get("KAUFLAND_SECRET_KEY", "")
    if not all(keys):
        sys.exit("Set KAUFLAND_CLIENT_KEY and KAUFLAND_SECRET_KEY.")
    try:
        result = sync(keys, read_links(a.csv), fronts, a.write, a.replace)
    except urllib.error.HTTPError as e:
        sys.exit(f"Stopped: HTTP {e.code} from {urllib.parse.urlsplit(e.url).hostname}")
    print(json.dumps(result))
    return 1 if result["failed"] else 0


if __name__ == "__main__":
    sys.exit(main())
