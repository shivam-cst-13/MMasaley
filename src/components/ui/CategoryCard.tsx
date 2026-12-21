import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Category } from "@/data/categories";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={category.href}
      data-reveal-item
      className="group relative block overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition-[box-shadow,border-color,transform] duration-500 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[0_12px_30px_rgb(15,43,26,0.12)]"
    >
      <MediaImage
        src={category.image.src}
        alt={category.image.alt}
        sizes="(min-width: 1024px) 300px, 50vw"
        loading={category.id === "whole-spices" || category.id === "gift-hampers" ? "eager" : "lazy"}
        className="aspect-video w-full"
        imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-deep/88 via-forest-deep/25 to-transparent transition-opacity duration-500 group-hover:from-forest-deep/92" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-lg border border-gold/0 transition-colors duration-500 group-hover:border-gold/30" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-5">
        <div>
          <span className="mb-1 block text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-gold">{category.countLabel}</span>
          <h3 className="font-serif text-[1.0625rem] font-medium leading-tight text-ivory sm:text-[1.25rem]">{category.name}</h3>
        </div>
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/30 bg-forest-deep/40 text-gold backdrop-blur-xs transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep">
          <ArrowRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </Link>
  );
}
