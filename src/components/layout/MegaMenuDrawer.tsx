"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronRight, Sparkles, Tag, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MediaImage } from "@/components/ui/MediaImage";
import { dryFruitsProducts, masaleProducts } from "@/data/catalog";
import { images } from "@/data/images";
import { routes } from "@/data/site";
import { cn } from "@/lib/utils";

type DrawerTab = "dry-fruits" | "masale" | "gifting";

type VisualTile = {
  label: string;
  href: string;
  image: string;
  sub?: string;
};

const TOP_TILES: Record<DrawerTab, VisualTile[]> = {
  "dry-fruits": [
    { label: "Almonds", href: "/?category=dry-fruits&filter=almonds", image: "/images/Home/almonds.jpg" },
    { label: "Cashews", href: "/?category=dry-fruits&filter=cashews", image: "/images/Home/cashew.png" },
    { label: "Pistachios", href: "/?category=dry-fruits&filter=pistachios", image: "/images/Home/pista.png" },
    { label: "Walnuts", href: "/?category=dry-fruits&filter=walnuts", image: "/images/Home/drynuts.png" },
    { label: "Dates", href: "/?category=dry-fruits&filter=dates", image: "/images/Home/bottom.png" },
  ],
  masale: [
    { label: "Whole Spices", href: "/?category=masale&filter=whole-spices", image: "/images/Home/spices.png" },
    { label: "Ground Spices", href: "/?category=masale&filter=ground-spices", image: "/images/Home/masala.png" },
    { label: "Blended Masalas", href: "/?category=masale&filter=blended-masalas", image: "/images/Home/biryani.jpg" },
    { label: "Organic Spices", href: "/?category=masale&filter=organic-spices", image: "/images/Home/natural_spices.jpg" },
    { label: "Saffron & Elaichi", href: "/?category=masale&filter=cardamom-saffron", image: "/images/Home/kashmiri.jpg" },
  ],
  gifting: [
    { label: "Wooden Chests", href: "/products/shahi-royal-wooden-chest", image: "/images/Home/gifts_ham.jpg" },
    { label: "Festive Hampers", href: "/products/imperial-diwali-hamper", image: "/images/Home/gift.png" },
    { label: "Panchmeva Box", href: "/products/royal-panchmeva-mix", image: "/images/Home/drynuts.png" },
    { label: "Saffron Reserve", href: "/products/mogra-saffron", image: "/images/Home/kashmiri.jpg" },
    { label: "All Collections", href: "/?category=dry-fruits&filter=premium-collections", image: "/images/Home/bottom.png" },
  ],
};

const MORE_CATEGORY_TILES: Record<DrawerTab, VisualTile[]> = {
  "dry-fruits": [
    { label: "Raisins", href: "/?category=dry-fruits&filter=raisins", image: "/images/Home/halwa.jpg" },
    { label: "Anjeer & Makhana", href: "/?category=dry-fruits&filter=figs-berries", image: "/images/Home/bottom.png" },
    { label: "Trail Mix", href: "/?category=dry-fruits&filter=mixed-trail", image: "/images/Home/header.png" },
    { label: "Gift Boxes", href: "/?category=dry-fruits&filter=premium-collections", image: "/images/Home/gifts_ham.jpg" },
    { label: "Best Sellers", href: "/?category=dry-fruits&bestSellers=1", image: "/images/Home/almonds.jpg" },
  ],
  masale: [
    { label: "Turmeric", href: "/?category=masale&filter=turmeric", image: "/images/Home/masala.png" },
    { label: "Red Chilli", href: "/?category=masale&filter=red-chilli", image: "/images/Home/spices.png" },
    { label: "Cumin & Dhania", href: "/?category=masale&filter=cumin", image: "/images/Home/natural_spices.jpg" },
    { label: "Garam Masala", href: "/?category=masale&filter=garam-masala", image: "/images/Home/biryani.jpg" },
    { label: "Chai & Regional", href: "/?category=masale&filter=regional-blends", image: "/images/Home/kahwa.jpg" },
  ],
  gifting: [
    { label: "Mamra Almonds", href: "/products/mamra-almonds", image: "/images/Home/almonds.jpg" },
    { label: "W180 Cashews", href: "/products/jumbo-cashews", image: "/images/Home/cashew.png" },
    { label: "Akbari Pista", href: "/products/iranian-salted-pistachios", image: "/images/Home/pista.png" },
    { label: "Madinah Ajwa", href: "/products/madinah-ajwa-dates", image: "/images/Home/bottom.png" },
    { label: "8mm Cardamom", href: "/products/green-cardamom", image: "/images/Home/cardmom.jpg" },
  ],
};

