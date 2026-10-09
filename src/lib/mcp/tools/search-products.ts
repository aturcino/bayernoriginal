import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseAnon, SITE } from "../supabase";

export default defineTool({
  name: "search_products",
  title: "Search products",
  description: "Search Bavarian products featured on BayernOriginal; purchases happen at each maker's own shop.",
  inputSchema: {
    query: z.string().trim().max(100).optional().describe("Product name or keyword."),
    max_price: z.number().positive().optional().describe("Maximum price in EUR."),
    language: z.enum(["en", "de"]).default("en"),
    limit: z.number().int().min(1).max(50).default(20),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ query, max_price, language, limit }) => {
    let q = supabaseAnon()
      .from("products")
      .select("slug,name_en,name_de,short_description_en,short_description_de,price,currency")
      .eq("is_active", true)
      .order("name_en")
      .limit(limit);
    if (max_price) q = q.lte("price", max_price);
    if (query) {
      const s = query.replace(/[%,()]/g, " ");
      const { data: makers } = await supabaseAnon()
        .from("brands_public")
        .select("id")
        .ilike("name", `%${s}%`);
      const makerIds = (makers ?? []).map((m) => m.id);
      const productMatch = `name_en.ilike.%${s}%,name_de.ilike.%${s}%,description_en.ilike.%${s}%,description_de.ilike.%${s}%`;
      q = q.or(makerIds.length ? `${productMatch},brand_id.in.(${makerIds.join(",")})` : productMatch);
    }
    const { data, error } = await q;
    if (error) throw new ToolError(error.message);
    const products = (data ?? []).map((p) => ({
      name: language === "de" ? p.name_de : p.name_en,
      description: (language === "de" ? p.short_description_de : p.short_description_en) ?? null,
      price: Number(p.price),
      currency: p.currency ?? "EUR",
      page_url: `${SITE}/products/${p.slug}`,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(products, null, 2) }],
      structuredContent: { products },
    };
  },
});
