// Build-only Vite plugin: after the bundle is written, creates dist/<route>/index.html
// for every public route with its own title, description, canonical, og tags and a
// readable text snapshot inside #root. React's createRoot replaces that snapshot on load,
// so visitors see the normal app while crawlers get real per-page HTML.
import type { Plugin } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";

const BASE = "https://www.bayernoriginal.de";
const SB = "https://eaabpcyvykdnygspyagu.supabase.co/rest/v1";
const ANON =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhYWJwY3l2eWtkbnlnc3B5YWd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0MjY4MjQsImV4cCI6MjA4NTAwMjgyNH0.oWleCXnt07KVXQFmCaE1fE2liZDeEcqIp26r3l6KcNs";

interface Page {
  path: string;
  title: string;
  description: string;
  h1: string;
  body?: string; // plain text, paragraphs separated by blank lines
  links?: { href: string; label: string }[];
  type?: "website" | "article";
  image?: string | null;
}

async function rest<T>(q: string): Promise<T[]> {
  try {
    const r = await fetch(`${SB}/${q}`, { headers: { apikey: ANON, Authorization: `Bearer ${ANON}` } });
    return r.ok ? ((await r.json()) as T[]) : [];
  } catch {
    return [];
  }
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clean = (s?: string | null) =>
  (s || "").replace(/[#*_>`]+/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
const cut = (s: string, n = 158) => {
  const t = clean(s).replace(/\s+/g, " ");
  return t.length > n ? t.slice(0, n - 1).replace(/\s\S*$/, "") + "…" : t;
};

const STATIC: Page[] = [
  { path: "/", title: "BayernOriginal | Makers and brands from Bavaria", h1: "Makers and brands from Bavaria", description: "A curated selection of producers and brands from Bavaria: food & drink, tracht & fashion, beauty & care, home & craft.", body: "BayernOriginal shows only producers and brands that are at home in Bavaria.\n\nMacher und Marken aus Bayern: Essen & Trinken, Tracht & Mode, Schönheit & Pflege, Wohnen & Handwerk." },
  { path: "/makers", title: "Makers from Bavaria | BayernOriginal", h1: "Makers from Bavaria", description: "Producers and brands from Bavaria by category and region: food & drink, tracht & fashion, beauty & care, home & craft." },
  { path: "/privacy", title: "Privacy Policy | BayernOriginal", h1: "Privacy policy", description: "How BayernOriginal handles personal data." },
  { path: "/terms", title: "Terms | BayernOriginal", h1: "Terms", description: "Terms of use for BayernOriginal." },
  { path: "/imprint", title: "Imprint | BayernOriginal", h1: "Imprint", description: "Legal notice for BayernOriginal by AfterTheRain." },
];

async function collect(): Promise<Page[]> {
  const pages = [...STATIC];
  const brands = await rest<any>("brands_public?select=slug,name,description_en,story_en,region,town,cover_image_url&is_active=eq.true&town=not.is.null&order=name");
  const makers = pages.find((p) => p.path === "/makers");
  if (makers) makers.links = brands.map((b: any) => ({ href: `/brands/${b.slug}`, label: b.name }));
  for (const b of brands) {
    pages.push({
      path: `/brands/${b.slug}`, title: `${b.name} (${b.town}) | BayernOriginal`, h1: b.name,
      description: cut(b.description_en || `${b.name}, a maker from ${b.town}, Bavaria.`),
      body: [b.description_en, b.story_en].filter(Boolean).join("\n\n"), image: b.cover_image_url,
    });
  }
  return pages;
}

function render(tpl: string, p: Page): string {
  const url = `${BASE}${p.path === "/" ? "/" : p.path}`;
  const title = esc(p.title), desc = esc(p.description);
  let html = tpl
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${desc}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${desc}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${desc}" />`)
    .replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${p.type || "website"}" />`)
    .replace("</head>", `<link rel="canonical" href="${url}" />\n<meta property="og:url" content="${url}" />\n</head>`);
  if (p.image && /^https:\/\//.test(p.image)) {
    html = html
      .replace(/<meta property="og:image" [^>]*>/, `<meta property="og:image" content="${esc(p.image)}" />`)
      .replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${esc(p.image)}" />`)
      .replace(/<meta property="og:image:(width|height)"[^>]*>\s*/g, "");
  }
  const paras = clean(p.body).split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)
    .map((s) => `<p>${esc(s).replace(/\n/g, "<br>")}</p>`).join("");
  const links = p.links?.length
    ? `<ul>${p.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul>` : "";
  const nav = `<nav><a href="/">BayernOriginal</a> · <a href="/makers">Makers</a></nav>`;
  const snapshot = `${nav}<main><h1>${esc(p.h1)}</h1><p>${desc}</p>${paras}${links}</main>`;
  return html.replace('<div id="root"></div>', `<div id="root">${snapshot}</div>`);
}

export function prerenderPlugin(): Plugin {
  let outDir = "dist";
  return {
    name: "bo-prerender",
    apply: "build",
    configResolved(c) { outDir = resolve(c.root, c.build.outDir); },
    async closeBundle() {
      try {
        const tpl = readFileSync(resolve(outDir, "index.html"), "utf8");
        const pages = await collect();
        for (const p of pages) {
          const file = p.path === "/" ? resolve(outDir, "index.html") : resolve(outDir, `.${p.path}`, "index.html");
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, render(tpl, p));
        }
        console.log(`prerender: wrote ${pages.length} pages`);
      } catch (e) {
        console.warn("prerender skipped:", e); // never fail the build
      }
    },
  };
}
