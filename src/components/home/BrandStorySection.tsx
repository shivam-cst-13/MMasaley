import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FloatingOrnament, LeafSprig, OrnamentRing } from "@/components/ui/DecorativeElements";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";
import { images } from "@/data/images";
import { routes } from "@/data/site";

export function BrandStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="on-dark relative overflow-hidden bg-forest text-ivory"
    >
      {/* Decorative ornaments */}
      <FloatingOrnament className="-right-10 top-6 text-gold/20" distance={8} rotation={6} duration={9}>
        <OrnamentRing className="size-52" />
      </FloatingOrnament>
      <FloatingOrnament className="-left-6 bottom-4 text-gold/10" distance={10} rotation={-5} duration={12}>
        <LeafSprig className="h-44 w-auto rotate-180" />
      </FloatingOrnament>

      {/* Background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <RevealAnimation
        selector="[data-reveal-item]"
        className="container-page section-y grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16 lg:gap-24"
      >
        {/* Logo tile */}
        <div
          data-reveal-item
          className="grid size-40 place-items-center overflow-hidden rounded-xl border border-gold/35 bg-white p-2 shadow-xl sm:size-48 md:size-52"
        >
          <Image
            src={images.logo}
            alt="MewaMasale — by Dhanvi Enterprises"
            width={320}
            height={320}
            className="size-full object-contain"
          />
        </div>

        {/* Text block */}
        <div className="max-w-xl">
          <span data-reveal-item aria-hidden="true" className="mb-5 block h-px w-16 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />
          <WordReveal
            as="h2"
            id="story-heading"
            className="display-section text-ivory"
            stagger={0.065}
          >
            Honouring centuries of spice-route craftsmanship.
          </WordReveal>
          <p data-reveal-item className="body-copy mt-5">
            MewaMasale brings together carefully curated ingredients, traditional
            culinary inspiration, and a thoughtful approach to quality. Every
            selection celebrates the rich food traditions behind the ingredients
            we love.
          </p>
          <Link
            data-reveal-item
            href={routes.story}
            className="link-arrow mt-7 text-xs uppercase tracking-[0.16em] text-gold"
          >
            Read Our Story
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </RevealAnimation>
    </section>
  );
}

