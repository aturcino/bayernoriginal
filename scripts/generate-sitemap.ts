// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Writes public/sitemap.xml with static routes + dynamic content
// pulled live from the public data API. Language variants share each URL,
// so hreflang is intentionally omitted.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://www.bayernoriginal.de";
const SUPABASE_URL = "https://eaabpcyvykdnygspyagu.supabase.co";
const SUPABASE_ANON =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhYWJwY3l2eWtkbnlnc3B5YWd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0MjY4MjQsImV4cCI6MjA4NTAwMjgyNH0.oWleCXnt07KVXQFmCaE1fE2liZDeEcqIp26r3l6KcNs";

interface Entry {
  path: string;
  lastmod?: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
}

async function rest<T>(path: string): Promise<T[]> {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` },
  });
  if (!r.ok) {
    console.warn(`sitemap: ${path} → ${r.status}, skipping`);
    return [];
  }
  return (await r.json()) as T[];
}

const STATIC_ROUTES: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/products", changefreq: "weekly", priority: "0.9" },
  { path: "/makers", changefreq: "weekly", priority: "0.9" },
  { path: "/regions", changefreq: "monthly", priority: "0.7" },
  { path: "/destinations", changefreq: "weekly", priority: "0.9" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/guides/autumn-hiking", changefreq: "monthly", priority: "0.8" },
  { path: "/guides/oktoberfest", changefreq: "monthly", priority: "0.8" },
  { path: "/guides/advent-gifting", changefreq: "monthly", priority: "0.8" },
  { path: "/guides/spring-travel", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/for-business", changefreq: "monthly", priority: "0.7" },
  { path: "/for-business/contact", changefreq: "yearly", priority: "0.5" },
  { path: "/apply", changefreq: "yearly", priority: "0.6" },
  { path: "/gifts", changefreq: "weekly", priority: "0.8" },
  { path: "/firmenpraesente", changefreq: "monthly", priority: "0.7" },
  { path: "/faq", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/imprint", changefreq: "yearly", priority: "0.3" },
];

function urlBlock(e: Entry): string {
  const loc = `${BASE_URL}${e.path}`;
  return [
    `  <url>`,
    `    <loc>${loc}</loc>`,
    e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
    e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
    e.priority ? `    <priority>${e.priority}</priority>` : null,
    `  </url>`,
  ]
    .filter(Boolean)
    .join("\n");
}

async function main() {
  const entries: Entry[] = [...STATIC_ROUTES];

  const brands = await rest<{ slug: string; updated_at?: string }>(
    "brands_public?select=slug,updated_at&is_active=eq.true"
  );
  for (const b of brands) {
    entries.push({
      path: `/brands/${b.slug}`,
      lastmod: b.updated_at?.slice(0, 10),
      changefreq: "monthly",
      priority: "0.7",
    });
  }

  const products = await rest<{ slug: string; updated_at?: string; price: number; tags?: string[]; badges?: string[]; gift_eligible?: boolean; id: string; categories?: { slug: string } | null }>(
    "products?select=id,slug,updated_at,price,tags,badges,gift_eligible,categories(slug)&is_active=eq.true"
  );
  for (const p of products) {
    entries.push({ path: `/products/${p.slug}`, lastmod: p.updated_at?.slice(0, 10), changefreq: "monthly", priority: "0.6" });
  }

  // Only collections with enough real products get indexed (mirrors MIN_COLLECTION_PRODUCTS).
  const collections = await rest<{ slug: string; rule: Record<string, unknown>; collection_products: { product_id: string }[] }>(
    "collections?select=slug,rule,collection_products(product_id)&is_active=eq.true"
  );
  for (const c of collections) {
    const r = c.rule as { min_price?: number; max_price?: number; category?: string; tag?: string };
    const manual = new Set(c.collection_products.map((x) => x.product_id));
    const n = products.filter((p) => p.gift_eligible !== false).filter((p) => {
      if (manual.has(p.id)) return true;
      if (!Object.keys(r).length) return false;
      const tags = [...(p.tags || []), ...(p.badges || [])];
      if (r.min_price != null && !(p.price >= r.min_price)) return false;
      if (r.max_price != null && !(p.price > 0 && p.price < r.max_price)) return false;
      if (r.category && p.categories?.slug !== r.category) return false;
      if (r.tag && !tags.includes(r.tag)) return false;
      return true;
    }).length;
    if (n >= 4) entries.push({ path: `/collections/${c.slug}`, changefreq: "weekly", priority: "0.7" });
  }

  const articles = await rest<{
    slug: string;
    slug_en?: string | null;
    slug_de?: string | null;
    updated_at?: string;
  }>(
    "journal_articles?select=slug,slug_en,slug_de,updated_at&is_published=eq.true"
  );
  const seen = new Set<string>();
  for (const a of articles) {
    for (const s of [a.slug_en, a.slug_de, a.slug]) {
      if (!s || seen.has(s)) continue;
      seen.add(s);
      entries.push({
        path: `/blog/${s}`,
        lastmod: a.updated_at?.slice(0, 10),
        changefreq: "monthly",
        priority: "0.7",
      });
    }
  }

  const dests = await rest<{ slug: string; updated_at?: string }>(
    "destinations?select=slug,updated_at&is_published=eq.true"
  );
  for (const d of dests) {
    entries.push({
      path: `/destinations/${d.slug}`,
      lastmod: d.updated_at?.slice(0, 10),
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  const cats = await rest<{ slug: string }>(
    "destination_categories?select=slug"
  );
  for (const c of cats) {
    entries.push({
      path: `/destinations/category/${c.slug}`,
      changefreq: "monthly",
      priority: "0.5",
    });
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...entries.map(urlBlock),
    `</urlset>`,
  ].join("\n");

  writeFileSync(resolve("public/sitemap.xml"), xml);
  console.log(`sitemap.xml written (${entries.length} entries)`);
}

main().catch((e) => {
  console.error("sitemap generation failed:", e);
  process.exit(0); // don't fail the build
});
