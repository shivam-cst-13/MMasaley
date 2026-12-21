"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Tag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { ProductCategory } from "@/data/catalog";
import { cn } from "@/lib/utils";

type BannerSlide = {
  id: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  ctaLabel: string;
  offerTag: string;
  targetCategory: ProductCategory;
  targetFilter?: string;
  image: string;
  imageAlt: string;
  gradient: string;
};

const SLIDES: BannerSlide[] = [
  {
    id: "dry-fruits-harvest",
    eyebrow: "Fresh Seasonal Harvest · Code MEWA10",
    headline: "Orchard-Direct Dry Fruits & Royal Nuts",
    subtext: "Kashmiri Mamra Almonds, W180 King Cashews, Akbari Pistachios & Madinah Ajwa Dates.",
    ctaLabel: "Shop Dry Fruits",
    offerTag: "FLAT 10% OFF",
    targetCategory: "dry-fruits",
    image: "/images/Home/header.png",
    imageAlt: "Assorted Kashmiri almonds, cashews, saffron, and cardamom",
    gradient: "from-forest-deep via-forest to-[#244e34]",
  },
  {
    id: "masale-apothecary",
    eyebrow: "Cold-Ground Below 10°C · 100% Pure",
    headline: "Single-Origin Indian Masale & Whole Spices",
    subtext: "Pampore Mogra Saffron, 8mm Idukki Cardamom, Lakadong Turmeric & Old Delhi Garam Masala.",
    ctaLabel: "Explore Masale",
    offerTag: "ZERO FILLERS",
    targetCategory: "masale",
    image: "/images/Home/spices.png",
    imageAlt: "Whole Indian spices and brass mortar",
    gradient: "from-maroon-deep via-maroon to-espresso",
  },
  {
    id: "royal-gifting",
    eyebrow: "Festive & Wedding Editions",
    headline: "Handcrafted Luxury Dry Fruit Gift Chests",
    subtext: "Gold-foiled wooden keepsake hampers with complimentary pan-India shipping above ₹1,499.",
    ctaLabel: "View Gift Boxes",
    offerTag: "FREE SHIPPING",
    targetCategory: "dry-fruits",
    targetFilter: "premium-collections",
    image: "/images/Home/gifts_ham.jpg",
    imageAlt: "Mewa Masaley green wooden luxury gift chest",
    gradient: "from-[#1d3b27] via-espresso to-maroon-deep",
  },
];

type StorefrontBannerProps = {
  onJumpToCategory: (category: ProductCategory, filter?: string) => void;
};

export function StorefrontBanner({ onJumpToCategory }: StorefrontBannerProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-ivory px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8"
    >
      <div className="mx-auto max-w-[92rem]">
        <div className="on-dark relative overflow-hidden rounded-2xl border border-gold/25 shadow-lg shadow-forest/15">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative grid items-center bg-gradient-to-r text-ivory md:grid-cols-[1.25fr_0.75fr]",
                slide.gradient,
              )}
            >
              {/* Subtle grain */}
              <div
                aria-hidden="true"
                className="paper-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
              />

              {/* Compact text column */}
              <div className="relative z-10 px-5 py-4 sm:px-8 sm:py-5 lg:px-10 lg:py-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-sm bg-gold px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-forest-deep">
                    <Tag aria-hidden="true" className="size-3" />
                    {slide.offerTag}
                  </span>
                  <span className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    <Sparkles aria-hidden="true" className="size-3 text-gold" />
                    {slide.eyebrow}
                  </span>
                </div>

                <h1 className="mt-2 font-serif text-2xl font-medium leading-tight text-ivory sm:text-3xl lg:text-[2.15rem]">
                  {slide.headline}
                </h1>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ivory/80 sm:text-sm">
                  {slide.subtext}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToCategory(slide.targetCategory, slide.targetFilter)}
                    className="btn btn-gold min-h-9 px-5 py-2 text-xs"
                  >
                    {slide.ctaLabel}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </button>
                  <span className="text-[0.7rem] text-gold-soft/90">
                    Free Pan-India Shipping above ₹1,499
                  </span>
                </div>
              </div>

              {/* Compact right showcase photo */}
              <div className="relative hidden h-full min-h-[12.5rem] md:block lg:min-h-[13.5rem]">
                <MediaImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  preload={index === 0}
                  sizes="(min-width: 768px) 440px, 100vw"
                  className="absolute inset-0 h-full w-full"
                  imageClassName="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Compact Carousel Controls */}
          <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 sm:bottom-3.5 sm:right-4">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
              className="grid size-7 place-items-center rounded-full border border-ivory/25 bg-black/35 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-gold hover:text-forest-deep"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <div className="flex items-center gap-1.5 px-1">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show banner ${idx + 1}`}
                  onClick={() => setIndex(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/45 hover:bg-ivory/80",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
              className="grid size-7 place-items-center rounded-full border border-ivory/25 bg-black/35 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-gold hover:text-forest-deep"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
