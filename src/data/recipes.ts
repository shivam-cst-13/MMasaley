import { images } from "@/data/images";
import { routes } from "@/data/site";

/** SAMPLE CONTENT — recipe detail pages will be added later. */
export type Recipe = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  prepTime: string;
  image: { src: string; alt: string };
  /** Points at the recipes section until detail pages exist. */
  href: string;
};

export const recipes: Recipe[] = [
  {
    id: "kashmiri-kahwa",
    category: "Morning Ritual",
    title: "Kashmiri Kahwa with Crushed Green Cardamom & Saffron",
    excerpt:
      "A comforting herbal infusion simmered with whole cinnamon, crushed green cardamom and a few threads of saffron.",
    prepTime: "10 mins prep",
    image: images.recipes.kahwa,
    href: routes.recipes,
  },
  {
    id: "shahi-halwa",
    category: "Festive Feasts",
    title: "Slow-Roasted Badam & Kaju Shahi Halwa",
    excerpt:
      "Ground almonds and cashews roasted slowly in ghee, then finished with cardamom and a scatter of chopped nuts.",
    prepTime: "40 mins prep",
    image: images.recipes.halwa,
    href: routes.recipes,
  },
  {
    id: "awadhi-tadka",
    category: "Culinary Technique",
    title: "Royal Awadhi Biryani Whole Spice Tadka",
    excerpt:
      "The technique of blooming star anise, black cumin and cloves in hot ghee to start a fragrant biryani.",
    prepTime: "15 mins prep",
    image: images.recipes.tadka,
    href: routes.recipes,
  },
];
