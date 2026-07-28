export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  family: string;
  size: string;
  price: number;
  notes: string[];
  description: string;
  position: string;
  accent: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "blush-bloom",
    name: "Blush Bloom",
    subtitle: "Soft, floral and effortlessly feminine",
    family: "Floral",
    size: "50 ml",
    price: 285,
    notes: ["Peony", "Rose", "White musk"],
    description:
      "A graceful everyday scent that opens with delicate petals and settles into a clean, comforting musk.",
    position: "0% 0%",
    accent: "#d79aa5",
    badge: "Bestseller",
  },
  {
    slug: "vanilla-veil",
    name: "Vanilla Veil",
    subtitle: "Warm sweetness with a polished finish",
    family: "Gourmand",
    size: "50 ml",
    price: 310,
    notes: ["Vanilla", "Amber", "Tonka"],
    description:
      "Smooth vanilla and glowing amber create a rich, inviting fragrance that lingers beautifully.",
    position: "50% 0%",
    accent: "#b87638",
  },
  {
    slug: "midnight-oud",
    name: "Midnight Oud",
    subtitle: "Deep, magnetic and unforgettable",
    family: "Woody",
    size: "80 ml",
    price: 390,
    notes: ["Oud", "Saffron", "Plum"],
    description:
      "A bold evening fragrance with dark fruit, precious saffron and a smooth woody trail.",
    position: "100% 0%",
    accent: "#60333d",
    badge: "New",
  },
  {
    slug: "citrus-muse",
    name: "Citrus Muse",
    subtitle: "Bright energy in every spray",
    family: "Fresh",
    size: "50 ml",
    price: 260,
    notes: ["Bergamot", "Neroli", "Cedar"],
    description:
      "Sparkling citrus and airy florals make this an easy, uplifting choice for warm days.",
    position: "0% 100%",
    accent: "#d2a94a",
  },
  {
    slug: "velvet-musk",
    name: "Velvet Musk",
    subtitle: "Clean, sensual and close to the skin",
    family: "Musk",
    size: "50 ml",
    price: 325,
    notes: ["Musk", "Iris", "Cashmere"],
    description:
      "A soft skin scent with powdery iris and a cashmere-like warmth that feels quietly luxurious.",
    position: "50% 100%",
    accent: "#b47768",
  },
  {
    slug: "cocoa-noir",
    name: "Cocoa Noir",
    subtitle: "Dark cocoa with a confident edge",
    family: "Gourmand",
    size: "80 ml",
    price: 360,
    notes: ["Cocoa", "Coffee", "Sandalwood"],
    description:
      "Roasted coffee and cocoa melt into creamy sandalwood for a deliciously sophisticated finish.",
    position: "100% 100%",
    accent: "#6b4331",
  },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 0,
  }).format(price);

export const whatsappNumber = "233595236399";
