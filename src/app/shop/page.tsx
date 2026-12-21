import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsExperience } from "@/components/products/ProductsExperience";
import { ProductCardSkeleton } from "@/components/ui/ProductCardSkeleton";

export const metadata: Metadata = {
  title: "Shop — Dry Fruits & Authentic Indian Masale | Mewa Masaley",
  description: "Browse the complete Mewa Masaley shop featuring 20 Dry Fruits and 20 Masale reserves.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-page py-16"><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div></div>}>
      <ProductsExperience />
    </Suspense>
  );
}
