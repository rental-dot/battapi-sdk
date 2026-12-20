"""Map three fictional warehouse bins to existing test links. Python 3.11+."""
import csv
import io
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HOST = "https://battapi.eu"
GTIN = "04012345678901"
SAMPLE = "/demo/en/bike"
PREFIX = f"{SAMPLE}/01/{GTIN}/21/"
STOCK = (("B-17", "VL-DEMO-003"), ("A-03", "VL-DEMO-001"), ("B-08", "VL-DEMO-002"))
HEADER = "gtin;serial;uid;battery_passport_url;battery_info_url;environment;eu_registration_id"
OUTPUT = "bin;gtin;serial;battery_passport_url;environment"
LIMIT = 32_768


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def get(path, media_type):
    # Paths come only from the fixed sample below, never from imported CSV URLs.
    request = urllib.request.Request(HOST + path, headers={"Accept": media_type})
    with urllib.request.build_opener(NoRedirect).open(request, timeout=15) as response:
        if response.status != 200 or response.headers.get_content_type() != media_type:
            raise ValueError(f"Unexpected response for {path}")
        data = response.read(LIMIT + 1)
        if len(data) > LIMIT:
            raise ValueError("Unexpected sample size")
        return data.decode("utf-8-sig")


def match(text):
    """Match this exact fixture only. Fail the whole export on an incomplete join."""
    rows = csv.reader(io.StringIO(text.lstrip("\ufeff"), newline=""), delimiter=";", strict=True)
    if next(rows, []) != HEADER.split(";"):
        raise ValueError("Unexpected column names")
    expected = {(GTIN, serial) for _, serial in STOCK}
    links = {}
    for fields in rows:
        gtin, serial, uid, url, info, environment, registration = fields
        key = (gtin, serial)
        if key not in expected or key in links:
            raise ValueError("Duplicate or unknown GTIN and serial pair")
        if (environment, info, registration) != ("TEST", "", ""):
            raise ValueError("Expected unregistered passport samples")
        if url != HOST + PREFIX + serial or uid != "DEMO-VL-" + serial[-1]:
            raise ValueError("The test link or ID belongs to another battery")
        links[key] = url
    if links.keys() != expected:
        raise ValueError("One or more batteries lack a link")
    return [(location, GTIN, serial, links[GTIN, serial], "TEST") for location, serial in STOCK]


def verify(row, item):
    _, gtin, serial, url, _ = row
    if not (
        item.get("trial") is True
        and item.get("example") is True
        and item.get("registered") is False
        and item.get("kind") == "passport"
        and item.get("serial") == serial
        and item.get("url") == url
        and item.get("data", {}).get("gtin") == gtin
        and item["data"].get("model") == "Velora 720"
    ):
        raise ValueError(f"Unexpected scan result for {serial}")


def check(row):
    verify(row, json.loads(get(PREFIX + row[2], "application/json")))


def run():
    rows = match(get(SAMPLE + "/links.csv", "text/csv"))
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(check, rows))
    lines = [OUTPUT, *(";".join(row) for row in rows)]
    return ("\r\n".join(lines) + "\r\n").encode("utf-8")


if __name__ == "__main__":
    if len(sys.argv) > 2:
        raise SystemExit("Usage: python examples/serials.py [new.csv]")
    try:
        data = run()
        if len(sys.argv) == 1:
            sys.stdout.buffer.write(data)
        else:
            with Path(sys.argv[1]).open("xb") as file:
                file.write(data)
    except (OSError, ValueError, csv.Error, AttributeError) as error:
        raise SystemExit(f"Stopped: {error}") from None
