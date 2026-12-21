"use client";

import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CategorySwitcher } from "@/components/products/CategorySwitcher";
import { LiquidDrag, type LiquidDragSlide } from "@/components/products/LiquidDrag";
import { FloatingDryFruitBackdrop } from "@/components/products/FloatingDryFruitBackdrop";
import { LiquidListingTransition } from "@/components/products/LiquidListingTransition";
import {
  CategoryCatalogueSheet,
  type SortOption,
} from "@/components/products/CategoryCatalogueSheet";
import type { CategoryFilterState } from "@/components/products/FilterSidebar";
import {
  dryFruitsProducts,
  masaleProducts,
  type ProductCategory,
} from "@/data/catalog";

const CATEGORY_SLIDES: LiquidDragSlide[] = [
  {
    title: "Dry Fruits",
    image: "/images/Home/drynuts.png",
    background: "#e8e2d0",
    color: "#173d25",
    imageScale: 1.12,
  },
  {
    title: "Masale",
    image: "/images/Home/spices.png",
    background: "#f0dfd3",
    color: "#6e1f1c",
    imageScale: 1.12,
  },
];

function defaultFilterFor(
  cat: ProductCategory,
  initialFilter?: string | null,
  bestSellersOnly = false,
): CategoryFilterState {
  return {
    selectedTags: initialFilter ? [initialFilter] : [],
    maxPrice: cat === "masale" ? 800 : 4000,
    inStockOnly: false,
    bestSellersOnly,
  };
}

