UPDATE journal_articles 
SET 
  content_en = replace(
    content_en,
    E'Kiosk Humboldtstraße 8 — Humboldtstraße 8, Untergiesing. Open until 23:00 with drinks and tobacco.\n\nKing Butt Food',
    E'Kiosk Humboldtstraße 8 — Humboldtstraße 8, Untergiesing. Open until 23:00 with drinks and tobacco.\n\nKiosk Kani — Leuchtenbergring 5, Haidhausen. Open until 23:00 with tobacco and drinks.\n\nKing Butt Food'
  ),
  content_de = replace(
    content_de,
    E'Kiosk Humboldtstraße 8 — Humboldtstraße 8, Untergiesing. Bis 23:00 Uhr mit Getränken und Tabak.\n\nKing Butt Food',
    E'Kiosk Humboldtstraße 8 — Humboldtstraße 8, Untergiesing. Bis 23:00 Uhr mit Getränken und Tabak.\n\nKiosk Kani — Leuchtenbergring 5, Haidhausen. Bis 23:00 Uhr mit Tabak und Getränken.\n\nKing Butt Food'
  ),
  updated_at = now()
WHERE slug = 'munich-spaeti-guide'