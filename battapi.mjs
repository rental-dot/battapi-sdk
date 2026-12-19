/** Node 22+, no dependencies */
import { readFile } from "node:fs/promises";
export class BattAPI {
  constructor({ key = process.env.BATTAPI_KEY, origin = process.env.BATTAPI_ORIGIN } = {}) {
    if (!origin) throw Error("Set BATTAPI_ORIGIN to your HTTPS origin");
    const u = new URL(origin);
    if (
      !key ||
      u.username ||
      u.password ||
      u.search ||
      u.hash ||
      u.pathname !== "/" ||
      (u.protocol !== "https:" &&
        !(u.protocol === "http:" && ["127.0.0.1", "localhost"].includes(u.hostname)))
    )
      throw Error("API key and HTTPS required");
    this.origin = u.origin;
    this.key = key;
  }
  async call(path, data, method = data ? "POST" : "GET", idem) {
    if (!path.startsWith("/v1/")) throw Error("Only /v1/ paths");
    const form = data instanceof FormData;
    const response = await fetch(this.origin + path, {
      method,
      redirect: "error",
      headers: {
        Authorization: "Bearer " + this.key,
        ...(idem ? { "Idempotency-Key": idem } : {}),
        ...(form ? {} : { "Content-Type": "application/json" }),
      },
      body: form ? data : JSON.stringify(data),
      signal: AbortSignal.timeout(120000),
    });
    if (!response.ok) throw Error(response.status + " " + (await response.text()));
    return response.headers.get("content-type").includes("application/json")
      ? response.json()
      : Buffer.from(await response.arrayBuffer());
  }
  model(data) {
    return this.call("/v1/models", { data });
  }
  async extract(path) {
    const file = new FormData();
    file.append("file", new Blob([await readFile(path)], { type: "application/pdf" }), "data.pdf");
    return this.call("/v1/models/extract-pdf", file);
  }
  batch(model_id, serials, idem, options = {}) {
    return this.call("/v1/passports/batch", { model_id, serials, trial: true, ...options }, "POST", idem);
  }
  light(model_id, idem, options = {}) {
    return this.call("/v1/qr-light", { model_id, trial: true, ...options }, "POST", idem);
  }
  qr(uid, format = "svg") {
    return this.call("/v1/passports/" + uid + "/qr?format=" + format);
  }
  update(uid, version, data) {
    return this.call("/v1/passports/" + uid + "/dynamic", { data, version }, "PATCH");
  }
  supplier(model) {
    return this.call("/v1/models/" + model + "/supplier-invite", {});
  }
}
