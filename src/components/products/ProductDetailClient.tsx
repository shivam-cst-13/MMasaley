"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, Check, CheckCircle2, ChevronRight, Heart, Minus, PackageCheck, Plus, ShieldCheck, ShoppingBag, Sparkles, Star, Truck, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MediaImage } from "@/components/ui/MediaImage";
import { ProductCard } from "@/components/ui/ProductCard";
import { RevealAnimation } from "@/components/ui/RevealAnimation";
import { useShop } from "@/components/providers/ShopProvider";
import type { Product, ProductReview } from "@/data/catalog";
import { calculateDiscountPercent, cn, formatPrice } from "@/lib/utils";
import { routes } from "@/data/site";

type ProductDetailClientProps = { product: Product; relatedProducts: Product[] };

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, notify } = useShop();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFlash, setAddedFlash] = useState(false);

  const [reviews, setReviews] = useState<ProductReview[]>(product.reviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewCity, setReviewCity] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImage = gallery[selectedImageIdx] ?? gallery[0];
  const soldOut = product.status === "sold-out";
  const wished = isWishlisted(product.id);
  const isMasale = product.category === "masale";

  const discount = calculateDiscountPercent(variant.price, variant.originalPrice);
  const totalPrice = variant.price * quantity;
  const totalSavings = variant.originalPrice ? Math.max(0, (variant.originalPrice - variant.price) * quantity) : 0;

  const buildCartInput = () => ({
    productId: product.id, slug: product.slug, name: product.name, category: product.category,
    origin: product.origin, image: product.image.src, variantId: variant.id, variantLabel: variant.label,
    price: variant.price, originalPrice: variant.originalPrice, qty: quantity,
  });

  function handleAddToCart() {
    addToCart(buildCartInput(), { openDrawer: true });
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
  }

  function handleBuyNow() {
    addToCart(buildCartInput(), { openDrawer: false });
    router.push(routes.cart);
  }

  function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `user-rev-${Date.now()}`, author: reviewAuthor.trim(), city: reviewCity.trim() || "India",
      rating: reviewRating, date: "December 2026", title: reviewTitle.trim() || "Wonderful quality",
      comment: reviewComment.trim(), verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    setReviewAuthor(""); setReviewCity(""); setReviewTitle(""); setReviewComment(""); setReviewRating(5);
    setShowReviewForm(false);
    notify("Thank you! Your review has been published.");
  }

  const averageRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : product.rating.toFixed(1);

  return (
    <div className={cn("pb-20", isMasale ? "bg-[#faf3ec]" : "bg-ivory")}>
      <div className="border-b border-line bg-surface/80">
        <nav aria-label="Breadcrumb" className="container-page flex flex-wrap items-center gap-1.5 py-3.5 text-xs text-muted">
          <Link href={routes.home} className="hover:text-forest-deep">Home</Link>
          <ChevronRight aria-hidden="true" className="size-3.5" />
          <Link href={routes.products} className="hover:text-forest-deep">Products</Link>
          <ChevronRight aria-hidden="true" className="size-3.5" />
          <Link href={`/?category=${product.category}`} className="hover:text-forest-deep">{isMasale ? "Masale" : "Dry Fruits"}</Link>
          <ChevronRight aria-hidden="true" className="size-3.5" />
          <span className="truncate font-medium text-forest-deep">{product.name}</span>
        </nav>
      </div>

      <section className="container-page pt-8 sm:pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="space-y-4">
            <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-md shadow-forest/8">
              <AnimatePresence mode="wait">
                <motion.div key={activeImage.src + selectedImageIdx} initial={{ opacity: 0.2, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0.2 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                  <MediaImage src={activeImage.src} alt={activeImage.alt} preload sizes="(min-width: 1024px) 620px, 95vw" className="aspect-[4/3.6] w-full" imageClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]" />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2">
                <span className={cn("rounded-sm px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] shadow-sm", isMasale ? "bg-maroon text-ivory" : "bg-[#f3dcaa] text-forest-deep")}>
                  {product.badge}
                </span>
                {discount > 0 && !soldOut && <span className="rounded-sm bg-forest-deep px-2.5 py-1 text-[0.65rem] font-semibold tracking-wider text-gold shadow-sm">SAVE {discount}%</span>}
              </div>

              <button
                type="button" aria-pressed={wished} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                onClick={() => toggleWishlist(product.id, product.name)}
                className={cn("absolute right-4 top-4 grid size-11 place-items-center rounded-full shadow-md transition-all hover:scale-105", wished ? "bg-terracotta text-ivory" : "bg-surface/95 text-forest hover:bg-surface")}
              >
                <Heart aria-hidden="true" className={cn("size-5", wished && "fill-current")} />
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`} type="button" onClick={() => setSelectedImageIdx(idx)} aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={cn("overflow-hidden rounded-xl border-2 transition-all duration-200", selectedImageIdx === idx ? (isMasale ? "border-maroon shadow-md" : "border-gold shadow-md") : "border-line opacity-75 hover:opacity-100")}
                  >
                    <MediaImage src={img.src} alt={img.alt} sizes="140px" className="aspect-[4/3] w-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">{product.origin}</span>
              <span className="size-1 rounded-full bg-gold" />
              <span className="text-xs font-medium text-muted">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl font-medium leading-tight text-forest-deep sm:text-4xl lg:text-[2.65rem]">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-line pb-5">
              <a href="#reviews" className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-semibold text-forest-deep hover:border-gold">
                <Star aria-hidden="true" className="size-3.5 fill-gold text-gold" />
                <span>{averageRating}</span>
                <span className="font-normal text-muted">({product.reviewCount + (reviews.length - product.reviews.length)} reviews)</span>
              </a>
              <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", soldOut ? "bg-terracotta/12 text-terracotta" : "bg-sage text-forest")}>
                <span className={cn("size-2 rounded-full", soldOut ? "bg-terracotta" : "bg-forest")} />
                {soldOut ? "Currently Sold Out" : "In Stock · Ships in 24 Hours"}
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">{formatPrice(totalPrice)}</span>
                {variant.originalPrice && variant.originalPrice > variant.price && (
                  <span className="text-base text-muted line-through">{formatPrice(variant.originalPrice * quantity)}</span>
                )}
                {discount > 0 && <span className="rounded-sm bg-sage px-2.5 py-0.5 text-xs font-bold text-forest">{discount}% OFF</span>}
              </div>
              <p className="mt-1.5 text-xs text-muted">
                Inclusive of all taxes · Pack of <strong className="text-forest-deep">{variant.label}</strong>
                {totalSavings > 0 && <span className="ml-2 font-semibold text-forest">(You save {formatPrice(totalSavings)})</span>}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-forest">Select Package Size</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {product.variants.map((v, idx) => {
                    const active = idx === selectedVariantIdx;
                    return (
                      <button
                        key={v.id} type="button" disabled={soldOut} onClick={() => setSelectedVariantIdx(idx)}
                        className={cn(
                          "flex flex-col items-center rounded-lg border px-3 py-2.5 text-center transition-all duration-200",
                          active ? (isMasale ? "border-maroon bg-maroon/8 text-maroon ring-1 ring-maroon/30" : "border-forest bg-forest text-ivory shadow-sm") : "border-line bg-ivory/70 text-forest-deep hover:border-gold",
                        )}
                      >
                        <span className="text-xs font-bold">{v.label}</span>
                        <span className={cn("mt-0.5 font-serif text-sm font-semibold", active ? (isMasale ? "text-maroon" : "text-gold") : "text-muted")}>{formatPrice(v.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex h-12 items-center justify-between rounded-sm border border-line bg-ivory px-2 sm:w-36">
                  <button type="button" disabled={soldOut || quantity <= 1} aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="grid size-8 place-items-center rounded-sm text-forest transition-colors hover:bg-forest/10 disabled:opacity-40">
                    <Minus aria-hidden="true" className="size-4" />
                  </button>
                  <span className="font-serif text-lg font-semibold text-forest-deep">{quantity}</span>
                  <button type="button" disabled={soldOut || quantity >= 20} aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(20, q + 1))} className="grid size-8 place-items-center rounded-sm text-forest transition-colors hover:bg-forest/10 disabled:opacity-40">
                    <Plus aria-hidden="true" className="size-4" />
                  </button>
                </div>

                {soldOut ? (
                  <button type="button" onClick={() => notify(`Restock alert registered for ${product.name}.`)} className="btn btn-outline-dark h-12 flex-1">
                    Notify When Fresh Harvest Arrives
                  </button>
                ) : (
                  <>
                    <motion.button type="button" whileTap={{ scale: 0.97 }} onClick={handleAddToCart} className={cn("btn h-12 flex-1 gap-2", addedFlash ? "border-forest bg-forest text-ivory" : isMasale ? "btn-maroon" : "btn-forest")}>
                      {addedFlash ? <Check aria-hidden="true" className="size-4 text-gold" /> : <ShoppingBag aria-hidden="true" className="size-4" />}
                      {addedFlash ? "Added to Cart" : "Add to Cart"}
                    </motion.button>
                    <motion.button type="button" whileTap={{ scale: 0.97 }} onClick={handleBuyNow} className="btn btn-gold h-12 flex-1 gap-2">
                      <Zap aria-hidden="true" className="size-4" /> Buy Now
                    </motion.button>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-base font-medium leading-relaxed text-forest-deep">{product.shortDescription}</p>
              <p className="body-copy text-sm">{product.description}</p>
            </div>

            <div className="mt-6 rounded-xl border border-line bg-surface/80 p-5">
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest-deep">
                <Sparkles aria-hidden="true" className="size-4 text-gold-deep" /> Product Highlights
              </h2>
              <ul className="mt-3 space-y-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-forest/85">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[{ icon: Truck, label: "Free Ship ₹1,499+" }, { icon: ShieldCheck, label: "Lab Tested Pure" }, { icon: PackageCheck, label: "Freshness Sealed" }].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <Icon aria-hidden="true" className="size-4 text-gold-deep" />
                  <span className="mt-1.5 text-[0.6875rem] font-semibold text-forest-deep">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page mt-14 sm:mt-20">
        <RevealAnimation className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
          <div className="flex items-center gap-2.5 border-b border-line pb-4">
            <Award aria-hidden="true" className="size-5 text-gold-deep" />
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Product Specifications &amp; Provenance</h2>
          </div>
          <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {[
              { label: "Origin / Terroir", value: product.specs.origin },
              { label: "Selection Grade", value: product.specs.grade },
              { label: "Selected Net Weight", value: variant.label },
              { label: "Shelf Life", value: product.specs.shelfLife },
              { label: "Packaging", value: product.specs.packaging },
              { label: "Storage Advice", value: product.specs.storage },
              { label: "Dietary Profile", value: product.specs.dietType },
              { label: "Quality Assurance", value: product.specs.fssai },
            ].map((row) => (
              <div key={row.label} className="flex flex-col justify-between gap-1 border-b border-line/60 pb-3 sm:flex-row sm:items-baseline">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{row.label}</dt>
                <dd className="text-sm font-medium text-forest-deep sm:text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </RevealAnimation>
      </section>

      <section id="reviews" className="container-page mt-14 sm:mt-20">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Verified Buyer Impressions</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-forest-deep sm:text-3xl">Customer Reviews ({reviews.length})</h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-3xl font-semibold text-forest-deep">{averageRating}</span>
                <div className="flex text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} aria-hidden="true" className="size-4 fill-gold text-gold" />)}</div>
              </div>
              <button type="button" onClick={() => setShowReviewForm((v) => !v)} className="btn btn-outline-dark min-h-10 px-4 py-2 text-xs">
                {showReviewForm ? "Cancel" : "Write a Review"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showReviewForm && (
              <motion.form initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} onSubmit={handleReviewSubmit} className="overflow-hidden border-b border-line">
                <div className="grid gap-4 py-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rev-name" className="text-xs font-semibold text-forest">Your Name *</label>
                    <input id="rev-name" required value={reviewAuthor} onChange={(e) => setReviewAuthor(e.target.value)} placeholder="e.g. Aditi Verma" className="mt-1.5 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label htmlFor="rev-city" className="text-xs font-semibold text-forest">City</label>
                    <input id="rev-city" value={reviewCity} onChange={(e) => setReviewCity(e.target.value)} placeholder="e.g. Lucknow" className="mt-1.5 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label htmlFor="rev-title" className="text-xs font-semibold text-forest">Review Headline</label>
                    <input id="rev-title" value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} placeholder="Fresh aroma and rich flavour" className="mt-1.5 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-forest">Rating</span>
                    <div className="mt-2 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setReviewRating(star)} aria-label={`Rate ${star} stars`} className="p-1">
                          <Star className={cn("size-5", star <= reviewRating ? "fill-gold text-gold" : "text-line")} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="rev-comment" className="text-xs font-semibold text-forest">Your Review *</label>
                    <textarea id="rev-comment" required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your thoughts on freshness, taste, and packaging…" className="mt-1.5 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" />
                  </div>
                  <div className="sm:col-span-2"><button type="submit" className="btn btn-gold text-xs">Submit Review</button></div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reviews.map((rev) => (
              <article key={rev.id} className="rounded-xl border border-line/80 bg-ivory/60 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} aria-hidden="true" className={cn("size-3.5", i < rev.rating ? "fill-gold text-gold" : "text-line")} />)}</div>
                  <span className="text-xs text-muted">{rev.date}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-lg font-semibold text-forest-deep">{rev.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{rev.comment}</p>
                <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-xs">
                  <span className="font-semibold text-forest-deep">{rev.author} · <span className="font-normal text-muted">{rev.city}</span></span>
                  {rev.verified && <span className="inline-flex items-center gap-1 font-medium text-forest"><CheckCircle2 aria-hidden="true" className="size-3.5 text-gold-deep" /> Verified Buyer</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="container-page mt-16 sm:mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">You May Also Appreciate</p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-forest-deep">Related {isMasale ? "Masale" : "Dry Fruits"}</h2>
            </div>
            <Link href={`/?category=${product.category}`} className="link-arrow text-forest">
              View All {isMasale ? "Masale" : "Dry Fruits"} <ChevronRight aria-hidden="true" className="size-4 text-gold-deep" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => <ProductCard key={item.id} product={item} theme={product.category} />)}
          </div>
        </section>
      )}
    </div>
  );
}
