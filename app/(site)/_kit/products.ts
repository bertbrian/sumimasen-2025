// Facts from the distributor catalogue (public/katalog-distributor-sumimasen.pdf, pages 3-7).
// No prices on the site: buying happens on the marketplaces (app/db/productLinks.json).
import productLinks from "@/app/db/productLinks.json";

export const MARKETS = [
  { id: "tokopedia", name: "Tokopedia", icon: "/tokpedIcon.png" },
  { id: "shopee", name: "Shopee", icon: "/shopeeIcon.png" },
  { id: "lazada", name: "Lazada", icon: "/lazadaIcon.png" },
] as const;

/** The product's page on each marketplace; the slug drops its hyphen in productLinks.json. */
export const shopLinks = (slug: string) => {
  const l = productLinks[slug.replace("-", "") as keyof typeof productLinks];
  return MARKETS.map((m) => ({ ...m, href: l[m.id].trim() }));
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string; // the line printed on the box
  description: string;
  thickness: string;
  img: string;
  close: string; // the box front, cropped close, for the product grid
  alt: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "ultra-thin",
    name: "Ultra Thin",
    category: "Thin",
    tagline: "For greater sensitivity",
    description:
      "Our thinnest condom at 0.03 mm, so it feels close to wearing nothing at all.",
    thickness: "0.03 mm",
    img: "/brand/ultra-thin.jpg",
    close: "/brand/ultra-thin-close.jpg",
    alt: "SUMIMASEN Ultra Thin box, black with a red sun and a wave, in front of pink neon lines",
  },
  {
    slug: "cool",
    name: "Cool",
    category: "Cooling",
    tagline: "Ice sensation for pleasure experience",
    description:
      "A cool, minty sensation for the moments when things heat up.",
    thickness: "0.06 mm",
    img: "/brand/cool.jpg",
    close: "/brand/cool-close.jpg",
    alt: "SUMIMASEN Cool box with a snowy blue mountain, on a starry night sky",
  },
  {
    slug: "dotted",
    name: "Dotted",
    category: "Textured",
    tagline: "Extra stimulation for pleasurable experience",
    description:
      "A dotted texture that adds extra sensation.",
    thickness: "0.06 mm",
    img: "/brand/dotted.jpg",
    close: "/brand/dotted-close.jpg",
    alt: "SUMIMASEN Dotted box, purple with rows of white dots, over a neon grid",
  },
  {
    slug: "delay",
    name: "Delay",
    category: "Long-lasting",
    tagline: "For extra time and excitement performance",
    description: "Made for pleasure that lasts a little longer.",
    thickness: "0.06 mm",
    img: "/brand/delay.jpg",
    close: "/brand/delay-close.jpg",
    alt: "SUMIMASEN Delay box, black fading to orange with a white infinity sign, on pink and blue waves",
  },
  {
    slug: "ultra-safe",
    name: "Ultra Safe",
    category: "Extra strong",
    tagline: "Extra protection of pleasure",
    description:
      "Strong, elastic natural rubber latex at 0.08 mm: extra protection without losing comfort, and a lower risk of tearing or leaking.",
    thickness: "0.08 mm",
    img: "/brand/ultra-safe.jpg",
    close: "/brand/ultra-safe-close.jpg",
    alt: "SUMIMASEN Ultra Safe box, deep blue with a glass padlock, on a dark starry ground",
  },
];

// The five marks printed on every box, with the catalogue's own explanation.
export const FEATURES = [
  { name: "Extra lubricant", text: "Extra lubricant, for comfort." },
  {
    name: "ISO & AKL certified",
    text: "Registered with the Indonesian Ministry of Health and made in an ISO 13485 factory.",
  },
  { name: "Natural latex colour", text: "Natural latex in its natural colour." },
  { name: "Extra safe", text: "Made with your protection first." },
  { name: "Privacy secured", text: "Your privacy as a customer is kept." },
];

export const productBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

const WA = "https://wa.me/6285179686686?text=";
export const waLink = (text: string) => WA + encodeURIComponent(text);
export const EMAIL = "sumimasentetrajayaid@gmail.com";

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/sumimasen.ofc", icon: "/footer/icon-instagram.svg" },
  { name: "TikTok", href: "https://tiktok.com/@sumimasen_id", icon: "/footer/icon-tiktok.svg" },
  { name: "X", href: "https://x.com/sumimasen_id", icon: "/footer/icon-twitter.svg" },
  { name: "Shopee", href: "https://s.shopee.co.id/AKGSwFHnL3", icon: "/footer/iconShopee.svg" },
  { name: "Lazada", href: "https://s.lazada.co.id/s.wR7pu", icon: "/footer/icon-lazada.webp" },
];

// Where SUMIMASEN is sold besides the marketplaces (logos in public/partnerships).
export const PARTNERS = [
  { name: "Apotek Trisakti", kind: "Pharmacy", href: "https://g.co/kgs/JQrH4wJ", logo: "/partnerships/apotek-trisakti.png", w: 275, h: 183 },
  { name: "Apotek Nes Farma", kind: "Pharmacy", href: "https://share.google/3YvN0rA4Dgly1Bu0f", logo: "/partnerships/nes-farma-square.png", w: 360, h: 360, padded: true },
  { name: "Favo", kind: "Online store", href: "https://favo.id/collections/sumimasen", logo: "/partnerships/favoLogo.jpeg", w: 549, h: 332 },
];

// Five-star buyer reviews, as screenshots (public/testimoni); the alt carries each review's words.
export const REVIEWS = [
  { src: "/testimoni/9.jpg", w: 437, h: 273, alt: "Five stars from w*****a, 4 March 2024: Varian favorite nih, tipis banget. Packaging bubble wrap, di dus juga masih ada plastik jadi pengiriman bener2 aman." },
  { src: "/testimoni/2.jpg", w: 444, h: 275, alt: "Five stars from m*****2, 8 March 2024: Pengiriman cepat, terus privasi bener2 aman. Ga kalah sama toko sebelah jg ini, mantappp." },
  { src: "/testimoni/12.jpg", w: 438, h: 272, alt: "Five stars from j*****e, 7 March 2024: awalnya beli krna kemasanny lucuu aesthetic bgtt tp wlaupun tipis trnyt super fleksibel bgtt." },
  { src: "/testimoni/13.jpg", w: 441, h: 274, alt: "Five stars from a*****n, 5 March 2024: packaging rapi, admin fast respon juga. boxnya sesuai banget sama yang di foto." },
  { src: "/testimoni/8.jpg", w: 407, h: 240, alt: "Five stars from c*****e, 7 March 2024, for SUMIMASEN Cool: Adem, sensasi semriwing." },
  { src: "/testimoni/7.jpg", w: 408, h: 244, alt: "Five stars, 18 July 2024, for SUMIMASEN Cool: Ntap, sijoni jadi sejuk." },
];
