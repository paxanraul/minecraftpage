import { cp, mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sourceDir = "dist/client";
const outputDir = "dist/pages";
const basePath = (process.env.BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
const prefix = basePath ? `/${basePath}` : "";
const chunkPrefix = basePath ? `${basePath}/` : "";
const textExtensions = new Set([".css", ".html", ".js", ".json", ".rsc"]);
const staticRoots = ["_next", "fonts", "minecraft", "sounds", "favicon.svg", "og.png"];
const assetPathPattern = new RegExp(
  `(["'(])/(?:${staticRoots.map((root) => root.replace(".", "\\.")).join("|")})(?=[/?'\\")])`,
  "g",
);
const chunkPathPattern = /(["'])_next\//g;

async function rewriteFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(entries.map(async (entry) => {
    const filePath = join(directory, entry.name);
    if (entry.isDirectory()) return rewriteFiles(filePath);

    const extension = entry.name.slice(entry.name.lastIndexOf("."));
    if (!textExtensions.has(extension) || !prefix) return;

    const source = await readFile(filePath, "utf8");
    const rewritten = source
      .replace(assetPathPattern, (match, opening) => `${opening}${prefix}${match.slice(1)}`)
      // Vinext's dependency map adds the leading slash itself at runtime.
      .replace(chunkPathPattern, `$1${chunkPrefix}_next/`);
    if (rewritten !== source) await writeFile(filePath, rewritten);
  }));
}

await rm(outputDir, { recursive: true, force: true });
await cp(sourceDir, outputDir, { recursive: true });

// GitHub Pages serves directory indexes at clean URLs such as /letter/.
await mkdir(join(outputDir, "letter"), { recursive: true });
await rename(join(outputDir, "letter.html"), join(outputDir, "letter", "index.html"));

await rewriteFiles(outputDir);
await writeFile(join(outputDir, ".nojekyll"), "");
