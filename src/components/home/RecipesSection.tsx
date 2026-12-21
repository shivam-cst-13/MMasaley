import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { recipes } from "@/data/recipes";
import { routes } from "@/data/site";

export function RecipesSection() {
  return (
    <section
      id="recipes"
      aria-labelledby="recipes-heading"
      className="section-y bg-ivory pt-0 sm:pt-0"
    >
      <RevealAnimation selector="[data-reveal-item]" className="container-page">
        <SectionHeading
          id="recipes-heading"
          align="left"
          eyebrow="The Culinary Ledger"
          title="From our kitchen to yours"
          action={{ label: "Explore all recipes", href: routes.recipes }}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {recipes.map((recipe) => (
            <article
              key={recipe.id}
              data-reveal-item
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative overflow-hidden">
                <MediaImage
                  src={recipe.image.src}
                  alt={recipe.image.alt}
                  sizes="(min-width: 768px) 380px, 92vw"
                  className="aspect-[16/10] w-full"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/30 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-surface/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-forest shadow-sm backdrop-blur-xs">
                  <Clock aria-hidden="true" className="size-3 text-gold-deep" />
                  {recipe.prepTime}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  {recipe.category}
                </p>
                <h3 className="mt-2 font-serif text-[1.25rem] font-semibold leading-snug text-forest-deep transition-colors duration-300 group-hover:text-forest">
                  {recipe.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[0.8125rem] leading-relaxed text-muted">
                  {recipe.excerpt}
                </p>
                <Link
                  href={recipe.href}
                  className="link-arrow mt-auto pt-5 text-forest"
                  aria-label={`Read recipe: ${recipe.title}`}
                >
                  Read recipe
                  <ArrowRight aria-hidden="true" className="size-3.5 text-gold-deep" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </RevealAnimation>
    </section>
  );
}
