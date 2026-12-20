// Join a fictional warehouse list to existing battery links. Node.js 22+.
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const host = "https://battapi.eu";
const gtin = "04012345678901";
const prefix = "/demo/en/bike/01/" + gtin + "/21/";
const stock = [["B-17", "VL-DEMO-003"], ["A-03", "VL-DEMO-001"], ["B-08", "VL-DEMO-002"]];
const header = "gtin;serial;uid;battery_passport_url;battery_info_url;environment;eu_registration_id";

// This exact fixture is unquoted. For other CSV formats use a proper CSV parser.
function match(text) {
  const lines = text.replace(/^\uFEFF/, "").replace(/\r?\n$/, "").split(/\r?\n/);
  if (lines.shift() !== header || text.includes('"')) throw new Error("Unexpected CSV format");
  const expected = new Set(stock.map(([, serial]) => gtin + "/" + serial));
  const links = new Map();
  for (const line of lines) {
    const fields = line.split(";");
    const [code, serial, uid, url, info, environment, registration] = fields;
    const key = code + "/" + serial;
    if (fields.length !== 7 || !expected.has(key) || links.has(key)) {
      throw new Error("Duplicate or unknown GTIN and serial pair");
    }
    if (environment !== "TEST" || info !== "" || registration !== "") {
      throw new Error("Expected unregistered passport samples");
    }
    if (url !== host + prefix + serial || uid !== "DEMO-VL-" + serial.slice(-1)) {
      throw new Error("The test link or ID belongs to another battery");
    }
    links.set(key, url);
  }
  if (links.size !== expected.size) throw new Error("One or more batteries lack a link");
  return stock.map(([bin, serial]) => ({
    bin, gtin, serial, battery_passport_url: links.get(gtin + "/" + serial), environment: "TEST",
  }));
}

// Fetch only known paths, never URLs taken from an imported CSV.
async function get(path, type) {
  const result = await fetch(host + path, {
    headers: { Accept: type }, credentials: "omit", redirect: "error", signal: AbortSignal.timeout(15000),
  });
  if (result.status !== 200 || result.headers.get("content-type")?.split(";")[0] !== type) {
    throw new Error("Unexpected response for " + path);
  }
  const bytes = [];
  let size = 0;
  for await (const chunk of result.body) {
    size += chunk.length;
    if (size > 32768) throw new Error("Unexpected sample size");
    bytes.push(chunk);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(bytes));
}

function verify(row, item) {
  if (
    item.trial !== true || item.example !== true || item.registered !== false ||
    item.kind !== "passport" || item.serial !== row.serial || item.url !== row.battery_passport_url ||
    item.data?.gtin !== row.gtin || item.data?.model !== "Velora 720"
  ) throw new Error("Unexpected scan result for " + row.serial);
}

async function run() {
  const rows = match(await get("/demo/en/bike/links.csv", "text/csv"));
  await Promise.all(rows.map(async (row) => {
    const item = JSON.parse(await get(prefix + row.serial, "application/json"));
    verify(row, item);
  }));
  const columns = ["bin", "gtin", "serial", "battery_passport_url", "environment"];
  return [columns.join(";"), ...rows.map(row => columns.map(key => row[key]).join(";"))].join("\r\n") + "\r\n";
}

export { match, verify, run };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length > 3) throw new Error("Usage: node examples/serials.mjs [new.csv]");
    const data = await run();
    if (process.argv[2]) await writeFile(process.argv[2], data, { flag: "wx" });
    else process.stdout.write(data);
  } catch (error) {
    console.error("Stopped:", error.message);
    process.exitCode = 1;
  }
}
