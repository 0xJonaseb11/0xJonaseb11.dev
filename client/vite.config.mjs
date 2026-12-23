import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const assets = resolve(import.meta.dirname, "../assets");
const documents = readdirSync(assets).filter(name => /\.pdf$/i.test(name));
if (documents.length !== 1) {
  throw new Error("Keep exactly one résumé PDF in the repository’s assets directory.");
}
const resume = resolve(assets, documents[0]);

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "portfolio-resume": resume } },
  server: { fs: { allow: [import.meta.dirname, resume] } },
  build: { outDir: "build" },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});
