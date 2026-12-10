// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { useCritterBuilder, PARTS } from "../src/builder";
import { encode, fromSeed, renderSvg, toDataUrl, type CritterChoices } from "../src";

const zero: CritterChoices = { palette: 0, body: 0, appendage: 0, marking: 0, eyes: 0, mouth: 0, accessory: 0, background: 0 };

test("defaults to fromSeed(0)", () => {
    const { result } = renderHook(() => useCritterBuilder());
    expect(result.current.choices).toEqual(fromSeed(0));
});

test("decodes a token initial, falls back to fromSeed(0) for a bad one", () => {
    const token = encode({ ...zero, palette: 3, accessory: 2 });
    expect(renderHook(() => useCritterBuilder({ initial: token })).result.current.choices).toEqual({ ...zero, palette: 3, accessory: 2 });
    expect(renderHook(() => useCritterBuilder({ initial: "nope" })).result.current.choices).toEqual(fromSeed(0));
});

test("next/prev wrap around", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: { ...zero, palette: 11 } }));
    act(() => result.current.next("palette"));
    expect(result.current.choices.palette).toBe(0);
    act(() => result.current.prev("body"));
    expect(result.current.choices.body).toBe(5);
});

test("set validates the index", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: zero }));
    expect(() => result.current.set("eyes", 6)).toThrow(RangeError);
    expect(() => result.current.set("eyes", 1.5)).toThrow(RangeError);
    act(() => result.current.set("eyes", 5));
    expect(result.current.choices.eyes).toBe(5);
});

test("token/src/svg always follow choices", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: zero }));
    act(() => result.current.set("mouth", 3));
    const c = result.current.choices;
    expect(result.current.token).toBe(encode(c));
    expect(result.current.src).toBe(toDataUrl(c));
    expect(result.current.svg).toBe(renderSvg(c));
});

test("isDirty and reset", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: zero }));
    expect(result.current.isDirty).toBe(false);
    act(() => result.current.next("marking"));
    expect(result.current.isDirty).toBe(true);
    act(() => result.current.reset());
    expect(result.current.isDirty).toBe(false);
    expect(result.current.choices).toEqual(zero);
});

test("reset uses the latest initial; a new initial doesn't clobber edits by itself", () => {
    const { result, rerender } = renderHook(({ initial }) => useCritterBuilder({ initial }), { initialProps: { initial: fromSeed(0) } });
    act(() => result.current.next("eyes"));
    const edited = result.current.choices;
    rerender({ initial: fromSeed(7) });
    expect(result.current.choices).toEqual(edited);
    act(() => result.current.reset());
    expect(result.current.choices).toEqual(fromSeed(7));
});

test("an equal initial object each render is not a change", () => {
    const { result, rerender } = renderHook(() => useCritterBuilder({ initial: { ...zero } }));
    act(() => result.current.next("palette"));
    rerender();
    expect(result.current.isDirty).toBe(true);
    expect(result.current.choices.palette).toBe(1);
});

test("preview changes only one part and leaves choices alone", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: zero }));
    expect(result.current.preview("mouth", 2)).toBe(toDataUrl({ ...zero, mouth: 2 }));
    expect(result.current.choices).toEqual(zero);
});

test("randomize uses Math.random", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0);
    const { result } = renderHook(() => useCritterBuilder({ initial: { ...zero, palette: 5 } }));
    act(() => result.current.randomize());
    expect(result.current.choices).toEqual(zero);
    spy.mockRestore();
});

test("re-exports PARTS", () => expect(PARTS).toHaveLength(8));

test("an unedited builder follows a new initial", () => {
    const { result, rerender } = renderHook(({ initial }) => useCritterBuilder({ initial }), { initialProps: { initial: fromSeed(0) as CritterChoices | string } });
    const saved = encode({ ...zero, accessory: 3 });
    rerender({ initial: saved });
    expect(result.current.token).toBe(saved);
    expect(result.current.isDirty).toBe(false);
});

test("preview validates like set", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: zero }));
    expect(() => result.current.preview("palette", 12)).toThrow(RangeError);
});

test("decoded choices keep PARTS key order", () => {
    const { result } = renderHook(() => useCritterBuilder({ initial: encode(zero) }));
    expect(Object.keys(result.current.choices)).toEqual(PARTS.map((p) => p.key));
});
