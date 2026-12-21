export declare const normalizeKey: (s: string) => string;
export declare const identify: (s: string) => string | undefined;
export declare const primary: string[];
export declare const additional: (k: string) => boolean;
export declare const hint: (k: string) => boolean;
export declare const unitFor: (k: string) => string;
export declare const canBeZero: (k: string) => boolean;
export declare function categoryName(v: string): string | undefined;
export declare function normalizeChoice(v: string): string;
export declare function asValue(k: string, raw: unknown): string | number | string[] | undefined;
export declare function explicit(line: string, table: boolean): {
    key: string;
    value: string | number;
    unit: string;
} | undefined;
