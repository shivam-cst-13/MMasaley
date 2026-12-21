import homeImages from "@/data/home-images.json";

const { assets } = homeImages;

export const images = {
  logo: "/images/MM_Branding.png",
  hero: assets.header,
  categories: {
    dryFruits: assets.drynuts,
    wholeSpices: assets.spices,
    masalaBlends: assets.masala,
    giftHampers: assets.gift,
  },
  products: {
    almonds: assets.almonds,
    saffron: assets.saffron,
    cardamom: assets.cardamom,
    cashews: assets.cashew,
  },
  dryFruitsFeature: {
    main: assets.bottom,
    detail: assets.pistachio,
  },
  spices: assets.spices,
  gifting: assets.giftHamper,
  recipes: {
    kahwa: assets.kahwa,
    halwa: assets.halwa,
    tadka: assets.biryani,
  },
} as const;
