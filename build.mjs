import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const dist = new URL("./dist/", import.meta.url);
await mkdir(dist, { recursive: true });
for (const entry of ["assets", "app.js", "config.js", "styles.css"]) {
  await cp(new URL(entry, import.meta.url), new URL(entry, dist), { recursive: true });
}

let html = await readFile(new URL("./index.html", import.meta.url), "utf8");
const origin = process.env.SITE_URL || process.env.CF_PAGES_URL || process.env.URL;
if (origin) {
  const url = new URL(origin);
  if (!["https:", "http:"].includes(url.protocol)) throw new Error("SITE_URL debe ser una URL HTTP o HTTPS.");
  const canonical = url.origin + "/";
  html = html.replace(
    '<meta property="og:image" content="assets/hero.webp">',
    `<link rel="canonical" href="${canonical}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${new URL("assets/hero.webp", canonical)}">`
  );
}
await writeFile(new URL("index.html", dist), html);
