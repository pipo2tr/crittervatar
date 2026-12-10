// SVG fragments for each part. Copied verbatim from the original Pokemod generator: changing any byte changes existing avatars.
import type { Palette } from "./palettes";

export function renderBodyShape(shape: number, p: Palette): string {
    switch (shape) {
        case 0: // Classic round critter + shoulders
            return `<ellipse cx="60" cy="116" rx="34" ry="20" fill="${p.bodyShade}" opacity="0.88"/> <ellipse cx="60" cy="69" rx="37" ry="33" fill="url(#head)"/> <ellipse cx="48" cy="50" rx="14" ry="7" transform="rotate(-18 48 50)" fill="#ffffff" opacity="0.16"/>`;
        case 1: // Chubby slime / droplet blob
            return `<path d="M22 86 C20 58 38 34 60 34 C82 34 100 58 98 86 C97 104 82 110 60 110 C38 110 23 104 22 86 Z" fill="url(#head)"/> <ellipse cx="46" cy="52" rx="11" ry="6" transform="rotate(-24 46 52)" fill="#ffffff" opacity="0.24"/>`;
        case 2: // Sleek fox/cat tapered face
            return `<ellipse cx="60" cy="116" rx="30" ry="18" fill="${p.bodyShade}" opacity="0.88"/> <path d="M24 66 C24 46 40 36 60 36 C80 36 96 46 96 66 C96 86 76 101 60 101 C44 101 24 86 24 66 Z" fill="url(#head)"/> <ellipse cx="48" cy="49" rx="13" ry="6" transform="rotate(-14 48 49)" fill="#ffffff" opacity="0.15"/>`;
        case 3: // Floating ghost / wisp
            return `<path d="M26 70 C26 44 41 32 60 32 C79 32 94 44 94 70 L94 104 Q85 95 76 104 Q68 112 60 103 Q52 112 44 104 Q35 95 26 104 Z" fill="url(#head)"/> <ellipse cx="46" cy="48" rx="12" ry="6" transform="rotate(-20 46 48)" fill="#ffffff" opacity="0.22"/>`;
        case 4: // Rounded square cube-critter / bot-pet
            return `<rect x="34" y="96" width="52" height="24" rx="12" fill="${p.bodyShade}" opacity="0.88"/> <rect x="24" y="37" width="72" height="64" rx="22" fill="url(#head)"/> <rect x="34" y="45" width="24" height="7" rx="3.5" fill="#ffffff" opacity="0.18"/>`;
        default: // Plump owl / bird oval
            return `<ellipse cx="60" cy="76" rx="36" ry="39" fill="url(#head)"/> <ellipse cx="60" cy="94" rx="22" ry="18" fill="${p.accent}" opacity="0.55"/> <ellipse cx="47" cy="51" rx="12" ry="6" transform="rotate(-18 47 51)" fill="#ffffff" opacity="0.18"/>`;
    }
}

