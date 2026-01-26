// Brand logos
import honiglandLogo from '@/assets/logos/honigland.png';
import ellySeidlLogo from '@/assets/logos/elly-seidl.svg';
import lantenhammerLogo from '@/assets/logos/lantenhammer.png';
import lebkuchenSchmidtLogo from '@/assets/logos/lebkuchen-schmidt.svg';
import haendlmaierLogo from '@/assets/logos/haendlmaier.webp';
import baldaufKaeseLogo from '@/assets/logos/baldauf-kaese.png';
import hofbraeuLogo from '@/assets/logos/hofbraeu.png';
import alpenclassicsLogo from '@/assets/logos/alpenclassics.png';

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
    id: 'honigland',
    name: 'Imkerei Honigland Bayern',
    description: {
      en: 'Premium Bavarian honey from family-owned apiaries. Pure, natural honey from the heart of Bavaria.',
      de: 'Premium bayerischer Honig aus familiengeführten Imkereien. Reiner, natürlicher Honig aus dem Herzen Bayerns.'
    },
    logo: honiglandLogo,
    coverImage: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1200&q=80',
    region: 'Bavaria',
    website: 'https://www.honigland.de/',
    categories: ['food'],
    featured: true,
    story: {
      en: 'Honigland Bayern produces authentic Bavarian honey using traditional beekeeping methods passed down through generations.',
      de: 'Honigland Bayern produziert authentischen bayerischen Honig mit traditionellen Imkermethoden, die seit Generationen weitergegeben werden.'
    }
  },
  {
    id: 'elly-seidl',
    name: 'Elly Seidl',
    description: {
      en: 'Munich\'s finest chocolatier since 1918. Handcrafted pralines and chocolates of the highest quality.',
      de: 'Münchens feinster Chocolatier seit 1918. Handgefertigte Pralinen und Schokoladen höchster Qualität.'
    },
    logo: ellySeidlLogo,
    coverImage: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=1200&q=80',
    region: 'Munich',
    website: 'https://www.ellyseidl.com/',
    categories: ['food', 'gifts'],
    featured: true,
    story: {
      en: 'For over a century, Elly Seidl has been creating exquisite chocolates in Munich, combining traditional craftsmanship with innovative flavors.',
      de: 'Seit über einem Jahrhundert kreiert Elly Seidl exquisite Schokoladen in München und verbindet traditionelles Handwerk mit innovativen Aromen.'
    }
  },
  {
    id: 'lantenhammer',
    name: 'Lantenhammer',
    description: {
      en: 'Master distillery crafting premium spirits and fruit brandies from the Bavarian Alps since 1928.',
      de: 'Meister-Destillerie für Premium-Spirituosen und Obstbrände aus den bayerischen Alpen seit 1928.'
    },
    logo: lantenhammerLogo,
    coverImage: 'https://images.unsplash.com/photo-1574954352209-99e2b3e90096?w=1200&q=80',
    region: 'Schliersee',
    website: 'https://lantenhammer.de/edeldestillate/',
    categories: ['food'],
    featured: true,
    story: {
      en: 'Lantenhammer distillery transforms the finest Bavarian fruits into award-winning spirits using copper pot stills and generations of expertise.',
      de: 'Die Lantenhammer Destillerie verwandelt die besten bayerischen Früchte in preisgekrönte Spirituosen mit Kupferbrennblasen und generationenübergreifender Expertise.'
    }
  },
  {
    id: 'lebkuchen-schmidt',
    name: 'Lebkuchen Schmidt',
    description: {
      en: 'The world-famous Nuremberg gingerbread tradition. Authentic Lebkuchen since 1927.',
      de: 'Die weltberühmte Nürnberger Lebkuchentradition. Authentische Lebkuchen seit 1927.'
    },
    logo: lebkuchenSchmidtLogo,
    coverImage: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=1200&q=80',
    region: 'Nuremberg',
    website: 'https://www.lebkuchen-schmidt.com/',
    categories: ['food', 'gifts'],
    featured: true,
    story: {
      en: 'Lebkuchen Schmidt preserves the centuries-old art of Nuremberg gingerbread making, a protected geographical indication of origin.',
      de: 'Lebkuchen Schmidt bewahrt die jahrhundertealte Kunst der Nürnberger Lebkuchenherstellung, eine geschützte geografische Herkunftsbezeichnung.'
    }
  },
  {
    id: 'haendlmaier',
    name: 'Händlmaier',
    description: {
      en: 'Bavaria\'s beloved sweet mustard maker. The authentic taste of Bavarian Weisswurst tradition.',
      de: 'Bayerns beliebter süßer Senfhersteller. Der authentische Geschmack der bayerischen Weisswursttradition.'
    },
    logo: haendlmaierLogo,
    coverImage: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=1200&q=80',
    region: 'Regensburg',
    website: 'https://haendlmaier.de/',
    categories: ['food'],
    featured: true
  },
  {
    id: 'baldauf-kaese',
    name: 'Baldauf Käse',
    description: {
      en: 'Traditional Allgäu cheese dairy producing award-winning mountain cheeses since 1862.',
      de: 'Traditionelle Allgäuer Käserei, die seit 1862 preisgekrönte Bergkäse herstellt.'
    },
    logo: baldaufKaeseLogo,
    coverImage: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=1200&q=80',
    region: 'Allgäu',
    website: 'https://www.baldauf-kaese.de/',
    categories: ['food'],
    featured: true,
    story: {
      en: 'For over 160 years, Baldauf has been crafting exceptional Allgäu cheeses using milk from local alpine pastures.',
      de: 'Seit über 160 Jahren stellt Baldauf außergewöhnlichen Allgäuer Käse aus Milch von lokalen Almweiden her.'
    }
  },
  {
    id: 'hofbraeu',
    name: 'Hofbräu München',
    description: {
      en: 'The legendary Munich brewery since 1589. Home of the world-famous Hofbräuhaus beer.',
      de: 'Die legendäre Münchner Brauerei seit 1589. Heimat des weltberühmten Hofbräuhaus-Bieres.'
    },
    logo: hofbraeuLogo,
    coverImage: 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=1200&q=80',
    region: 'Munich',
    website: 'https://www.hofbraeu-muenchen.de/',
    categories: ['food'],
    featured: true,
    story: {
      en: 'Founded by Bavarian Duke Wilhelm V, Hofbräu München has been brewing according to the Reinheitsgebot for over 400 years.',
      de: 'Gegründet vom bayerischen Herzog Wilhelm V., braut Hofbräu München seit über 400 Jahren nach dem Reinheitsgebot.'
    }
  },
  {
    id: 'alpenclassics',
    name: 'Alpenclassics',
    description: {
      en: 'Authentic Bavarian traditional clothing and Trachten. Quality craftsmanship for Dirndl and Lederhosen.',
      de: 'Authentische bayerische Trachtenmode. Qualitätshandwerk für Dirndl und Lederhosen.'
    },
    logo: alpenclassicsLogo,
    coverImage: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1200&q=80',
    region: 'Bavaria',
    website: 'https://www.alpenclassics.de/outlet/',
    categories: ['fashion'],
    featured: true,
    story: {
      en: 'Alpenclassics offers authentic Bavarian Trachten, from traditional Dirndls to handcrafted Lederhosen, celebrating alpine heritage.',
      de: 'Alpenclassics bietet authentische bayerische Trachten, von traditionellen Dirndln bis zu handgefertigten Lederhosen, und feiert das alpine Erbe.'
    }
  }
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: { en: 'Bavarian Forest Honey', de: 'Bayerischer Waldhonig' },
    description: {
      en: 'Pure, raw honey from the Bavarian forests. Rich, aromatic flavor with natural crystallization.',
      de: 'Reiner, roher Honig aus den bayerischen Wäldern. Reichhaltiges, aromatisches Aroma mit natürlicher Kristallisation.'
    },
    price: 12,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    category: 'food',
    brandId: 'honigland',
    region: 'Bavaria',
    affiliateUrl: 'https://www.honigland.de/',
    featured: true
  },
  {
    id: 'prod-2',
    name: { en: 'Munich Praline Collection', de: 'Münchner Pralinenkollektion' },
    description: {
      en: 'Handcrafted pralines with finest Belgian chocolate and Bavarian ingredients. Gift box of 16 pieces.',
      de: 'Handgefertigte Pralinen mit feinster belgischer Schokolade und bayerischen Zutaten. Geschenkbox mit 16 Stück.'
    },
    price: 34,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80',
    category: 'food',
    brandId: 'elly-seidl',
    region: 'Munich',
    affiliateUrl: 'https://www.ellyseidl.com/',
    featured: true
  },
  {
    id: 'prod-3',
    name: { en: 'Williams Pear Brandy', de: 'Williams Birnen Brand' },
    description: {
      en: 'Premium fruit brandy distilled from sun-ripened Williams pears. 40% vol, 500ml.',
      de: 'Premium Obstbrand aus sonnengereiften Williams-Birnen destilliert. 40% vol, 500ml.'
    },
    price: 45,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80',
    category: 'food',
    brandId: 'lantenhammer',
    region: 'Schliersee',
    affiliateUrl: 'https://lantenhammer.de/edeldestillate/',
    featured: true
  },
  {
    id: 'prod-4',
    name: { en: 'Nuremberg Lebkuchen Assortment', de: 'Nürnberger Lebkuchen Sortiment' },
    description: {
      en: 'Traditional Nuremberg gingerbread in a festive tin. Includes Elisenlebkuchen and glazed varieties.',
      de: 'Traditionelle Nürnberger Lebkuchen in festlicher Dose. Enthält Elisenlebkuchen und glasierte Sorten.'
    },
    price: 28,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1607920592519-bea09dc56e20?w=600&q=80',
    category: 'food',
    brandId: 'lebkuchen-schmidt',
    region: 'Nuremberg',
    affiliateUrl: 'https://www.lebkuchen-schmidt.com/',
    featured: true
  },
  {
    id: 'prod-5',
    name: { en: 'Bavarian Sweet Mustard', de: 'Bayerischer Süßer Senf' },
    description: {
      en: 'The original sweet mustard for Weisswurst. A Bavarian breakfast essential since 1914.',
      de: 'Der Original süße Senf für Weisswurst. Ein bayerisches Frühstücks-Essential seit 1914.'
    },
    price: 4,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?w=600&q=80',
    category: 'food',
    brandId: 'haendlmaier',
    region: 'Regensburg',
    affiliateUrl: 'https://haendlmaier.de/',
    featured: true
  },
  {
    id: 'prod-6',
    name: { en: 'Allgäu Mountain Cheese', de: 'Allgäuer Bergkäse' },
    description: {
      en: '12-month aged alpine cheese from grass-fed cows. Rich, nutty flavor with characteristic crystals.',
      de: '12 Monate gereifter Alpkäse von Weidekühen. Reichhaltiger, nussiger Geschmack mit charakteristischen Kristallen.'
    },
    price: 18,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&q=80',
    category: 'food',
    brandId: 'baldauf-kaese',
    region: 'Allgäu',
    affiliateUrl: 'https://www.baldauf-kaese.de/',
    featured: true
  },
  {
    id: 'prod-7',
    name: { en: 'Hofbräu Original Lager', de: 'Hofbräu Original' },
    description: {
      en: 'The classic Munich lager brewed according to the 1516 Reinheitsgebot. Pack of 6 bottles.',
      de: 'Das klassische Münchner Lagerbier, gebraut nach dem Reinheitsgebot von 1516. 6er Pack.'
    },
    price: 12,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&q=80',
    category: 'food',
    brandId: 'hofbraeu',
    region: 'Munich',
    affiliateUrl: 'https://www.hofbraeu-muenchen.de/',
    featured: true
  },
  {
    id: 'prod-8',
    name: { en: 'Traditional Dirndl Dress', de: 'Traditionelles Dirndl' },
    description: {
      en: 'Authentic Bavarian Dirndl with hand-embroidered apron. Available in various sizes and colors.',
      de: 'Authentisches bayerisches Dirndl mit handbestickter Schürze. In verschiedenen Größen und Farben erhältlich.'
    },
    price: 189,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&q=80',
    category: 'fashion',
    brandId: 'alpenclassics',
    region: 'Bavaria',
    affiliateUrl: 'https://www.alpenclassics.de/outlet/',
    featured: true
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
