// src/fields.json
var fields_default = {
  upi: [
    1,
    "Eindeutige Produktkennung",
    "Unique product identifier",
    "public"
  ],
  model: [
    7,
    "Modellbezeichnung",
    "Model",
    "public"
  ],
  manufacturer: [
    3,
    "Hersteller",
    "Manufacturer",
    "public"
  ],
  category: [
    6,
    "Batteriekategorie",
    "Battery category",
    "public"
  ],
  chemistry: [
    12,
    "Zellchemie",
    "Chemistry",
    "public"
  ],
  capacityAh: [
    11,
    "Kapazität",
    "Capacity",
    "public"
  ],
  nominalVoltage: [
    27,
    "Nennspannung",
    "Nominal voltage",
    "public"
  ],
  weight: [
    10,
    "Gewicht",
    "Weight",
    "public"
  ],
  registrant: [
    2,
    "Verantwortlicher Wirtschaftsakteur",
    "Responsible operator",
    "public"
  ],
  address: [
    4,
    "Postanschrift des Herstellers",
    "Manufacturer address",
    "public"
  ],
  website: [
    5,
    "Website",
    "Website",
    "public"
  ],
  email: [
    5,
    "Kontaktadresse",
    "Email",
    "public"
  ],
  batch: [
    7,
    "Chargennummer",
    "Batch",
    "public"
  ],
  city: [
    8,
    "Herstellungsort",
    "Production city",
    "public"
  ],
  country: [
    8,
    "Herstellungsland (ISO, z. B. DE)",
    "Production country",
    "public"
  ],
  made: [
    9,
    "Herstellungsmonat",
    "Production month",
    "public"
  ],
  otherChemistry: [
    12,
    "Bezeichnung der anderen Chemie",
    "Other chemistry",
    "public"
  ],
  hazards: [
    13,
    "Gefahrstoffe außer Hg, Cd und Pb",
    "Hazardous substances",
    "public"
  ],
  agent: [
    14,
    "Geeignetes Löschmittel laut Hersteller",
    "Fire extinguishing agent",
    "public"
  ],
  raw: [
    15,
    "Kritische Rohstoffe über 0,1 Gew.-%",
    "Critical raw materials",
    "public"
  ],
  composition: [
    16,
    "Zusammensetzung aus 12, 13 und 15",
    "Composition",
    "public"
  ],
  carbonDeclaration: [
    17,
    "CO₂-Erklärung",
    "Carbon footprint declaration",
    "internal"
  ],
  carbonLabel: [
    18,
    "CO₂-Klasse",
    "Carbon label",
    "internal"
  ],
  dueDiligence: [
    19,
    "Sorgfaltsbericht",
    "Due diligence",
    "internal"
  ],
  cobalt: [
    20,
    "Rezyklat Kobalt",
    "Recycled cobalt",
    "internal"
  ],
  lithium: [
    21,
    "Rezyklat Lithium",
    "Recycled lithium",
    "internal"
  ],
  nickel: [
    22,
    "Rezyklat Nickel",
    "Recycled nickel",
    "internal"
  ],
  lead: [
    23,
    "Rezyklat Blei",
    "Recycled lead",
    "internal"
  ],
  renewableContentShare: [
    24,
    "Anteil erneuerbarer Quellen",
    "Renewable content",
    "public"
  ],
  ratedPublic: [
    25,
    "Bemessungskapazität aus 11",
    "Rated performance",
    "public"
  ],
  minimalVoltage: [
    26,
    "Mindestspannung",
    "Minimum voltage",
    "public"
  ],
  maximumVoltage: [
    28,
    "Höchstspannung",
    "Maximum voltage",
    "public"
  ],
  originalPowerCapability: [
    29,
    "Ursprüngliche Leistung",
    "Original power",
    "public"
  ],
  powerLimit: [
    30,
    "Leistungsgrenze",
    "Power limit",
    "public"
  ],
  expectedLifetimeCycles: [
    31,
    "Erwartete Lebensdauer",
    "Expected lifetime in cycles",
    "public"
  ],
  capacityExhaustionThreshold: [
    33,
    "Erschöpfungsschwelle",
    "Capacity exhaustion threshold",
    "public"
  ],
  tempLow: [
    34,
    "Lagertemperatur min.",
    "Minimum storage temperature",
    "public"
  ],
  tempHigh: [
    34,
    "Lagertemperatur max.",
    "Maximum storage temperature",
    "public"
  ],
  commercialWarrantyPeriod: [
    35,
    "Herstellergarantie",
    "Commercial warranty",
    "public"
  ],
  initialRoundTripEnergyEfficiency: [
    36,
    "Wirkungsgrad zu Beginn",
    "Initial efficiency",
    "public"
  ],
  roundTripEfficiencyAtHalfCycleLife: [
    37,
    "Wirkungsgrad nach halber Lebensdauer",
    "Half-life efficiency",
    "public"
  ],
  internalCellResistance: [
    38,
    "Innenwiderstand der Zelle",
    "Cell resistance",
    "public"
  ],
  internalPackResistance: [
    38,
    "Innenwiderstand des Packs",
    "Pack resistance",
    "public"
  ],
  cycleLifeChargeCRate: [
    39,
    "Laderate des Zyklentests",
    "Charge C-rate",
    "public"
  ],
  cycleLifeDischargeCRate: [
    40,
    "Entladerate des Zyklentests",
    "Discharge C-rate",
    "public"
  ],
  cycleLifeReferenceTest: [
    32,
    "Referenztest für Zyklen",
    "Reference cycle test",
    "public"
  ],
  tempTest: [
    34,
    "Referenztest zur Lagerung",
    "Storage test reference",
    "public"
  ],
  collection: [
    41,
    "Symbol für getrennte Sammlung vorhanden",
    "Separate collection mark",
    "public"
  ],
  symbols: [
    42,
    "Chemische Kennzeichnung",
    "Chemical marking",
    "public"
  ],
  declaration: [
    43,
    "EU-Konformitätserklärung",
    "EU declaration of conformity",
    "public"
  ],
  disposal: [
    44,
    "Abfallvermeidung und Rückgabe",
    "Prevention and return of waste",
    "public"
  ],
  instructions: [
    45,
    "Digitale Gebrauchsanweisung",
    "Digital instructions",
    "internal"
  ],
  detailedComposition: [
    46,
    "Detaillierte Zellzusammensetzung",
    "Detailed composition",
    "legitimate_interest"
  ],
  sparePartReplacementDetails: [
    47,
    "Ersatzteile und Bezugsquellen",
    "Spare parts and suppliers",
    "legitimate_interest"
  ],
  dismantlingInformation: [
    48,
    "Demontageanleitung",
    "Disassembly instructions",
    "legitimate_interest"
  ],
  safetyMeasures: [
    49,
    "Schutzmaßnahmen",
    "Safety measures",
    "legitimate_interest"
  ],
  complianceTestReportResults: [
    50,
    "Prüfberichte zur Konformität",
    "Compliance test reports",
    "authority"
  ],
  ratedCapacity: [
    51,
    "Bemessungskapazität",
    "Rated capacity",
    "legitimate_interest"
  ],
  capacityFade: [
    52,
    "Kapazitätsverlust",
    "Capacity fade",
    "legitimate_interest"
  ],
  powerCapability: [
    53,
    "Leistung",
    "Power capability",
    "legitimate_interest"
  ],
  powerFade: [
    54,
    "Leistungsverlust",
    "Power fade",
    "legitimate_interest"
  ],
  internalResistance: [
    55,
    "Innenwiderstand",
    "Internal resistance",
    "legitimate_interest"
  ],
  internalResistanceIncrease: [
    56,
    "Widerstandszunahme",
    "Resistance increase",
    "legitimate_interest"
  ],
  roundTripEnergyEfficiency: [
    57,
    "Aktueller Wirkungsgrad",
    "Current round-trip efficiency",
    "legitimate_interest"
  ],
  roundTripEnergyEfficiencyFade: [
    58,
    "Wirkungsgradverlust",
    "Efficiency fade",
    "legitimate_interest"
  ],
  expectedLifetimeCyclesRest: [
    59,
    "Verbleibende Zyklen",
    "Cycles remaining",
    "legitimate_interest"
  ],
  expectedLifetimeYears: [
    60,
    "Erwartete Lebensdauer",
    "Expected lifetime in years",
    "legitimate_interest"
  ],
  stateOfCertifiedEnergy: [
    61,
    "Zertifizierter Energiezustand (SOCE)",
    "State of certified energy",
    "legitimate_interest"
  ],
  remainingCapacity: [
    62,
    "Restkapazität",
    "Remaining capacity",
    "legitimate_interest"
  ],
  remainingPowerCapability: [
    63,
    "Restleistung",
    "Remaining power",
    "legitimate_interest"
  ],
  remainingRoundTripEfficiency: [
    64,
    "Restwirkungsgrad",
    "Remaining efficiency",
    "legitimate_interest"
  ],
  selfDischargingRate: [
    65,
    "Selbstentladungsrate",
    "Self-discharge rate",
    "legitimate_interest"
  ],
  ohmicResistance: [
    66,
    "Ohmscher Widerstand",
    "Ohmic resistance",
    "legitimate_interest"
  ],
  batteryStatus: [
    67,
    "Batteriestatus",
    "Battery status",
    "legitimate_interest"
  ],
  cycles: [
    68,
    "Lade- und Entladezyklen",
    "Charge and discharge cycles",
    "legitimate_interest"
  ],
  negativeEvents: [
    69,
    "Besondere Vorkommnisse",
    "Negative events",
    "legitimate_interest"
  ],
  environmentalConditionHistogramSet: [
    70,
    "Umgebungsbedingungen (JSON)",
    "Environmental histogram",
    "legitimate_interest"
  ],
  stateOfChargeHistogram: [
    71,
    "Ladezustandsverteilung (JSON)",
    "State of charge histogram",
    "legitimate_interest"
  ]
};

