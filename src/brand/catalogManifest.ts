export type CatalogCategory =
  | "store-logo"
  | "apparel-hat"
  | "drinkware-merch"
  | "character-print"
  | "poem-card";

export interface CatalogItem {
  id: string;
  name: string;
  category: CatalogCategory;
  storeOnly?: boolean;
  recommendedFormats: ("apparel-dtg-4500x5400" | "square-master-4500x4500" | "banner-wide-6000x3000")[];
  stage: "primary" | "secondary" | "niche";
}

export interface PoemCardEntry {
  id: string;
  title: string;
  recipientOrTheme: string;
  signatureStyle: "script";
  signatureText: "KNOCKSSTUDiOS";
  excerpt: string;
  readyForApp: boolean;
}

export const POEM_CARDS: PoemCardEntry[] = [
  {
    id: "amanecer-first-light",
    title: "Amanecer — First Light",
    recipientOrTheme: "Amanecer / Warmth & Friendship",
    signatureStyle: "script",
    signatureText: "KNOCKSSTUDiOS",
    excerpt: "In English conversations, your bright spirit glows, Bringing the warmth that a true friendship knows.",
    readyForApp: true
  },
  {
    id: "sweet-dreams-beauty-rest",
    title: "Sweet Dreams & Beauty Rest",
    recipientOrTheme: "Nighttime / Rest & Peace",
    signatureStyle: "script",
    signatureText: "KNOCKSSTUDiOS",
    excerpt: "Let the night wrap soft, let the shadows fall, Hope you rest easy, sweetest dreams of all.",
    readyForApp: true
  },
  {
    id: "computer-love-robots",
    title: "COMPUTER LOVE",
    recipientOrTheme: "Two Robots / Quiet Spark",
    signatureStyle: "script",
    signatureText: "KNOCKSSTUDiOS",
    excerpt: "Two glowing eyes across the quiet hum, A steady spark where distant signals come.",
    readyForApp: true
  }
];

export const KNOCKS_CATALOG: CatalogItem[] = [
  {
    id: "ks-monogram-metal",
    name: "KS Brushed Metal Monogram",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["square-master-4500x4500", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "knocksstudios-ink-customz-plaque",
    name: "KNOCKSSTUDiOS - KNOCKS INK & CUSTOMZ Plaque",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["banner-wide-6000x3000", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "knocksstudios-arch-emblem",
    name: "KNOCKSSTUDiOS Arch Emblem",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["square-master-4500x4500", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "knocks-hollywood-motion-pictures",
    name: "KNOCKS STUDIOS HOLLYWOOD MOTION PICTURES",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["banner-wide-6000x3000", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "chronos-44-stage",
    name: "KNOCKSSTUDiOS CHRONOS-44 Stage",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["banner-wide-6000x3000", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "panther-buguera-studio",
    name: "KNOCKSSTUDiOS Panther & Buguera Blueprint Studio",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["banner-wide-6000x3000", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "ks-plush-emblem",
    name: "KS Plush Emblem",
    category: "store-logo",
    storeOnly: true,
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "niche"
  },
  {
    id: "white-sentinel-knocks",
    name: "White Sentinel (KNOCKS CONSULTING)",
    category: "character-print",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "black-cyan-sentinel-v73",
    name: "Black & Cyan Sentinel (TITAN-GRADE V7.3)",
    category: "character-print",
    recommendedFormats: ["banner-wide-6000x3000", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "ghost-of-the-rebel",
    name: "GHOST OF THE REBEL - THE SOVEREIGN PULSE",
    category: "character-print",
    recommendedFormats: ["banner-wide-6000x3000", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "computer-love-robots-print",
    name: "Computer Love — Twin Robots",
    category: "character-print",
    recommendedFormats: ["banner-wide-6000x3000", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "badger-44-dunk",
    name: "Badger #44 Court Dunk",
    category: "apparel-hat",
    recommendedFormats: ["apparel-dtg-4500x5400", "banner-wide-6000x3000"],
    stage: "primary"
  },
  {
    id: "badger-44-swirl",
    name: "Badger #44 Vortex",
    category: "apparel-hat",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "cali-lowrider-cruiser",
    name: "CALI Lowrider Cruiser",
    category: "apparel-hat",
    recommendedFormats: ["square-master-4500x4500", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "neon-cowboy-saloon",
    name: "Neon Cowboy Saloon",
    category: "apparel-hat",
    recommendedFormats: ["banner-wide-6000x3000", "apparel-dtg-4500x5400"],
    stage: "secondary"
  },
  {
    id: "cosmic-mech-armor",
    name: "Cosmic Mech Armor",
    category: "character-print",
    recommendedFormats: ["apparel-dtg-4500x5400", "banner-wide-6000x3000"],
    stage: "primary"
  },
  {
    id: "wolf-roadrunner-duo",
    name: "Wolf & Roadrunner Duo",
    category: "apparel-hat",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "secondary"
  },
  {
    id: "gargoyle-ks-hoodie",
    name: "Gargoyle KS Hoodie",
    category: "apparel-hat",
    recommendedFormats: ["square-master-4500x4500", "apparel-dtg-4500x5400"],
    stage: "primary"
  },
  {
    id: "banana-put-clothes-on",
    name: "Banana Crew Graphic",
    category: "drinkware-merch",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "secondary"
  },
  {
    id: "sweet-dreams-poem-card",
    name: "Sweet Dreams & Beauty Rest Card",
    category: "poem-card",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "computer-love-poem-card",
    name: "COMPUTER LOVE Card",
    category: "poem-card",
    recommendedFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500"],
    stage: "primary"
  },
  {
    id: "amanecer-poem-card-01",
    name: "Amanecer Poem Card",
    category: "poem-card",
    recommendedFormats: ["square-master-4500x4500", "apparel-dtg-4500x5400"],
    stage: "niche"
  }
];

