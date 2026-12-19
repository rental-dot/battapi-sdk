"""BattAPI SDK, Python 3.11+. No dependencies."""

import urllib.request, json, os, uuid
from pathlib import Path
from urllib.parse import urlsplit


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class BattAPI:
    def __init__(self, key=None, origin=None):
        self.origin = (origin or os.environ.get("BATTAPI_ORIGIN", "")).rstrip("/")
        u = urlsplit(self.origin)
        if (
            not u.hostname
            or u.username
            or u.password
            or u.path
            or u.fragment
            or u.query
            or (
                u.scheme != "https"
                and not (u.scheme == "http" and u.hostname in ("localhost", "127.0.0.1"))
            )
        ):
            raise ValueError("Set BATTAPI_ORIGIN to your HTTPS origin")
        self.key = key or os.environ["BATTAPI_KEY"]
        self.opener = urllib.request.build_opener(NoRedirect)

    def call(self, path, data=None, method=None, idem=None):
        if not path.startswith("/v1/"):
            raise ValueError("Only /v1/ paths")
        headers = {"Authorization": "Bearer " + self.key}
        if idem:
            headers["Idempotency-Key"] = idem
        if isinstance(data, Path):
            boundary = uuid.uuid4().hex
            headers["Content-Type"] = "multipart/form-data; boundary=" + boundary
            data = (
                (
                    f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="data.pdf"\r\nContent-Type: application/pdf\r\n\r\n'
                ).encode()
                + data.read_bytes()
                + f"\r\n--{boundary}--\r\n".encode()
            )
        elif data is not None:
            data = json.dumps(data).encode()
            headers["Content-Type"] = "application/json"
        request = urllib.request.Request(self.origin + path, data, headers, method=method)
        with self.opener.open(request, timeout=120) as r:
            return json.load(r) if r.headers.get_content_type() == "application/json" else r.read()

    def model(self, data):
        return self.call("/v1/models", {"data": data})

    def extract(self, pdf):
        return self.call("/v1/models/extract-pdf", Path(pdf))

    def batch(self, model, serials, idem, **options):
        return self.call(
            "/v1/passports/batch",
            {"model_id": model, "serials": list(serials), "trial": True, **options},
            idem=idem,
        )

    def light(self, model, idem, **options):
        return self.call("/v1/qr-light", {"model_id": model, "trial": True, **options}, idem=idem)

    def qr(self, uid, fmt="svg"):
        return self.call(f"/v1/passports/{uid}/qr?format={fmt}")

    def update(self, uid, version, data):
        return self.call(f"/v1/passports/{uid}/dynamic", dict(data=data, version=version), "PATCH")

    def supplier(self, model):
        return self.call(f"/v1/models/{model}/supplier-invite", {})