// src/assessment.ts
var PROFILE = "EU · v5 · 23.12.2026";
var GUIDE_PDF = "https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=DigitalBatteriesPassport-datapointbycategory.pdf";
var LAW = "https://eur-lex.europa.eu/eli/reg/2023/1542/oj/";
var GUIDANCE = "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en";
function kwh(s) {
  if (typeof s === "number") return Number.isFinite(s) && s > 0 ? s : void 0;
  if (typeof s !== "string") return;
  const m = s.trim().match(/^(\d{1,8}(?:[.,]\d{1,8})?)\s*(k?Wh)?$/i);
  if (!m) return;
  const n = Number(m[1].replace(",", ".")) / (m[2]?.toLowerCase() === "wh" ? 1e3 : 1);
  return n > 0 ? n : void 0;
}
function applies(s) {
  if (s.category === "CELL" || s.endProduct === "no") return "component";
  if (s.category === "EVB" || s.category === "LMT") return "passport";
  if (s.category === "PORTABLE" || s.category === "SLI") return "light";
  if (s.category !== "IND") return "unknown";
  const energy = kwh(s.energy);
  return energy === void 0 ? "unknown" : energy > 2 ? "passport" : "light";
}
var mustHave = ["manufacturer", "address", "model", "category", "chemistry", "collection", "labelInfo", "declaration", "disposal"];
var all = Object.entries(fields_default);
function conditions(n, s) {
  if ([17, 18, 19, 20, 21, 22, 23, 45].includes(n)) return "deferred";
  if ([5, 16, 25, 40].includes(n)) return "other";
  if ([13, 35, 42].includes(n)) return "conditional";
  if (n === 33 && s.category !== "EVB" || n === 61 && s.category !== "EVB") return "outside";
  if (n >= 62 && n <= 66) {
    if (s.category === "EVB" || s.bms === "no" || s.category === "IND" && s.stationary === "no") return "outside";
    if (s.bms !== "yes" || s.category === "IND" && s.stationary !== "yes") return "conditional";
    return "operating";
  }
  if (n >= 68 && n <= 71) return "operating";
  if (s.category === "IND" && [31, 32, 36, 37, 39].includes(n)) return s.cyclic === "no" && [31, 32, 39].includes(n) ? "outside" : "conditional";
  if (s.category === "IND" && n >= 51 && n <= 60) {
    if (s.rechargeable === "no" || n === 59 && s.cyclic === "no") return "outside";
    if (s.rechargeable !== "yes" || n === 59 && s.cyclic !== "yes") return "conditional";
  }
  if (n === 51) return "other";
  if ([57, 58].includes(n)) return "conditional";
  if (n === 61) return s.used === "yes" ? "initial" : "operating";
  return "initial";
}
function present(k, v) {
  if (v == null || v === "" || v === false || Array.isArray(v) && v.length === 0 || typeof v === "string" && (!v.trim() || /^(?:-|n\/?a|unknown|unbekannt)$/i.test(v.trim()))) return false;
  if (k === "collection" && v === "no") return false;
  if (["capacityAh", "energy", "weight", "nominalVoltage", "minimalVoltage", "maximumVoltage"].includes(k)) return kwh(v) !== void 0;
  return true;
}
function assess(scope, input = {}) {
  const mode = applies(scope), fields2 = { ...input, category: scope.category };
  const entries = [];
  const groups = { initial: [], conditional: [], operating: [], deferred: [], other: [], outside: [] };
  if (mode === "passport") {
    for (let n = 1; n <= 71; n++) {
      const rows = all.filter(([, a]) => a[0] === n), ks = rows.map(([k]) => k).filter((k) => !(n === 7 && k === "batch" || n === 12 && k === "otherChemistry" && fields2.chemistry !== "otherChemistry"));
      const labels = rows.filter(([k]) => ks.includes(k)).map(([, v]) => v), group = conditions(n, scope);
      const any = (a) => a.some((k) => present(k, fields2[k]));
      const pending = n === 51 && any(["capacityAh"]) || n === 7 && any(["model", "batch", "serial"]) || n === 5 && any(["website", "email"]) ? [] : ks.filter((k) => !present(k, fields2[k]));
      const entry = { n, role: String(labels[0][3]), keys: ks, de: labels.map((a) => String(a[1])).join(" / "), en: labels.map((a) => String(a[2])).join(" / "), group, documented: !pending.length, pending };
      entries.push(entry);
      groups[group].push(entry);
    }
  }
  const missing = groups.initial.filter((x) => !x.documented), links = mode === "light" ? mustHave.filter((k) => !present(k, fields2[k])) : [];
  return { profile: PROFILE, mode, groups, entries, links, missing, readyForPublication: false };
}
var labelsOf = (k, en = false) => {
  const a = all.find(([name]) => name === k)?.[1];
  return a ? String(a[en ? 2 : 1]) : { labelInfo: en ? "Labelling information" : "Kennzeichnungsangaben" }[k] || k;
};

