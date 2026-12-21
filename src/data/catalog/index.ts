import { dryFruitsProducts } from "@/data/catalog/dryFruitsData";
import { masaleProducts } from "@/data/catalog/masaleData";
import type { FilterOption, Product, ProductCategory } from "@/data/catalog/types";

export type {
  DryFruitSubCategory, FilterOption, MasaleFilterKey, Product, ProductCategory,
  ProductImage, ProductReview, ProductSpecs, ProductVariant,
} from "@/data/catalog/types";
export { dryFruitsProducts, masaleProducts };

export const allProducts: Product[] = [...dryFruitsProducts, ...masaleProducts];

export const dryFruitFilters: FilterOption[] = [
  { id: "almonds", label: "Almonds" },
  { id: "cashews", label: "Cashews" },
  { id: "pistachios", label: "Pistachios" },
  { id: "walnuts", label: "Walnuts" },
  { id: "raisins", label: "Raisins" },
  { id: "dates", label: "Dates" },
  { id: "figs-berries", label: "Anjeer & Exotic Fruits" },
  { id: "mixed-trail", label: "Mixed & Trail Mix" },
  { id: "premium-collections", label: "Premium Collections" },
];

export const masaleTypeFilters: FilterOption[] = [
  { id: "whole-spices", label: "Whole Spices", group: "type" },
  { id: "ground-spices", label: "Ground Spices", group: "type" },
  { id: "blended-masalas", label: "Blended Masalas", group: "type" },
  { id: "organic-spices", label: "Organic Spices", group: "type" },
];

export const masaleVarietyFilters: FilterOption[] = [
  { id: "turmeric", label: "Turmeric", group: "variety" },
  { id: "red-chilli", label: "Red Chilli", group: "variety" },
  { id: "coriander", label: "Coriander", group: "variety" },
  { id: "cumin", label: "Cumin", group: "variety" },
  { id: "garam-masala", label: "Garam Masala", group: "variety" },
  { id: "cardamom-saffron", label: "Cardamom & Saffron", group: "variety" },
  { id: "pepper-cloves-bark", label: "Pepper, Cloves & Bark", group: "variety" },
  { id: "regional-blends", label: "Regional Masalas", group: "variety" },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return category === "dry-fruits" ? dryFruitsProducts : masaleProducts;
}

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug || p.id === slug);
}

export function getBestSellers(limit = 8): Product[] {
  const dry = dryFruitsProducts.filter((p) => p.isBestSeller && p.status === "available");
  const spice = masaleProducts.filter((p) => p.isBestSeller && p.status === "available");
  const mixed: Product[] = [];
  for (let i = 0; i < Math.max(dry.length, spice.length) && mixed.length < limit; i++) {
    if (dry[i] && mixed.length < limit) mixed.push(dry[i]);
    if (spice[i] && mixed.length < limit) mixed.push(spice[i]);
  }
  return mixed;
}

export function getFeaturedProducts(limit = 8): Product[] {
  const dry = dryFruitsProducts.filter((p) => p.isFeatured && p.status === "available");
  const spice = masaleProducts.filter((p) => p.isFeatured && p.status === "available");
  const mixed: Product[] = [];
  for (let i = 0; i < Math.max(dry.length, spice.length) && mixed.length < limit; i++) {
    if (dry[i] && mixed.length < limit) mixed.push(dry[i]);
    if (spice[i] && mixed.length < limit) mixed.push(spice[i]);
  }
  return mixed;
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = getProductsByCategory(product.category).filter((p) => p.id !== product.id && p.status === "available");
  const sameSub = sameCategory.filter((p) => p.subCategory === product.subCategory);
  const rest = sameCategory.filter((p) => p.subCategory !== product.subCategory);
  return [...sameSub, ...rest].slice(0, limit);
}

export function searchCatalog(query: string, category?: ProductCategory): Product[] {
  const normalized = query.trim().toLowerCase();
  const pool = category ? getProductsByCategory(category) : allProducts;
  if (!normalized) return pool;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return pool.filter((p) => {
    const haystack = [p.name, p.origin, p.badge, p.subCategory, p.shortDescription, ...p.filterTags].join(" ").toLowerCase();
    return tokens.every((t) => haystack.includes(t));
  });
}

export function getStartingPrice(product: Product): number {
  return product.variants[0]?.price ?? 0;
}
