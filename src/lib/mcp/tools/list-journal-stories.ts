import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseAnon, SITE } from "../supabase";

export default defineTool({
  name: "list_journal_stories",
  title: "List Journal stories",
  description: "List published BayernOriginal Journal stories about Bavarian culture, craft and travel.",
  inputSchema: {
    language: z.enum(["en", "de"]).default("en"),
    limit: z.number().int().min(1).max(50).default(20),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ language, limit }) => {
    const { data, error } = await supabaseAnon()
      .from("journal_articles")
      .select("slug,title_en,title_de,excerpt_en,excerpt_de,published_at,is_partner_feature")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .limit(limit);
    if (error) throw new ToolError(error.message);
    const stories = (data ?? []).map((a) => ({
      title: language === "de" ? a.title_de : a.title_en,
      excerpt: (language === "de" ? a.excerpt_de : a.excerpt_en) ?? null,
      published_at: a.published_at ?? null,
      partner_feature: Boolean(a.is_partner_feature),
      page_url: `${SITE}/blog/${a.slug}`,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(stories, null, 2) }],
      structuredContent: { stories },
    };
  },
});
