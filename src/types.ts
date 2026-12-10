export type PartKey = "palette" | "body" | "appendage" | "marking" | "eyes" | "mouth" | "accessory" | "background";

/** One index per part. Each value is an integer in `0 .. PARTS[part].count - 1`. */
export type CritterChoices = Record<PartKey, number>;

export interface PartInfo {
    key: PartKey;
    count: number;
    /** English option names, `labels.length === count`. Apps may use their own translations instead. */
    labels: readonly string[];
}
