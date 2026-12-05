import { defineMcp } from "@lovable.dev/mcp-js";
import searchMakers from "./tools/search-makers";

export default defineMcp({
  name: "bayernoriginal",
  title: "BayernOriginal",
  version: "0.2.0",
  instructions:
    "Read-only discovery of BayernOriginal's curated makers and brands from Bavaria. Link users to the returned page_url. Use language 'de' for German.",
  tools: [searchMakers],
});
