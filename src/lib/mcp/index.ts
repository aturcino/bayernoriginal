import { defineMcp } from "@lovable.dev/mcp-js";
import searchMakers from "./tools/search-makers";
import searchProducts from "./tools/search-products";
import listDestinations from "./tools/list-destinations";
import listJournalStories from "./tools/list-journal-stories";

export default defineMcp({
  name: "bayernoriginal",
  title: "BayernOriginal",
  version: "0.1.0",
  instructions:
    "Read-only discovery of BayernOriginal's curated Bavarian makers, products, places and Journal stories. BayernOriginal does not sell products; link users to the returned page_url. Use language 'de' for German.",
  tools: [searchMakers, searchProducts, listDestinations, listJournalStories],
});
