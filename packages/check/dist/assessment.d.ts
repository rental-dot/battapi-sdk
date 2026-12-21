export declare const PROFILE = "EU \u00B7 v5 \u00B7 23.12.2026";
export declare const GUIDE_PDF = "https://single-market-economy.ec.europa.eu/document/download/cd1e5e6c-4a4a-4b99-995a-49eb6916187e_en?filename=DigitalBatteriesPassport-datapointbycategory.pdf";
export declare const LAW = "https://eur-lex.europa.eu/eli/reg/2023/1542/oj/";
export declare const GUIDANCE = "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/eu-digital-product-passport-faq-batteries_en";
export type Scope = {
    category?: string;
    energy?: string | number;
    rechargeable?: string;
    bms?: string;
    stationary?: string;
    cyclic?: string;
    used?: string;
    endProduct?: string;
};
export type Group = 'initial' | 'conditional' | 'operating' | 'deferred' | 'other' | 'outside';
export type Entry = {
    n: number;
    keys: string[];
    role: string;
    de: string;
    en: string;
    group: Group;
    documented: boolean;
    pending: string[];
};
export type Normal = 'passport' | 'light' | 'component' | 'unknown';
export declare function kwh(s: unknown): number | undefined;
export declare function applies(s: Scope): Normal;
export declare function assess(scope: Scope, input?: Record<string, unknown>): {
    profile: string;
    mode: Normal;
    groups: Record<Group, Entry[]>;
    entries: Entry[];
    links: string[];
    missing: Entry[];
    readyForPublication: false;
};
export declare const labelsOf: (k: string, en?: boolean) => string;
