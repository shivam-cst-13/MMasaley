import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { WordReveal } from "@/components/ui/WordReveal";

export function NewsletterSection() {
  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="border-t border-line bg-sage py-16 sm:py-24"
    >
      <RevealAnimation
        selector="[data-reveal-item]"
        stagger={0.1}
        className="container-page text-center"
      >
        <p data-reveal-item className="eyebrow mb-3">
          Dispatches from the spice route
        </p>
        <WordReveal
          as="h2"
          id="newsletter-heading"
          className="display-section text-forest-deep"
          stagger={0.07}
        >
          Stay connected to the harvest
        </WordReveal>
        <p data-reveal-item className="body-copy mx-auto mt-4 max-w-md">
          Receive seasonal updates, culinary inspiration, and news about
          upcoming collections.
        </p>
        <div data-reveal-item className="mx-auto mt-8 max-w-lg text-left">
          <NewsletterForm />
        </div>
      </RevealAnimation>
    </section>
  );
}
