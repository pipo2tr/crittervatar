import { getCritterAvatarUrl } from "./legacy-avatar";
import { fromSeed, toDataUrl, renderSvg, PARTS, PART_KEYS, COMBINATIONS, type CritterChoices } from "../src";

const ids = [...Array(500).keys(), -1, -5, 5.7, 2 ** 31, 2 ** 40, Number.MAX_SAFE_INTEGER];

test.each(ids)("seed %s matches legacy output", (id) => {
    expect(toDataUrl(fromSeed(id))).toBe(getCritterAvatarUrl(id));
});

test("body 5 forces mouth 4 in fromSeed", () => {
    let seen = 0;
    for (let id = 0; id < 2000; id++) {
        const c = fromSeed(id);
        if (c.body === 5) {
            seen++;
            expect(c.mouth).toBe(4);
        }
    }
    expect(seen).toBeGreaterThan(0);
});

test("PARTS counts and order", () => {
    expect(PARTS.map((p) => [p.key, p.count])).toEqual([
        ["palette", 12],
        ["body", 6],
        ["appendage", 8],
        ["marking", 6],
        ["eyes", 6],
        ["mouth", 6],
        ["accessory", 8],
        ["background", 4],
    ]);
    expect(COMBINATIONS).toBe(3981312);
    expect(PART_KEYS).toEqual(PARTS.map((p) => p.key));
    PARTS.forEach((p) => expect(p.labels).toHaveLength(p.count));
});

test("renderSvg works for every value of every part", () => {
    const base: CritterChoices = { palette: 0, body: 0, appendage: 0, marking: 0, eyes: 0, mouth: 0, accessory: 0, background: 0 };
    const seen = new Set<string>();
    for (const part of PARTS) {
        for (let i = 0; i < part.count; i++) {
            const svg = renderSvg({ ...base, [part.key]: i });
            expect(svg.startsWith("<svg")).toBe(true);
            expect(svg).not.toContain("undefined");
            seen.add(svg);
        }
    }
    // Every option changes the image (index 0 of each part is the same base image).
    expect(seen.size).toBe(PARTS.reduce((n, p) => n + p.count - 1, 1));
});

test("seed critters never use the newer parts", () => {
    for (let id = 0; id < 500; id++) expect(fromSeed(id)).toMatchObject({ accessory: 0, background: 0 });
});
