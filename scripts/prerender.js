// Runs after `vite build` (see "build" in package.json).
// Saves every page listed in public/sitemap.xml as a complete HTML file, so search
// engines and link previews see each page's text, title and description without
// running JavaScript. Visitors get the same page; React then takes over in the browser.
//
//   dist/index.html            the home page
//   dist/_pages/<path>.html    every other page (public/.htaccess serves these)
//   dist/200.html              the empty app shell, for any other address
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, ".ssr");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

const shell = readFileSync(resolve(dist, "index.html"), "utf8");
writeFileSync(resolve(dist, "200.html"), shell);

const paths = [...readFileSync(resolve(root, "public/sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1].trim()).pathname)
  .filter((path) => !path.startsWith("/blogs") && !/\.\w+$/.test(path));

// Tags in index.html that each page replaces with its own version.
const PAGE_TAGS = [
  /\s*<!--.*?data-react-helmet.*?-->/s,
  /\s*<title>.*?<\/title>/s,
  /\s*<meta\s+name="description"[^>]*>/s,
  /\s*<meta\s+property="og:(?:title|description|url)"[^>]*>/gs,
];

rmSync(resolve(dist, "_pages"), { recursive: true, force: true });
const failed = [];
for (const path of [...new Set(paths)]) {
  try {
    const { html, head } = await render(path);
    if (!html.includes("<h1")) throw new Error("no <h1> in the rendered page");
    let page = shell;
    for (const tag of PAGE_TAGS) page = page.replace(tag, "");
    page = page.replace("</head>", `${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const file = path === "/" ? resolve(dist, "index.html") : resolve(dist, "_pages", `${path.replace(/^\/|\/$/g, "")}.html`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page);
  } catch (error) {
    failed.push(`${path}: ${error.message}`);
  }
}
rmSync(ssrDir, { recursive: true, force: true });
if (failed.length) {
  console.error(`Prerender failed for ${failed.length} page(s):\n${failed.join("\n")}`);
  process.exit(1);
}
console.log(`Prerendered ${paths.length} pages.`);
