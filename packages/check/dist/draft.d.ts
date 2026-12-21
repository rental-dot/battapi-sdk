/** Partial evidence only. No completeness or compliance assertion. */
export interface BatteryDraft {
    /** #1 · Unique product identifier */
    upi?: string;
    /** #7 · Model */
    model?: string;
    /** #3 · Manufacturer */
    manufacturer?: string;
    /** #6 · Battery category */
    category?: "LMT" | "EVB" | "IND" | "PORTABLE" | "SLI" | "CELL";
    /** gtin */
    gtin?: string;
    /** energy · kWh */
    energy?: number;
    /** #12 · Chemistry */
    chemistry?: "lithiumIonLFP" | "lithiumIonNMC" | "lithiumIonNCA" | "lithiumIonLMO" | "lithiumIonLCO" | "sodiumIon" | "lithiumMetal" | "nickelMetalHydride" | "nickelCadmium" | "leadAcid" | "otherChemistry";
    /** #11 · Capacity · Ah */
    capacityAh?: number;
    /** #27 · Nominal voltage · V */
    nominalVoltage?: number;
    /** #10 · Weight · kg */
    weight?: number;
    /** #2 · Responsible operator */
    registrant?: string;
    /** #4 · Manufacturer address */
    address?: string;
    /** #5 · Website */
    website?: string;
    /** #5 · Email */
    email?: string;
    /** #7 · Batch */
    batch?: string;
    /** #8 · Production city */
    city?: string;
    /** #8 · Production country */
    country?: string;
    /** #9 · Production month */
    made?: string;
    /** rechargeable */
    rechargeable?: "yes" | "no";
    /** bms */
    bms?: "yes" | "no";
    /** stationary */
    stationary?: "yes" | "no";
    /** #12 · Other chemistry */
    otherChemistry?: string;
    /** #13 · Hazardous substances */
    hazards?: string;
    /** #14 · Fire extinguishing agent */
    agent?: string;
    /** #15 · Critical raw materials */
    raw?: Array<"antimony" | "arsenic" | "bauxiteAluminaAluminium" | "baryte" | "beryllium" | "bismuth" | "boron" | "cobalt" | "cokingCoal" | "copper" | "feldspar" | "fluorspar" | "gallium" | "germanium" | "hafnium" | "helium" | "heavyRareEarthElements" | "lightRareEarthElements" | "lithium" | "magnesium" | "manganese" | "graphite" | "nickelBatteryGrade" | "niobium" | "phosphateRock" | "phosphorus" | "platinumGroupMetals" | "scandium" | "siliconMetal" | "strontium" | "tantalum" | "titaniumMetal" | "tungsten" | "vanadium" | "none">;
    /** #16 · Composition */
    composition?: string;
    /** #17 · Carbon footprint declaration */
    carbonDeclaration?: string;
    /** #18 · Carbon label */
    carbonLabel?: string;
    /** #19 · Due diligence */
    dueDiligence?: string;
    /** #20 · Recycled cobalt · % */
    cobalt?: number;
    /** #21 · Recycled lithium · % */
    lithium?: number;
    /** #22 · Recycled nickel · % */
    nickel?: number;
    /** #23 · Recycled lead · % */
    lead?: number;
    /** #24 · Renewable content · % */
    renewableContentShare?: number;
    /** #25 · Rated performance */
    ratedPublic?: string;
    /** #26 · Minimum voltage · V */
    minimalVoltage?: number;
    /** #28 · Maximum voltage · V */
    maximumVoltage?: number;
    /** #29 · Original power · W */
    originalPowerCapability?: number;
    /** #30 · Power limit · W */
    powerLimit?: number;
    /** #31 · Expected lifetime in cycles · Zyklen */
    expectedLifetimeCycles?: number;
    /** #33 · Capacity exhaustion threshold · % */
    capacityExhaustionThreshold?: number;
    /** #34 · Minimum storage temperature · °C */
    tempLow?: number;
    /** #34 · Maximum storage temperature · °C */
    tempHigh?: number;
    /** #35 · Commercial warranty · Monate */
    commercialWarrantyPeriod?: number;
    /** #36 · Initial efficiency · % */
    initialRoundTripEnergyEfficiency?: number;
    /** #37 · Half-life efficiency · % */
    roundTripEfficiencyAtHalfCycleLife?: number;
    /** #38 · Cell resistance · Ω */
    internalCellResistance?: number;
    /** #38 · Pack resistance · Ω */
    internalPackResistance?: number;
    /** #39 · Charge C-rate · C */
    cycleLifeChargeCRate?: number;
    /** #40 · Discharge C-rate · C */
    cycleLifeDischargeCRate?: number;
    /** #32 · Reference cycle test */
    cycleLifeReferenceTest?: string;
    /** #34 · Storage test reference */
    tempTest?: string;
    /** #41 · Separate collection mark */
    collection?: "yes" | "no";
    /** #42 · Chemical marking */
    symbols?: "noneSymbol" | "cadmiumSymbol" | "leadSymbol" | "both";
    /** #43 · EU declaration of conformity */
    declaration?: string;
    /** #44 · Prevention and return of waste */
    disposal?: string;
    /** #45 · Digital instructions */
    instructions?: string;
    /** labelInfo */
    labelInfo?: string;
    /** #46 · Detailed composition */
    detailedComposition?: string;
    /** #47 · Spare parts and suppliers */
    sparePartReplacementDetails?: string;
    /** #48 · Disassembly instructions */
    dismantlingInformation?: string;
    /** #49 · Safety measures */
    safetyMeasures?: string;
    /** #50 · Compliance test reports */
    complianceTestReportResults?: string;
    /** #51 · Rated capacity · Ah */
    ratedCapacity?: number;
    /** #52 · Capacity fade · % */
    capacityFade?: number;
    /** #53 · Power capability · W */
    powerCapability?: number;
    /** #54 · Power fade · % */
    powerFade?: number;
    /** #55 · Internal resistance · Ω */
    internalResistance?: number;
    /** #56 · Resistance increase · % */
    internalResistanceIncrease?: number;
    /** #57 · Current round-trip efficiency · % */
    roundTripEnergyEfficiency?: number;
    /** #58 · Efficiency fade · % */
    roundTripEnergyEfficiencyFade?: number;
    /** #59 · Cycles remaining · Zyklen */
    expectedLifetimeCyclesRest?: number;
    /** #60 · Expected lifetime in years · Jahre */
    expectedLifetimeYears?: number;
    /** #61 · State of certified energy · % */
    stateOfCertifiedEnergy?: number;
    /** #62 · Remaining capacity · Ah */
    remainingCapacity?: number;
    /** #63 · Remaining power · W */
    remainingPowerCapability?: number;
    /** #64 · Remaining efficiency · % */
    remainingRoundTripEfficiency?: number;
    /** #65 · Self-discharge rate · %/Jahr */
    selfDischargingRate?: number;
    /** #66 · Ohmic resistance · Ω */
    ohmicResistance?: number;
    /** #67 · Battery status */
    batteryStatus?: "original" | "reused" | "repurposed" | "remanufactured" | "waste";
    /** #68 · Charge and discharge cycles · Zyklen */
    cycles?: number;
    /** #69 · Negative events */
    negativeEvents?: string;
    /** #70 · Environmental histogram */
    environmentalConditionHistogramSet?: Record<string, unknown> | unknown[];
    /** #71 · State of charge histogram */
    stateOfChargeHistogram?: Record<string, unknown> | unknown[];
    /** #72 · Voluntary information */
    voluntaryData?: Record<string, unknown> | unknown[];
    /** #7 · Serial number */
    serial?: string;
    /** cyclic */
    cyclic?: "yes" | "no";
    /** used */
    used?: "yes" | "no";
    /** endProduct */
    endProduct?: "yes" | "no";
}
