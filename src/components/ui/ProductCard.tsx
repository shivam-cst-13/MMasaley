"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "motion/react";
import { MediaImage } from "@/components/ui/MediaImage";
import { useShop } from "@/components/providers/ShopProvider";
import { calculateDiscountPercent, cn, formatPrice } from "@/lib/utils";
import type { Product } from "@/data/catalog";

type ProductCardProps = {
  product: Product;
  theme?: "dry-fruits" | "masale";
};

export function ProductCard({ product, theme }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, notify } = useShop();
  const [selected, setSelected] = useState(0);
  const [addedFlash, setAddedFlash] = useState(false);

  const variant = product.variants[selected] ?? product.variants[0];
  const soldOut = product.status === "sold-out";
  const wished = isWishlisted(product.id);
  const discount = calculateDiscountPercent(variant.price, variant.originalPrice);
  const isMasale = (theme ?? product.category) === "masale";

  const priceLabel = soldOut
    ? (product.soldOutLabel ?? "Currently unavailable")
    : selected === 0
      ? product.priceLabel
      : "Selected pack";

  function handleAddToCart() {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      origin: product.origin,
      image: product.image.src,
      variantId: variant.id,
      variantLabel: variant.label,
      price: variant.price,
      originalPrice: variant.originalPrice,
      qty: 1,
    });
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1600);
  }

  return (
    <article
      data-reveal-item
      className={cn(
        "group flex h-full flex-col rounded-xl border p-3.5 sm:p-4",
        "transition-[border-color,box-shadow,transform] duration-300",
        "hover:-translate-y-1 hover:shadow-[0_12px_32px_rgb(15,43,26,0.1)]",
        isMasale ? "bg-[#fdf8f3] hover:border-maroon/45" : "bg-[#fbf7ee] hover:border-gold/85",
        soldOut ? "border-line/70" : "border-line",
      )}
    >
      <div className="relative overflow-hidden rounded-lg">
        <Link href={`/products/${product.slug}`} aria-label={`View details for ${product.name}`} className="block">
          <MediaImage
            src={product.image.src}
            alt={product.image.alt}
            sizes="(min-width: 1280px) 280px, (min-width: 640px) 45vw, 90vw"
            loading={product.id === "mamra-almonds" || product.id === "mogra-saffron" ? "eager" : "lazy"}
            className={cn("aspect-[4/3.5] w-full", soldOut && "opacity-65 saturate-50")}
            imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.07] object-cover"
          />
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          <span
            className={cn(
              "rounded-sm px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.15em] shadow-xs",
              soldOut ? "bg-white/90 text-muted" : isMasale ? "bg-maroon text-ivory" : "bg-[#f3dcaa] text-forest-deep",
            )}
          >
            {product.badge}
          </span>
          {!soldOut && discount > 0 && (
            <span className="rounded-sm bg-forest-deep/90 px-2 py-0.5 text-[0.5625rem] font-semibold tracking-wider text-gold">
              {discount}% OFF
            </span>
          )}
        </div>

        {!soldOut && (
          <button
            type="button"
            aria-pressed={wished}
            aria-label={`${wished ? "Remove" : "Add"} ${product.name} ${wished ? "from" : "to"} wishlist`}
            onClick={() => toggleWishlist(product.id, product.name)}
            className={cn(
              "absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full shadow-sm transition-all duration-200 hover:scale-110 active:scale-95",
              wished ? "bg-terracotta/15 text-terracotta backdrop-blur-xs" : "bg-white/92 text-forest hover:bg-white",
            )}
          >
            <Heart aria-hidden="true" className={cn("size-4 transition-all duration-300", wished ? "fill-terracotta scale-110" : "scale-100")} />
          </button>
        )}

        <div className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-forest-deep shadow-xs backdrop-blur-xs">
          <Star aria-hidden="true" className="size-3 fill-gold text-gold" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="font-normal text-muted">({product.reviewCount})</span>
        </div>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">{product.origin}</p>
          {product.isOrganic && (
            <span className="shrink-0 rounded-full bg-sage px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-wider text-forest">
              Organic
            </span>
          )}
        </div>

        <h3
          className={cn(
            "mt-1.5 min-h-[2.75rem] font-serif text-[1.0625rem] font-semibold leading-snug transition-colors sm:text-[1.125rem]",
            soldOut ? "text-forest/55" : isMasale ? "text-espresso group-hover:text-maroon" : "text-forest-deep group-hover:text-forest",
          )}
        >
          <Link href={`/products/${product.slug}`} className="line-clamp-2">{product.name}</Link>
        </h3>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{product.shortDescription}</p>

        <div role="group" aria-label={`Choose a size for ${product.name}`} className="mt-3 flex flex-wrap gap-1.5">
          {product.variants.map((option, index) => (
            <button
              key={option.id}
              type="button"
              disabled={soldOut}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={cn(
                "min-h-7 rounded-sm border px-2.5 text-[0.7rem] font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
                index === selected
                  ? isMasale
                    ? "border-maroon/60 bg-maroon/10 text-maroon shadow-2xs"
                    : "border-gold bg-[#f3dcaa]/85 text-forest-deep shadow-2xs"
                  : "border-line bg-white/80 text-forest/75 hover:border-gold/60 hover:bg-[#fdf5e0]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-2.5 border-t border-line/70 pt-3.5">
          <div>
            <p className="text-[0.65rem] leading-tight text-muted">{priceLabel}</p>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <p className={cn("font-serif text-xl font-semibold", soldOut ? "text-forest/45" : "text-forest-deep")}>
                {formatPrice(variant.price)}
              </p>
              {variant.originalPrice && variant.originalPrice > variant.price && !soldOut && (
                <span className="text-xs text-muted line-through">{formatPrice(variant.originalPrice)}</span>
              )}
            </div>
          </div>

          {soldOut ? (
            <button
              type="button"
              onClick={() => notify(`We'll alert you as soon as the next ${product.name} harvest arrives.`)}
              className="btn btn-outline-dark min-h-9 px-3 py-1.5 text-[0.7rem]"
            >
              Notify me
            </button>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleAddToCart}
              className={cn(
                "btn min-h-9 gap-1.5 px-3.5 py-1.5 text-[0.72rem]",
                addedFlash
                  ? "border-forest bg-forest text-ivory"
                  : isMasale
                    ? "border-maroon/55 text-maroon hover:border-maroon hover:bg-maroon hover:text-ivory"
                    : "btn-outline-dark",
              )}
            >
              {addedFlash ? <Check aria-hidden="true" className="size-3.5 text-gold" /> : <ShoppingBag aria-hidden="true" className="size-3.5" />}
              {addedFlash ? "Added" : "Add"}
            </motion.button>
          )}
        </div>
      </div>
    </article>
  );
}
