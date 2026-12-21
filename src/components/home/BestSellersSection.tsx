import { ProductCard } from "@/components/ui/ProductCard";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBestSellers } from "@/data/catalog";
import { routes } from "@/data/site";

export function BestSellersSection() {
  const bestSellers = getBestSellers(8);
  return (
    <section id="best-sellers" aria-labelledby="best-sellers-heading" className="bg-surface pb-16 pt-4 sm:pb-24">
      <div aria-hidden="true" className="section-divider container-page" />
      <RevealAnimation selector="[data-reveal-item]" stagger={0.08} className="container-page pt-12 sm:pt-16">
        <SectionHeading id="best-sellers-heading" align="left" eyebrow="Apothecary Reserves · Featured & Best-Selling" title="Best Sellers" action={{ label: "Explore all 210 products", href: routes.products }} />
        <div className="mt-8 grid gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </RevealAnimation>
    </section>
  );
}
