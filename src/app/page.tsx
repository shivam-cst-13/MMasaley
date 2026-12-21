import { Suspense } from "react";
import { ProductsExperience } from "@/components/products/ProductsExperience";
import { ProductCardSkeleton } from "@/components/ui/ProductCardSkeleton";

function StorefrontFallback() {
  return (
    <div className="mx-auto max-w-[92rem] px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton-shimmer h-44 w-full rounded-2xl" />
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<StorefrontFallback />}>
      <ProductsExperience />
    </Suspense>
  );
}
