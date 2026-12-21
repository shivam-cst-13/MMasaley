import { ShieldCheck } from "lucide-react";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";

/**
 * Brand-values panel. Intentionally contains no customer reviews, ratings or
 * statistics — swap in genuine testimonials once they are supplied.
 */
export function TestimonialSection() {
  return (
    <section
      aria-labelledby="authenticity-heading"
      className="section-y bg-[#fdf9ee]"
    >
      <RevealAnimation y={24} className="container-page">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gold/50 bg-surface/60 px-6 py-12 text-center shadow-sm sm:px-14 sm:py-16">
          {/* Corner accents */}
          <span aria-hidden="true" className="absolute left-3 top-3 size-4 border-l border-t border-gold/50" />
          <span aria-hidden="true" className="absolute right-3 top-3 size-4 border-r border-t border-gold/50" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 size-4 border-b border-l border-gold/50" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 size-4 border-b border-r border-gold/50" />

          <ShieldCheck
            aria-hidden="true"
            className="mx-auto size-8 text-gold-deep"
            strokeWidth={1.4}
          />
          <WordReveal
            as="h2"
            id="authenticity-heading"
            className="display-section mx-auto mt-5 max-w-lg text-forest-deep"
            stagger={0.07}
          >
            Authenticity begins with thoughtful selection.
          </WordReveal>
          <p className="body-copy mx-auto mt-4 max-w-md">
            We choose each ingredient for its provenance, character and quality,
            and tell its story honestly. Genuine customer words will appear here
            once they are shared with us.
          </p>
          <div className="mt-7 flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
            <p className="eyebrow">Our selection philosophy · Dhanvi Enterprises</p>
            <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
          </div>
        </div>
      </RevealAnimation>
    </section>
  );
}
