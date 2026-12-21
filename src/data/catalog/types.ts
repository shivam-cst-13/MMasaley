export type ProductCategory = "dry-fruits" | "masale";
export type DryFruitSubCategory = "almonds" | "cashews" | "pistachios" | "walnuts" | "raisins" | "dates" | "figs-berries" | "mixed-trail" | "premium-collections";
export type MasaleFilterKey = "whole-spices" | "ground-spices" | "blended-masalas" | "organic-spices" | "turmeric" | "red-chilli" | "coriander" | "cumin" | "garam-masala";
export type ProductImage = { src: string; alt: string };
export type ProductVariant = { id: string; label: string; weightGrams: number; price: number; originalPrice?: number };
export type ProductReview = { id: string; author: string; city: string; rating: number; date: string; title: string; comment: string; verified: boolean };
export type ProductSpecs = { origin: string; grade: string; shelfLife: string; packaging: string; storage: string; dietType: string; fssai: string };
export type Product = {
  id: string; slug: string; sku: string; name: string; category: ProductCategory; subCategory: string;
  filterTags: string[]; badge: string; origin: string; shortDescription: string; description: string;
  image: ProductImage; gallery: ProductImage[]; variants: ProductVariant[]; priceLabel: string;
  status: "available" | "sold-out"; soldOutLabel?: string; isBestSeller: boolean; isFeatured: boolean;
  isOrganic?: boolean; rating: number; reviewCount: number; popularityScore: number; createdAt: string;
  highlights: string[]; specs: ProductSpecs; reviews: ProductReview[];
};
export type FilterOption = { id: string; label: string; group?: "type" | "variety" };
