// Colour sets, in the order the seed generator and tokens index them. Never reorder.
export interface Palette {
    bg1: string;
    bg2: string;
    body: string;
    bodyShade: string;
    accent: string;
    cheek: string;
}

// bg1 bg2 body bodyShade accent cheek, per palette (Ember, Tide, Leaf, Volt, Mystic, Frost, Blossom, Dusk, Coral, Mint, Plum, Slate).
const RAW = "ffe3d6 ffc2ad e85d4a c74332 ffd08a ff9e8a,d8f1ff b0dfff 3b8fd4 2670b0 a8e6ff 7cc8ff,dcf6e4 b6eac6 3da66b 298350 c5f5a6 82dba2,fff2c9 ffe08a e5a31d c2830e fff3b0 ff9b70,ece2ff d3c0ff 7f5cd6 603eb5 e0c8ff f2a7d6,e0f7fa b5ecf4 45a9bd 2c8699 d4fbff 9ee2f0,ffe0ec ffbed8 d95782 b53c66 ffd1e3 ff9ec2,dfe6ff c2cffc 5468b8 3b4c96 b7c9ff a6a9f0,ffe5db ffc9b8 f07154 cc5237 ffe0b5 ffa694,d9faf2 b0f0e1 2da896 1e8273 b8fff0 7ce3d2,f3e1f7 e1bef0 9c4eb5 783491 f2c9ff f09cd6,e4e9f0 cdd6e3 5c6c82 3f4d61 d6e6ff f29ca8";

export const PALETTES: readonly Palette[] = RAW.split(",").map((row) => {
    const [bg1, bg2, body, bodyShade, accent, cheek] = row.split(" ").map((h) => "#" + h);
    return { bg1, bg2, body, bodyShade, accent, cheek };
});