// src/shape.json
var shape_default = {
  upi: [
    "text",
    "",
    []
  ],
  model: [
    "text",
    "",
    []
  ],
  manufacturer: [
    "text",
    "",
    []
  ],
  category: [
    "select",
    "",
    [
      "LMT",
      "EVB",
      "IND",
      "PORTABLE",
      "SLI"
    ]
  ],
  gtin: [
    "gtin",
    "",
    []
  ],
  energy: [
    "number",
    "kWh",
    []
  ],
  chemistry: [
    "select",
    "",
    [
      "lithiumIonLFP",
      "lithiumIonNMC",
      "lithiumIonNCA",
      "lithiumIonLMO",
      "lithiumIonLCO",
      "sodiumIon",
      "lithiumMetal",
      "nickelMetalHydride",
      "nickelCadmium",
      "leadAcid",
      "otherChemistry"
    ]
  ],
  capacityAh: [
    "number",
    "Ah",
    []
  ],
  nominalVoltage: [
    "number",
    "V",
    []
  ],
  weight: [
    "number",
    "kg",
    []
  ],
  registrant: [
    "text",
    "",
    []
  ],
  address: [
    "text",
    "",
    []
  ],
  website: [
    "url",
    "",
    []
  ],
  email: [
    "email",
    "",
    []
  ],
  batch: [
    "text",
    "",
    []
  ],
  city: [
    "text",
    "",
    []
  ],
  country: [
    "country",
    "",
    []
  ],
  made: [
    "month",
    "",
    []
  ],
  rechargeable: [
    "select",
    "",
    [
      "yes",
      "no"
    ]
  ],
  bms: [
    "select",
    "",
    [
      "yes",
      "no"
    ]
  ],
  stationary: [
    "select",
    "",
    [
      "yes",
      "no"
    ]
  ],
  otherChemistry: [
    "text",
    "",
    []
  ],
  hazards: [
    "textarea",
    "",
    []
  ],
  agent: [
    "textarea",
    "",
    []
  ],
  raw: [
    "tags",
    "",
    [
      "antimony",
      "arsenic",
      "bauxiteAluminaAluminium",
      "baryte",
      "beryllium",
      "bismuth",
      "boron",
      "cobalt",
      "cokingCoal",
      "copper",
      "feldspar",
      "fluorspar",
      "gallium",
      "germanium",
      "hafnium",
      "helium",
      "heavyRareEarthElements",
      "lightRareEarthElements",
      "lithium",
      "magnesium",
      "manganese",
      "graphite",
      "nickelBatteryGrade",
      "niobium",
      "phosphateRock",
      "phosphorus",
      "platinumGroupMetals",
      "scandium",
      "siliconMetal",
      "strontium",
      "tantalum",
      "titaniumMetal",
      "tungsten",
      "vanadium",
      "none"
    ]
  ],
  composition: [
    "text",
    "",
    []
  ],
  carbonDeclaration: [
    "text",
    "",
    []
  ],
  carbonLabel: [
    "text",
    "",
    []
  ],
  dueDiligence: [
    "text",
    "",
    []
  ],
  cobalt: [
    "number",
    "%",
    []
  ],
  lithium: [
    "number",
    "%",
    []
  ],
  nickel: [
    "number",
    "%",
    []
  ],
  lead: [
    "number",
    "%",
    []
  ],
  renewableContentShare: [
    "number",
    "%",
    []
  ],
  ratedPublic: [
    "text",
    "",
    []
  ],
  minimalVoltage: [
    "number",
    "V",
    []
  ],
  maximumVoltage: [
    "number",
    "V",
    []
  ],
  originalPowerCapability: [
    "number",
    "W",
    []
  ],
  powerLimit: [
    "number",
    "W",
    []
  ],
  expectedLifetimeCycles: [
    "number",
    "Zyklen",
    []
  ],
  capacityExhaustionThreshold: [
    "number",
    "%",
    []
  ],
  tempLow: [
    "number",
    "°C",
    []
  ],
  tempHigh: [
    "number",
    "°C",
    []
  ],
  commercialWarrantyPeriod: [
    "number",
    "Monate",
    []
  ],
  initialRoundTripEnergyEfficiency: [
    "number",
    "%",
    []
  ],
  roundTripEfficiencyAtHalfCycleLife: [
    "number",
    "%",
    []
  ],
  internalCellResistance: [
    "number",
    "Ω",
    []
  ],
  internalPackResistance: [
    "number",
    "Ω",
    []
  ],
  cycleLifeChargeCRate: [
    "number",
    "C",
    []
  ],
  cycleLifeDischargeCRate: [
    "number",
    "C",
    []
  ],
  cycleLifeReferenceTest: [
    "text",
    "",
    []
  ],
  tempTest: [
    "text",
    "",
    []
  ],
  collection: [
    "select",
    "",
    [
      "yes",
      "no"
    ]
  ],
  symbols: [
    "select",
    "",
    [
      "noneSymbol",
      "cadmiumSymbol",
      "leadSymbol",
      "both"
    ]
  ],
  declaration: [
    "document",
    "",
    []
  ],
  disposal: [
    "textarea",
    "",
    []
  ],
  instructions: [
    "url",
    "",
    []
  ],
  labelInfo: [
    "textarea",
    "",
    []
  ],
  detailedComposition: [
    "textarea",
    "",
    []
  ],
  sparePartReplacementDetails: [
    "document",
    "",
    []
  ],
  dismantlingInformation: [
    "document",
    "",
    []
  ],
  safetyMeasures: [
    "document",
    "",
    []
  ],
  complianceTestReportResults: [
    "document",
    "",
    []
  ],
  ratedCapacity: [
    "number",
    "Ah",
    []
  ],
  capacityFade: [
    "number",
    "%",
    []
  ],
  powerCapability: [
    "number",
    "W",
    []
  ],
  powerFade: [
    "number",
    "%",
    []
  ],
  internalResistance: [
    "number",
    "Ω",
    []
  ],
  internalResistanceIncrease: [
    "number",
    "%",
    []
  ],
  roundTripEnergyEfficiency: [
    "number",
    "%",
    []
  ],
  roundTripEnergyEfficiencyFade: [
    "number",
    "%",
    []
  ],
  expectedLifetimeCyclesRest: [
    "number",
    "Zyklen",
    []
  ],
  expectedLifetimeYears: [
    "number",
    "Jahre",
    []
  ],
  stateOfCertifiedEnergy: [
    "number",
    "%",
    []
  ],
  remainingCapacity: [
    "number",
    "Ah",
    []
  ],
  remainingPowerCapability: [
    "number",
    "W",
    []
  ],
  remainingRoundTripEfficiency: [
    "number",
    "%",
    []
  ],
  selfDischargingRate: [
    "number",
    "%/Jahr",
    []
  ],
  ohmicResistance: [
    "number",
    "Ω",
    []
  ],
  batteryStatus: [
    "select",
    "",
    [
      "original",
      "reused",
      "repurposed",
      "remanufactured",
      "waste"
    ]
  ],
  cycles: [
    "number",
    "Zyklen",
    []
  ],
  negativeEvents: [
    "textarea",
    "",
    []
  ],
  environmentalConditionHistogramSet: [
    "json",
    "",
    []
  ],
  stateOfChargeHistogram: [
    "json",
    "",
    []
  ],
  voluntaryData: [
    "json",
    "",
    []
  ]
};

