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
  { path: "/", title: "BayernOriginal | Bavarian Makers, Products & Places", h1: "Bavaria's best makers, products and places", description: "Bavaria's best makers, found for you. Authentic craftspeople, producers and brands across Bavaria, with their stories, products and places." , body: "BayernOriginal is a curated platform for exceptional Bavarian makers, producers and brands, and the places behind them.\n\nEine kuratierte Plattform für außergewöhnliche bayerische Macher, Produzenten und Marken sowie die Orte dahinter." },
  { path: "/makers", title: "Bavarian Makers & Brands | BayernOriginal", h1: "Bavarian makers and brands", description: "Discover selected Bavarian makers, producers and brands: food and drink, fashion, crafts and gifts, with the story behind each one." },
  { path: "/products", title: "Products from Bavarian Makers | BayernOriginal", h1: "Products from Bavarian makers", description: "Browse products from selected Bavarian makers. Each product links to the maker's own shop." },
  { path: "/destinations", title: "Places in Bavaria | BayernOriginal", h1: "Places in Bavaria", description: "Explore Bavarian cities, lakes, mountains and regions through the makers, products and stories that make them special." },
  { path: "/regions", title: "Bavarian Regions | BayernOriginal", h1: "Bavarian regions", description: "Find makers by region: Upper Bavaria, Franconia, Swabia, the Bavarian Forest, Allgäu and more." },
  { path: "/blog", title: "Journal: Stories from Bavaria | BayernOriginal", h1: "Journal", description: "Stories about Bavarian makers, traditions, seasons and places. Maker of the Week, Bavaria at Home, Made for the Mountains and gift guides." },
  { path: "/gifts", title: "Bavarian Gifts from Real Makers | BayernOriginal", h1: "Bavarian products worth bringing home", description: "Authentic Bavarian gift ideas from independent makers and brands: food, drink, crafts and more, worth bringing home." },
  { path: "/firmenpraesente", title: "Firmengeschenke aus Bayern | BayernOriginal", h1: "Firmenpräsente aus Bayern", description: "Kuratierte Firmengeschenke von bayerischen Machern für Mitarbeiter und Kunden. Unverbindlich anfragen, Angebot erhalten. Corporate gifts from Bavarian makers.", body: "Wir stellen Geschenkboxen mit Produkten bayerischer Macher für Ihr Unternehmen zusammen: für Mitarbeiter, Kunden und Partner. Beispielkonzepte ab etwa 35 € pro Empfänger.\n\nWe put together gift boxes with products from Bavarian makers for your company. Send a request and receive a quote." },
  { path: "/for-business", title: "For Makers & Business | BayernOriginal", h1: "For makers and business partners", description: "List your Bavarian brand on BayernOriginal, join the Founding Maker programme, or partner with us on stories and corporate gifting." },
  { path: "/for-business/contact", title: "Business Enquiries | BayernOriginal", h1: "Business enquiries", description: "Contact BayernOriginal about maker listings, partnerships, Journal stories or corporate gifts." },
  { path: "/apply", title: "Apply as a Bavarian Maker | BayernOriginal", h1: "Apply as a maker", description: "Are you a Bavarian maker, producer or brand? Apply to be listed on BayernOriginal for free." },
  { path: "/about", title: "About BayernOriginal", h1: "About BayernOriginal", description: "Why BayernOriginal exists: to help people discover independent Bavarian makers and the places behind them." },
  { path: "/faq", title: "FAQ | BayernOriginal", h1: "Frequently asked questions", description: "Answers about BayernOriginal, maker listings, external shops and corporate gifts." },
  { path: "/contact", title: "Contact | BayernOriginal", h1: "Contact", description: "Get in touch with BayernOriginal at contact@bayernoriginal.de." },
  { path: "/guides/autumn-hiking", title: "Autumn Hiking in Bavaria | BayernOriginal", h1: "Autumn hiking in Bavaria", description: "A seasonal guide to autumn hiking in Bavaria: places, stories and gear from Bavarian makers." },
  { path: "/guides/oktoberfest", title: "Oktoberfest Guide | BayernOriginal", h1: "Oktoberfest guide", description: "A seasonal guide to Oktoberfest: Bavarian makers, traditional products and stories." },
  { path: "/guides/advent-gifting", title: "Advent Gifting from Bavaria | BayernOriginal", h1: "Advent gifting from Bavaria", description: "Advent and Christmas gift ideas from Bavarian makers, with stories and places to visit." },
  { path: "/guides/munich-christmas-gifts", title: "Weihnachtsgeschenke aus München & Bayern | BayernOriginal", h1: "Weihnachtsgeschenke aus München & Bayern", description: "Ausgewählte Weihnachtsgeschenke bayerischer Macher für München: Feinkost, Gin, Bier und mehr, direkt beim Macher gekauft. Mit kurzer Anfrage für Firmen." },
  { path: "/guides/spring-travel", title: "Spring Travel in Bavaria | BayernOriginal", h1: "Spring travel in Bavaria", description: "A seasonal guide to spring in Bavaria: destinations, makers and stories." },
  { path: "/privacy", title: "Privacy Policy | BayernOriginal", h1: "Privacy policy", description: "How BayernOriginal handles personal data." },
  { path: "/terms", title: "Terms | BayernOriginal", h1: "Terms", description: "Terms of use for BayernOriginal." },
  { path: "/imprint", title: "Imprint | BayernOriginal", h1: "Imprint", description: "Legal notice for BayernOriginal by AfterTheRain." },
];

