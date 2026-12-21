import { CategoryCard } from "@/components/ui/CategoryCard";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";

export function CategorySection() {
  return (
    <section id="shop" aria-labelledby="shop-heading" className="section-y">
      <RevealAnimation selector="[data-reveal-item]" className="container-page">
        <SectionHeading
          id="shop-heading"
          eyebrow="Shop by category"
          title="Everything for a well-stocked kitchen"
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </RevealAnimation>
    </section>
  );
}
