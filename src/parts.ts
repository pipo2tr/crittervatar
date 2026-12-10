import type { PartInfo, PartKey } from "./types";

// Order matters: tokens pack parts in this order. Never reorder parts or options; new ones need a new token version.
export const PARTS: readonly PartInfo[] = [
    {
        key: "palette",
        count: 12,
        labels: ["Ember", "Tide", "Leaf", "Volt", "Mystic", "Frost", "Blossom", "Dusk", "Coral", "Mint", "Plum", "Slate"],
    },
    { key: "body", count: 6, labels: ["Round", "Blob", "Fox", "Ghost", "Cube", "Owl"] },
    {
        key: "appendage",
        count: 8,
        labels: ["Pointed ears", "Round ears", "Bunny ears", "Horns", "Antennae", "Frills", "Sprout", "Wings"],
    },
    { key: "marking", count: 6, labels: ["Gem", "Stripes", "Muzzle", "Tuft", "Mask", "Dot"] },
    { key: "eyes", count: 6, labels: ["Sparkly", "Happy", "Bright", "Confident", "Sleepy", "Cyclops"] },
    { key: "mouth", count: 6, labels: ["Cat smile", "Open smile", "Gentle smile", "Fang", "Beak", "Surprised"] },
    {
        key: "accessory",
        count: 8,
        labels: ["None", "Bow", "Crown", "Flower", "Glasses", "Scarf", "Party hat", "Headphones"],
    },
    { key: "background", count: 4, labels: ["Plain", "Dots", "Stripes", "Sparkles"] },
];

export const PART_KEYS: readonly PartKey[] = PARTS.map((p) => p.key);

/** Total number of distinct critters (3,981,312). */
export const COMBINATIONS = PARTS.reduce((n, p) => n * p.count, 1);
