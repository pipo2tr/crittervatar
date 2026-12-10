import { defineConfig } from "tsup";

export default defineConfig({
    entry: { index: "src/index.ts", "builder/index": "src/builder/index.ts" },
    format: ["esm"],
    dts: true,
    clean: true,
    external: ["react"],
    target: "es2020",
    minify: true,
    treeshake: true,
});
