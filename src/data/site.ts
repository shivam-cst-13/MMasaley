export const routes = {
  home: "/",
  products: "/",
  shop: "/",
  dryFruits: "/?category=dry-fruits",
  masale: "/?category=masale",
  spices: "/?category=masale",
  masalaBlends: "/?category=masale&filter=blended-masalas",
  gifting: "/?category=dry-fruits&filter=premium-collections",
  giftHampers: "/?category=dry-fruits&filter=premium-collections",
  bestSellers: "/?category=dry-fruits",
  recipes: "/about",
  about: "/about",
  story: "/about",
  cart: "/cart",
  search: "/search",
  newsletter: "/#footer-newsletter",
  contact: "/about#contact",
  pending: "#",
} as const;

export const announcement = {
  left: "Artisanal Heritage",
  center:
    "Festive Harvest — Complimentary shipping across India on orders above ₹1,499 · Use code MEWA10 for 10% off",
  centerShort: "Free shipping above ₹1,499 · Code MEWA10",
  right: "40 Curated Reserves",
};

export type FooterLink = { label: string; href: string };

export const footerShop: FooterLink[] = [
  { label: "Dry Fruits Collection (20)", href: routes.dryFruits },
  { label: "Masale & Whole Spices (20)", href: routes.masale },
  { label: "Kashmiri Mamra Almonds", href: "/products/mamra-almonds" },
  { label: "Kashmiri Mogra Saffron", href: "/products/mogra-saffron" },
  { label: "Royal Gift Hampers", href: routes.giftHampers },
];

export const footerDiscover: FooterLink[] = [
  { label: "About Mewa Masaley", href: routes.about },
  { label: "Sourcing & Freshness", href: "/about#sourcing" },
  { label: "Quality & Hygiene Standards", href: "/about#quality" },
  { label: "Search Full Catalogue", href: routes.search },
  { label: "Shopping Cart", href: routes.cart },
];

export const footerLegal: FooterLink[] = [
  { label: "Privacy Policy", href: routes.about },
  { label: "Terms of Service", href: routes.about },
  { label: "Shipping & Returns", href: routes.cart },
];

export const contactInfo = {
  brand: "Mewa Masaley",
  parent: "Dhanvi Enterprises",
  address: "Apothecary Studio, Khari Baoli Heritage Wing, Old Delhi & Lucknow Flagship Dispatch",
  phone: "+91 98110 42680",
  email: "concierge@mewamasaley.com",
  hours: "Mon – Sat · 9:30 AM – 7:30 PM IST",
};
