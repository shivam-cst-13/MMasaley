"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Flame, Leaf, Sparkles, Tag } from "lucide-react";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { routes } from "@/data/site";

export function PromoOffersSection() {
  const [copied, setCopied] = useState(false);

  function copyCode() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("MEWA10").catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section aria-label="Seasonal offers and category highlights" className="section-y bg-ivory">
      <RevealAnimation selector="[data-reveal-item]" stagger={0.1} className="container-page space-y-6">
        <div data-reveal-item className="on-dark relative overflow-hidden rounded-2xl border border-gold/35 bg-gradient-to-r from-forest-deep via-forest to-espresso p-6 text-ivory shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="eyebrow flex items-center gap-1.5 text-gold"><Tag aria-hidden="true" className="size-3.5" /> Festive Harvest Privilege</p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl">Enjoy 10% off your entire order + complimentary shipping above ₹1,499</h2>
              <p className="mt-2 text-sm text-ivory/75">Valid across all 105 single-origin Dry Fruits, 105 authentic Masale, and luxury gifting boxes.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={copyCode} className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-gold/60 bg-gold/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-forest-deep">
                {copied ? <><Check aria-hidden="true" className="size-4" /> Copied MEWA10</> : <><Copy aria-hidden="true" className="size-4" /> Code: MEWA10</>}
              </button>
              <Link href={routes.products} className="btn btn-gold min-h-11">Shop Catalogue <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Link href={routes.dryFruits} data-reveal-item className="on-dark group relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-forest-deep via-forest to-[#214d33] p-7 text-ivory shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold"><Leaf aria-hidden="true" className="size-3.5" /> Folio I · 105 Reserves</span>
              <Sparkles aria-hidden="true" className="size-5 text-gold/60" />
            </div>
            <h3 className="mt-5 font-serif text-3xl font-medium text-ivory">Royal Dry Fruits &amp; Nuts</h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ivory/78">Kashmiri Mamra Almonds, W180 King Cashews, Akbari Pistachios, Snow-White Walnuts, Madinah Ajwa Dates &amp; Festive Hampers.</p>
            <span className="link-arrow mt-6 text-gold">Open Dry Fruits Folio <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>

          <Link href={routes.masale} data-reveal-item className="on-dark group relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-maroon-deep via-maroon to-espresso p-7 text-ivory shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold"><Flame aria-hidden="true" className="size-3.5" /> Folio II · 105 Spices</span>
              <Sparkles aria-hidden="true" className="size-5 text-gold/60" />
            </div>
            <h3 className="mt-5 font-serif text-3xl font-medium text-ivory">Authentic Indian Masale</h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ivory/78">Pampore Mogra Saffron, 8mm Green Cardamom, Lakadong Turmeric, Cold-Ground Kashmiri Chilli, Heirloom Garam &amp; Biryani Masalas.</p>
            <span className="link-arrow mt-6 text-gold">Open Masale Folio <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </RevealAnimation>
    </section>
  );
}
