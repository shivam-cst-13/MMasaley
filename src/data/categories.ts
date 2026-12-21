import { images } from "@/data/images";
import { routes } from "@/data/site";

export type Category = {
  id: string;
  name: string;
  countLabel: string;
  href: string;
  image: { src: string; alt: string };
};

export const categories: Category[] = [
  { id: "dry-fruits", name: "Dry Fruits & Nuts", countLabel: "20 Reserves", href: routes.dryFruits, image: images.categories.dryFruits },
  { id: "whole-spices", name: "Whole Spices", countLabel: "8 Single-Origin", href: "/?category=masale&filter=whole-spices", image: images.categories.wholeSpices },
  { id: "masala-blends", name: "Blended Masalas", countLabel: "6 Heirloom Blends", href: routes.masalaBlends, image: images.categories.masalaBlends },
  { id: "gift-hampers", name: "Gift Hampers", countLabel: "Royal Chests", href: routes.giftHampers, image: images.categories.giftHampers },
];