// src/structured.ts
var types = shape_default;
var fields = fields_default;
var normalizeKey = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9\u3400-\u9fff]/g, "");
var aliases = /* @__PURE__ */ new Map();
function map(k, ...labels) {
  for (const v of labels) if (v) aliases.set(normalizeKey(v), k);
}
for (const [k, f] of Object.entries(types)) {
  const unit = String(f[1]), a = fields[k];
  map(k, k, unit ? k + " " + unit : "");
  if (a) for (const label of [String(a[1]), String(a[2])]) {
    map(k, label);
    if (unit) map(k, label + " " + unit);
  }
}
for (const [k, f] of Object.entries({
  model: ["Model number", "Model name", "Modellnummer", "Modellbezeichnung", "SKU model", "产品型号", "型号", "规格型号", "电池型号", "Model no"],
  category: ["Battery type code", "电池类别", "类别", "Kategorie"],
  manufacturer: ["Manufacturer name", "Herstellername", "制造商", "生产厂家", "制造商名称", "生产商"],
  country: ["Country of manufacture", "Fertigungsland", "制造国"],
  city: ["Manufacturing city", "Fertigungsort", "制造城市"],
  made: ["Date of manufacture", "Manufacture date", "Herstellungsdatum", "生产年月", "生产日期"],
  address: ["Manufacturer address", "Herstelleranschrift", "制造商地址"],
  batch: ["Lot number", "Batch number", "Losnummer", "Chargenkennzeichnung", "批号"],
  capacityAh: ["Rated capacity Ah", "Nominal capacity (Ah)", "Kapazität (Ah)", "Nennkapazität (Ah)", "额定容量Ah", "标称容量Ah", "容量Ah"],
  nominalVoltage: ["Voltage V", "Nennspannung", "Nennspannung V", "Spannung V", "额定电压V", "标称电压V", "电压V"],
  minimalVoltage: ["Min voltage V", "Minimum voltage V", "Minimalspannung V", "最低电压V"],
  maximumVoltage: ["Max voltage V", "Maximum voltage V", "Maximalspannung V", "最高电压V"],
  energy: ["Energy kWh", "Nennenergie kWh", "Energie kWh", "额定能量kWh", "能量kWh"],
  weight: ["Gewicht kg", "Mass kg", "重量kg", "质量kg"],
  chemistry: ["Zellchemie", "Battery chemistry", "化学体系", "化学成分", "电池化学成分"],
  expectedLifetimeCycles: ["Expected lifetime cycles", "Cycle durability cycles", "Erwartete Zyklenzahl", "预期循环寿命"],
  cycles: ["Number of cycles in use", "Actual charge cycles", "Absolvierte Zyklen", "已循环次数"],
  batteryStatus: ["Batteriestatus", "电池状态"],
  collection: ["Separates Sammelsymbol", "Separate collection symbol", "分类收集标志"],
  rechargeable: ["Wiederaufladbar", "Aufladbar", "可充电"],
  stationary: ["Stationärer Speicher", "Stationary storage", "固定式储能"],
  bms: ["Batteriemanagementsystem", "Battery management system", "电池管理系统"],
  serial: ["Serial", "Serial number", "S/N", "Seriennummer", "序列号"],
  gtin: ["EAN", "EAN13", "GTIN-14", "条码"]
})) {
  map(k, ...f);
}
var identify = (s) => aliases.get(normalizeKey(s));
var canBeZero = (k) => [17, 20, 21, 22, 23, 24, 33, 34, 36, 37, 52, 54, 56, 57, 58, 61, 62, 63, 64, 65, 68].includes(Number(fields[k]?.[0])) || k === "soh";
var categories = { IND: ["industrie", "Industriebatterie", "industrial", "Industrial battery", "工业电池"], LMT: ["LV", "Light means of transport", "LV-Batterie", "轻型交通工具电池"], EVB: ["EV", "Electric vehicle", "Elektrofahrzeugbatterie", "电动汽车电池"], SLI: ["Starterbatterie", "Starting lighting ignition", "启动电池"], PORTABLE: ["Gerätebatterie", "Portable battery", "便携式电池"] };
function categoryName(v) {
  const key = normalizeKey(v);
  return Object.keys(categories).find((c) => [c, ...categories[c]].some((n) => normalizeKey(n) === key));
}
function normalizeChoice(v) {
  return /^(?:ja|yes|y|true|1|是)$/i.test(v) ? "yes" : /^(?:nein|no|n|false|0|否)$/i.test(v) ? "no" : v;
}
function convert(v, src, target) {
  if (src === target) return v;
  if (!src || !target) return;
  const families = [["mΩ", "Ω", 1e-3], ["mAh", "Ah", 1e-3], ["mV", "V", 1e-3], ["kW", "W", 1e3], ["Wh", "kWh", 1e-3], ["g", "kg", 1e-3], ["Jahre", "Monate", 12], ["Monate", "Jahre", 1 / 12]];
  const f = families.find(([from, to]) => src === from && to === target);
  return f ? v * f[2] : void 0;
}
function asValue(k, raw) {
  if (!Object.hasOwn(types, k) || raw == null || typeof raw === "object" && !Array.isArray(raw)) return;
  let v = String(raw).normalize("NFKC").trim();
  if (!v || v.length > 350 || /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(v) || /^(?:[-–—]|unknown|n\.?a\.?|n\/a|unbekannt|null|undefined|tbd|offen|keine Angabe)$/i.test(v)) return;
  const [kind, unit, values] = types[k], opts = values;
  if (kind === "number") {
    const m = v.match(/^([+-]?\d{1,12}(?:[.,]\d{1,8})?)\s*(kWh|Wh|mAh|Ah|mV|V|kW|W|kg|g|mΩ|Ω|mOhm|Ohm|°C|C|%|%\/Jahr|%\/year|[Zz]yklen|[Cc]ycles?|[Mm]onths?|[Mm]onate?|[Yy]ears?|[Jj]ahre?)?$/);
    if (!m) return;
    const n = Number(m[1].replace(",", ".")), u = String(unit), s = (m[2] || u).replace("Ohm", "Ω").replace(/^(?:months?|monate?)$/i, "Monate").replace(/^(?:years?|jahre?)$/i, "Jahre").replace(/^(?:zyklen|cycles?)$/i, "Zyklen").replace("%/year", "%/Jahr");
    const val = convert(n, s, u);
    if (val === void 0 || !Number.isFinite(val) || Math.abs(val) > 1e10 || u === "°C" && (val < -90 || val > 500) || u !== "°C" && val < 0 || val === 0 && !canBeZero(k) || u === "%" && val > 100 && k !== "internalResistanceIncrease" || ["Monate", "Zyklen"].includes(u) && !Number.isInteger(val)) return;
    return Number(val.toFixed(8));
  }
  if (k === "category") return categoryName(v);
  if (kind === "gtin") return /^(?:\d{8}|\d{12,14})$/.test(v) && !/^0+$/.test(v) && [...v].reverse().reduce((n, c, i) => n + Number(c) * (i % 2 ? 3 : 1), 0) % 10 === 0 ? v.padStart(14, "0") : void 0;
  if (kind === "select") {
    if (opts.includes("yes")) v = normalizeChoice(v);
    return opts.find((opt) => opt.toLowerCase() === v.toLowerCase());
  }
  if (kind === "tags") {
    const chosen = v.split(/\s*[,|;，]\s*/).filter(Boolean).map((s) => s.trim());
    if (!chosen.length || chosen.some((s) => !opts.includes(s))) return;
    return [...new Set(chosen)];
  }
  if (kind === "email") return /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(v) ? v : void 0;
  if (kind === "country") return /^[a-z]{2}$/i.test(v) ? v.toUpperCase() : void 0;
  if (kind === "month") {
    const m = v.match(/^(19\d\d|20\d\d)[-/.年](0?[1-9]|1[012])(?:月|[-/.](?:0?[1-9]|[12]\d|3[01]))?$/);
    return m ? m[1] + "-" + m[2].padStart(2, "0") : void 0;
  }
  if (kind === "url") {
    try {
      const u = new URL(v);
      return u.protocol === "https:" && u.hostname.includes(".") && !u.username && !u.password ? v : void 0;
    } catch {
      return;
    }
  }
  if (kind === "json" || kind === "document") return;
  if (/^[=+@<>]/.test(v) || v.length > 145 || /[<>]/.test(v)) return;
  return v;
}

