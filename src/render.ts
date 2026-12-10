import { PALETTES } from "./palettes";
import { renderAppendages, renderBodyShape, renderEyes, renderMarkings, renderMouth } from "./fragments";
import { renderAccessory, renderPattern } from "./extras";
import { assertChoices } from "./token";
import type { CritterChoices } from "./types";

/** The critter as a minified `<svg>` string (viewBox 0 0 120 120, no fixed size). Throws RangeError on invalid choices. */
export function renderSvg(c: CritterChoices): string {
    assertChoices(c);
    const p = PALETTES[c.palette];
    // Output is byte-identical to the original generator; the newer parts render "" at index 0 and the
    // whitespace collapse below removes the gap they leave.
    return (
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"> <defs> ` +
        `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"> <stop offset="0%" stop-color="${p.bg1}"/> <stop offset="100%" stop-color="${p.bg2}"/> </linearGradient> ` +
        `<linearGradient id="head" x1="0.2" y1="0" x2="0.8" y2="1"> <stop offset="0%" stop-color="${p.body}"/> <stop offset="100%" stop-color="${p.bodyShade}"/> </linearGradient> ` +
        `</defs> <rect width="120" height="120" fill="url(#bg)"/> ${renderPattern(c.background)} ` +
        `<circle cx="96" cy="24" r="24" fill="#ffffff" opacity="0.28"/> ` +
        `${renderAppendages(c.appendage, p)} ${renderBodyShape(c.body, p)} ${renderMarkings(c.marking, p)} ` +
        `<ellipse cx="34" cy="76" rx="6.5" ry="4" fill="${p.cheek}" opacity="0.7"/> <ellipse cx="86" cy="76" rx="6.5" ry="4" fill="${p.cheek}" opacity="0.7"/> ` +
        `${renderEyes(c.eyes)} ${renderMouth(c.mouth)} ${renderAccessory(c.accessory)} </svg>`
    )
        .replace(/\s+/g, " ")
        .trim();
}

/** The critter as a `data:image/svg+xml` URL, ready for `<img src>`. */
export function toDataUrl(c: CritterChoices): string {
    return `data:image/svg+xml;utf8,${encodeURIComponent(renderSvg(c))}`;
}
