"use client";

import { useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { dryFruitFilters, masaleTypeFilters, masaleVarietyFilters, type Product, type ProductCategory } from "@/data/catalog";
import { cn, formatPrice } from "@/lib/utils";

export type CategoryFilterState = {
  selectedTags: string[];
  maxPrice: number;
  inStockOnly: boolean;
  bestSellersOnly: boolean;
};

type FilterSidebarProps = {
  category: ProductCategory;
  categoryProducts: Product[];
  state: CategoryFilterState;
  priceCeiling: number;
  activeFilterCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onChange: (next: CategoryFilterState) => void;
  onClearAll: () => void;
};

function CollapsibleSection({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line/80 py-4 last:border-b-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between text-left">
        <span className="font-serif text-base font-semibold text-forest-deep">{title}</span>
        <ChevronDown aria-hidden="true" className={cn("size-4 text-gold-deep transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FilterSidebar({ category, categoryProducts, state, priceCeiling, activeFilterCount, mobileOpen, onCloseMobile, onChange, onClearAll }: FilterSidebarProps) {
  const isMasale = category === "masale";
  const toggleTag = (tag: string) => {
    const exists = state.selectedTags.includes(tag);
    onChange({ ...state, selectedTags: exists ? state.selectedTags.filter((t) => t !== tag) : [...state.selectedTags, tag] });
  };
  const countForTag = (tagId: string) => categoryProducts.filter((p) => p.subCategory === tagId || p.filterTags.includes(tagId)).length;

  const pricePresets = isMasale
    ? [{ label: "Under ₹180", value: 180 }, { label: "Under ₹260", value: 260 }, { label: "Under ₹400", value: 400 }, { label: "All Prices", value: priceCeiling }]
    : [{ label: "Under ₹350", value: 350 }, { label: "Under ₹550", value: 550 }, { label: "Under ₹1,500", value: 1500 }, { label: "All Prices", value: priceCeiling }];

  const filterBody = (
    <div className="flex flex-col">
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal aria-hidden="true" className={cn("size-4", isMasale ? "text-maroon" : "text-gold-deep")} />
          <h2 className="font-serif text-lg font-semibold text-forest-deep">Refine {isMasale ? "Masale" : "Dry Fruits"}</h2>
        </div>
        {activeFilterCount > 0 && (
          <button type="button" onClick={onClearAll} className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta transition-colors hover:text-maroon-deep">
            <RotateCcw aria-hidden="true" className="size-3" />
            Clear ({activeFilterCount})
          </button>
        )}
      </div>

      <CollapsibleSection title="Price Range">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-forest">
            <span>₹0</span>
            <span className="rounded-sm bg-ivory px-2 py-0.5 font-semibold text-forest-deep">Up to {formatPrice(state.maxPrice)}</span>
          </div>
          <input type="range" aria-label="Maximum price" min={100} max={priceCeiling} step={isMasale ? 20 : 50} value={state.maxPrice} onChange={(e) => onChange({ ...state, maxPrice: Number(e.target.value) })} className="mewa-range w-full" />
          <div className="flex flex-wrap gap-1.5">
            {pricePresets.map((preset) => (
              <button
                key={preset.label} type="button" onClick={() => onChange({ ...state, maxPrice: preset.value })}
                className={cn("rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium transition-colors", state.maxPrice === preset.value ? (isMasale ? "border-maroon bg-maroon text-ivory" : "border-forest bg-forest text-ivory") : "border-line bg-ivory/80 text-forest/80 hover:border-gold")}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </CollapsibleSection>

      {isMasale ? (
        <>
          <CollapsibleSection title="Spice Category">
            <ul className="space-y-2">
              {masaleTypeFilters.map((opt) => {
                const checked = state.selectedTags.includes(opt.id);
                return (
                  <li key={opt.id}>
                    <label className="group flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-ivory">
                      <span className="flex items-center gap-2.5">
                        <input type="checkbox" checked={checked} onChange={() => toggleTag(opt.id)} className="size-4 rounded border-line accent-maroon" />
                        <span className={cn("text-sm transition-colors", checked ? "font-semibold text-maroon" : "text-forest/85 group-hover:text-forest-deep")}>{opt.label}</span>
                      </span>
                      <span className="text-xs text-muted">{countForTag(opt.id)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </CollapsibleSection>
          <CollapsibleSection title="Popular Spices & Blends">
            <ul className="space-y-2">
              {masaleVarietyFilters.map((opt) => {
                const checked = state.selectedTags.includes(opt.id);
                return (
                  <li key={opt.id}>
                    <label className="group flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-ivory">
                      <span className="flex items-center gap-2.5">
                        <input type="checkbox" checked={checked} onChange={() => toggleTag(opt.id)} className="size-4 rounded border-line accent-maroon" />
                        <span className={cn("text-sm transition-colors", checked ? "font-semibold text-maroon" : "text-forest/85 group-hover:text-forest-deep")}>{opt.label}</span>
                      </span>
                      <span className="text-xs text-muted">{countForTag(opt.id)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </CollapsibleSection>
        </>
      ) : (
        <CollapsibleSection title="Dry Fruit Varieties">
          <ul className="space-y-2">
            {dryFruitFilters.map((opt) => {
              const checked = state.selectedTags.includes(opt.id);
              return (
                <li key={opt.id}>
                  <label className="group flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-ivory">
                    <span className="flex items-center gap-2.5">
                      <input type="checkbox" checked={checked} onChange={() => toggleTag(opt.id)} className="size-4 rounded border-line accent-forest" />
                      <span className={cn("text-sm transition-colors", checked ? "font-semibold text-forest-deep" : "text-forest/85 group-hover:text-forest-deep")}>{opt.label}</span>
                    </span>
                    <span className="text-xs text-muted">{countForTag(opt.id)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </CollapsibleSection>
      )}

      <CollapsibleSection title="Availability & Highlights">
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center justify-between rounded-md px-1.5 py-1 hover:bg-ivory">
            <span className="flex items-center gap-2.5 text-sm text-forest/90">
              <input type="checkbox" checked={state.inStockOnly} onChange={(e) => onChange({ ...state, inStockOnly: e.target.checked })} className={cn("size-4 rounded border-line", isMasale ? "accent-maroon" : "accent-forest")} />
              In Stock Only
            </span>
            <span className="text-xs text-muted">{categoryProducts.filter((p) => p.status === "available").length}</span>
          </label>
          <label className="flex cursor-pointer items-center justify-between rounded-md px-1.5 py-1 hover:bg-ivory">
            <span className="flex items-center gap-2.5 text-sm text-forest/90">
              <input type="checkbox" checked={state.bestSellersOnly} onChange={(e) => onChange({ ...state, bestSellersOnly: e.target.checked })} className={cn("size-4 rounded border-line", isMasale ? "accent-maroon" : "accent-forest")} />
              Best Sellers
            </span>
            <span className="text-xs text-muted">{categoryProducts.filter((p) => p.isBestSeller).length}</span>
          </label>
        </div>
      </CollapsibleSection>

      {activeFilterCount > 0 && (
        <button type="button" onClick={onClearAll} className="btn btn-outline-dark mt-4 min-h-10 w-full text-xs">
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <aside aria-label="Product filters" className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-24 rounded-xl border border-line bg-surface p-5 shadow-xs">{filterBody}</div>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filter products">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCloseMobile} className="fixed inset-0 bg-forest-deep/55 backdrop-blur-xs" />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 330, damping: 32 }}
              data-lenis-prevent
              className="fixed inset-x-0 bottom-0 flex max-h-[86vh] flex-col rounded-t-2xl border-t border-line bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="font-serif text-lg font-semibold text-forest-deep">Filter {isMasale ? "Masale" : "Dry Fruits"}</span>
                <button type="button" aria-label="Close filters" onClick={onCloseMobile} className="grid size-8 place-items-center rounded-full text-muted hover:bg-forest/8 hover:text-forest">
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4">{filterBody}</div>
              <div className="border-t border-line bg-ivory/80 p-4">
                <button type="button" onClick={onCloseMobile} className={cn("btn min-h-11 w-full text-xs", isMasale ? "btn-maroon" : "btn-forest")}>
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
