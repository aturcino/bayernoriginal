export interface Product {
  id: string;
  name: { en: string; de: string };
  description: { en: string; de: string };
  price: number;
  currency: string;
  image: string;
  category: string;
  brandId: string;
  region: string;
  affiliateUrl: string;
  featured?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  description: { en: string; de: string };
  logo: string;
  coverImage: string;
  region: string;
  website: string;
  categories: string[];
  featured?: boolean;
  story?: { en: string; de: string };
}

export interface Category {
  id: string;
  name: { en: string; de: string };
  icon: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: 'food',
    name: { en: 'Food & Drink', de: 'Essen & Trinken' },
    icon: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    productCount: 45
  },
  {
    id: 'home',
    name: { en: 'Home & Living', de: 'Wohnen & Leben' },
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    productCount: 32
  },
  {
    id: 'fashion',
    name: { en: 'Fashion', de: 'Mode' },
    icon: 'Shirt',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    productCount: 28
  },
  {
    id: 'kids',
    name: { en: 'Kids', de: 'Kinder' },
    icon: 'Baby',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
    productCount: 18
  },
  {
    id: 'gifts',
    name: { en: 'Gifts', de: 'Geschenke' },
    icon: 'Gift',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
    productCount: 24
  },
  {
    id: 'beauty',
    name: { en: 'Beauty', de: 'Schönheit' },
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    productCount: 15
  }
];

