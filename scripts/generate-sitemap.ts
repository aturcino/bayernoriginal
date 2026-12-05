// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// The public site is one directory page plus legal pages, so the sitemap is static.
// Language variants share each URL, so hreflang is intentionally omitted.
import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://www.bayernoriginal.de";
const ROUTES: [string, string, string][] = [
  ["/", "weekly", "1.0"],
  ["/privacy", "yearly", "0.3"],
  ["/terms", "yearly", "0.3"],
  ["/imprint", "yearly", "0.3"],
];
const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...ROUTES.map(([p, f, pr]) => `  <url>\n    <loc>${BASE_URL}${p}</loc>\n    <changefreq>${f}</changefreq>\n    <priority>${pr}</priority>\n  </url>`),
  `</urlset>`,
].join("\n");
writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${ROUTES.length} entries)`);
