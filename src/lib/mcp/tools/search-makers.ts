import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseAnon, SITE } from "../supabase";

export default defineTool({
  name: "search_makers",
  title: "Search makers",
  description: "Search the curated Bavarian makers, producers and brands listed on BayernOriginal.",
  inputSchema: {
    query: z.string().trim().max(100).optional().describe("Name, town or keyword to match."),
    region: z.string().trim().max(40).optional().describe("Region key, e.g. oberbayern, franken, schwaben."),
    language: z.enum(["en", "de"]).default("en").describe("Language for descriptions."),
    limit: z.number().int().min(1).max(50).default(20),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ query, region, language, limit }) => {
    let q = supabaseAnon()
      .from("brands_public")
      .select("slug,name,town,region,region_key,description_en,description_de,origin_label,website")
      .not("town", "is", null)
      .order("name")
      .limit(limit);
    if (region) q = q.eq("region_key", region);
    if (query) {
      const s = query.replace(/[%,()]/g, " ");
      q = q.or(`name.ilike.%${s}%,town.ilike.%${s}%,description_en.ilike.%${s}%,description_de.ilike.%${s}%`);
    }
    const { data, error } = await q;
    if (error) throw new ToolError(error.message);
    const makers = (data ?? []).map((b: Record<string, unknown>) => ({
      name: String(b.name ?? ""),
      town: (b.town as string | null) ?? null,
      region: (b.region as string | null) ?? null,
      description: ((language === "de" ? b.description_de : b.description_en) as string | null) ?? null,
      origin_label: (b.origin_label as string | null) ?? null,
      website: (b.website as string | null) ?? null,
      directory_url: `${SITE}/?q=${encodeURIComponent(String(b.name ?? ""))}`,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(makers, null, 2) }],
      structuredContent: { makers },
    };
  },
});
