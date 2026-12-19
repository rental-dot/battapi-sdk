// Check a fictional e-bike battery against the public sandbox. Node.js 22+.
const host = "https://battapi.eu";
async function request(path, data) {
  const response = await fetch(host + path, {
    method: data ? "POST" : "GET",
    headers: {
      "Accept": "application/json",
      "X-BattAPI": "1",
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(30000),
    redirect: "error",
  });
  if (!response.ok) throw new Error("BattAPI HTTP " + response.status);
  return response.json();
}
const sample = await request("/demo/de/bike/modell.json");
const { check } = await request("/v1/validate", sample);
console.log(check.kind, check.answered, "/", check.total);
console.log("Missing fields", check.missing.length, check.missing.slice(0, 5).join(", "));
