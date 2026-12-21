import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";
import { images } from "@/data/images";
import { routes } from "@/data/site";

export function GiftingSection() {
  return (
    <section
      id="gifting"
      aria-labelledby="gifting-heading"
      className="section-y bg-ivory"
    >
      <RevealAnimation y={36} className="container-page">
        <div className="on-dark grid overflow-hidden rounded-2xl border border-gold/15 bg-forest-deep shadow-2xl shadow-forest/25 md:grid-cols-[0.9fr_1.1fr]">
          {/* Text side */}
          <div className="relative flex flex-col justify-center p-7 text-ivory sm:p-10 lg:p-14">
            {/* Subtle gold line accent */}
            <span aria-hidden="true" className="mb-6 block h-px w-12 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />
            <p className="eyebrow mb-4">Gifting &amp; celebrations</p>
            <WordReveal
              as="h2"
              id="gifting-heading"
              className="display-section text-ivory"
              stagger={0.07}
            >
              Gifts that feel as good as they taste
            </WordReveal>
            <p className="body-copy mt-5 max-w-sm">
              Thoughtfully presented selections for festive celebrations, special
              occasions, and memorable gifting.
            </p>
            <Link
              href={routes.giftHampers}
              className="btn btn-gold mt-8 self-start gap-2.5"
            >
              Explore Gift Hampers
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          {/* Image side */}
          <div className="group relative min-h-[17rem] md:min-h-[24rem]">
            <MediaImage
              src={images.gifting.src}
              alt={images.gifting.alt}
              sizes="(min-width: 768px) 600px, 92vw"
              className="absolute inset-0 h-full w-full"
              imageClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-forest-deep/50 via-transparent to-transparent md:bg-gradient-to-r md:from-forest-deep/80 md:via-forest-deep/20 md:to-transparent"
            />
          </div>
        </div>
      </RevealAnimation>
    </section>
  );
}

