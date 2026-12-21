"use client";

import { Flame, Leaf } from "lucide-react";
import { motion } from "motion/react";
import type { ProductCategory } from "@/data/catalog";
import { cn } from "@/lib/utils";

type CategorySwitcherProps = {
  activeCategory: ProductCategory;
  dryFruitsCount: number;
  masaleCount: number;
  isTransitioning?: boolean;
  onSelect: (category: ProductCategory) => void;
};

export function CategorySwitcher({
  activeCategory,
  dryFruitsCount,
  masaleCount,
  isTransitioning = false,
  onSelect,
}: CategorySwitcherProps) {
  const isDryFruits = activeCategory === "dry-fruits";

  function handleKeyDown(e: React.KeyboardEvent) {
    if (isTransitioning) return;
    if (e.key === "ArrowRight" && isDryFruits) {
      e.preventDefault();
      onSelect("masale");
    } else if (e.key === "ArrowLeft" && !isDryFruits) {
      e.preventDefault();
      onSelect("dry-fruits");
    }
  }

  return (
    <div className="relative z-30 border-b border-line bg-ivory/95 px-3 py-3.5 backdrop-blur-md sm:px-5 lg:px-8">
      <div className="mx-auto flex max-w-[92rem] flex-col items-center justify-center gap-2 sm:flex-row">
        <div
          role="tablist"
          aria-label="Switch between Dry Fruits and Masale"
          onKeyDown={handleKeyDown}
          className="relative grid w-full max-w-lg grid-cols-2 rounded-xl border border-line bg-surface p-1.5 shadow-sm shadow-forest/6"
        >
          {/* Dry Fruits Tab */}
          <button
            type="button"
            role="tab"
            aria-selected={isDryFruits}
            disabled={isTransitioning}
            onClick={() => onSelect("dry-fruits")}
            className={cn(
              "relative z-10 flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 transition-colors duration-300 sm:px-6",
              isDryFruits ? "text-ivory" : "text-forest/80 hover:text-forest-deep",
              isTransitioning && "cursor-wait",
            )}
          >
            {isDryFruits && (
              <motion.span
                layoutId="active-folio-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-forest-deep via-forest to-forest-soft shadow-md shadow-forest/25 ring-1 ring-gold/45"
              />
            )}
            <Leaf
              aria-hidden="true"
              className={cn("size-4 shrink-0", isDryFruits ? "text-gold" : "text-forest/60")}
            />
            <span className="flex items-baseline gap-2">
              <span className="font-serif text-base font-bold sm:text-lg">Dry Fruits</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.625rem] font-bold",
                  isDryFruits ? "bg-gold/20 text-gold-soft" : "bg-ivory text-muted",
                )}
              >
                {dryFruitsCount}
              </span>
            </span>
          </button>

          {/* Masale Tab */}
          <button
            type="button"
            role="tab"
            aria-selected={!isDryFruits}
            disabled={isTransitioning}
            onClick={() => onSelect("masale")}
            className={cn(
              "relative z-10 flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 transition-colors duration-300 sm:px-6",
              !isDryFruits ? "text-ivory" : "text-espresso/80 hover:text-maroon",
              isTransitioning && "cursor-wait",
            )}
          >
            {!isDryFruits && (
              <motion.span
                layoutId="active-folio-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-maroon-deep via-maroon to-[#8a2820] shadow-md shadow-maroon/25 ring-1 ring-gold/45"
              />
            )}
            <Flame
              aria-hidden="true"
              className={cn("size-4 shrink-0", !isDryFruits ? "text-gold" : "text-maroon/65")}
            />
            <span className="flex items-baseline gap-2">
              <span className="font-serif text-base font-bold sm:text-lg">Masale</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.625rem] font-bold",
                  !isDryFruits ? "bg-gold/20 text-gold-soft" : "bg-ivory text-muted",
                )}
              >
                {masaleCount}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
