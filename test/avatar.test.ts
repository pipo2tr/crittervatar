import { readFileSync } from "node:fs";
import { avatarSrc, IMAGE_PREFIX, decode, fromSeed, toDataUrl } from "../src";

const seed = toDataUrl(fromSeed(42));

test("prefix", () => expect(IMAGE_PREFIX).toBe("critter:"));

test("empty / null / undefined → seed critter", () => {
    for (const v of ["", null, undefined]) expect(avatarSrc(42, v)).toBe(seed);
    expect(avatarSrc(42)).toBe(seed);
});

test("valid token → that critter", () => {
    expect(avatarSrc(42, "critter:1Ab3x")).toBe(toDataUrl(decode("1Ab3x")!));
});

test.each(["critter:", "critter:zzz", "critter:2AAAA", "critter:1____", "critter: 1Ab3x"])("bad critter value %j → seed critter", (v) => {
    expect(avatarSrc(42, v)).toBe(seed);
});

test("other URL passes through", () => {
    const u = "https://cdn.discordapp.com/avatars/1/a.png";
    expect(avatarSrc(42, u)).toBe(u);
});

test("core entry never imports react", () => {
    const seen = new Set<string>();
    const visit = (file: string) => {
        if (seen.has(file)) return;
        seen.add(file);
        const src = readFileSync(new URL(`../src/${file}.ts`, import.meta.url), "utf8");
        expect(src).not.toMatch(/from ["']react/);
        for (const m of src.matchAll(/from "\.\/([\w/]+)"/g)) visit(m[1]);
    };
    visit("index");
    expect(seen.size).toBeGreaterThan(5);
});

test.each(["CRITTER:1AAAA", "Critter:1AAAA", " critter:1AAAA", "  ", "\n"])("prefix variants and blanks never leak as src: %j", (v) => {
    const out = avatarSrc(42, v);
    expect(out.startsWith("data:image/svg+xml")).toBe(true);
});

test("prefix is case-insensitive and trimmed for valid tokens", () => {
    expect(avatarSrc(42, " Critter:1Ab3x ")).toBe(toDataUrl(decode("1Ab3x")!));
});

test("non-string image_url falls back instead of crashing", () => {
    expect(avatarSrc(42, 5 as unknown as string)).toBe(seed);
});

test("PALETTES is not public API", async () => {
    expect("PALETTES" in (await import("../src"))).toBe(false);
});
