import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsExperience } from "@/components/products/ProductsExperience";
import { ProductCardSkeleton } from "@/components/ui/ProductCardSkeleton";

export const metadata: Metadata = {
  title: "Products — Dry Fruits & Authentic Masale | Mewa Masaley",
  description: "Explore Mewa Masaley's full collection of 20 curated Dry Fruits and 20 authentic Indian Masale with interactive 3D category switching, smart filtering, and sorting.",
};

function ProductsFallback() {
  return (
    <div className="bg-ivory">
      <div className="bg-forest py-16">
        <div className="container-page space-y-4">
          <div className="h-4 w-48 rounded-sm bg-ivory/15" />
          <div className="h-12 w-96 max-w-full rounded-sm bg-ivory/15" />
        </div>
      </div>
      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsFallback />}>
      <ProductsExperience />
    </Suspense>
  );
}