export function renderAppendages(style: number, p: Palette): string {
    switch (style) {
        case 0: // Pointed fox/cat ears
            return `<path d="M28 56 L22 19 L52 38 Z" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/> <path d="M31 50 L28 28 L46 41 Z" fill="${p.accent}"/> <path d="M92 56 L98 19 L68 38 Z" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/> <path d="M89 50 L92 28 L74 41 Z" fill="${p.accent}"/>`;
        case 1: // Round bear/mouse ears
            return `<circle cx="32" cy="36" r="15" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2"/> <circle cx="32" cy="36" r="8" fill="${p.accent}"/> <circle cx="88" cy="36" r="15" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2"/> <circle cx="88" cy="36" r="8" fill="${p.accent}"/>`;
        case 2: // Tall bunny ears
            return `<ellipse cx="40" cy="27" rx="9" ry="22" transform="rotate(-14 40 27)" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2"/> <ellipse cx="40" cy="28" rx="4.5" ry="13" transform="rotate(-14 40 28)" fill="${p.accent}"/> <ellipse cx="80" cy="27" rx="9" ry="22" transform="rotate(14 80 27)" fill="${p.body}" stroke="${p.bodyShade}" stroke-width="2"/> <ellipse cx="80" cy="28" rx="4.5" ry="13" transform="rotate(14 80 28)" fill="${p.accent}"/>`;
        case 3: // Cute curved horns
            return `<path d="M36 46 Q24 24 38 18 Q40 30 48 40 Z" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/> <path d="M84 46 Q96 24 82 18 Q80 30 72 40 Z" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/>`;
        case 4: // Glowing twin antennae
            return `<path d="M44 42 Q34 24 30 20" fill="none" stroke="${p.bodyShade}" stroke-width="3.5" stroke-linecap="round"/> <circle cx="29" cy="19" r="6" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2"/> <path d="M76 42 Q86 24 90 20" fill="none" stroke="${p.bodyShade}" stroke-width="3.5" stroke-linecap="round"/> <circle cx="91" cy="19" r="6" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2"/>`;
        case 5: // Axolotl side frills
            return `<path d="M27 56 Q12 46 14 58 Q10 66 20 68 Q12 76 26 78" fill="none" stroke="${p.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/> <path d="M93 56 Q108 46 106 58 Q110 66 100 68 Q108 76 94 78" fill="none" stroke="${p.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
        case 6: // Sprout leaf on top
            return `<path d="M60 38 Q60 22 60 18" fill="none" stroke="#2d7a47" stroke-width="3.5" stroke-linecap="round"/> <path d="M60 22 Q44 12 44 26 Q54 30 60 22 Z" fill="#52c478" stroke="#2d7a47" stroke-width="1.8" stroke-linejoin="round"/> <path d="M60 20 Q76 10 76 24 Q66 28 60 20 Z" fill="#6fe094" stroke="#2d7a47" stroke-width="1.8" stroke-linejoin="round"/>`;
        default: // Little side wings
            return `<path d="M26 72 Q8 54 12 72 Q14 84 28 84 Z" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/> <path d="M94 72 Q112 54 108 72 Q106 84 92 84 Z" fill="${p.accent}" stroke="${p.bodyShade}" stroke-width="2" stroke-linejoin="round"/>`;
    }
}

export function renderMarkings(style: number, p: Palette): string {
    switch (style) {
        case 0: // Forehead diamond gem
            return `<path d="M60 44 L66 52 L60 60 L54 52 Z" fill="${p.accent}" opacity="0.95"/>`;
        case 1: // Twin forehead stripes
            return `<rect x="53" y="42" width="4.5" height="12" rx="2.25" fill="${p.bodyShade}" opacity="0.55"/> <rect x="62.5" y="42" width="4.5" height="12" rx="2.25" fill="${p.bodyShade}" opacity="0.55"/>`;
        case 2: // Soft muzzle patch
            return `<ellipse cx="60" cy="83" rx="18" ry="11" fill="${p.accent}" opacity="0.65"/>`;
        case 3: // Fluffy head tuft
            return `<path d="M51 39 Q60 25 69 39 Q60 43 51 39 Z" fill="${p.accent}"/>`;
        case 4: // Bandit eye mask
            return `<rect x="28" y="57" width="64" height="20" rx="10" fill="${p.bodyShade}" opacity="0.45"/>`;
        default: // Star mark on forehead
            return `<circle cx="60" cy="49" r="5" fill="${p.accent}" opacity="0.9"/>`;
    }
}

export function renderEyes(style: number): string {
    switch (style) {
        case 0: // Glossy kawaii eyes
            return `<circle cx="44" cy="67" r="7" fill="#1f2330"/> <circle cx="41.8" cy="64.5" r="2.6" fill="#ffffff"/> <circle cx="46.2" cy="69.5" r="1.2" fill="#ffffff"/> <circle cx="76" cy="67" r="7" fill="#1f2330"/> <circle cx="73.8" cy="64.5" r="2.6" fill="#ffffff"/> <circle cx="78.2" cy="69.5" r="1.2" fill="#ffffff"/>`;
        case 1: // Happy curved eyes
            return `<path d="M37 68 Q44 60 51 68" fill="none" stroke="#1f2330" stroke-width="3.6" stroke-linecap="round"/> <path d="M69 68 Q76 60 83 68" fill="none" stroke="#1f2330" stroke-width="3.6" stroke-linecap="round"/>`;
        case 2: // Tall oval bright eyes
            return `<ellipse cx="44" cy="66" rx="5.5" ry="7.5" fill="#1f2330"/> <circle cx="42.5" cy="63" r="2.3" fill="#ffffff"/> <ellipse cx="76" cy="66" rx="5.5" ry="7.5" fill="#1f2330"/> <circle cx="74.5" cy="63" r="2.3" fill="#ffffff"/>`;
        case 3: // Confident slight slant eyes
            return `<path d="M37 64 L51 66 A7 7 0 0 1 37 64 Z" fill="#1f2330"/> <circle cx="42.5" cy="66.2" r="2" fill="#ffffff"/> <path d="M83 64 L69 66 A7 7 0 0 0 83 64 Z" fill="#1f2330"/> <circle cx="77.5" cy="66.2" r="2" fill="#ffffff"/>`;
        case 4: // Sleepy half-lidded eyes
            return `<circle cx="44" cy="68" r="6" fill="#1f2330"/> <circle cx="42.5" cy="67" r="2" fill="#ffffff"/> <line x1="36" y1="64" x2="52" y2="65" stroke="#1f2330" stroke-width="3.2" stroke-linecap="round"/> <circle cx="76" cy="68" r="6" fill="#1f2330"/> <circle cx="74.5" cy="67" r="2" fill="#ffffff"/> <line x1="68" y1="65" x2="84" y2="64" stroke="#1f2330" stroke-width="3.2" stroke-linecap="round"/>`;
        default: // Single cute cyclops eye
            return `<circle cx="60" cy="64" r="12" fill="#ffffff"/> <circle cx="60" cy="64" r="7.5" fill="#1f2330"/> <circle cx="57" cy="61" r="3" fill="#ffffff"/> <circle cx="63" cy="67" r="1.4" fill="#ffffff"/>`;
    }
}

export function renderMouth(style: number): string {
    switch (style) {
        case 0: // Cute :3 cat smile
            return "<path d='M52 79 Q56 84 60 79 Q64 84 68 79' fill='none' stroke='#1f2330' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/>";
        case 1: // Happy open smile
            return "<path d='M52 78 Q60 89 68 78 Z' fill='#1f2330'/><path d='M55.5 82 Q60 86.5 64.5 82 Z' fill='#ff8fa3'/>";
        case 2: // Gentle smile
            return "<path d='M53 79 Q60 85 67 79' fill='none' stroke='#1f2330' stroke-width='2.8' stroke-linecap='round'/>";
        case 3: // Little fang grin
            return "<path d='M52 79 Q60 84 68 79' fill='none' stroke='#1f2330' stroke-width='2.6' stroke-linecap='round'/><path d='M62 81 L64.5 85 L66 80.5 Z' fill='#ffffff'/>";
        case 4: // Tiny beak
            return "<path d='M55 76 L65 76 L60 84 Z' fill='#ffba42' stroke='#c98012' stroke-width='1.5' stroke-linejoin='round'/>";
        default: // Cute :o surprised mouth
            return "<ellipse cx='60' cy='81' rx='4.2' ry='5' fill='#1f2330'/><ellipse cx='60' cy='83' rx='2.4' ry='2' fill='#ff8fa3'/>";
    }
}
