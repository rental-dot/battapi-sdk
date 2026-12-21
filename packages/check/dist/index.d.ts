import type { BatteryDraft } from './draft.js';
export type { BatteryDraft } from './draft.js';
export type { Entry, Group, Scope, Normal } from './assessment.js';
export { assess, applies, PROFILE, GUIDE_PDF, LAW, GUIDANCE, labelsOf, kwh } from './assessment.js';
export { gtin14, serial21, issuerPattern, digitalLink } from './identifiers.js';
export declare const sandbox: {
    readonly key: "https://app.battapi.eu/app/keys?lang=en";
    readonly check: "https://app.battapi.eu/dateicheck?lang=en&src=sdk";
    readonly pricing: "https://app.battapi.eu/preise?lang=en";
    readonly docs: "https://battapi.eu/en/docs";
};
export type Field = keyof BatteryDraft;
export type Issue = {
    field: string;
    reason: 'unknown' | 'invalid' | 'conflict' | 'energy_mismatch' | 'voltage_order' | 'ambiguous_number' | 'cross_check';
};
export declare function normalizeField(key: Field, raw: unknown): BatteryDraft[Field] | undefined;
export declare function normalize(input: Record<string, unknown>): {
    data: BatteryDraft;
    issues: Issue[];
    estimateWh: number | undefined;
};
/** Evidence presence is not a conformity judgement. Inferred energy never decides industrial scope. */
export declare function check(input: Record<string, unknown>): {
    blocked: boolean;
    readyForPublication: false;
    voluntary: {
        position: number;
        documented: boolean;
    };
    reviewRequired: true;
    profile: string;
    mode: import("./assessment.js").Normal;
    groups: Record<import("./assessment.js").Group, import("./assessment.js").Entry[]>;
    entries: import("./assessment.js").Entry[];
    links: string[];
    missing: import("./assessment.js").Entry[];
    data: BatteryDraft;
    issues: Issue[];
    estimateWh: number | undefined;
};
