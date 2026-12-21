"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import {
  cartActions,
  ensureStoreHydrated,
  getServerStoreSnapshot,
  getStoreSnapshot,
  subscribeStore,
  type CartItemInput,
  type CartLine,
} from "@/lib/cartStore";
import { formatPrice } from "@/lib/utils";
import { routes } from "@/data/site";

export type { CartItemInput, CartLine };

const FREE_SHIPPING_THRESHOLD = 1499;

type ShopContextValue = {
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  cartSavings: number;
  wishlist: string[];
  isDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addToCart: (item: CartItemInput, options?: { openDrawer?: boolean }) => void;
  updateCartQuantity: (key: string, nextQty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, name: string) => void;
  isWishlisted: (productId: string) => boolean;
  notify: (message: string) => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeStore,
    getStoreSnapshot,
    getServerStoreSnapshot,
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    ensureStoreHydrated();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isDrawerOpen]);

  function notify(message: string) {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3200);
  }

  function addToCart(item: CartItemInput, options?: { openDrawer?: boolean }) {
    cartActions.add(item);
    const qtyText = item.qty && item.qty > 1 ? ` × ${item.qty}` : "";
    notify(`${item.name} (${item.variantLabel}${qtyText}) added to cart.`);
    if (options?.openDrawer) setIsDrawerOpen(true);
  }

  function updateCartQuantity(key: string, nextQty: number) {
    cartActions.updateQuantity(key, nextQty);
  }

  function removeFromCart(key: string) {
    cartActions.remove(key);
  }

  function clearCart() {
    cartActions.clearCart();
  }

  function toggleWishlist(productId: string, name: string) {
    const added = cartActions.toggleWishlist(productId);
    notify(added ? `${name} saved to wishlist.` : `${name} removed from wishlist.`);
  }

  const totals = useMemo(() => {
    const cartCount = snapshot.cart.reduce((sum, line) => sum + line.qty, 0);
    const cartSubtotal = snapshot.cart.reduce((sum, line) => sum + line.price * line.qty, 0);
    const cartMrpTotal = snapshot.cart.reduce(
      (sum, line) => sum + (line.originalPrice ?? line.price) * line.qty,
      0,
    );
    const cartSavings = Math.max(0, cartMrpTotal - cartSubtotal);
    return { cartCount, cartSubtotal, cartMrpTotal, cartSavings };
  }, [snapshot.cart]);

  const value: ShopContextValue = {
    cart: snapshot.cart,
    ...totals,
    wishlist: snapshot.wishlist,
    isDrawerOpen,
    openCartDrawer: () => setIsDrawerOpen(true),
    closeCartDrawer: () => setIsDrawerOpen(false),
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted: (productId) => snapshot.wishlist.includes(productId),
    notify,
  };

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.cartSubtotal);
  const shippingProgress = Math.min(100, (totals.cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <ShopContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {isDrawerOpen ? (
          <div className="fixed inset-0 z-[65]" role="dialog" aria-modal="true" aria-label="Shopping bag">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-forest-deep/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              data-lenis-prevent
              className="fixed inset-y-0 right-0 flex w-[min(27rem,100vw)] flex-col border-l border-line bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line bg-ivory/70 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-full bg-forest text-gold">
                    <ShoppingBag aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-forest-deep">
                      Your Apothecary Bag
                    </h2>
                    <p className="text-xs text-muted">
                      {totals.cartCount} {totals.cartCount === 1 ? "item" : "items"} selected
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close bag"
                  onClick={() => setIsDrawerOpen(false)}
                  className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-forest/8 hover:text-forest"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div className="border-b border-line bg-sage/45 px-6 py-3">
                <p className="flex items-center gap-1.5 text-xs font-medium text-forest">
                  <Sparkles aria-hidden="true" className="size-3.5 text-gold-deep" />
                  {remainingForFreeShipping === 0 ? (
                    <span>You have unlocked complimentary shipping across India!</span>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(remainingForFreeShipping)}</strong> more for free shipping
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-forest to-gold"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {snapshot.cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                    <div className="grid size-16 place-items-center rounded-full bg-ivory text-gold-deep">
                      <ShoppingBag aria-hidden="true" className="size-7" />
                    </div>
                    <p className="mt-4 font-serif text-xl font-semibold text-forest-deep">
                      Your bag is currently empty
                    </p>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                      Explore 40 curated single-origin dry fruits, heirloom masale, and royal gift boxes.
                    </p>
                    <Link
                      href={routes.products}
                      onClick={() => setIsDrawerOpen(false)}
                      className="btn btn-gold mt-6"
                    >
                      Explore Products
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-line">
                    <AnimatePresence initial={false}>
                      {snapshot.cart.map((line) => (
                        <motion.li
                          key={line.key}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.22 }}
                          className="flex gap-3.5 py-4"
                        >
                          <Link
                            href={`/products/${line.slug}`}
                            onClick={() => setIsDrawerOpen(false)}
                            className="shrink-0 overflow-hidden rounded-lg border border-line"
                          >
                            <MediaImage src={line.image} alt={line.name} sizes="72px" className="size-[4.5rem]" />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${line.slug}`}
                                onClick={() => setIsDrawerOpen(false)}
                                className="line-clamp-2 font-serif text-[0.95rem] font-semibold leading-snug text-forest-deep hover:text-gold-deep"
                              >
                                {line.name}
                              </Link>
                              <button
                                type="button"
                                aria-label={`Remove ${line.name}`}
                                onClick={() => removeFromCart(line.key)}
                                className="grid size-6 shrink-0 place-items-center rounded-full text-muted/70 transition-colors hover:bg-terracotta/10 hover:text-terracotta"
                              >
                                <Trash2 aria-hidden="true" className="size-3.5" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-muted">
                              Pack: {line.variantLabel} · {formatPrice(line.price)} each
                            </p>
                            <div className="mt-2.5 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-md border border-line bg-ivory/70">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${line.name}`}
                                  onClick={() => updateCartQuantity(line.key, line.qty - 1)}
                                  className="grid size-7 place-items-center text-forest transition-colors hover:bg-forest/10"
                                >
                                  <Minus aria-hidden="true" className="size-3" />
                                </button>
                                <span className="min-w-7 text-center text-xs font-semibold text-forest-deep">
                                  {line.qty}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${line.name}`}
                                  onClick={() => updateCartQuantity(line.key, line.qty + 1)}
                                  className="grid size-7 place-items-center text-forest transition-colors hover:bg-forest/10"
                                >
                                  <Plus aria-hidden="true" className="size-3" />
                                </button>
                              </div>
                              <span className="font-serif text-base font-semibold text-forest-deep">
                                {formatPrice(line.price * line.qty)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {snapshot.cart.length > 0 && (
                <div className="border-t border-line bg-ivory/80 px-6 py-5">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center justify-between text-muted">
                      <span>Subtotal</span>
                      <span className="font-medium text-forest-deep">{formatPrice(totals.cartSubtotal)}</span>
                    </div>
                    {totals.cartSavings > 0 && (
                      <div className="flex items-center justify-between text-xs text-forest">
                        <span>Total Savings</span>
                        <span className="font-semibold">−{formatPrice(totals.cartSavings)}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <Link
                      href={routes.cart}
                      onClick={() => setIsDrawerOpen(false)}
                      className="btn btn-outline-dark min-h-11 px-4 text-xs"
                    >
                      View Cart
                    </Link>
                    <Link
                      href={`${routes.cart}?checkout=1`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="btn btn-gold min-h-11 px-4 text-xs"
                    >
                      Checkout
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4"
      >
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-lg border border-gold/45 bg-forest-deep px-5 py-3 text-[0.8125rem] font-medium text-ivory shadow-xl shadow-black/25"
            >
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-gold" />
              <span>{toast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ShopContext.Provider>
  );
}
