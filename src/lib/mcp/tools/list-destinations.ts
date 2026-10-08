import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseAnon, SITE } from "../supabase";

export default defineTool({
  name: "list_destinations",
  title: "List places",
  description: "List published Bavarian places and travel destinations described on BayernOriginal.",
  inputSchema: {
    query: z.string().trim().max(100).optional().describe("Place name to match."),
    language: z.enum(["en", "de"]).default("en"),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ query, language }) => {
    let q = supabaseAnon()
      .from("destinations")
      .select("slug,name_en,name_de,teaser_en,teaser_de,region")
      .eq("is_published", true)
      .order("sort_order");
    if (query) {
      const s = query.replace(/[%,()]/g, " ");
      q = q.or(`name_en.ilike.%${s}%,name_de.ilike.%${s}%`);
    }
    const { data, error } = await q;
    if (error) throw new ToolError(error.message);
    const places = (data ?? []).map((d) => ({
      name: language === "de" ? d.name_de : d.name_en,
      teaser: (language === "de" ? d.teaser_de : d.teaser_en) ?? null,
      region: d.region ?? null,
      page_url: `${SITE}/destinations/${d.slug}`,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(places, null, 2) }],
      structuredContent: { places },
    };
  },
});
