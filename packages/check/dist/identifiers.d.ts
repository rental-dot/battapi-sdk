/** Verifies the check digit and formats an already allocated GTIN. No assignment is made. */
export declare function gtin14(value: string): string;
/** Deliberately conservative subset of AI 21, safe as one URL path segment. */
export declare const serial21: (v: string) => string;
/** Builds the HTTPS form for a GTIN and serial, never checks resolver ownership. */
export declare function digitalLink(resolver: string, gtin: string, serial: string): string;
/** Preview only. Caller supplies an assigned issuing agency code, company identifier and unique suffix.
 * Actual syntax and allocation rules of the issuing agency take precedence. No ID or ISO certification is issued. */
export declare function issuerPattern(issuer: string, company: string, suffix: string): {
    issuer: string;
    company: string;
    suffix: string;
    candidate: string;
    assigned: false;
    verified: false;
};