export const brands: Brand[] = [
  {
    id: 'alpenwerkstatt',
    name: 'Alpenwerkstatt',
    description: {
      en: 'Traditional woodcraft meets modern design. Handcrafted furniture and home accessories from the Bavarian Alps.',
      de: 'Traditionelles Holzhandwerk trifft modernes Design. Handgefertigte Möbel und Wohnaccessoires aus den bayerischen Alpen.'
    },
    logo: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    region: 'Garmisch-Partenkirchen',
    website: 'https://example.com/alpenwerkstatt',
    categories: ['home'],
    featured: true,
    story: {
      en: 'Founded in 1987, Alpenwerkstatt brings together three generations of woodworking tradition with contemporary Bavarian design.',
      de: 'Gegründet 1987, vereint Alpenwerkstatt drei Generationen Holzhandwerkstradition mit zeitgenössischem bayerischem Design.'
    }
  },
  {
    id: 'muenchner-manufaktur',
    name: 'Münchner Manufaktur',
    description: {
      en: 'Urban craftsmanship from the heart of Munich. Leather goods and accessories for the modern lifestyle.',
      de: 'Urbanes Handwerk aus dem Herzen Münchens. Lederwaren und Accessoires für den modernen Lebensstil.'
    },
    logo: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=1200&q=80',
    region: 'Munich',
    website: 'https://example.com/muenchner-manufaktur',
    categories: ['fashion', 'gifts'],
    featured: true
  },
  {
    id: 'seenland-keramik',
    name: 'Seenland Keramik',
    description: {
      en: 'Artisanal ceramics inspired by the Bavarian lake district. Each piece tells a story of water, earth, and fire.',
      de: 'Handwerkliche Keramik inspiriert vom bayerischen Seenland. Jedes Stück erzählt eine Geschichte von Wasser, Erde und Feuer.'
    },
    logo: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1200&q=80',
    region: 'Starnberg',
    website: 'https://example.com/seenland-keramik',
    categories: ['home', 'gifts'],
    featured: true
  },
  {
    id: 'bio-alm',
    name: 'BioAlm',
    description: {
      en: 'Organic dairy and mountain cheese from family-owned alpine farms. Pure taste from pristine pastures.',
      de: 'Bio-Milchprodukte und Bergkäse von familiengeführten Almhöfen. Reiner Geschmack von unberührten Weiden.'
    },
    logo: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=1200&q=80',
    region: 'Allgäu',
    website: 'https://example.com/bio-alm',
    categories: ['food']
  },
  {
    id: 'waldkinder',
    name: 'Waldkinder',
    description: {
      en: 'Sustainable toys and clothing for little explorers. Made with love in the Bavarian Forest.',
      de: 'Nachhaltiges Spielzeug und Kleidung für kleine Entdecker. Mit Liebe im Bayerischen Wald gefertigt.'
    },
    logo: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=80',
    region: 'Bavarian Forest',
    website: 'https://example.com/waldkinder',
    categories: ['kids'],
    featured: true
  },
  {
    id: 'kraeuter-koenigin',
    name: 'Kräuterkönigin',
    description: {
      en: 'Natural skincare and herbal remedies from wild Alpine herbs. Traditional recipes, modern formulations.',
      de: 'Natürliche Hautpflege und Kräutermittel aus wilden Alpenkräutern. Traditionelle Rezepte, moderne Formulierungen.'
    },
    logo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=80',
    region: 'Berchtesgaden',
    website: 'https://example.com/kraeuterkoenigin',
    categories: ['beauty']
  }
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: { en: 'Alpine Oak Serving Board', de: 'Alpeneiche Servierbrett' },
    description: {
      en: 'Hand-carved serving board from sustainably sourced Bavarian oak. Perfect for cheese and charcuterie.',
      de: 'Handgeschnitztes Servierbrett aus nachhaltig gewonnener bayerischer Eiche. Perfekt für Käse und Aufschnitt.'
    },
    price: 89,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80',
    category: 'home',
    brandId: 'alpenwerkstatt',
    region: 'Garmisch-Partenkirchen',
    affiliateUrl: 'https://example.com/buy/alpine-oak-board',
    featured: true
  },
  {
    id: 'prod-2',
    name: { en: 'Leather Weekender Bag', de: 'Leder Wochenendtasche' },
    description: {
      en: 'Full-grain leather travel bag with brass hardware. Ages beautifully with use.',
      de: 'Reisetasche aus Vollnarbenleder mit Messingbeschlägen. Altert schön mit der Nutzung.'
    },
    price: 349,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    category: 'fashion',
    brandId: 'muenchner-manufaktur',
    region: 'Munich',
    affiliateUrl: 'https://example.com/buy/leather-weekender',
    featured: true
  },
  {
    id: 'prod-3',
    name: { en: 'Lake Blue Ceramic Bowl Set', de: 'Seenblau Keramikschalen-Set' },
    description: {
      en: 'Set of 4 handmade bowls glazed in colors inspired by Bavarian lakes.',
      de: 'Set aus 4 handgefertigten Schalen, glasiert in Farben inspiriert von bayerischen Seen.'
    },
    price: 128,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&q=80',
    category: 'home',
    brandId: 'seenland-keramik',
    region: 'Starnberg',
    affiliateUrl: 'https://example.com/buy/ceramic-bowls',
    featured: true
  },
  {
    id: 'prod-4',
    name: { en: 'Aged Mountain Cheese', de: 'Gereifter Bergkäse' },
    description: {
      en: '12-month aged alpine cheese from grass-fed cows. Rich, nutty flavor with crystal texture.',
      de: '12 Monate gereifter Alpkäse von Weidekühen. Reichhaltiger, nussiger Geschmack mit Kristallstruktur.'
    },
    price: 24,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&q=80',
    category: 'food',
    brandId: 'bio-alm',
    region: 'Allgäu',
    affiliateUrl: 'https://example.com/buy/mountain-cheese',
    featured: true
  },
  {
    id: 'prod-5',
    name: { en: 'Wooden Building Blocks', de: 'Holzbausteine' },
    description: {
      en: 'Natural maple building blocks in various shapes. Non-toxic finishes, endless imagination.',
      de: 'Natürliche Ahornbausteine in verschiedenen Formen. Ungiftige Oberflächen, grenzenlose Fantasie.'
    },
    price: 45,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80',
    category: 'kids',
    brandId: 'waldkinder',
    region: 'Bavarian Forest',
    affiliateUrl: 'https://example.com/buy/wooden-blocks',
    featured: true
  },
  {
    id: 'prod-6',
    name: { en: 'Alpine Herb Face Serum', de: 'Alpenkräuter Gesichtsserum' },
    description: {
      en: 'Nourishing face serum with edelweiss, arnica, and alpine rose extracts.',
      de: 'Nährendes Gesichtsserum mit Edelweiß-, Arnika- und Alpenrosenextrakten.'
    },
    price: 58,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80',
    category: 'beauty',
    brandId: 'kraeuter-koenigin',
    region: 'Berchtesgaden',
    affiliateUrl: 'https://example.com/buy/alpine-serum',
    featured: true
  },
  {
    id: 'prod-7',
    name: { en: 'Minimalist Card Holder', de: 'Minimalistisches Kartenetui' },
    description: {
      en: 'Slim leather card holder for the essentials. Vegetable-tanned, hand-stitched.',
      de: 'Schlankes Leder-Kartenetui für das Wesentliche. Pflanzlich gegerbt, handgenäht.'
    },
    price: 59,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    category: 'gifts',
    brandId: 'muenchner-manufaktur',
    region: 'Munich',
    affiliateUrl: 'https://example.com/buy/card-holder'
  },
  {
    id: 'prod-8',
    name: { en: 'Honey Gift Set', de: 'Honig Geschenkset' },
    description: {
      en: 'Three varieties of raw Bavarian honey in a beautiful wooden box.',
      de: 'Drei Sorten roher bayerischer Honig in einer schönen Holzbox.'
    },
    price: 42,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    category: 'food',
    brandId: 'bio-alm',
    region: 'Allgäu',
    affiliateUrl: 'https://example.com/buy/honey-set'
  }
];

export const regions = [
  'Munich',
  'Garmisch-Partenkirchen',
  'Starnberg',
  'Allgäu',
  'Bavarian Forest',
  'Berchtesgaden',
  'Nuremberg',
  'Augsburg',
  'Regensburg'
];
