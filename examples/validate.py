"""Check a fictional e-bike battery against the public sandbox. Python 3.11+."""
import json
import urllib.request

HOST = "https://battapi.eu"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def load(path, data=None):
    raw = None if data is None else json.dumps(data).encode("utf-8")
    headers = {"Accept": "application/json", "X-BattAPI": "1"}
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(HOST + path, data=raw, headers=headers)
    with urllib.request.build_opener(NoRedirect).open(req, timeout=30) as response:
        return json.load(response)


if __name__ == "__main__":
    sample = load("/demo/de/bike/modell.json")
    result = load("/v1/validate", sample)["check"]
    print(result["kind"], result["answered"], "/", result["total"])
    print("Missing fields", len(result["missing"]), ", ".join(result["missing"][:5]))
