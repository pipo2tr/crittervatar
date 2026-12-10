import { useCallback, useMemo, useState } from "react";
import { PARTS } from "../parts";
import { renderSvg, toDataUrl } from "../render";
import { fromSeed, randomChoices } from "../seed";
import { assertChoices, decode, encode } from "../token";
import type { CritterChoices, PartKey } from "../types";

export type { CritterChoices, PartKey, PartInfo } from "../types";
export { PARTS, PART_KEYS, COMBINATIONS } from "../parts";

export interface CritterBuilderOptions {
    /** Starting critter: choices or a token. Invalid or missing → `fromSeed(0)`. */
    initial?: CritterChoices | string;
}

export interface CritterBuilder {
    choices: CritterChoices;
    /** `encode(choices)`; store it as `IMAGE_PREFIX + token`. */
    token: string;
    /** Data URL of the current critter. */
    src: string;
    /** Raw SVG of the current critter. */
    svg: string;
    /** True when `choices` differ from `initial`. */
    isDirty: boolean;
    /** Sets one part. Throws RangeError for an index outside `0 .. count - 1`. */
    set(part: PartKey, index: number): void;
    next(part: PartKey): void;
    prev(part: PartKey): void;
    randomize(): void;
    /** Back to the latest `initial`. (While unedited, the builder also follows `initial` when it changes.) */
    reset(): void;
    /** Data URL of the current critter with only `part` changed to `index`, for option thumbnails. */
    preview(part: PartKey, index: number): string;
}

const countOf = (part: PartKey) => {
    const info = PARTS.find((p) => p.key === part);
    if (!info) throw new RangeError(`Unknown part: ${part}`);
    return info.count;
};

const resolve = (initial: CritterChoices | string | undefined): CritterChoices => {
    if (typeof initial === "string") return decode(initial) ?? fromSeed(0);
    if (initial) {
        try {
            encode(initial); // validates
            return { ...initial };
        } catch {
            return fromSeed(0);
        }
    }
    return fromSeed(0);
};

/** Headless state for a build-your-own critter picker. Renders nothing; style the UI however you like. */
export function useCritterBuilder(options: CritterBuilderOptions = {}): CritterBuilder {
    // Key by token so a new-but-equal `initial` object each render isn't treated as a change.
    const initialToken = encode(resolve(options.initial));
    const [state, setState] = useState(() => ({ choices: decode(initialToken)!, base: initialToken, edited: false }));
    // A new initial (e.g. the saved avatar finished loading) replaces an unedited critter; edits are kept.
    let current = state;
    if (state.base !== initialToken) {
        current = state.edited ? { ...state, base: initialToken } : { choices: decode(initialToken)!, base: initialToken, edited: false };
        setState(current);
    }
    const { choices } = current;
    const setChoices = useCallback((update: (c: CritterChoices) => CritterChoices) => {
        setState((s) => ({ ...s, choices: update(s.choices), edited: true }));
    }, []);

    const token = useMemo(() => encode(choices), [choices]);
    const svg = useMemo(() => renderSvg(choices), [choices]);
    const src = useMemo(() => toDataUrl(choices), [choices]);

    const set = useCallback((part: PartKey, index: number) => {
        const count = countOf(part);
        if (!Number.isInteger(index) || index < 0 || index >= count) {
            throw new RangeError(`${part} must be an integer from 0 to ${count - 1}, got ${index}`);
        }
        setChoices((c) => ({ ...c, [part]: index }));
    }, [setChoices]);

    const step = useCallback((part: PartKey, by: number) => {
        const count = countOf(part);
        setChoices((c) => ({ ...c, [part]: (c[part] + by + count) % count }));
    }, [setChoices]);
    const next = useCallback((part: PartKey) => step(part, 1), [step]);
    const prev = useCallback((part: PartKey) => step(part, -1), [step]);

    const randomize = useCallback(() => setChoices(() => randomChoices()), [setChoices]);
    const reset = useCallback(() => setState({ choices: decode(initialToken)!, base: initialToken, edited: false }), [initialToken]);
    const preview = useCallback((part: PartKey, index: number) => {
        const next = { ...choices, [part]: index };
        assertChoices(next);
        return toDataUrl(next);
    }, [choices]);

    return { choices, token, src, svg, isDirty: token !== initialToken, set, next, prev, randomize, reset, preview };
}