// src/identifiers.ts
function segment(value, pattern, label) {
  if (typeof value !== "string" || !pattern.test(value)) throw new RangeError(label);
  return value;
}
function gtin14(value) {
  const v = asValue("gtin", segment(value, /^(?:\d{8}|\d{12,14})$/, "GTIN format"));
  if (typeof v !== "string") throw new RangeError("GTIN check digit or length");
  return v;
}
var serial21 = (v) => segment(v, /^[A-Za-z0-9][A-Za-z0-9_.-]{0,19}$/, "Expected 1–20 safe serial characters");
function digitalLink(resolver, gtin, serial) {
  const u = new URL(resolver);
  if (u.protocol !== "https:" || u.username || u.password || u.search || u.hash || u.port || u.pathname !== "/" || !u.hostname.includes(".") || !/^https:\/\/[a-z0-9.-]+\/?$/i.test(resolver)) throw new RangeError("Use the bare HTTPS resolver origin");
  return u.origin + "/01/" + gtin14(gtin) + "/21/" + serial21(serial);
}
function issuerPattern(issuer, company, suffix) {
  const parts = [segment(issuer, /^[A-Z0-9]{1,6}$/, "Assigned IAC required"), segment(company, /^[A-Z0-9]{1,16}$/, "Assigned CIN required"), segment(suffix, /^[A-Z0-9]{1,24}$/, "Unique suffix required")];
  const candidate = parts.join("");
  if (candidate.length > 35) throw new RangeError("Use a shorter identifier or issuer-specific scheme");
  return { issuer, company, suffix, candidate, assigned: false, verified: false };
}

