/** Writes the site GitHub Pages serves: the browser bundle to assets/build, each person's
    pages to their base path, and the shared files to the repo root. Run: pnpm build */
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { build, createServer, type Rolldown } from "vite";

const ROOT = import.meta.dirname;
const BUNDLE = "/assets/build/";

const { output } = (await build({
  root: ROOT,
  base: BUNDLE,
  logLevel: "warn",
  build: {
    outDir: join(ROOT, BUNDLE),
    emptyOutDir: true,
    assetsDir: "",
    target: "es2022",
    rolldownOptions: { input: join(ROOT, "src/client.tsx") },
  },
})) as Rolldown.RolldownOutput;

const chunks = output.filter((file) => file.type === "chunk");
const chunkFor = (source: string) => {
  const chunk = chunks.find((c) => c.facadeModuleId && relative(ROOT, c.facadeModuleId) === source);
  if (!chunk) throw new Error(`no chunk for ${source}`);
  return chunk;
};
const entry = chunkFor("src/client.tsx");

async function write(path: string, contents: string): Promise<void> {
  const file = join(ROOT, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
  console.log(`built ${path}`);
}

const server = await createServer({ root: ROOT, appType: "custom", server: { middlewareMode: true, hmr: false, watch: null } });
try {
  const render = (await server.ssrLoadModule("/src/render/index.tsx")) as typeof import("./src/render/index.tsx");
  // Render everything before deleting, so a failed build leaves the last good output.
  const files = render.supportFiles();
  for (const page of render.pages) {
    const site = `src/sites/${page.siteId}`;
    const needed = [chunkFor(`${site}/site.ts`), chunkFor(`${site}/pages/${page.module}.tsx`)];
    const preload = new Set(needed.flatMap((chunk) => [chunk.fileName, ...chunk.imports]));
    preload.delete(entry.fileName);
    files[`${render.pagePath(page)}index.html`] = render.renderPage(page, {
      script: BUNDLE + entry.fileName,
      preload: [...preload].map((name) => BUNDLE + name),
    });
  }
  for (const page of render.pages) {
    const path = render.pagePath(page);
    for (const [, href] of files[`${path}index.html`]!.matchAll(/href="(\/[^"#?]*)/g)) {
      if (!render.siteBases.some((base) => href!.startsWith(base)) || href!.endsWith(".txt")) continue;
      if (!href!.endsWith("/") || !files[`${href}index.html`]) throw new Error(`${path}: ${href} is not a page address`);
    }
  }
  for (const base of render.siteBases) await rm(join(ROOT, base), { recursive: true, force: true });
  for (const [path, contents] of Object.entries(files)) await write(path, contents);
} finally {
  await server.close();
}
