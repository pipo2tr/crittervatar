// Parts added after the original generator. Index 0 of each draws nothing, so seed-generated
// critters (which always use 0) render exactly as they did before these parts existed.

const dots = (() => {
    let d = "";
    for (let y = 10; y < 120; y += 20) {
        for (let x = (y / 10) % 4 === 1 ? 10 : 20; x < 120; x += 20) d += `<circle cx="${x}" cy="${y}" r="2.6"/>`;
    }
    return d;
})();

const stripes = (() => {
    let d = "";
    for (let o = -100; o < 120; o += 22) d += `M${o} 120 L${o + 120} 0 `;
    return d.trim();
})();

const sparkle = (x: number, y: number, r: number) =>
    `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z"/>`;

export function renderPattern(style: number): string {
    switch (style) {
        case 1: // Polka dots
            return `<g fill="#ffffff" opacity="0.45">${dots}</g>`;
        case 2: // Diagonal stripes
            return `<path d="${stripes}" stroke="#ffffff" stroke-width="7" opacity="0.25"/>`;
        case 3: // Sparkles
            return `<g fill="#ffffff" opacity="0.6">${sparkle(16, 18, 7)}${sparkle(104, 62, 6)}${sparkle(14, 96, 5)}${sparkle(100, 104, 8)}${sparkle(30, 50, 4)}</g>`;
        default: // Plain
            return "";
    }
}

export function renderAccessory(style: number): string {
    switch (style) {
        case 1: // Bow
            return `<g stroke="#b8325c" stroke-width="2" stroke-linejoin="round"><path d="M82 40 L68 31 L69 49 Z" fill="#ff6b9a"/><path d="M82 40 L96 31 L95 49 Z" fill="#ff6b9a"/><circle cx="82" cy="40" r="4.5" fill="#ff8fb3"/></g>`;
        case 2: // Crown
            return `<path d="M45 37 L43 19 L52 27 L60 14 L68 27 L77 19 L75 37 Z" fill="#ffd34d" stroke="#c4920c" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="30" r="3" fill="#ff5d6c"/><circle cx="50" cy="32" r="2" fill="#5db8ff"/><circle cx="70" cy="32" r="2" fill="#5db8ff"/>`;
        case 3: // Flower
            return `<g fill="#ffffff" stroke="#e08aa8" stroke-width="1.5"><circle cx="38" cy="33" r="5"/><circle cx="46" cy="38" r="5"/><circle cx="43" cy="47" r="5"/><circle cx="33" cy="47" r="5"/><circle cx="30" cy="38" r="5"/></g><circle cx="38" cy="41" r="4" fill="#ffc94d"/>`;
        case 4: // Round glasses
            return `<g fill="#ffffff" fill-opacity="0.18" stroke="#1f2330" stroke-width="2.6"><circle cx="44" cy="67" r="10.5"/><circle cx="76" cy="67" r="10.5"/></g><path d="M54.5 66 Q60 62 65.5 66" fill="none" stroke="#1f2330" stroke-width="2.6" stroke-linecap="round"/>`;
        case 5: // Scarf
            return `<path d="M30 97 Q60 111 90 97 L91 106 Q60 121 29 106 Z" fill="#e8504a" stroke="#ad3029" stroke-width="2" stroke-linejoin="round"/><path d="M72 108 L77 120 L87 117 L82 105 Z" fill="#e8504a" stroke="#ad3029" stroke-width="2" stroke-linejoin="round"/><path d="M40 103 L44 110 M54 106 L57 113 M68 106 L71 113" stroke="#ffd34d" stroke-width="2.4" stroke-linecap="round"/>`;
        case 6: // Party hat
            return `<path d="M60 6 L73 37 L47 37 Z" fill="#6ec6ff" stroke="#2f7fc0" stroke-width="2" stroke-linejoin="round"/><path d="M54 22 L66 22 M50.5 30 L69.5 30" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="6" r="4.5" fill="#ffd34d" stroke="#c4920c" stroke-width="1.5"/>`;
        case 7: // Headphones
            return `<path d="M23 68 Q22 22 60 22 Q98 22 97 68" fill="none" stroke="#2b2f3a" stroke-width="5" stroke-linecap="round"/><rect x="14" y="58" width="14" height="24" rx="6" fill="#ff6b6b" stroke="#2b2f3a" stroke-width="2.5"/><rect x="92" y="58" width="14" height="24" rx="6" fill="#ff6b6b" stroke="#2b2f3a" stroke-width="2.5"/>`;
        default: // None
            return "";
    }
}
