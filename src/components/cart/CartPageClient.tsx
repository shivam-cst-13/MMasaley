"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, Minus, Plus, ShoppingBag, Sparkles, Tag, Trash2, Truck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MediaImage } from "@/components/ui/MediaImage";
import { ProductCard } from "@/components/ui/ProductCard";
import { useShop } from "@/components/providers/ShopProvider";
import { getBestSellers } from "@/data/catalog";
import { routes } from "@/data/site";
import { cn, formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 1499;
const SHIPPING_FEE = 79;

const PROMO_CODES: Record<string, { label: string; type: "percent" | "flat"; value: number; minOrder: number }> = {
  MEWA10: { label: "10% Off Entire Order", type: "percent", value: 10, minOrder: 0 },
  FESTIVE15: { label: "15% Off on ₹1,500+", type: "percent", value: 15, minOrder: 1500 },
  SPICE50: { label: "Flat ₹50 Off", type: "flat", value: 50, minOrder: 300 },
};

export function CartPageClient() {
  const searchParams = useSearchParams();
  const { cart, cartCount, cartSubtotal, cartMrpTotal, cartSavings, updateCartQuantity, removeFromCart, clearCart, notify } = useShop();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(searchParams.get("checkout") === "1");
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");

  const recommended = getBestSellers(4);

  let promoDiscount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const rule = PROMO_CODES[appliedPromo];
    if (cartSubtotal >= rule.minOrder) {
      promoDiscount = rule.type === "percent" ? Math.round((cartSubtotal * rule.value) / 100) : Math.min(rule.value, cartSubtotal);
    }
  }

  const discountedSubtotal = Math.max(0, cartSubtotal - promoDiscount);
  const shippingCost = cart.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = discountedSubtotal + shippingCost;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);

  function applyPromoCode(codeRaw: string) {
    const code = codeRaw.trim().toUpperCase();
    const rule = PROMO_CODES[code];
    if (!rule) { setPromoError("Invalid coupon code. Try MEWA10, FESTIVE15, or SPICE50."); return; }
    if (cartSubtotal < rule.minOrder) { setPromoError(`Add ${formatPrice(rule.minOrder - cartSubtotal)} more to unlock ${code}.`); return; }
    setPromoError(""); setAppliedPromo(code); setPromoInput(code);
    notify(`Coupon ${code} applied!`);
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    const refId = `MM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlacedId(refId);
    clearCart();
    setAppliedPromo(null);
    notify(`Order ${refId} confirmed! Thank you for choosing Mewa Masaley.`);
  }

  return (
    <div className="bg-ivory pb-20">
      <section className="on-dark bg-forest py-12 text-ivory sm:py-16">
        <div className="container-page flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-2 text-gold">Mewa Masaley Apothecary</p>
            <h1 className="display-section text-ivory">Your Shopping Cart</h1>
            <p className="mt-2 text-sm text-ivory/75">
              {cartCount === 0 ? "Your bag is currently waiting for your favourite harvests." : `${cartCount} ${cartCount === 1 ? "item" : "items"} ready for fresh dispatch.`}
            </p>
          </div>
          <Link href={routes.products} className="link-arrow text-gold">
            <ArrowLeft aria-hidden="true" className="size-4" /> Continue Shopping
          </Link>
        </div>
      </section>

      <div className="container-page pt-10">
        {orderPlacedId ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-2xl border border-gold/50 bg-surface p-8 text-center shadow-lg sm:p-12">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage text-forest"><CheckCircle2 aria-hidden="true" className="size-9" /></span>
            <p className="eyebrow mt-5">Order Confirmed</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-deep">Thank you, {customerName || "Valued Patron"}!</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Your Mewa Masaley order <strong className="text-forest-deep">{orderPlacedId}</strong> has been received and queued for fresh batch packing. Confirmation details will be sent shortly.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href={routes.products} className="btn btn-gold">Explore More Reserves <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href={routes.home} className="btn btn-outline-dark">Back to Home</Link>
            </div>
          </motion.div>
        ) : cart.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface px-6 py-16 text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-ivory text-gold-deep"><ShoppingBag aria-hidden="true" className="size-8" /></span>
            <h2 className="mt-5 font-serif text-3xl font-medium text-forest-deep">Your shopping cart is empty</h2>
            <p className="mx-auto mt-2.5 max-w-md text-sm text-muted">Discover our 20 curated Dry Fruits and 20 authentic Indian Masale, freshly packed for everyday kitchens and festive gifting.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href={routes.dryFruits} className="btn btn-gold">Shop Dry Fruits <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href={routes.masale} className="btn btn-maroon">Explore Masale <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <div className="space-y-4">
              <div className="rounded-xl border border-gold/40 bg-surface p-4">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-forest">
                  <span className="flex items-center gap-2">
                    <Truck aria-hidden="true" className="size-4 text-gold-deep" />
                    {remainingForFree === 0 ? <strong>Complimentary Pan-India Shipping Unlocked!</strong> : <span>Add <strong>{formatPrice(remainingForFree)}</strong> more for complimentary shipping</span>}
                  </span>
                  <span className="text-muted">{Math.min(100, Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100))}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-gradient-to-r from-forest to-gold transition-all duration-500" style={{ width: `${Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }} />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line bg-ivory/50 px-5 py-3.5">
                  <h2 className="font-serif text-lg font-semibold text-forest-deep">Selected Items ({cartCount})</h2>
                  <button type="button" onClick={() => { clearCart(); notify("Shopping cart cleared."); }} className="text-xs font-semibold text-terracotta hover:underline">Clear All</button>
                </div>

                <ul className="divide-y divide-line">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li key={item.key} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                        <Link href={`/products/${item.slug}`} className="shrink-0 overflow-hidden rounded-xl border border-line">
                          <MediaImage src={item.image} alt={item.name} sizes="104px" className="size-24 sm:size-26" />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className={cn("text-[0.6rem] font-semibold uppercase tracking-[0.16em]", item.category === "masale" ? "text-maroon" : "text-gold-deep")}>
                                {item.category === "masale" ? "Masale" : "Dry Fruits"} · {item.origin}
                              </span>
                              <h3 className="mt-0.5 font-serif text-lg font-semibold text-forest-deep">
                                <Link href={`/products/${item.slug}`} className="hover:text-gold-deep">{item.name}</Link>
                              </h3>
                              <p className="mt-1 text-xs text-muted">
                                Package Size: <strong className="text-forest-deep">{item.variantLabel}</strong> · Unit Price: {formatPrice(item.price)}
                                {item.originalPrice && item.originalPrice > item.price && <span className="ml-1.5 line-through">{formatPrice(item.originalPrice)}</span>}
                              </p>
                            </div>
                            <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.key)} className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-terracotta/10 hover:text-terracotta">
                              <Trash2 aria-hidden="true" className="size-4" />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-4">
                            <div className="inline-flex items-center rounded-lg border border-line bg-ivory">
                              <button type="button" aria-label="Decrease quantity" onClick={() => updateCartQuantity(item.key, item.qty - 1)} className="grid size-9 place-items-center text-forest hover:bg-forest/10"><Minus aria-hidden="true" className="size-3.5" /></button>
                              <span className="min-w-9 text-center text-sm font-semibold text-forest-deep">{item.qty}</span>
                              <button type="button" aria-label="Increase quantity" onClick={() => updateCartQuantity(item.key, item.qty + 1)} className="grid size-9 place-items-center text-forest hover:bg-forest/10"><Plus aria-hidden="true" className="size-3.5" /></button>
                            </div>
                            <div className="text-right">
                              <p className="text-[0.65rem] uppercase tracking-wider text-muted">Item Total</p>
                              <p className="font-serif text-xl font-semibold text-forest-deep">{formatPrice(item.price * item.qty)}</p>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <h2 className="border-b border-line pb-3.5 font-serif text-xl font-semibold text-forest-deep">Order Summary</h2>
                <div className="mt-4 border-b border-line pb-5">
                  <label htmlFor="promo-code" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    <Tag aria-hidden="true" className="size-3.5 text-gold-deep" /> Have a Promo Code?
                  </label>
                  <div className="mt-2 flex gap-2">
                    <input id="promo-code" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter MEWA10" className="min-w-0 flex-1 rounded-lg border border-line bg-ivory/75 px-3 py-2 text-xs font-medium uppercase tracking-wider text-forest-deep outline-none focus:border-gold" />
                    <button type="button" onClick={() => applyPromoCode(promoInput)} className="btn btn-outline-dark min-h-9 px-4 py-1.5 text-xs">Apply</button>
                  </div>
                  {promoError && <p className="mt-1.5 text-xs text-terracotta">{promoError}</p>}
                  {appliedPromo && (
                    <div className="mt-2 flex items-center justify-between rounded-md bg-sage px-3 py-1.5 text-xs font-semibold text-forest">
                      <span className="flex items-center gap-1.5"><Sparkles aria-hidden="true" className="size-3.5 text-gold-deep" /> {appliedPromo} applied (−{formatPrice(promoDiscount)})</span>
                      <button type="button" aria-label="Remove coupon" onClick={() => { setAppliedPromo(null); setPromoInput(""); }}><X aria-hidden="true" className="size-3.5" /></button>
                    </div>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {Object.entries(PROMO_CODES).map(([code, rule]) => (
                      <button key={code} type="button" onClick={() => applyPromoCode(code)} className="rounded-full border border-line bg-ivory px-2.5 py-0.5 text-[0.65rem] font-semibold text-forest/80 hover:border-gold hover:text-forest-deep">
                        {code} · {rule.label}
                      </button>
                    ))}
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between text-muted"><dt>Total MRP</dt><dd>{formatPrice(cartMrpTotal)}</dd></div>
                  {cartSavings > 0 && <div className="flex justify-between text-forest"><dt>Catalogue Savings</dt><dd className="font-semibold">−{formatPrice(cartSavings)}</dd></div>}
                  <div className="flex justify-between text-forest-deep"><dt className="font-medium">Subtotal</dt><dd className="font-semibold">{formatPrice(cartSubtotal)}</dd></div>
                  {promoDiscount > 0 && <div className="flex justify-between text-forest"><dt>Promo Discount ({appliedPromo})</dt><dd className="font-semibold">−{formatPrice(promoDiscount)}</dd></div>}
                  <div className="flex justify-between text-muted"><dt>Shipping</dt><dd className={shippingCost === 0 ? "font-semibold text-forest" : ""}>{shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}</dd></div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3.5">
                    <dt className="font-serif text-lg font-semibold text-forest-deep">Final Total</dt>
                    <dd className="font-serif text-2xl font-semibold text-forest-deep">{formatPrice(grandTotal)}</dd>
                  </div>
                </dl>

                <button type="button" onClick={() => setCheckoutOpen(true)} className="btn btn-gold mt-6 min-h-12 w-full">
                  Proceed to Checkout <ArrowRight aria-hidden="true" className="size-4" />
                </button>
                <Link href={routes.products} className="btn btn-outline-dark mt-2.5 min-h-11 w-full text-xs">Continue Shopping</Link>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.7rem] text-muted"><LockKeyhole aria-hidden="true" className="size-3.5 text-gold-deep" /> Cart is automatically saved across refreshes.</p>
              </div>
            </aside>
          </div>
        )}

        <section className="mt-16 border-t border-line pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Complete Your Pantry</p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-forest-deep sm:text-3xl">Best-Selling Reserves</h2>
            </div>
            <Link href={routes.products} className="link-arrow text-forest">View All 40 Products <ArrowRight aria-hidden="true" className="size-4 text-gold-deep" /></Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {checkoutOpen && cart.length > 0 && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Express Checkout">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCheckoutOpen(false)} className="fixed inset-0 bg-forest-deep/60 backdrop-blur-xs" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 16 }} data-lenis-prevent className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/40 bg-surface p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div><p className="eyebrow">Express Dispatch</p><h2 className="font-serif text-2xl font-semibold text-forest-deep">Complete Your Order</h2></div>
                <button type="button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)} className="grid size-8 place-items-center rounded-full text-muted hover:bg-forest/8 hover:text-forest"><X aria-hidden="true" className="size-4" /></button>
              </div>
              <form onSubmit={handlePlaceOrder} className="mt-5 space-y-4">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div><label htmlFor="chk-name" className="text-xs font-semibold text-forest">Full Name *</label><input id="chk-name" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your full name" className="mt-1 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" /></div>
                  <div><label htmlFor="chk-phone" className="text-xs font-semibold text-forest">Phone Number *</label><input id="chk-phone" required type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+91 98XXX XXXXX" className="mt-1 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" /></div>
                </div>
                <div><label htmlFor="chk-addr" className="text-xs font-semibold text-forest">Delivery Address *</label><input id="chk-addr" required value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} placeholder="House / Flat, Street, Landmark" className="mt-1 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" /></div>
                <div><label htmlFor="chk-city" className="text-xs font-semibold text-forest">City &amp; PIN Code *</label><input id="chk-city" required value={customerCity} onChange={(e) => setCustomerCity(e.target.value)} placeholder="e.g. Lucknow, 226030" className="mt-1 w-full rounded-lg border border-line bg-ivory/70 px-3.5 py-2.5 text-sm outline-none focus:border-gold" /></div>
                <div>
                  <p className="text-xs font-semibold text-forest">Payment Method</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[{ id: "upi" as const, label: "UPI / QR" }, { id: "card" as const, label: "Card" }, { id: "cod" as const, label: "Cash on Delivery" }].map((pm) => (
                      <button key={pm.id} type="button" onClick={() => setPaymentMethod(pm.id)} className={cn("rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors", paymentMethod === pm.id ? "border-forest bg-forest text-ivory" : "border-line bg-ivory text-forest-deep hover:border-gold")}>
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-ivory px-4 py-3 text-sm">
                  <span className="font-medium text-muted">Amount Payable</span>
                  <span className="font-serif text-xl font-semibold text-forest-deep">{formatPrice(grandTotal)}</span>
                </div>
                <button type="submit" className="btn btn-gold min-h-12 w-full">Confirm Order · {formatPrice(grandTotal)}</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