async function collect(): Promise<Page[]> {
  const pages = [...STATIC];
  const [brands, products, articles, dests, cats] = await Promise.all([
    rest<any>("brands_public?select=slug,name,description_en,story_en,why_selected_en,region,cover_image_url&is_active=eq.true&order=name"),
    rest<any>("products?select=slug,name_en,description_en,short_description_en,image_url,brand_id&is_active=eq.true"),
    rest<any>("journal_articles?select=slug,slug_en,slug_de,title_en,title_de,excerpt_en,excerpt_de,content_en,content_de,seo_title_en,seo_title_de,seo_description_en,seo_description_de,image_url&is_published=eq.true&order=published_at.desc"),
    rest<any>("destinations?select=slug,name_en,teaser_en,content_en,image_url&is_published=eq.true&order=sort_order"),
    rest<any>("destination_categories?select=slug,name_en,description_en"),
  ]);
  const byPath = new Map(pages.map((p) => [p.path, p]));
  const linkList = (path: string, links: Page["links"]) => {
    const p = byPath.get(path);
    if (p) p.links = links;
  };
  linkList("/makers", brands.map((b: any) => ({ href: `/brands/${b.slug}`, label: b.name })));
  linkList("/products", products.map((p: any) => ({ href: `/products/${p.slug}`, label: p.name_en })));
  linkList("/destinations", dests.map((d: any) => ({ href: `/destinations/${d.slug}`, label: d.name_en })));
  linkList("/blog", articles.map((a: any) => ({ href: `/blog/${a.slug_en || a.slug}`, label: a.title_en })));
  linkList("/", [
    { href: "/makers", label: "Makers" }, { href: "/products", label: "Products" },
    { href: "/destinations", label: "Places" }, { href: "/blog", label: "Journal" },
    { href: "/gifts", label: "Gifts" }, { href: "/firmenpraesente", label: "Firmenpräsente" },
  ]);

  for (const b of brands) {
    pages.push({
      path: `/brands/${b.slug}`, title: `${b.name}${b.region ? ` (${b.region})` : ""} | BayernOriginal`, h1: b.name,
      description: cut(b.description_en || b.why_selected_en || `${b.name}, a Bavarian maker on BayernOriginal.`),
      body: [b.description_en, b.why_selected_en, b.story_en].filter(Boolean).join("\n\n"), image: b.cover_image_url,
    });
  }
  for (const p of products) {
    pages.push({
      path: `/products/${p.slug}`, title: `${p.name_en} | BayernOriginal`, h1: p.name_en,
      description: cut(p.short_description_en || p.description_en || `${p.name_en} from a Bavarian maker.`),
      body: p.description_en || p.short_description_en, image: p.image_url,
    });
  }
  const seen = new Set<string>();
  for (const a of articles) {
    for (const lang of ["en", "de"] as const) {
      const slug = lang === "en" ? a.slug_en || a.slug : a.slug_de;
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      const t = a[`title_${lang}`] || a.title_en;
      pages.push({
        path: `/blog/${slug}`, type: "article", h1: t, image: a.image_url,
        title: `${a[`seo_title_${lang}`] || t} | BayernOriginal`,
        description: cut(a[`seo_description_${lang}`] || a[`excerpt_${lang}`] || a[`content_${lang}`] || t),
        body: a[`content_${lang}`] || a.content_en,
      });
    }
  }
  for (const d of dests) {
    pages.push({
      path: `/destinations/${d.slug}`, title: `${d.name_en}: Makers & Stories | BayernOriginal`, h1: d.name_en,
      description: cut(d.teaser_en || d.content_en || `Discover ${d.name_en} in Bavaria.`), body: d.content_en, image: d.image_url,
    });
  }
  for (const c of cats) {
    pages.push({
      path: `/destinations/category/${c.slug}`, title: `${c.name_en} in Bavaria | BayernOriginal`, h1: c.name_en,
      description: cut(c.description_en || `${c.name_en} in Bavaria.`), body: c.description_en,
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
  const nav = `<nav><a href="/">BayernOriginal</a> · <a href="/makers">Makers</a> · <a href="/products">Products</a> · <a href="/destinations">Places</a> · <a href="/blog">Journal</a> · <a href="/gifts">Gifts</a> · <a href="/firmenpraesente">Firmenpräsente</a></nav>`;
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
