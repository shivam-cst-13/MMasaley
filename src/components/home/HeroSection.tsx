"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import {
  BotanicalLine,
  FloatingOrnament,
  LeafSprig,
  OrnamentRing,
} from "@/components/ui/DecorativeElements";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/lib/animations";
import { images } from "@/data/images";
import { routes } from "@/data/site";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // ── Word-reveal the two headline lines ───────────────────────
        const line1El = document.querySelector<HTMLElement>('[data-hero="line-1"]');
        const line2El = document.querySelector<HTMLElement>('[data-hero="line-2"]');

        function wrapWords(el: HTMLElement) {
          const text = el.textContent ?? "";
          el.innerHTML = text
            .trim()
            .split(/\s+/)
            .map(
              (w) =>
                `<span class="hw-mask" style="display:inline-block;overflow:hidden;vertical-align:bottom"><span class="hw-word" style="display:inline-block">${w}</span></span>`,
            )
            .join(" ");
          return Array.from(el.querySelectorAll<HTMLElement>(".hw-word"));
        }

        const words1 = line1El ? wrapWords(line1El) : [];
        const words2 = line2El ? wrapWords(line2El) : [];

        const tl = gsap.timeline({
          delay: 0.55,
          defaults: { ease: EASE.outStrong },
        });

        tl
          // 1. Eyebrow
          .from('[data-hero="eyebrow"]', {
            y: 18,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform,opacity",
          })
          // 2. Headline line 1 — word by word
          .from(
            words1,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            "-=0.3",
          )
          // 3. Headline line 2 — gold italic — word by word
          .from(
            words2,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            "-=0.55",
          )
          // 4. Body copy
          .from('[data-hero="copy"]', {
            y: 22,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          }, "-=0.5")
          // 5. CTAs staggered
          .from(
            '[data-hero="cta"]',
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              stagger: 0.14,
              clearProps: "transform,opacity",
            },
            "-=0.55",
          )
          // 6. Divider
          .from(
            '[data-hero="divider"]',
            {
              scaleX: 0,
              opacity: 0,
              duration: 0.7,
              transformOrigin: "left center",
              ease: EASE.soft,
              clearProps: "transform,opacity",
            },
            "-=0.4",
          )
          // 7. SVG botanical draw-on
          .from(
            '[data-hero="line-art"] path',
            {
              strokeDashoffset: 1,
              duration: 1.4,
              stagger: 0.2,
              ease: "power2.inOut",
            },
            "-=0.5",
          )
          // 8. Meta row
          .from(
            '[data-hero="meta"]',
            { y: 10, opacity: 0, duration: 0.65, clearProps: "transform,opacity" },
            "-=0.85",
          )
          // 9. Hero image — slides in with scale
          .from(
            '[data-hero="image"]',
            {
              x: 48,
              opacity: 0,
              scale: 0.96,
              duration: 1.3,
              ease: EASE.out,
              clearProps: "transform,opacity",
            },
            "-=1.5",
          )
          // 10. Vertical side label
          .from(
            '[data-hero="vertical-label"]',
            { opacity: 0, y: 12, duration: 0.7, clearProps: "transform,opacity" },
            "-=0.7",
          );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-heading"
      className="on-dark relative overflow-hidden bg-forest text-ivory"
    >
      {/* Background texture grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Deep green-to-black gradient at bottom for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-forest-deep/60 to-transparent"
      />

      {/* Radial glow behind text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full bg-gold/[0.04] blur-3xl"
      />

      {/* Left botanical decoration */}
      <FloatingOrnament
        className="-left-8 bottom-4 text-gold/20"
        distance={12}
        rotation={4}
        duration={8}
      >
        <LeafSprig className="h-56 w-auto" />
      </FloatingOrnament>

      {/* Bottom-right secondary leaf */}
      <FloatingOrnament
        className="-right-6 bottom-0 text-gold/10"
        distance={8}
        rotation={-5}
        duration={10}
      >
        <LeafSprig className="h-40 w-auto rotate-[170deg]" />
      </FloatingOrnament>

      {/* Top-right ring decoration */}
      <FloatingOrnament
        className="-right-16 -top-16 text-gold/10"
        distance={6}
        rotation={8}
        duration={11}
      >
        <OrnamentRing className="size-80" />
      </FloatingOrnament>

      {/* Top-left smaller ring */}
      <FloatingOrnament
        className="-left-10 -top-10 text-gold/8"
        distance={5}
        rotation={-6}
        duration={13}
      >
        <OrnamentRing className="size-48" />
      </FloatingOrnament>

      <div className="container-page grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-36">
        {/* ── Text column ──────────────────────────────────────────── */}
        <div className="relative">
          {/* Eyebrow */}
          <p data-hero="eyebrow" className="eyebrow mb-7 flex items-center gap-2.5">
            <Sparkles aria-hidden="true" className="size-3 text-gold opacity-80" />
            Premium Dry Fruits &amp; Spices
          </p>

          {/* Display headline */}
          <h1 id="hero-heading" className="display-hero">
            <span data-hero="line-1" className="block text-ivory">
              Pure by origin.
            </span>
            <span data-hero="line-2" className="mt-2 block font-serif italic text-gold">
              Premium by choice.
            </span>
          </h1>

          {/* Body copy */}
          <p data-hero="copy" className="body-copy mt-8 max-w-sm leading-relaxed text-ivory/80">
            Carefully selected dry fruits and whole spices, presented for everyday
            kitchens and thoughtful gifting. Sourced from trusted growing regions
            and curated for exceptional quality.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              data-hero="cta"
              href={routes.dryFruits}
              className="btn btn-gold px-7 py-3.5 text-sm"
            >
              Shop Dry Fruits
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              data-hero="cta"
              href={routes.spices}
              className="btn btn-ghost-light px-7 py-3.5 text-sm"
            >
              Explore Spices
            </Link>
          </div>

          {/* Decorative divider */}
          <div
            data-hero="divider"
            aria-hidden="true"
            className="mt-10 flex items-center gap-3 text-gold/40"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-gold/10 via-gold/30 to-gold/10" />
            <svg viewBox="0 0 10 10" className="size-2 shrink-0 fill-gold/60" aria-hidden="true">
              <path d="M5 0 L10 5 L5 10 L0 5Z" />
            </svg>
            <span className="h-px w-10 bg-gold/25" />
          </div>

          {/* Botanical line */}
          <div data-hero="line-art" className="mt-5 text-gold/60" aria-hidden="true">
            <BotanicalLine className="h-6 w-44" />
          </div>

          {/* Brand meta / stats row */}
          <div
            data-hero="meta"
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2"
            aria-hidden="true"
          >
            {["Est. Old Delhi", "Premium Selection", "Artisanal Heritage"].map((item, i) => (
              <span key={item} className="flex items-center gap-x-5">
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ivory/50">
                  {item}
                </span>
                {i < 2 && <span className="size-1 rounded-full bg-gold/40" />}
              </span>
            ))}
          </div>
        </div>

        {/* ── Image column ─────────────────────────────────────────── */}
        <div data-hero="image" className="relative">
          {/* Outer offset border — primary gold frame */}
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-gold/40 sm:translate-x-6 sm:translate-y-6"
          />
          {/* Second offset — slightly wider, softer */}
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-7 translate-y-7 rounded-2xl border border-gold/15 sm:translate-x-10 sm:translate-y-10"
          />
          {/* Inner inset border for depth */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-1 -translate-y-1 rounded-2xl border border-ivory/8"
          />

          {/* Main image */}
          <MediaImage
            src={images.hero.src}
            alt={images.hero.alt}
            preload
            sizes="(min-width: 1024px) 640px, 92vw"
            className="relative aspect-[5/4] w-full rounded-2xl border border-ivory/10 shadow-2xl shadow-black/50 sm:aspect-[16/11]"
            imageClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02]"
          />

          {/* Corner accents */}
          <span aria-hidden="true" className="absolute -bottom-3 -left-3 h-14 w-14 rounded-sm border-b-2 border-l-2 border-gold/55" />
          <span aria-hidden="true" className="absolute -right-3 -top-3 h-14 w-14 rounded-sm border-r-2 border-t-2 border-gold/55" />
          <span aria-hidden="true" className="absolute -left-2 -top-2 h-8 w-8 rounded-sm border-l border-t border-gold/25" />
          <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-sm border-b border-r border-gold/25" />

          {/* Editorial label */}
          <div
            aria-hidden="true"
            className="absolute -left-4 bottom-10 hidden flex-col items-center gap-1.5 lg:flex"
          >
            <span className="h-10 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
            <span className="text-[0.5rem] font-medium uppercase tracking-[0.25em] text-ivory/40 [writing-mode:vertical-rl]">
              Curated Selection
            </span>
            <span className="h-10 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* Vertical side label (desktop only) */}
      <div
        data-hero="vertical-label"
        aria-hidden="true"
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 -rotate-90 items-center gap-3 xl:flex"
      >
        <span className="h-px w-6 bg-ivory/20" />
        <span className="text-[0.5625rem] font-medium uppercase tracking-[0.3em] text-ivory/30">
          Est. Old Delhi
        </span>
        <span className="h-px w-6 bg-ivory/20" />
      </div>
    </section>
  );
}

