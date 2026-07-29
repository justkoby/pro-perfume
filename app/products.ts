export type Product = {
  slug: string;
  name: string;
  brand: string;
  subtitle: string;
  family: string;
  size: string;
  price: number;
  notes: string[];
  description: string;
  image: string;
  accent: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "lujain-niche-emarati",
    name: "Lujain",
    brand: "Niche Emarati",
    subtitle: "Soft florals wrapped in creamy warmth",
    family: "Floral",
    size: "100 ML",
    price: 850,
    notes: ["Rose", "Tuberose", "Vanilla"],
    description:
      "A sophisticated fragrance where sparkling pink pepper and rose melt into rich white florals and a smooth, comforting base.",
    image: "/lujain.jpg",
    accent: "#d79aa5",
    badge: "Bestseller",
  },
  {
    slug: "fursan-white-khadlaj",
    name: "Fursan White",
    brand: "Khadlaj",
    subtitle: "Fresh, creamy and effortlessly elegant",
    family: "Floral",
    size: "100 ML",
    price: 550,
    notes: ["Coconut", "Almond", "Vanilla"],
    description:
      "Bright bergamot and jasmine open into a soft blend of coconut, almond and musk, finished with warm vanilla and cedarwood.",
    image: "/fursan-white.jpg",
    accent: "#f4ece1",
  },
  {
    slug: "lamsat-harir-dubai-chocolate-arabiyat",
    name: "Lamsat Harir Dubai Chocolate",
    brand: "Arabiyat",
    subtitle: "A deliciously rich fragrance inspired by Dubai chocolate",
    family: "Gourmand",
    size: "100 ML",
    price: 480,
    notes: ["Pistachio", "Chocolate", "Caramel"],
    description:
      "Nutty pistachio, caramel and kunafa blend with warm spices before settling into chocolate, amber and creamy vanilla.",
    image: "/dubai-chocolate.jpg",
    accent: "#6b4331",
    badge: "Popular",
  },
  {
    slug: "tofy-milky-vanilla-laffair",
    name: "Tofy Milky Vanilla",
    brand: "L’Affair",
    subtitle: "Creamy vanilla with an irresistible caramel glow",
    family: "Gourmand",
    size: "100 ML",
    price: 420,
    notes: ["Caramel", "Milk", "Vanilla"],
    description:
      "A smooth combination of caramel and sugar, enriched with warm milk, honey and tonka bean over a soft vanilla-musk base.",
    image: "/tofy-milky-vanilla.jpg",
    accent: "#e5b682",
  },
  {
    slug: "oud-mood-lattafa",
    name: "Oud Mood",
    brand: "Lattafa",
    subtitle: "Rich oud, warm spice and smoky sweetness",
    family: "Woody",
    size: "100 ML",
    price: 380,
    notes: ["Oud", "Saffron", "Amber"],
    description:
      "Rose and saffron introduce a deep oriental composition of oud, caramel and patchouli, resting on amber, incense and musk.",
    image: "/oud-mood.jpg",
    accent: "#7b351d",
  },
  {
    slug: "ishq-al-shuyukh-silver-lattafa-pride",
    name: "Ishq Al Shuyukh Silver",
    brand: "Lattafa Pride",
    subtitle: "Bright freshness with a smooth, seductive finish",
    family: "Woody",
    size: "100 ML",
    price: 500,
    notes: ["Pineapple", "Black Pepper", "Vanilla"],
    description:
      "Sparkling citrus meets juicy pineapple and black pepper before settling into creamy vanilla, amberwood and cedar.",
    image: "/ishq-al-shuyukh-silver.jpg",
    accent: "#a8b5c2",
  },
  {
    slug: "nuha-vanilla-pearl-khadlaj",
    name: "Nuha Vanilla Pearl",
    brand: "Khadlaj",
    subtitle: "Playful fruits wrapped in caramel and vanilla",
    family: "Gourmand",
    size: "85 ML",
    price: 580,
    notes: ["Strawberry", "Raspberry", "Vanilla"],
    description:
      "Juicy strawberry and blackcurrant lead into raspberry and soft florals, leaving a sweet trail of vanilla, caramel and moss.",
    image: "/nuha-vanilla-pearl.jpg",
    accent: "#f3c2c7",
    badge: "Trending",
  },
  {
    slug: "taskeen-caramel-cascade-paris-corner",
    name: "Taskeen Caramel Cascade",
    brand: "Paris Corner",
    subtitle: "Velvety caramel with a creamy, comforting finish",
    family: "Gourmand",
    size: "100 ML",
    price: 450,
    notes: ["Caramel", "Milk", "Tonka Bean"],
    description:
      "A decadent blend of caramel and milk enriched with honey and tonka bean, then softened by vanilla and white musk.",
    image: "/taskeen-caramel-cascade.jpg",
    accent: "#c48b52",
  },
  {
    slug: "nebras-elixir-lattafa-pride",
    name: "Nebras Elixir",
    brand: "Lattafa Pride",
    subtitle: "Whipped sweetness in a silky, addictive scent",
    family: "Gourmand",
    size: "100 ML",
    price: 650,
    notes: ["Milk Candy", "Whipped Cream", "Vanilla"],
    description:
      "Milk candy and whipped cream create a delicious opening, followed by sugar cane and heliotrope over vanilla, musk and ambroxan.",
    image: "/nebras-elixir.jpg",
    accent: "#e0909c",
    badge: "New",
  },
  {
    slug: "emeer-lattafa",
    name: "Emeer",
    brand: "Lattafa",
    subtitle: "Fresh citrus layered over refined woods and spice",
    family: "Woody",
    size: "100 ML",
    price: 750,
    notes: ["Bergamot", "White Tea", "Sandalwood"],
    description:
      "Lemon, bergamot and aromatic herbs flow into white tea, cardamom and sandalwood, finishing with cedar, cashmeran and patchouli.",
    image: "/emeer.jpg",
    accent: "#4b6b58",
  },
  {
    slug: "nudo-exotic-flowers-fragrance-world",
    name: "Nudo Exotic Flowers",
    brand: "Fragrance World",
    subtitle: "A vibrant bouquet with a warm, sensual base",
    family: "Floral",
    size: "100 ML",
    price: 520,
    notes: ["Ylang-Ylang", "Orchid", "Vanilla"],
    description:
      "Fresh citrus, ylang-ylang and blackcurrant open into an opulent floral heart, grounded by vanilla, amber and sandalwood.",
    image: "/nudo-exotic-flowers.jpg",
    accent: "#d47587",
  },
  {
    slug: "ramz-lattafa-gold",
    name: "Ramz Lattafa Gold",
    brand: "Lattafa",
    subtitle: "Lush fruits and florals with a creamy golden finish",
    family: "Floral",
    size: "100 ML",
    price: 350,
    notes: ["Peach", "Jasmine", "Vanilla"],
    description:
      "Apple, peach, pear and sweet orange blend into rose and jasmine before settling into sandalwood, vanilla and white musk.",
    image: "/ramz-lattafa-gold.jpg",
    accent: "#d4af37",
  },
  {
    slug: "ramz-lattafa-silver",
    name: "Ramz Lattafa Silver",
    brand: "Lattafa",
    subtitle: "Fresh, confident and irresistibly smooth",
    family: "Fresh",
    size: "100 ML",
    price: 380,
    notes: ["Pear", "Lavender", "Vanilla"],
    description:
      "Juicy pear, lavender and mint meet spicy cardamom and sage, finishing with sweet vanilla, amber, musk and patchouli.",
    image: "/ramz-lattafa-silver.jpg",
    accent: "#9ab0c1",
  },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 0,
  }).format(price);

export const whatsappNumber = "233595236399";
