import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { Parallax, RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";
import { images } from "@/data/images";
import { routes } from "@/data/site";

const tags = ["Mamra Almonds", "W180 Cashews", "Wild Pistachios"];

export function DryFruitsSection() {
  return (
    <section
      id="dry-fruits"
      aria-labelledby="dry-fruits-heading"
      className="section-y overflow-x-clip bg-ivory"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <RevealAnimation selector="[data-reveal-item]" y={36} className="relative lg:pb-16">
          {/* Main image with clip-path reveal */}
          <div
            data-reveal-item
            className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg shadow-forest/10 ring-1 ring-forest/5"
          >
            <Parallax>
              <MediaImage
                src={images.dryFruitsFeature.main.src}
                alt={images.dryFruitsFeature.main.alt}
                sizes="(min-width: 1024px) 680px, 92vw"
                className="h-full w-full"
                imageClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </Parallax>
            {/* Subtle gold corner accent */}
            <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 h-10 w-10 rounded-sm border-b-2 border-l-2 border-gold/50" />
          </div>

          {/* Detail image */}
          <div
            data-reveal-item
            className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border-4 border-ivory shadow-xl md:absolute md:-bottom-2 md:right-[-3%] md:mt-0 md:w-[46%] lg:bottom-0"
          >
            <MediaImage
              src={images.dryFruitsFeature.detail.src}
              alt={images.dryFruitsFeature.detail.alt}
              sizes="(min-width: 1024px) 320px, 90vw"
              className="h-full w-full"
              imageClassName="transition-transform duration-700 hover:scale-105"
            />
          </div>
        </RevealAnimation>

        <RevealAnimation selector="[data-reveal-item]" x={24} y={0}>
          <p data-reveal-item className="eyebrow mb-4">
            Hand-selected nuts
          </p>
          <WordReveal
            as="h2"
            id="dry-fruits-heading"
            className="display-section"
            stagger={0.065}
          >
            Sun-ripened, naturally cured, unbroken kernel grade.
          </WordReveal>
          <p data-reveal-item className="body-copy mt-5 max-w-md">
            Every batch is carefully selected for its natural character, texture,
            and quality. Discover dry fruits curated for everyday indulgence and
            thoughtful gifting.
          </p>
          <ul
            data-reveal-item
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Featured selections"
          >
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-sm border border-gold/20 bg-sage px-3 py-1.5 text-xs font-medium text-forest"
              >
                {tag}
              </li>
            ))}
          </ul>
          <Link
            data-reveal-item
            href={routes.dryFruits}
            className="btn btn-outline-dark mt-8 gap-2.5"
          >
            Explore Dry Fruits
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </RevealAnimation>
      </div>
    </section>
  );
}

