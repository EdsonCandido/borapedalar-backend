import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts"],
  outDir: "build",
  splitting: false,
  sourcemap: true,
  clean: true,
  dts: false,
  format: ["cjs"],
  target: "es2020",
  platform: "node",
  minify: true,
});
