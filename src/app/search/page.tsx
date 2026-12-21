import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchPageClient } from "@/components/search/SearchPageClient";

export const metadata: Metadata = {
  title: "Search Catalogue | Mewa Masaley",
  description: "Search across 210+ Dry Fruits and authentic Indian Masale.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-sm text-muted">Searching catalogue…</div>}>
      <SearchPageClient />
    </Suspense>
  );
}
