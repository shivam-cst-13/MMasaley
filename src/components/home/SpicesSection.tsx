import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { Parallax, RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";
import { images } from "@/data/images";
import { routes } from "@/data/site";

export function SpicesSection() {
  return (
    <section
      id="spices"
      aria-labelledby="spices-heading"
      className="section-y bg-ivory pt-0 sm:pt-0"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <RevealAnimation selector="[data-reveal-item]" x={-24} y={0} className="order-2 lg:order-1">
          <p data-reveal-item className="eyebrow mb-4">
            Whole aromatics
          </p>
          <WordReveal
            as="h2"
            id="spices-heading"
            className="display-section"
            stagger={0.065}
          >
            Spices that retain their volatile natural oils.
          </WordReveal>
          <p data-reveal-item className="body-copy mt-5 max-w-md">
            From the mist-covered hills where cardamom grows to carefully selected
            aromatic spices, discover whole ingredients curated for distinctive
            flavour and fragrance.
          </p>
          <Link
            data-reveal-item
            href={routes.spices}
            className="link-underline mt-7 text-forest"
          >
            Explore Spices
            <ArrowRight aria-hidden="true" className="size-4 text-gold-deep" />
          </Link>
        </RevealAnimation>

        <RevealAnimation y={32} className="order-1 lg:order-2">
          <div className="group relative aspect-[16/10] overflow-hidden rounded-xl shadow-lg shadow-forest/10 ring-1 ring-forest/5">
            <Parallax>
              <MediaImage
                src={images.spices.src}
                alt={images.spices.alt}
                sizes="(min-width: 1024px) 720px, 92vw"
                loading="eager"
                className="h-full w-full"
                imageClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
              />
            </Parallax>
            {/* Gold corner accent */}
            <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-10 w-10 rounded-sm border-r-2 border-t-2 border-gold/50" />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
}

