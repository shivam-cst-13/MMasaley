"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Mic,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MegaMenuDrawer } from "@/components/layout/MegaMenuDrawer";
import { MediaImage } from "@/components/ui/MediaImage";
import { useShop } from "@/components/providers/ShopProvider";
import { allProducts, getStartingPrice, searchCatalog } from "@/data/catalog";
import { images } from "@/data/images";
import { routes } from "@/data/site";
import { cn, formatPrice } from "@/lib/utils";

const PINCODE_KEY = "mewa_masaley_pincode_v1";
const PINCODE_CHANGE_EVENT = "mewa-pincode-change";

function subscribeToPincode(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(PINCODE_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(PINCODE_CHANGE_EVENT, onStoreChange);
  };
}

function getPincodeSnapshot() {
  try {
    const stored = window.localStorage.getItem(PINCODE_KEY);
    return stored && /^\d{6}$/.test(stored) ? stored : "";
  } catch {
    return "";
  }
}

function getServerPincodeSnapshot() {
  return "";
}

type PopoverType = "pincode" | "account" | "wishlist" | null;

function NavbarInner() {
  const { cartCount, wishlist, openCartDrawer, toggleWishlist, notify } = useShop();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [megaOpen, setMegaOpen] = useState(false);
  const [popover, setPopover] = useState<PopoverType>(null);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Pincode state
  const savedPincode = useSyncExternalStore(
    subscribeToPincode,
    getPincodeSnapshot,
    getServerPincodeSnapshot,
  );
  const [pincodeInput, setPincodeInput] = useState("");
  const [pincodeError, setPincodeError] = useState("");

  const headerRef = useRef<HTMLElement>(null);

  const activeCategoryParam = searchParams.get("category");
  const activeFilterParam = searchParams.get("filter");
  const isStorefront = pathname === "/" || pathname === "/products" || pathname === "/shop";

  const activeNavTab = !isStorefront
    ? null
    : activeFilterParam === "premium-collections"
      ? "gifting"
      : activeCategoryParam === "masale"
        ? "masale"
        : "dry-fruits";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!popover && !searchFocused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopover(null);
        setSearchFocused(false);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setPopover(null);
        setSearchFocused(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [popover, searchFocused]);

  const liveMatches = useMemo(() => {
    if (!query.trim()) return [];
    return searchCatalog(query);
  }, [query]);

  const wishlistedProducts = useMemo(
    () => allProducts.filter((p) => wishlist.includes(p.id)),
    [wishlist],
  );

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchFocused(false);
    setMobileSearchOpen(false);
    router.push(`${routes.search}?q=${encodeURIComponent(trimmed)}`);
  }

  function handleVoiceSearch() {
    type SpeechRec = {
      lang: string;
      start: () => void;
      onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: () => void;
    };
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRec;
      webkitSpeechRecognition?: new () => SpeechRec;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      notify("Try typing in search — e.g. Mamra Almonds, Saffron, or Garam Masala.");
      return;
    }
    const recognition = new Rec();
    recognition.lang = "en-IN";
    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript;
      if (spoken) {
        setQuery(spoken);
        setSearchFocused(true);
      }
    };
    recognition.onerror = () => {
      notify("Could not capture voice. Please type your search.");
    };
    recognition.start();
    notify("Listening for your product search…");
  }

  function handlePincodeSave(e: React.FormEvent) {
    e.preventDefault();
    const clean = pincodeInput.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    setPincodeError("");
    try {
      window.localStorage.setItem(PINCODE_KEY, clean);
      window.dispatchEvent(new Event(PINCODE_CHANGE_EVENT));
    } catch {}
    setPopover(null);
    notify(`Delivery set to PIN ${clean} · Express 2–3 day pan-India dispatch.`);
  }

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 border-b bg-surface/98 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-line shadow-md shadow-forest/8" : "border-line/90",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[92rem] items-center justify-between gap-2 px-3 sm:h-[4.5rem] sm:gap-4 sm:px-5 lg:px-8">
          {/* ── LEFT: Hamburger Menu + Souled-Store Style Category Tabs ── */}
          <div className="flex items-center gap-2 sm:gap-5 lg:gap-6">
            <button
              type="button"
              aria-label="Open category & product menu"
              onClick={() => {
                setPopover(null);
                setMegaOpen(true);
              }}
              className="grid size-10 place-items-center rounded-lg text-forest-deep transition-colors hover:bg-ivory active:scale-95"
            >
              <Menu aria-hidden="true" className="size-6 stroke-[1.8]" />
            </button>

            <nav aria-label="Primary categories" className="hidden items-center gap-5 lg:flex xl:gap-7">
              {[
                { id: "dry-fruits", label: "DRY FRUITS", href: routes.dryFruits },
                { id: "masale", label: "MASALE", href: routes.masale },
              ].map((item) => {
                const active = activeNavTab === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={cn(
                      "relative py-5 text-[0.8125rem] font-extrabold tracking-[0.06em] transition-colors",
                      active
                        ? item.id === "masale"
                          ? "text-maroon"
                          : "text-forest-deep"
                        : "text-forest/75 hover:text-forest-deep",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-[3px] rounded-t-full",
                          item.id === "masale" ? "bg-maroon" : "bg-gold",
                        )}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* ── CENTER: Mewa Masaley Brand Emblem (Centered like Souled Store) ── */}
          <Link
            href={routes.home}
            aria-label="Mewa Masaley Home"
            className="flex shrink-0 items-center gap-2 lg:mx-auto"
          >
            <span className="relative block size-14 sm:size-16">
              <Image
                src={images.logo}
                alt="Mewa Masaley"
                fill
                sizes="64px"
                unoptimized
                className="object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold tracking-tight text-forest-deep sm:text-[1.35rem]">
                MewaMasale
              </span>
              <span className="mt-0.5 hidden text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-gold-deep sm:block">
                By Dhanvi Enterprises
              </span>
            </span>
          </Link>

          {/* ── RIGHT: Pill Search + Deliver To Pincode + IN ₹ + Account + Wishlist + Cart ── */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop Pill Search Bar */}
            <div className="relative hidden md:block">
              <form
                onSubmit={handleSearchSubmit}
                className={cn(
                  "flex h-10 w-52 items-center rounded-full border bg-ivory/70 px-3.5 transition-all duration-200 lg:w-64 xl:w-72",
                  searchFocused
                    ? "border-gold bg-surface shadow-sm ring-2 ring-gold/20"
                    : "border-forest/25 hover:border-forest/45",
                )}
              >
                <label htmlFor="header-pill-search" className="sr-only">
                  What are you looking for?
                </label>
                <input
                  id="header-pill-search"
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent text-xs text-forest-deep outline-none placeholder:text-muted/80"
                />
                <button
                  type="button"
                  aria-label="Voice search"
                  onClick={handleVoiceSearch}
                  className="grid size-7 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-forest/8 hover:text-forest-deep"
                >
                  <Mic aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="grid size-7 shrink-0 place-items-center rounded-full text-forest-deep transition-colors hover:bg-forest/8"
                >
                  <Search aria-hidden="true" className="size-4" />
                </button>
              </form>

              {/* Live Dropdown Results */}
              <AnimatePresence>
                {searchFocused && query.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full z-40 mt-2 w-[24rem] overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
                  >
                    {liveMatches.length > 0 ? (
                      <div className="p-2">
                        <div className="flex items-center justify-between px-2.5 py-1.5 text-[0.7rem] text-muted">
                          <span>{liveMatches.length} matches found</span>
                          <Link
                            href={`${routes.search}?q=${encodeURIComponent(query.trim())}`}
                            onClick={() => setSearchFocused(false)}
                            className="inline-flex items-center gap-1 font-semibold text-forest-deep hover:text-gold-deep"
                          >
                            View all <ArrowRight aria-hidden="true" className="size-3" />
                          </Link>
                        </div>
                        <ul className="max-h-80 divide-y divide-line/60 overflow-y-auto">
                          {liveMatches.slice(0, 6).map((p) => (
                            <li key={p.id}>
                              <Link
                                href={`/products/${p.slug}`}
                                onClick={() => setSearchFocused(false)}
                                className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-ivory"
                              >
                                <MediaImage
                                  src={p.image.src}
                                  alt={p.name}
                                  sizes="44px"
                                  className="size-11 shrink-0 rounded-md"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate font-serif text-sm font-semibold text-forest-deep">
                                    {p.name}
                                  </p>
                                  <p className="text-[0.7rem] text-muted">
                                    {p.category === "masale" ? "Masale" : "Dry Fruits"} ·{" "}
                                    <strong className="text-forest">
                                      {formatPrice(getStartingPrice(p))}
                                    </strong>
                                  </p>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="p-5 text-center text-xs text-muted">
                        No products matched &ldquo;{query.trim()}&rdquo;. Try Almonds, Cashews, Saffron, or Garam Masala.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Search Icon */}
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setMobileSearchOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full text-forest-deep hover:bg-ivory md:hidden"
            >
              <Search aria-hidden="true" className="size-5" />
            </button>

            {/* Deliver to / Add pincode pill (matching Souled Store) */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => {
                  setPincodeInput(savedPincode);
                  setPincodeError("");
                  setPopover((p) => (p === "pincode" ? null : "pincode"));
                }}
                className="flex h-10 items-center gap-2 rounded-xl border border-line bg-ivory/60 px-3 text-left transition-colors hover:border-gold hover:bg-ivory"
              >
                <MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta" />
                <span className="flex flex-col leading-tight">
                  <span className="flex items-center gap-0.5 text-[0.625rem] font-medium text-muted">
                    Deliver to <ChevronDown aria-hidden="true" className="size-3" />
                  </span>
                  <span className="text-[0.7rem] font-bold text-forest-deep">
                    {savedPincode ? `PIN ${savedPincode}` : "Add pincode"}
                  </span>
                </span>
              </button>

              <AnimatePresence>
                {popover === "pincode" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="absolute right-0 top-full z-40 mt-2 w-72 rounded-xl border border-line bg-surface p-4 shadow-xl"
                  >
                    <p className="font-serif text-base font-semibold text-forest-deep">
                      Check Delivery Availability
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Enter your 6-digit Indian PIN code for fresh pan-India dispatch ETA.
                    </p>
                    <form onSubmit={handlePincodeSave} className="mt-3 flex gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pincodeInput}
                        onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ""))}
                        placeholder="e.g. 226030"
                        className="min-w-0 flex-1 rounded-lg border border-line bg-ivory px-3 py-2 text-xs font-semibold tracking-wider text-forest-deep outline-none focus:border-gold"
                      />
                      <button type="submit" className="btn btn-forest min-h-9 px-3.5 py-1 text-xs">
                        Check
                      </button>
                    </form>
                    {pincodeError && <p className="mt-1.5 text-xs text-terracotta">{pincodeError}</p>}
                    {savedPincode && !pincodeError && (
                      <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-forest">
                        <CheckCircle2 aria-hidden="true" className="size-3.5 text-gold-deep" />
                        Express 2–3 day delivery to {savedPincode}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* IN ₹ Pill */}
            <div className="hidden h-10 items-center gap-1 rounded-xl border border-line bg-ivory/60 px-2.5 text-[0.7rem] font-bold tracking-wide text-forest-deep lg:flex">
              <span>IN</span>
              <span className="text-gold-deep">₹</span>
            </div>

            {/* Account Button + Popover */}
            <div className="relative">
              <button
                type="button"
                aria-label="Account and brand links"
                onClick={() => setPopover((p) => (p === "account" ? null : "account"))}
                className="grid size-9 place-items-center rounded-full text-forest-deep transition-colors hover:bg-ivory sm:size-10"
              >
                <UserRound aria-hidden="true" className="size-5 stroke-[1.75]" />
              </button>

              <AnimatePresence>
                {popover === "account" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="absolute right-0 top-full z-40 mt-2 w-64 rounded-xl border border-line bg-surface p-4 shadow-xl"
                  >
                    <p className="font-serif text-lg font-semibold text-forest-deep">
                      Welcome to Mewa Masaley
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Pure by origin. Premium by choice.
                    </p>
                    <div className="mt-3.5 space-y-1.5 border-t border-line pt-3">
                      <Link
                        href={routes.cart}
                        onClick={() => setPopover(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-forest-deep hover:bg-ivory"
                      >
                        My Shopping Cart ({cartCount})
                        <ArrowRight aria-hidden="true" className="size-3.5 text-gold-deep" />
                      </Link>
                      <Link
                        href={routes.about}
                        onClick={() => setPopover(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-forest-deep hover:bg-ivory"
                      >
                        About Mewa Masaley
                        <ArrowRight aria-hidden="true" className="size-3.5 text-gold-deep" />
                      </Link>
                      <Link
                        href={routes.search}
                        onClick={() => setPopover(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-forest-deep hover:bg-ivory"
                      >
                        Search Full Catalogue
                        <ArrowRight aria-hidden="true" className="size-3.5 text-gold-deep" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Button + Popover */}
            <div className="relative">
              <button
                type="button"
                aria-label={`Saved wishlist, ${wishlist.length} items`}
                onClick={() => setPopover((p) => (p === "wishlist" ? null : "wishlist"))}
                className="relative grid size-9 place-items-center rounded-full text-forest-deep transition-colors hover:bg-ivory sm:size-10"
              >
                <Heart
                  aria-hidden="true"
                  className={cn(
                    "size-5 stroke-[1.75] transition-colors",
                    wishlist.length > 0 && "fill-terracotta/25 text-terracotta",
                  )}
                />
                {wishlist.length > 0 && (
                  <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-terracotta px-1 text-[0.55rem] font-bold leading-4 text-ivory">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {popover === "wishlist" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    className="absolute right-0 top-full z-40 mt-2 w-80 rounded-xl border border-line bg-surface p-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-line pb-2.5">
                      <p className="font-serif text-base font-semibold text-forest-deep">
                        Saved Wishlist ({wishlistedProducts.length})
                      </p>
                      <button
                        type="button"
                        aria-label="Close wishlist"
                        onClick={() => setPopover(null)}
                        className="text-muted hover:text-forest"
                      >
                        <X aria-hidden="true" className="size-4" />
                      </button>
                    </div>
                    {wishlistedProducts.length === 0 ? (
                      <p className="py-6 text-center text-xs text-muted">
                        Tap the heart icon on any Dry Fruit or Masala to save it here.
                      </p>
                    ) : (
                      <ul className="mt-2 max-h-64 divide-y divide-line/60 overflow-y-auto">
                        {wishlistedProducts.map((p) => (
                          <li key={p.id} className="flex items-center gap-2.5 py-2.5">
                            <Link
                              href={`/products/${p.slug}`}
                              onClick={() => setPopover(null)}
                              className="shrink-0 overflow-hidden rounded-md border border-line"
                            >
                              <MediaImage src={p.image.src} alt={p.name} sizes="44px" className="size-11" />
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link
                                href={`/products/${p.slug}`}
                                onClick={() => setPopover(null)}
                                className="block truncate font-serif text-sm font-semibold text-forest-deep hover:text-gold-deep"
                              >
                                {p.name}
                              </Link>
                              <p className="text-xs font-semibold text-forest">
                                {formatPrice(getStartingPrice(p))}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${p.name} from wishlist`}
                              onClick={() => toggleWishlist(p.id, p.name)}
                              className="text-xs text-muted hover:text-terracotta"
                            >
                              <X aria-hidden="true" className="size-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Button */}
            <button
              type="button"
              aria-label={`Shopping cart, ${cartCount} items`}
              onClick={() => {
                setPopover(null);
                openCartDrawer();
              }}
              className="relative grid size-9 place-items-center rounded-full text-forest-deep transition-colors hover:bg-ivory sm:size-10"
            >
              <ShoppingCart aria-hidden="true" className="size-5 stroke-[1.75]" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 24 }}
                    className="absolute right-0.5 top-0.5 grid min-w-[1.15rem] place-items-center rounded-full bg-gold px-1 text-[0.58rem] font-bold leading-[1.15rem] text-forest-deep shadow-xs"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Bar */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line bg-ivory px-3 py-2.5 md:hidden"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 rounded-full border border-forest/25 bg-surface px-3.5 py-1.5">
                <Search aria-hidden="true" className="size-4 text-gold-deep" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Dry Fruits & Masale…"
                  className="min-w-0 flex-1 bg-transparent text-xs text-forest-deep outline-none"
                />
                <button type="submit" className="rounded-full bg-forest px-3 py-1 text-[0.6875rem] font-semibold text-ivory">
                  Go
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Left Slide-Out Souled-Store Style Visual Mega Menu Drawer */}
      <MegaMenuDrawer
        open={megaOpen}
        initialTab={activeNavTab ?? "dry-fruits"}
        onClose={() => setMegaOpen(false)}
        onOpenAccount={() => setPopover("account")}
      />
    </>
  );
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-16 border-b border-line bg-surface sm:h-[4.5rem]" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}
