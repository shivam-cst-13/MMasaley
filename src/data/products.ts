export {
  allProducts, dryFruitsProducts, masaleProducts, getBestSellers, getFeaturedProducts,
  getProductBySlug, getProductsByCategory, getRelatedProducts, searchCatalog, getStartingPrice,
} from "@/data/catalog";
export type { Product, ProductCategory, ProductImage, ProductReview, ProductSpecs, ProductVariant } from "@/data/catalog";
import { getBestSellers } from "@/data/catalog";
export const bestSellers = getBestSellers(8);
