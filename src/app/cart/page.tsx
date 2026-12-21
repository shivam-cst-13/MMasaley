import { Suspense } from "react";
import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart | Mewa Masaley",
  description: "Review your selected Mewa Masaley dry fruits, masale, package sizes, discounts, and complete your order.",
};

export default function CartPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-sm text-muted">Loading your shopping bag…</div>}>
      <CartPageClient />
    </Suspense>
  );
}
