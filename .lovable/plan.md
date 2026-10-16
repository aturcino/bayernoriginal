# Munich maker map

A new bilingual page at `/munich-makers` (German and English share the address) with a map of Munich and the area around it. Next to the map is a list of maker cards.

## Which makers
- **In Munich:** Hofbräu, Porzellan Manufaktur Nymphenburg and Hofpfisterei.
- **Near Munich:** visible makers within about an hour of the city, such as Tegernsee, Starnberg, Dachau, Freising and Jetzendorf (LOWA). These go under a separate heading, "In der Umgebung / Near Munich", with the town name and distance shown, so nobody thinks they are in the city.
- Hidden makers never appear.

## Each maker card
- Logo, name and town
- Street address, taken from the maker's own website, with "checked on <date>". Each one is listed for you to review.
- A short story of 1–2 sentences, from the stored description
- "Meet the maker" link to `/brands/<slug>`, plus "Opening hours on the maker's website" as a labelled external link
- No opening hours shown on the page, as you asked

## Map
- Uses the same OpenStreetMap map as the Places page, centred on Munich
- One pin per maker. Clicking a pin highlights its card and offers a link to the maker's page.
- Makers without a confirmed address stay in the list without a pin. Pins are never guessed.

## Finding the page
- Linked from the footer, the Munich destination page and the Munich Christmas guide
- Has its own Google title and description and is added to the sitemap

## Technical details
- Migration: nullable `brands.street_address`, `postal_code`, `latitude`, `longitude`, `address_checked_at`. Recreate `brands_public` to expose them and grant select to anon.
- Coordinates are set once per address by geocoding through OpenStreetMap Nominatim at data-entry time. There is no live lookup and no new connector.
- Selection: `munichMakers()` in `src/lib/munichMakers.ts`, using an explicit Munich town match plus a curated "near" list of town names with a haversine distance limit of about 60 km from Marienplatz. Covered by a unit test.
- Page `src/pages/MunichMakers.tsx` reuses the Leaflet setup from `DestinationMap`, `BreadcrumbJsonLd`, and `ExternalShopDisclosure` (kind `website`), with ItemList JSON-LD. Outbound links go through `goPath()`.
- Add the route in `App.tsx`, plus entries in `prerender-plugin.ts` and `sitemap.xml`. Add a BrandForm field so the admin can edit addresses.