type MegaMenuDrawerProps = {
  open: boolean;
  initialTab?: DrawerTab;
  onClose: () => void;
  onOpenAccount: () => void;
};

export function MegaMenuDrawer({
  open,
  initialTab = "dry-fruits",
  onClose,
  onOpenAccount,
}: MegaMenuDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [shopAllOpen, setShopAllOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  const signatureProducts =
    tab === "masale"
      ? masaleProducts.slice(0, 5)
      : tab === "gifting"
        ? [
            dryFruitsProducts.find((p) => p.id === "shahi-royal-wooden-chest") ?? dryFruitsProducts[0],
            dryFruitsProducts.find((p) => p.id === "imperial-diwali-hamper") ?? dryFruitsProducts[1],
            dryFruitsProducts.find((p) => p.id === "mamra-almonds") ?? dryFruitsProducts[2],
            masaleProducts.find((p) => p.id === "mogra-saffron") ?? masaleProducts[0],
            dryFruitsProducts.find((p) => p.id === "madinah-ajwa-dates") ?? dryFruitsProducts[3],
          ]
        : dryFruitsProducts.slice(0, 5);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label="Browse Mewa Masaley categories and products"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-forest-deep/55 backdrop-blur-xs"
          />

          {/* Left Slide-Out Panel (Souled Store Style in Mewa Masaley Theme) */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            data-lenis-prevent
            className="fixed inset-y-0 left-0 flex w-[min(30rem,94vw)] flex-col bg-surface shadow-2xl"
          >
            {/* Row 1: Logo + Login/Register + IN badge + Close */}
            <div className="flex items-center justify-between gap-2 border-b border-line bg-ivory px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <Link href={routes.home} onClick={onClose} className="relative block size-11 shrink-0">
                  <Image
                    src={images.logo}
                    alt="Mewa Masaley"
                    fill
                    sizes="44px"
                    unoptimized
                    className="object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAccount();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-forest-deep transition-colors hover:border-gold hover:bg-ivory"
                >
                  <UserRound aria-hidden="true" className="size-3.5 text-gold-deep" />
                  Log In / Register
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-md border border-line bg-surface px-2 py-1 text-[0.6875rem] font-bold tracking-wider text-forest-deep">
                  IN ₹
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={onClose}
                  className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-forest/8 hover:text-forest-deep"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>

            {/* Row 2: Offer Strip Banner */}
            <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-forest-deep via-forest to-[#214d33] px-4 py-2 text-center text-xs font-semibold text-ivory">
              <Tag aria-hidden="true" className="size-3.5 shrink-0 text-gold" />
              <span>Use code <strong className="text-gold">MEWA10</strong> for 10% Off · Free Shipping ₹1,499+</span>
            </div>

            {/* Row 3: Category Switch Tabs (DRY FRUITS | MASALE | GIFTING) */}
            <div className="grid grid-cols-3 border-b border-line bg-surface">
              {[
                { id: "dry-fruits" as const, label: "DRY FRUITS" },
                { id: "masale" as const, label: "MASALE" },
                { id: "gifting" as const, label: "GIFTING" },
              ].map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "relative py-3 text-xs font-bold tracking-[0.12em] transition-colors",
                      active
                        ? t.id === "masale"
                          ? "text-maroon"
                          : "text-forest-deep"
                        : "text-muted hover:text-forest",
                    )}
                  >
                    {t.label}
                    {active && (
                      <motion.span
                        layoutId="drawer-tab-underline"
                        className={cn(
                          "absolute inset-x-4 bottom-0 h-[2.5px] rounded-full",
                          t.id === "masale" ? "bg-maroon" : "bg-gold",
                        )}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Visual Product & Category Body */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-5">
              {/* Visual Grid 1: Top Sub-Categories */}
              <div className="grid grid-cols-5 gap-2.5">
                {TOP_TILES[tab].map((tile) => (
                  <Link
                    key={tile.label}
                    href={tile.href}
                    onClick={onClose}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="w-full overflow-hidden rounded-lg border border-line bg-ivory transition-all duration-200 group-hover:border-gold group-hover:shadow-md">
                      <MediaImage
                        src={tile.image}
                        alt={tile.label}
                        sizes="90px"
                        className="aspect-square w-full"
                        imageClassName="object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                    </div>
                    <span className="mt-1.5 line-clamp-2 text-[0.6875rem] font-semibold leading-tight text-forest-deep group-hover:text-gold-deep">
                      {tile.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Visual Grid 2: Signature Reserves (Direct to Product Details) */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 font-serif text-base font-bold text-forest-deep">
                    <Sparkles aria-hidden="true" className="size-3.5 text-gold-deep" />
                    {tab === "masale"
                      ? "Signature Masale Picks"
                      : tab === "gifting"
                        ? "Royal Gifting Reserves"
                        : "Harvest '26 Dry Fruits"}
                  </h3>
                  <Link
                    href={
                      tab === "masale"
                        ? routes.masale
                        : tab === "gifting"
                          ? routes.giftHampers
                          : routes.dryFruits
                    }
                    onClick={onClose}
                    className="text-[0.7rem] font-semibold text-gold-deep hover:underline"
                  >
                    View all
                  </Link>
                </div>

                <div className="grid grid-cols-5 gap-2.5">
                  {signatureProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={onClose}
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="w-full overflow-hidden rounded-lg border border-line bg-ivory transition-all duration-200 group-hover:border-gold group-hover:shadow-md">
                        <MediaImage
                          src={product.image.src}
                          alt={product.name}
                          sizes="90px"
                          className="aspect-square w-full"
                          imageClassName="object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                      </div>
                      <span className="mt-1.5 line-clamp-2 text-[0.65rem] font-semibold leading-tight text-forest-deep group-hover:text-gold-deep">
                        {product.name.replace(/^(Origin |Royal |Artisanal |Authentic |Premium |Certified )/, "")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Accordion 1: Shop All */}
              <div className="mt-6 border-t border-line pt-3">
                <button
                  type="button"
                  aria-expanded={shopAllOpen}
                  onClick={() => setShopAllOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-2 text-left"
                >
                  <span className="font-serif text-base font-bold text-forest-deep">
                    Shop All
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-4 text-muted transition-transform duration-200",
                      shopAllOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {shopAllOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pb-2"
                    >
                      {[
                        { label: "All Dry Fruits (20 Products)", href: routes.dryFruits },
                        { label: "All Masale & Whole Spices (20 Products)", href: routes.masale },
                        { label: "Best-Selling Dry Fruits", href: "/?category=dry-fruits&bestSellers=1" },
                        { label: "Best-Selling Masale", href: "/?category=masale&bestSellers=1" },
                        { label: "Royal Gift Chests & Hampers", href: routes.giftHampers },
                      ].map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className="flex items-center justify-between rounded-md px-2 py-2 text-xs font-medium text-forest hover:bg-ivory"
                          >
                            {item.label}
                            <ChevronRight aria-hidden="true" className="size-3.5 text-gold-deep" />
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: Categories (Expanded with visual cards like reference!) */}
              <div className="border-t border-line pt-3">
                <button
                  type="button"
                  aria-expanded={categoriesOpen}
                  onClick={() => setCategoriesOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-2 text-left"
                >
                  <span className="font-serif text-base font-medium text-muted">
                    Categories
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-4 text-muted transition-transform duration-200",
                      categoriesOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-5 gap-2.5 pb-3 pt-2">
                        {MORE_CATEGORY_TILES[tab].map((tile) => (
                          <Link
                            key={tile.label}
                            href={tile.href}
                            onClick={onClose}
                            className="group flex flex-col items-center text-center"
                          >
                            <div className="w-full overflow-hidden rounded-lg border border-line bg-ivory transition-all group-hover:border-gold">
                              <MediaImage
                                src={tile.image}
                                alt={tile.label}
                                sizes="84px"
                                className="aspect-[4/5] w-full"
                                imageClassName="object-cover transition-transform duration-500 group-hover:scale-108"
                              />
                            </div>
                            <span className="mt-1.5 line-clamp-2 text-[0.65rem] font-semibold leading-tight text-forest-deep group-hover:text-gold-deep">
                              {tile.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer quick pages inside drawer */}
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-4">
                <Link
                  href={routes.about}
                  onClick={onClose}
                  className="rounded-lg border border-line bg-ivory px-3 py-2 text-center text-xs font-semibold text-forest-deep hover:border-gold"
                >
                  About Us
                </Link>
                <Link
                  href={routes.cart}
                  onClick={onClose}
                  className="rounded-lg border border-line bg-ivory px-3 py-2 text-center text-xs font-semibold text-forest-deep hover:border-gold"
                >
                  My Cart
                </Link>
                <Link
                  href={routes.search}
                  onClick={onClose}
                  className="rounded-lg border border-line bg-ivory px-3 py-2 text-center text-xs font-semibold text-forest-deep hover:border-gold"
                >
                  Search All
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
