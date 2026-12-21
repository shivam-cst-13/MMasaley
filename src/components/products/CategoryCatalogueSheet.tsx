"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  FilterSidebar,
  type CategoryFilterState,
} from "@/components/products/FilterSidebar";
import {
  dryFruitFilters,
  getProductsByCategory,
  getStartingPrice,
  masaleTypeFilters,
  masaleVarietyFilters,
  type ProductCategory,
} from "@/data/catalog";
import { cn } from "@/lib/utils";

export type SortOption =
  | "best-selling"
  | "popularity"
  | "newest"
  | "price-asc"
  | "price-desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "best-selling", label: "Best Selling" },
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const QUICK_CHIPS: Record<
  ProductCategory,
  Array<{ id: string; label: string; image: string }>
> = {
  "dry-fruits": [
    { id: "all", label: "All Dry Fruits", image: "/images/Home/header.png" },
    { id: "almonds", label: "Almonds", image: "/images/Home/almonds.jpg" },
    { id: "cashews", label: "Cashews", image: "/images/Home/cashew.png" },
    { id: "pistachios", label: "Pistachios", image: "/images/Home/pista.png" },
    { id: "walnuts", label: "Walnuts", image: "/images/Home/drynuts.png" },
    { id: "raisins", label: "Raisins", image: "/images/Home/halwa.jpg" },
    { id: "dates", label: "Dates", image: "/images/Home/bottom.png" },
    { id: "figs-berries", label: "Anjeer & Makhana", image: "/images/Home/bottom.png" },
    { id: "mixed-trail", label: "Trail Mix", image: "/images/Home/drynuts.png" },
    { id: "premium-collections", label: "Gift Boxes", image: "/images/Home/gifts_ham.jpg" },
  ],
  masale: [
    { id: "all", label: "All Masale", image: "/images/Home/spices.png" },
    { id: "whole-spices", label: "Whole Spices", image: "/images/Home/natural_spices.jpg" },
    { id: "ground-spices", label: "Ground Spices", image: "/images/Home/masala.png" },
    { id: "blended-masalas", label: "Blended Masalas", image: "/images/Home/biryani.jpg" },
    { id: "organic-spices", label: "Organic Spices", image: "/images/Home/kahwa.jpg" },
    { id: "turmeric", label: "Turmeric", image: "/images/Home/masala.png" },
    { id: "red-chilli", label: "Red Chilli", image: "/images/Home/spices.png" },
    { id: "cumin", label: "Cumin", image: "/images/Home/natural_spices.jpg" },
    { id: "garam-masala", label: "Garam Masala", image: "/images/Home/biryani.jpg" },
    { id: "cardamom-saffron", label: "Saffron & Elaichi", image: "/images/Home/kashmiri.jpg" },
  ],
};

const ALL_FILTER_LABELS: Record<string, string> = Object.fromEntries(
  [...dryFruitFilters, ...masaleTypeFilters, ...masaleVarietyFilters].map((f) => [
    f.id,
    f.label,
  ]),
);

type CategoryCatalogueSheetProps = {
  category: ProductCategory;
  filterState: CategoryFilterState;
  searchQuery: string;
  sortBy: SortOption;
  onFilterChange?: (next: CategoryFilterState) => void;
  onSearchChange?: (q: string) => void;
  onSortChange?: (sort: SortOption) => void;
  onClearAll?: () => void;
};

