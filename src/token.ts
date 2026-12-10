import { COMBINATIONS, PARTS } from "./parts";
import type { CritterChoices } from "./types";

// Token v1: "1" + the packed choices as exactly 4 base64url digits, most significant first.
// Packing is mixed-radix in PARTS order: n = (((palette*6 + body)*8 + appendage)...)*4 + background.
const VERSION = "1";
const DIGITS = 4;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

/** Throws RangeError unless every part is an integer in range. */
export function assertChoices(c: CritterChoices): void {
    for (const part of PARTS) {
        const v = c[part.key];
        if (!Number.isInteger(v) || v < 0 || v >= part.count) {
            throw new RangeError(`${part.key} must be an integer from 0 to ${part.count - 1}, got ${v}`);
        }
    }
}

/** Packs choices into a short, URL-safe token. Throws RangeError on an invalid choice. */
export function encode(c: CritterChoices): string {
    assertChoices(c);
    let n = 0;
    for (const part of PARTS) n = n * part.count + c[part.key];
    let out = "";
    for (let i = 0; i < DIGITS; i++) {
        out = ALPHABET[n % 64] + out;
        n = Math.floor(n / 64);
    }
    return VERSION + out;
}

/** The choices a token stands for, or null when it isn't a valid token (no trimming, case-sensitive). */
export function decode(token: string): CritterChoices | null {
    if (typeof token !== "string" || token.length !== DIGITS + 1 || token[0] !== VERSION) return null;
    let n = 0;
    for (let i = 1; i <= DIGITS; i++) {
        const d = ALPHABET.indexOf(token[i]);
        if (d < 0) return null;
        n = n * 64 + d;
    }
    if (n >= COMBINATIONS) return null;
    const values: number[] = [];
    for (let i = PARTS.length - 1; i >= 0; i--) {
        values[i] = n % PARTS[i].count;
        n = Math.floor(n / PARTS[i].count);
    }
    const c = {} as CritterChoices;
    PARTS.forEach((p, i) => (c[p.key] = values[i]));
    return c;
}

export const isValidToken = (token: string): boolean => decode(token) !== null;
