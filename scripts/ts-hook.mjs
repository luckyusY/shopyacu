// Lets plain Node (22.15 or newer) run the project's TypeScript files, "@/" imports included.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const src = new URL("../src/", import.meta.url);
const find = (url) => ["", ".ts", "/index.ts"].map((end) => fileURLToPath(url) + end).find((file) => /\.ts$/.test(file) && existsSync(file));

registerHooks({
  resolve(specifier, context, next) {
    const url = specifier.startsWith("@/") ? new URL(specifier.slice(2), src)
      : /^\.{1,2}\//.test(specifier) && context.parentURL?.startsWith("file:") ? new URL(specifier, context.parentURL)
      : null;
    const file = url && find(url);
    return file ? { url: pathToFileURL(file).href, format: "module-typescript", shortCircuit: true } : next(specifier, context);
  },
});