export function ProductsExperience() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const urlCat: ProductCategory =
    searchParams.get("category") === "masale" ? "masale" : "dry-fruits";
  const urlFilter = searchParams.get("filter");
  const urlBestSellers = searchParams.get("bestSellers") === "1";
  const urlQuery = searchParams.get("q") ?? "";

  // Stable initial slide index so WebGL2 banner never tears down on URL updates
  const [initialSlideIndex] = useState(() => (urlCat === "masale" ? 1 : 0));

  const [activeCategory, setActiveCategory] = useState<ProductCategory>(urlCat);
  const [outgoingCategory, setOutgoingCategory] = useState<ProductCategory | null>(null);
  const [transitionDirection, setTransitionDirection] = useState<1 | -1>(1);
  const [transitionId, setTransitionId] = useState(0);

  const activeCategoryRef = useRef<ProductCategory>(urlCat);
  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  const [filtersByCategory, setFiltersByCategory] = useState<
    Record<ProductCategory, CategoryFilterState>
  >(() => ({
    "dry-fruits": defaultFilterFor(
      "dry-fruits",
      urlCat === "dry-fruits" ? urlFilter : null,
      urlCat === "dry-fruits" ? urlBestSellers : false,
    ),
    masale: defaultFilterFor(
      "masale",
      urlCat === "masale" ? urlFilter : null,
      urlCat === "masale" ? urlBestSellers : false,
    ),
  }));

  const [searchByCategory, setSearchByCategory] = useState<Record<ProductCategory, string>>(() => ({
    "dry-fruits": urlCat === "dry-fruits" ? urlQuery : "",
    masale: urlCat === "masale" ? urlQuery : "",
  }));

  const [sortByCategory, setSortByCategory] = useState<Record<ProductCategory, SortOption>>({
    "dry-fruits": "best-selling",
    masale: "best-selling",
  });

  const lastParamsStrRef = useRef(searchParams.toString());

  const triggerCategoryFlip = useCallback(
    (target: ProductCategory, updateUrl = true, filterTag?: string) => {
      if (filterTag !== undefined) {
        setFiltersByCategory((prev) => ({
          ...prev,
          [target]: {
            ...defaultFilterFor(target),
            selectedTags: filterTag ? [filterTag] : [],
          },
        }));
      }

      if (updateUrl) {
        const nextQuery = filterTag
          ? `category=${target}&filter=${filterTag}`
          : `category=${target}`;
        lastParamsStrRef.current = nextQuery;
        router.replace(`${pathname}?${nextQuery}`, { scroll: false });
      }

      const prevCat = activeCategoryRef.current;
      if (target !== prevCat) {
        setOutgoingCategory(prevCat);
        setTransitionDirection(target === "masale" ? 1 : -1);
        setActiveCategory(target);
        setTransitionId((n) => n + 1);
      }
    },
    [pathname, router],
  );

  // Sync ONLY genuine external URL changes (Navbar tabs, MegaMenuDrawer, browser back/forward)
  useEffect(() => {
    const currentStr = searchParams.toString();
    if (currentStr === lastParamsStrRef.current) return;
    lastParamsStrRef.current = currentStr;

    const paramCat: ProductCategory =
      searchParams.get("category") === "masale" ? "masale" : "dry-fruits";
    const paramFilter = searchParams.get("filter");
    const paramBest = searchParams.get("bestSellers") === "1";

    startTransition(() => {
      if (paramFilter || paramBest) {
        setFiltersByCategory((prev) => ({
          ...prev,
          [paramCat]: {
            ...defaultFilterFor(paramCat),
            selectedTags: paramFilter ? [paramFilter] : [],
            bestSellersOnly: paramBest,
          },
        }));
      } else if (searchParams.has("category")) {
        setFiltersByCategory((prev) => ({
          ...prev,
          [paramCat]: {
            ...prev[paramCat],
            selectedTags: [],
            bestSellersOnly: false,
          },
        }));
      }

      const prevCat = activeCategoryRef.current;
      if (paramCat !== prevCat) {
        setOutgoingCategory(prevCat);
        setTransitionDirection(paramCat === "masale" ? 1 : -1);
        setActiveCategory(paramCat);
        setTransitionId((n) => n + 1);
      }
    });
  }, [searchParams]);

  const handleTransitionComplete = useCallback(() => {
    setOutgoingCategory(null);
  }, []);

  const isTransitioning = outgoingCategory !== null;

  return (
    <div className="relative bg-ivory">
      {/* 1. Compact Interactive Top LiquidDrag Banner */}
      <section className="bg-ivory px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
        <div className="mx-auto max-w-[92rem]">
          <div className="fruit-banner relative h-[clamp(160px,17vw,220px)] overflow-hidden rounded-2xl border border-gold/30 shadow-md shadow-forest/10">
            <LiquidDrag
              className="relative z-10 h-full"
              slides={CATEGORY_SLIDES}
              initialIndex={initialSlideIndex}
              activeIndex={activeCategory === "masale" ? 1 : 0}
              onIndexChange={(index) =>
                triggerCategoryFlip(index === 1 ? "masale" : "dry-fruits", true)
              }
              fontFamily="Georgia, serif"
              duration={0.85}
              distortion={1}
              dispersion={1}
              shine={0.9}
              draggable
              keyboard
              showArrows
              loop={false}
            />
            <div className="pointer-events-none absolute inset-0 z-20 opacity-25 mix-blend-multiply">
              <FloatingDryFruitBackdrop />
            </div>
            <p className="pointer-events-none absolute left-3 top-3 z-30 rounded-full border border-gold/40 bg-ivory/85 px-3 py-1 text-[0.6rem] font-semibold text-forest-deep shadow-sm sm:left-4 sm:top-4 sm:text-xs">
              Heritage harvest · Code MEWA10 for 10% Off
            </p>
          </div>
        </div>
      </section>

      {/* 2. Prominent 2-Button Category Switcher (Dry Fruits | Masale) */}
      <CategorySwitcher
        activeCategory={activeCategory}
        dryFruitsCount={dryFruitsProducts.length}
        masaleCount={masaleProducts.length}
        isTransitioning={isTransitioning}
        onSelect={(cat) => triggerCategoryFlip(cat, true)}
      />

      {/* 3. Products Listing with Full LiquidDrag WebGL2 Wave Sweep & Refraction */}
      <LiquidListingTransition
        activeCategory={activeCategory}
        outgoingCategory={outgoingCategory}
        direction={transitionDirection}
        transitionId={transitionId}
        onTransitionComplete={handleTransitionComplete}
        duration={0.86}
        distortion={1.1}
        dispersion={1.1}
        shine={1}
        renderSheet={(sheetCategory, isOutgoingPreview) => (
          <CategoryCatalogueSheet
            category={sheetCategory}
            filterState={filtersByCategory[sheetCategory]}
            searchQuery={searchByCategory[sheetCategory]}
            sortBy={sortByCategory[sheetCategory]}
            onFilterChange={
              isOutgoingPreview
                ? undefined
                : (next) =>
                    setFiltersByCategory((prev) => ({
                      ...prev,
                      [sheetCategory]: next,
                    }))
            }
            onSearchChange={
              isOutgoingPreview
                ? undefined
                : (query) =>
                    setSearchByCategory((prev) => ({
                      ...prev,
                      [sheetCategory]: query,
                    }))
            }
            onSortChange={
              isOutgoingPreview
                ? undefined
                : (sort) =>
                    setSortByCategory((prev) => ({
                      ...prev,
                      [sheetCategory]: sort,
                    }))
            }
            onClearAll={
              isOutgoingPreview
                ? undefined
                : () => {
                    setFiltersByCategory((prev) => ({
                      ...prev,
                      [sheetCategory]: defaultFilterFor(sheetCategory),
                    }));
                    setSearchByCategory((prev) => ({
                      ...prev,
                      [sheetCategory]: "",
                    }));
                  }
            }
          />
        )}
      />
    </div>
  );
}
