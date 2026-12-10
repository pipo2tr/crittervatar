import { PARTS } from "./parts";
import type { CritterChoices } from "./types";

// Mulberry32, seeded exactly like the original Pokemod generator.
function createRng(seed: number) {
    let a = (Math.abs(Math.trunc(seed)) ^ 0x9e3779b9) >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * The automatic critter for a numeric id: always the same for the same id, and identical to the
 * original generator (same draw order, owl body always gets the beak, no accessory, plain background).
 */
export function fromSeed(id: number): CritterChoices {
    const rand = createRng(id);
    const palette = Math.floor(rand() * 12);
    const body = Math.floor(rand() * 6);
    const appendage = Math.floor(rand() * 8);
    const marking = Math.floor(rand() * 6);
    const eyes = Math.floor(rand() * 6);
    const mouth = body === 5 ? 4 : Math.floor(rand() * 6);
    return { palette, body, appendage, marking, eyes, mouth, accessory: 0, background: 0 };
}

/** A uniformly random critter over every part and option. */
export function randomChoices(rand: () => number = Math.random): CritterChoices {
    const c = {} as CritterChoices;
    for (const part of PARTS) c[part.key] = Math.min(part.count - 1, Math.floor(rand() * part.count));
    return c;
}
