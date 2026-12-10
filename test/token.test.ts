import { encode, decode, isValidToken, PARTS, COMBINATIONS, type CritterChoices } from "../src";

const zero: CritterChoices = { palette: 0, body: 0, appendage: 0, marking: 0, eyes: 0, mouth: 0, accessory: 0, background: 0 };
const max = Object.fromEntries(PARTS.map((p) => [p.key, p.count - 1])) as CritterChoices;

test("round-trips every combination with a unique 5-char token", () => {
    const seen = new Set<string>();
    const c = { ...zero };
    const walk = (i: number): void => {
        if (i === PARTS.length) {
            const t = encode(c);
            if (!/^1[A-Za-z0-9_-]{4}$/.test(t)) throw new Error(`bad token ${t}`);
            const back = decode(t)!;
            for (const p of PARTS) if (back[p.key] !== c[p.key]) throw new Error(`round-trip failed for ${t}`);
            seen.add(t);
            return;
        }
        for (let v = 0; v < PARTS[i].count; v++) {
            c[PARTS[i].key] = v;
            walk(i + 1);
        }
    };
    walk(0);
    expect(seen.size).toBe(COMBINATIONS);
}, 60_000);

test("known values", () => {
    expect(encode(zero)).toBe("1AAAA");
    expect(encode(max)).toBe("1PL__"); // n = 3981311
    expect(decode("1Ab3x")).not.toBeNull();
    expect(encode(decode("1Ab3x")!)).toBe("1Ab3x");
});

test.each(["", "1AAA", "1AAAAA", "2AAAA", "1AA*A", " 1Ab3x", "1Ab3x\n", "1____", "1PMAA", "critter:1AAAA"])("rejects %j", (t) => {
    expect(decode(t)).toBeNull();
    expect(isValidToken(t)).toBe(false);
});

test("case matters", () => {
    expect(decode("1abcd")).not.toEqual(decode("1ABCD"));
});

test("non-strings are invalid, not a crash", () => {
    expect(decode(undefined as unknown as string)).toBeNull();
    expect(isValidToken(null as unknown as string)).toBe(false);
});

test("encode rejects out-of-range or non-integer choices", () => {
    expect(() => encode({ ...zero, palette: 12 })).toThrow(RangeError);
    expect(() => encode({ ...zero, eyes: -1 })).toThrow(RangeError);
    expect(() => encode({ ...zero, palette: 1.5 })).toThrow(RangeError);
});
