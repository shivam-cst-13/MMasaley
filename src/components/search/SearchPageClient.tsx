"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, Sparkles, X } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { getStartingPrice, searchCatalog } from "@/data/catalog";
import { routes } from "@/data/site";
import { cn } from "@/lib/utils";

type CategoryTab = "all" | "dry-fruits" | "masale";
const SUGGESTIONS = ["Mamra Almonds", "W180 Cashews", "Ajwa Dates", "Anjeer", "Kashmiri Chilli", "Lakadong Turmeric", "Garam Masala", "Biryani Masala", "Green Cardamom", "Organic"];

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [tab, setTab] = useState<CategoryTab>("all");
  const [sort, setSort] = useState<"relevance" | "price-asc" | "price-desc">("relevance");

  const allMatches = useMemo(() => (query.trim() ? searchCatalog(query) : []), [query]);
  const dryCount = allMatches.filter((p) => p.category === "dry-fruits").length;
  const masaleCount = allMatches.filter((p) => p.category === "masale").length;

  const displayed = useMemo(() => {
    let list = tab === "all" ? allMatches : allMatches.filter((p) => p.category === tab);
    if (sort === "price-asc") list = [...list].sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    else if (sort === "price-desc") list = [...list].sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    return list;
  }, [allMatches, tab, sort]);

  return (
    <div className="min-h-[70vh] bg-ivory pb-20">
      <section className="on-dark bg-forest py-12 text-ivory sm:py-16">
        <div className="container-page">
          <p className="eyebrow mb-2 text-gold">Catalogue Search</p>
          <h1 className="display-section text-ivory">Search Dry Fruits &amp; Masale</h1>
          <div className="mt-6 max-w-2xl">
            <div className="relative flex items-center">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 size-5 text-gold" />
              <label htmlFor="page-search-input" className="sr-only">Search all 40 products</label>
              <input id="page-search-input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type an ingredient, spice, nut, origin, or blend…" className="min-h-13 w-full rounded-xl border border-gold/40 bg-forest-deep/80 pl-12 pr-12 text-base text-ivory outline-none placeholder:text-ivory/55 focus:border-gold" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-3 grid size-8 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10 hover:text-ivory"><X aria-hidden="true" className="size-4" /></button>}
            </div>
          </div>
        </div>
      </section>

      <div className="container-page pt-8">
        {!query.trim() ? (
          <div className="rounded-2xl border border-line bg-surface p-8 text-center sm:p-12">
            <Sparkles aria-hidden="true" className="mx-auto size-8 text-gold-deep" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-forest-deep">What are you looking for today?</h2>
            <p className="mt-2 text-sm text-muted">Search across 20 Dry Fruits and 20 Masale or tap a popular suggestion below.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((term) => <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full border border-line bg-ivory px-4 py-2 text-xs font-semibold text-forest-deep transition-colors hover:border-gold hover:bg-sage">{term}</button>)}
            </div>
          </div>
        ) : allMatches.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface p-10 text-center sm:p-14">
            <h2 className="font-serif text-3xl font-medium text-forest-deep">No results for &ldquo;{query.trim()}&rdquo;</h2>
            <p className="mx-auto mt-2.5 max-w-md text-sm text-muted">We couldn&apos;t find any Dry Fruits or Masale matching that search. Try a simpler term or explore our two signature folios.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.slice(0, 6).map((term) => <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full border border-line bg-ivory px-3.5 py-1.5 text-xs font-medium text-forest hover:border-gold">{term}</button>)}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={routes.dryFruits} className="btn btn-gold">Browse Dry Fruits <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href={routes.masale} className="btn btn-maroon">Browse Masale <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div className="flex flex-wrap gap-2">
                {[{ id: "all" as const, label: `All Results (${allMatches.length})` }, { id: "dry-fruits" as const, label: `Dry Fruits (${dryCount})` }, { id: "masale" as const, label: `Masale (${masaleCount})` }].map((item) => (
                  <button key={item.id} type="button" onClick={() => setTab(item.id)} className={cn("rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors", tab === item.id ? "border-forest bg-forest text-ivory" : "border-line bg-surface text-forest hover:border-gold")}>
                    {item.label}
                  </button>
                ))}
              </div>
              <select aria-label="Sort search results" value={sort} onChange={(e) => setSort(e.target.value as "relevance" | "price-asc" | "price-desc")} className="min-h-9 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-forest-deep outline-none focus:border-gold">
                <option value="relevance">Sort: Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {displayed.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