// src/index.ts
var sandbox = { key: "https://app.battapi.eu/app/keys?lang=en", check: "https://app.battapi.eu/dateicheck?lang=en&src=sdk", pricing: "https://app.battapi.eu/preise?lang=en", docs: "https://battapi.eu/en/docs" };
var alias = /* @__PURE__ */ new Map();
function names(key, items) {
  for (const x of items) alias.set(normalizeKey(x), key);
}
names("energy", ["Energie", "Nennenergie", "Energieinhalt", "Battery energy", "Stored energy", "Rated energy", "Nominal energy", "能量", "标称能量", "额定能量", "电池能量", "能量Wh", "energyWh", "Energie Wh"]);
names("capacityAh", ["Nennkapazität", "Kapazität", "capacitymAh", "标称容量mAh", "额定容量mAh", "Nominal capacity", "Rated capacity", "标称容量", "额定容量", "电池容量", "容量", "Capacity mAh", "capacity"]);
names("nominalVoltage", ["Nominal voltage", "Rated voltage", "Spannung", "电池电压", "电压", "标称电压", "额定电压", "voltage", "Nennspannung mV", "Nominal voltage mV", "voltagemV"]);
names("weight", ["Gewicht", "Masse", "Weight", "重量", "质量", "重量g", "Mass g"]);
names("chemistry", ["Materialsystem", "化学类型", "化学体系", "化学成分", "Chemie"]);
names("category", ["Batterietyp", "battery category", "battery type", "电池类型"]);
names("serial", ["serial", "serial number", "Seriennummer", "序列号"]);
names("endProduct", ["endProduct", "Endprodukt", "Fertigprodukt", "成品"]);
names("cyclic", ["cyclic", "zyklisch", "循环使用"]);
names("used", ["used", "gebraucht", "已使用"]);
var kinds = shape_default;
var get = (raw) => {
  const key = alias.get(normalizeKey(raw)) ?? identify(raw);
  return key;
};
function namedUnit(key, raw) {
  const u = { energy: ["kWh", "Wh"], capacityAh: ["mAh", "Ah"], nominalVoltage: ["mV", "V"], weight: ["kg", "g"] }[key];
  if (!u) return;
  const compact = normalizeKey(raw);
  if (key === "energy" && compact.endsWith("wh")) return compact.endsWith("kwh") ? "kWh" : "Wh";
  if (key === "capacityAh" && compact.endsWith("mah")) return "mAh";
  if (key === "nominalVoltage" && compact.endsWith("mv")) return "mV";
  const name = raw.trim().replace(/[\]\)）】]\s*$/, "");
  return u.find((x) => name.endsWith(x) && (name.length === x.length || /[\W_0-9]/.test(name[name.length - x.length - 1]) || /[A-Z]/.test(x[0]) && x.length > 1 && name.slice(0, -x.length).endsWith("energy")));
}
function jsonsafe(x, level = 0) {
  if (level > 8) return false;
  if (x === null || typeof x === "boolean") return true;
  if (typeof x === "string") return x.length <= 350 && !/[\x00-\x1f<>]/.test(x);
  if (typeof x === "number") return Number.isFinite(x);
  if (Array.isArray(x)) return x.length <= 512 && x.every((y) => jsonsafe(y, level + 1));
  return typeof x === "object" && Object.getPrototypeOf(x) === Object.prototype && Object.keys(x).length <= 100 && Object.entries(x).every(([k, v]) => !["prototype", "__proto__", "constructor"].includes(k) && k.length < 90 && jsonsafe(v, level + 1));
}
function primitive(k, s, field) {
  if (s === null || s === void 0) return;
  if (k === "serial") {
    try {
      return serial21(String(s));
    } catch {
      return;
    }
  }
  if (k === "gtin" && typeof s !== "string") return;
  if (["cyclic", "used", "endProduct"].includes(k)) {
    const v = normalizeChoice(String(s));
    return v === "yes" || v === "no" ? v : void 0;
  }
  if (k === "category" && /^(cell|module|zelle|einzelzelle|电芯|单体电池)$/i.test(String(s).trim())) return "CELL";
  if (k === "chemistry" && /^(?:LFP|LiFePO4|磷酸铁锂|磷酸铁锂电池|lithium iron phosphate)$/i.test(String(s).normalize("NFKC").trim())) return "lithiumIonLFP";
  const [t] = kinds[k];
  if (t === "json") {
    if (typeof s !== "object" || !Object.keys(s).length || !jsonsafe(s)) return;
    return s;
  }
  if (t === "document" || t === "url") {
    if (typeof s !== "string" || s.length > 350 || !/^https:\/\/[^/@\s]+\.[^/@\s]+(?:\/[^\s]*)?$/.test(s) || /[\u0000-\u001f<>\\]/.test(s)) return;
    try {
      const u = new URL(s);
      return u.hostname.includes(".") && !u.username && !u.password ? s : void 0;
    } catch {
      return;
    }
  }
  if (typeof s === "object" && t !== "tags" || Array.isArray(s) && s.some((x2) => typeof x2 !== "string")) return;
  if (t === "email" && String(s).length > 254) return;
  if (t === "month" && typeof s === "string") {
    const parts = s.match(/^(19\d\d|20\d\d)[-/.](\d\d?)[-/.](\d\d?)$/);
    if (parts && new Date(Date.UTC(+parts[1], +parts[2] - 1, +parts[3])).getUTCDate() !== +parts[3]) return;
  }
  if (t === "number") {
    let v = String(s).trim().normalize("NFKC").replace(/毫安时$/, "mAh").replace(/安时$/, "Ah").replace(/千瓦时$/, "kWh").replace(/瓦时$/, "Wh").replace(/伏特?$/, "V").replace(/千克$/, "kg");
    const unit = namedUnit(k, field);
    if (unit && /^\d+(?:[.,]\d+)?$/.test(v) && field !== k) v += " " + unit;
    v = v.replace(/(kwh|wh|mah|ah|mv|v|kg|g)$/i, (m) => ["kWh", "Wh", "mAh", "Ah", "mV", "V", "kg", "g"].find((x3) => x3.toLowerCase() === m.toLowerCase()) || m);
    const x2 = asValue(k, v);
    if (x2 === 0 && ["capacityAh", "energy", "weight", "nominalVoltage"].includes(k)) return;
    return x2;
  }
  if (typeof s === "boolean" && t !== "select") return;
  const x = asValue(k, s);
  if (k === "raw" && Array.isArray(x) && x.includes("none") && x.length !== 1) return;
  return x;
}
function normalizeField(key, raw) {
  if (typeof key !== "string" || !Object.hasOwn(kinds, key) && !["serial", "endProduct", "used", "cyclic"].includes(key)) return;
  return primitive(key, raw, key);
}
function normalize(input) {
  if (!input || typeof input !== "object" || Array.isArray(input) || ![Object.prototype, null].includes(Object.getPrototypeOf(input)) || Object.keys(input).length > 250) throw new TypeError("Expected one JSON record with at most 250 keys");
  const target = {}, issues = [], conflicts = /* @__PURE__ */ new Set();
  const reject = (k, reason) => issues.push({ field: k.slice(0, 95), reason });
  for (const [name, v] of Object.entries(input)) {
    if (name.length > 95 || ["__proto__", "prototype", "constructor"].includes(name)) {
      reject("input", "invalid");
      continue;
    }
    const k = get(name);
    if (!k) {
      reject(name, "unknown");
      continue;
    }
    if (conflicts.has(k)) continue;
    if (typeof v === "string" && ["capacityAh", "nominalVoltage", "energy", "weight"].includes(k) && /^\s*[1-9]\d{0,2}[.,]\d{3}\s*(?:Wh|g|mAh|mV)\s*$/.test(v)) {
      reject(k, "ambiguous_number");
      continue;
    }
    const x = primitive(k, v, name);
    if (x === void 0) {
      reject(k, "invalid");
      continue;
    }
    if (Object.hasOwn(target, k) && JSON.stringify(target[k]) !== JSON.stringify(x)) {
      delete target[k];
      conflicts.add(k);
      reject(k, "conflict");
      continue;
    }
    target[k] = x;
  }
  const b = target;
  const estimateWh = b.nominalVoltage !== void 0 && b.capacityAh !== void 0 ? Number((b.nominalVoltage * b.capacityAh).toFixed(6)) : void 0;
  if (estimateWh !== void 0 && b.energy !== void 0) {
    if (b.energy > 2 !== estimateWh > 2e3 && b.category === "IND" || Math.abs(estimateWh - 1e3 * b.energy) > Math.max(0.5, 0.025 * estimateWh)) reject("energy", "energy_mismatch");
  }
  if (b.minimalVoltage !== void 0 && b.maximumVoltage !== void 0 && b.minimalVoltage > b.maximumVoltage || b.nominalVoltage !== void 0 && ((b.minimalVoltage ?? 0) > b.nominalVoltage || (b.maximumVoltage ?? Infinity) < b.nominalVoltage)) reject("nominalVoltage", "voltage_order");
  if (b.ratedCapacity && b.capacityAh && b.ratedCapacity !== b.capacityAh) reject("ratedCapacity", "cross_check");
  return { data: b, issues, estimateWh };
}
function check(input) {
  const parsed = normalize(input), b = parsed.data;
  const blocked = parsed.issues.some((x) => x.reason !== "unknown");
  const scopeConflict = parsed.issues.some((x) => x.reason !== "unknown" && (["category", "endProduct"].includes(x.field) || b.category === "IND" && ["energy", "nominalVoltage", "capacityAh"].includes(x.field)));
  const profile = assess(scopeConflict ? {} : b, b);
  return { ...parsed, ...profile, blocked, readyForPublication: false, voluntary: { position: 72, documented: !!b.voluntaryData }, reviewRequired: true };
}
export {
  GUIDANCE,
  GUIDE_PDF,
  LAW,
  PROFILE,
  applies,
  assess,
  check,
  digitalLink,
  gtin14,
  issuerPattern,
  kwh,
  labelsOf,
  normalize,
  normalizeField,
  sandbox,
  serial21
};
