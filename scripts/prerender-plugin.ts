// Build-only Vite plugin: after the bundle is written, creates dist/<route>/index.html
// for every public route with its own title, description, canonical, og tags and a
// readable text snapshot inside #root. React's createRoot replaces that snapshot on load,
// so visitors see the normal app while crawlers get real per-page HTML.
import type { Plugin } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { buildDirectoryJsonLd, serializeJsonLd, siteEntities } from "../src/lib/structuredData";
import { sortMakers } from "../src/lib/makerSorting";
import { adminRegionLabel } from "../src/lib/adminRegions";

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
  jsonLd?: unknown;
  html?: string; // extra semantic HTML appended inside <main>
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
  { path: "/privacy", title: "Privacy Policy | BayernOriginal", h1: "Privacy policy", description: "How BayernOriginal handles personal data." },
  { path: "/terms", title: "Terms | BayernOriginal", h1: "Terms", description: "Terms of use for BayernOriginal." },
  { path: "/imprint", title: "Imprint | BayernOriginal", h1: "Imprint", description: "Legal notice for BayernOriginal by AfterTheRain." },
];

const ABOUT = `<section><h2>Über BayernOriginal</h2><p>BayernOriginal ist ein unabhängiges, kuratiertes Verzeichnis echter bayerischer Manufakturen, Werkstätten, Weingüter und regionaler Erzeuger aus allen sieben Regierungsbezirken: Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken und Schwaben. Jeder Eintrag führt direkt zur Website des Machers.</p><h2>About BayernOriginal</h2><p>BayernOriginal is an independent, curated directory of authentic Bavarian manufactories, workshops, wineries and regional producers across all seven Bavarian administrative districts. It helps you find goods genuinely made in Bavaria — such as bespoke Hirschlederhosen, organic sourdough bread, Franconian wines, hand-carved wooden figures, handwoven baskets and natural wool felt — rather than mass-produced souvenirs. Makers are included for verifiable production in Bavaria and traditional or artisanal methods.</p></section>`;

async function collect(): Promise<Page[]> {
  const pages = STATIC.map((p) => ({ ...p }));
  const site = { "@context": "https://schema.org", "@graph": siteEntities("de") };
  for (const p of pages) p.jsonLd = site;
  const raw = await rest<any>("brands_public?select=name,slug,description_en,description_de,town,admin_region,website,instagram_url,logo_url,featured_rank,is_featured,brand_categories(categories(slug))&is_active=eq.true&town=not.is.null&order=name");
  const brands = sortMakers(raw, "curated");
  const home = pages.find((p) => p.path === "/");
  if (home && brands.length) {
    home.jsonLd = buildDirectoryJsonLd(brands, "de", { sort: "curated" });
    const cards = brands.map((b: any) => {
      const place = [b.town, adminRegionLabel(b.admin_region, "de")].filter(Boolean).join(" · ");
      const d = b.description_de || b.description_en || "";
      const name = b.website ? `<a href="${esc(b.website)}">${esc(b.name)}</a>` : esc(b.name);
      return `<article><h3>${name}</h3><address>${esc(place)}</address>${d ? `<p>${esc(cut(d, 400))}</p>` : ""}</article>`;
    }).join("");
    home.html = `<section><h2>Macher aus Bayern</h2>${cards}</section>${ABOUT}`;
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
    .replace("</head>", `<link rel="canonical" href="${url}" />\n<meta property="og:url" content="${url}" />\n${p.jsonLd ? `<script type="application/ld+json">${serializeJsonLd(p.jsonLd)}</script>\n` : ""}</head>`);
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
  const nav = `<nav><a href="/">BayernOriginal</a></nav>`;
  const snapshot = `${nav}<main><h1>${esc(p.h1)}</h1><p>${desc}</p>${paras}${links}${p.html || ""}</main>`;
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