export function CategoryCatalogueSheet({
  category,
  filterState,
  searchQuery,
  sortBy,
  onFilterChange,
  onSearchChange,
  onSortChange,
  onClearAll,
}: CategoryCatalogueSheetProps) {
  const isMasale = category === "masale";
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryProducts = useMemo(() => getProductsByCategory(category), [category]);
  const priceCeiling = isMasale ? 800 : 4000;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    let list = categoryProducts.filter((product) => {
      if (getStartingPrice(product) > filterState.maxPrice) return false;
      if (filterState.inStockOnly && product.status !== "available") return false;
      if (filterState.bestSellersOnly && !product.isBestSeller) return false;
      if (
        filterState.selectedTags.length > 0 &&
        !filterState.selectedTags.some(
          (tag) => product.subCategory === tag || product.filterTags.includes(tag),
        )
      ) {
        return false;
      }
      if (tokens.length > 0) {
        const haystack = [
          product.name,
          product.origin,
          product.badge,
          product.subCategory,
          product.shortDescription,
          ...product.filterTags,
        ]
          .join(" ")
          .toLowerCase();
        if (!tokens.every((t) => haystack.includes(t))) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return getStartingPrice(a) - getStartingPrice(b);
        case "price-desc":
          return getStartingPrice(b) - getStartingPrice(a);
        case "newest":
          return b.createdAt.localeCompare(a.createdAt);
        case "popularity":
          return b.popularityScore - a.popularityScore;
        default:
          return (
            (b.isBestSeller ? 1000 : 0) +
            b.popularityScore -
            ((a.isBestSeller ? 1000 : 0) + a.popularityScore)
          );
      }
    });

    return list;
  }, [categoryProducts, filterState, searchQuery, sortBy]);

  const activeFilterCount =
    filterState.selectedTags.length +
    (filterState.maxPrice < priceCeiling ? 1 : 0) +
    (filterState.inStockOnly ? 1 : 0) +
    (filterState.bestSellersOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const displayedProducts = filteredProducts;

  function handleQuickChipClick(chipId: string) {
    if (chipId === "all") {
      onFilterChange?.({ ...filterState, selectedTags: [] });
      return;
    }
    const isOnlyThis =
      filterState.selectedTags.length === 1 && filterState.selectedTags[0] === chipId;
    onFilterChange?.({
      ...filterState,
      selectedTags: isOnlyThis ? [] : [chipId],
    });
  }

  return (
    <div
      className={cn(
        "min-h-[75vh] pb-16 transition-colors duration-300",
        isMasale ? "bg-[#faf3ec]" : "bg-ivory",
      )}
    >
      <section className="mx-auto max-w-[92rem] px-3 pt-5 sm:px-5 sm:pt-6 lg:px-8">
        {/* ── Flipkart/Amazon-Style Horizontal Quick Category Strip ──── */}
        <div className="mb-5 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_CHIPS[category].map((chip) => {
            const active =
              chip.id === "all"
                ? filterState.selectedTags.length === 0
                : filterState.selectedTags.includes(chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => handleQuickChipClick(chip.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-xs font-semibold transition-all duration-200",
                  active
                    ? isMasale
                      ? "border-maroon bg-maroon text-ivory shadow-sm"
                      : "border-forest bg-forest text-ivory shadow-sm"
                    : "border-line bg-surface text-forest-deep hover:border-gold hover:bg-[#fbf6e9]",
                )}
              >
                <span className="overflow-hidden rounded-full border border-gold/30">
                  <MediaImage
                    src={chip.image}
                    alt=""
                    sizes="28px"
                    className="size-7"
                  />
                </span>
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── Compact Heading + Search + Count + Sort Bar ────────────── */}
        <div className="mb-5 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3.5 shadow-2xs sm:p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-1">
            <div className="shrink-0 pr-2">
              <h2 className="font-serif text-xl font-semibold text-forest-deep sm:text-2xl">
                {isMasale ? "Authentic Indian Masale" : "Premium Dry Fruits & Nuts"}
              </h2>
              <p className="text-xs text-muted">
                Showing <strong className="text-forest-deep">{displayedProducts.length}</strong> of{" "}
                <strong className="text-forest-deep">{categoryProducts.length}</strong> curated products
              </p>
            </div>

            {/* Inline Filter Search */}
            <div className="relative flex-1 lg:max-w-sm">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gold-deep"
              />
              <label htmlFor={`inline-search-${category}`} className="sr-only">
                Filter {isMasale ? "Masale" : "Dry Fruits"}
              </label>
              <input
                id={`inline-search-${category}`}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={
                  isMasale
                    ? "Filter within Masale (saffron, haldi, garam masala…)"
                    : "Filter within Dry Fruits (almonds, cashews, dates…)"
                }
                className="min-h-10 w-full rounded-lg border border-line bg-ivory/65 pl-9 pr-8 text-xs text-forest-deep outline-none transition-colors placeholder:text-muted/75 focus:border-gold focus:bg-surface"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange?.("")}
                  className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-forest/8 hover:text-forest"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Filter Trigger + Sort Selector */}
          <div className="flex items-center justify-between gap-2.5 lg:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-ivory px-3.5 text-xs font-semibold text-forest-deep transition-colors hover:border-gold lg:hidden"
            >
              <SlidersHorizontal aria-hidden="true" className="size-3.5 text-gold-deep" />
              Filters
              {activeFilterCount > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] font-bold text-forest-deep">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 rounded-lg border border-line bg-ivory/70 px-3">
              <ArrowDownWideNarrow aria-hidden="true" className="size-3.5 shrink-0 text-gold-deep" />
              <label htmlFor={`sort-${category}`} className="sr-only">
                Sort products
              </label>
              <select
                id={`sort-${category}`}
                value={sortBy}
                onChange={(e) => onSortChange?.(e.target.value as SortOption)}
                className="min-h-10 bg-transparent py-1.5 text-xs font-semibold text-forest-deep outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Pills */}
        {activeFilterCount > 0 && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Active:
            </span>
            {filterState.selectedTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  onFilterChange?.({
                    ...filterState,
                    selectedTags: filterState.selectedTags.filter((t) => t !== tag),
                  })
                }
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  isMasale
                    ? "border-maroon/30 bg-maroon/10 text-maroon hover:bg-maroon/15"
                    : "border-gold/60 bg-sage/75 text-forest-deep hover:bg-sage",
                )}
              >
                {ALL_FILTER_LABELS[tag] ?? tag}
                <X aria-hidden="true" className="size-3" />
              </button>
            ))}
            {filterState.maxPrice < priceCeiling && (
              <button
                type="button"
                onClick={() => onFilterChange?.({ ...filterState, maxPrice: priceCeiling })}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-forest-deep"
              >
                Max ₹{filterState.maxPrice.toLocaleString("en-IN")}
                <X aria-hidden="true" className="size-3" />
              </button>
            )}
            {filterState.inStockOnly && (
              <button
                type="button"
                onClick={() => onFilterChange?.({ ...filterState, inStockOnly: false })}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-forest-deep"
              >
                In Stock Only
                <X aria-hidden="true" className="size-3" />
              </button>
            )}
            {filterState.bestSellersOnly && (
              <button
                type="button"
                onClick={() => onFilterChange?.({ ...filterState, bestSellersOnly: false })}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-forest-deep"
              >
                Best Sellers
                <X aria-hidden="true" className="size-3" />
              </button>
            )}
            <button
              type="button"
              onClick={onClearAll}
              className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-terracotta underline-offset-4 hover:underline"
            >
              <RotateCcw aria-hidden="true" className="size-3" />
              Clear All Filters
            </button>
          </div>
        )}

        {/* Two-column Flipkart/Amazon E-Commerce Grid */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <FilterSidebar
            category={category}
            categoryProducts={categoryProducts}
            state={filterState}
            priceCeiling={priceCeiling}
            activeFilterCount={activeFilterCount}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
            onChange={(next) => onFilterChange?.(next)}
            onClearAll={() => onClearAll?.()}
          />

          <div className="min-w-0 flex-1">
            {displayedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-16 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-ivory text-gold-deep">
                  <Sparkles aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-deep">
                  No matching {isMasale ? "Masale" : "Dry Fruits"} found
                </h3>
                <p className="mt-2 max-w-md text-sm text-muted">
                  Try widening your price range, clearing one of the active filters, or searching with a broader keyword.
                </p>
                <button
                  type="button"
                  onClick={onClearAll}
                  className={cn("btn mt-6 text-xs", isMasale ? "btn-maroon" : "btn-gold")}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                data-product-grid
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
              >
                {displayedProducts.map((product) => (
                  <div key={product.id} data-catalog-card>
                    <ProductCard product={product} theme={category} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
