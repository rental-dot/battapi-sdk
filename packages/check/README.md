# BattAPI  /  Battery passport check

Find the data missing from one product before importing a full catalogue. The SDK runs locally, makes no requests and has no runtime dependencies. It covers the 71 numbered positions in the EU version 5 working profile and keeps the optional position 72 separate. [Source and limitations](NOTICE.md) · [Deutsch](ANLEITUNG.md)

**Try the pilot** · [File or photo](https://app.battapi.eu/dateicheck?lang=en&src=sdk) · [API keys](https://app.battapi.eu/app/keys?lang=en) · [API reference](https://battapi.eu/en/docs) · [Price preview](https://app.battapi.eu/preise?lang=en)

## Run this release locally

Use Node.js 22.12 or newer from this directory. The built files are included.

```sh
node cli.mjs --demo
node cli.mjs --cn
node cli.mjs --api-key
```

If you prefer an npm project, [download the release candidate](https://battapi.eu/battapi-check-0.5.0-rc.1.tgz) and install the archive in an empty test project.

```sh
npm install --ignore-scripts ./battapi-check-0.5.0-rc.1.tgz
npx --offline battapi-check --demo
npx --offline battapi-check --cn
npx --offline battapi-check --api-key
```

The last command prints the sandbox access link. Do not pass keys as CLI options. Only use the provided archive or build your own copy from this repository.

## Check a supplier record

```js
import { check, digitalLink } from '@battapi/check'
const item = check({
  '产品型号': 'TRAIN-48', '类别': '工业电池',
  '额定容量': '100000 mAh', '额定电压': '48 V',
  '额定能量': '4800 Wh', '化学体系': '磷酸铁锂'
})
console.log(item.mode, item.data.energy, item.estimateWh)
console.log(item.missing.map(field => field.en))
console.log(item.groups.deferred.map(field => field.n))
console.log(digitalLink('https://id.example.invalid','04012345678901','TRAIN-0001'))
```

Expected routing is `passport`, declared energy 4.8 kWh and a 4,800 Wh cross-check. `estimateWh` is separate. If the finished industrial battery lacks declared energy, the route stays `unknown`. Exactly 2 kWh is below the passport requirement in this industrial screening rule. An LMT or EV battery can be in scope regardless of that threshold. Set `endProduct: false` for a component before assessing the actual end product. Article 13 information may still be necessary for a `light` result.

## Read the result

- Use `BatteryDraft` for TypeScript fields and `@battapi/check/schema` for the JSON Schema 2020-12 of normalized partial evidence. `@battapi/check/fields` contains both languages, source positions and indicative access roles.
- `initial`, `conditional`, `operating`, `deferred`, `other` and `outside` group checks by context. Unknown equipment or conditions require a decision. A deferred group may still require preparation or a different legal timeline. A filled field only records an input.
- Check every issue, including unmapped supplier keys. `blocked` flags a value that needs correction. `readyForPublication` is always false. A real release additionally requires traceable sources, access controls, the responsible operator and all applicable checks.
- Use `digitalLink` with an allocated GTIN and issuer-compliant serial. It uses a conservative subset of AI 21. `issuerPattern` illustrates the parts of an ISO/IEC 15459-style identifier. Consult the issuing agency before assignment. Neither helper establishes entitlement to an identifier.
- The CLI accepts `--demo`, `--cn`, `--de`, `--schema`, `--tool`, `--api-key`, local JSON or stdin via `-`. Exit codes are 0 for a routed preview, 1 for an invocation or input error, 2 for a blocked or unresolved record. Always read `issues` and `missing`.

## From a trial to an integration

For PDF, photographed labels and OCR use the [local browser reader](https://app.battapi.eu/dateicheck?lang=en&src=sdk). Use only fictional records when trying hosted APIs, including file endpoints. The public gap check needs no signup. The free account unlocks JSON and Chinese image recognition on the web. Digital links for production, role-controlled hosting, payments and registry submission require separate onboarding and approval. The sandbox does not create permanent production passes and cannot confer representation rights.

For source builds run `npm ci`, `npm run build`, `npm test` and `npm pack`. The test suite checks the energy boundary, three language variants, access groups and conflict handling. The source declares a private package to prevent accidental registry publication. The downloadable archive installs locally.
