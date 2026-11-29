export type CreativeEngine = "KREA" | "NANO" | "GEMINI";

export type GenreKey =
  | "streetwear-drop"
  | "cinematic-scifi"
  | "romance-poems"
  | "lowrider-culture"
  | "studio-core";

export interface GenrePrintPreset {
  genre: GenreKey;
  label: string;
  defaultEngine: CreativeEngine;
  secondaryEngines: readonly CreativeEngine[];
  skuGenreCode: string;
  printFormat: "apparel-dtg-4500x5400" | "square-master-4500x4500" | "banner-wide-6000x3000";
  commercialAngle: string;
}

export interface GeneratedSkuRecord {
  skuNumber: string;
  title: string;
  genre: GenreKey;
  engine: CreativeEngine;
  printFormat: string;
  previewWatermarked: true;
  printMasterClean: true;
  readyForShowcase: boolean;
}

export const GENRE_PRINT_PRESETS: Record<GenreKey, GenrePrintPreset> = {
  "streetwear-drop": {
    genre: "streetwear-drop",
    label: "Streetwear & Apparel Drops",
    defaultEngine: "KREA",
    secondaryEngines: ["NANO", "GEMINI"],
    skuGenreCode: "STR",
    printFormat: "apparel-dtg-4500x5400",
    commercialAngle: "High-contrast fit check, fabric close-up, and drop reveal"
  },
  "cinematic-scifi": {
    genre: "cinematic-scifi",
    label: "Cinematic & Sci-Fi Visuals",
    defaultEngine: "GEMINI",
    secondaryEngines: ["KREA", "NANO"],
    skuGenreCode: "SCI",
    printFormat: "banner-wide-6000x3000",
    commercialAngle: "Dark sci-fi score, light flares, and poster/print pan"
  },
  "romance-poems": {
    genre: "romance-poems",
    label: "Poem Cards & Warmth Editions",
    defaultEngine: "GEMINI",
    secondaryEngines: ["NANO", "KREA"],
    skuGenreCode: "POE",
    printFormat: "square-master-4500x4500",
    commercialAngle: "Voiceover stanza read with hotpink-i signature reveal"
  },
  "lowrider-culture": {
    genre: "lowrider-culture",
    label: "Lowrider & Night Cruise",
    defaultEngine: "KREA",
    secondaryEngines: ["GEMINI", "NANO"],
    skuGenreCode: "LOW",
    printFormat: "banner-wide-6000x3000",
    commercialAngle: "Chrome/hydraulics motion cut into merch showcase"
  },
  "studio-core": {
    genre: "studio-core",
    label: "KNOCKSSTUDiOS Core & Emblems",
    defaultEngine: "NANO",
    secondaryEngines: ["KREA", "GEMINI"],
    skuGenreCode: "COR",
    printFormat: "square-master-4500x4500",
    commercialAngle: "Clean emblem zoom, owner badge, and store lineup tour"
  }
};

const ENGINE_CODE: Record<CreativeEngine, string> = {
  KREA: "KR",
  NANO: "NA",
  GEMINI: "GM"
};

export function buildSkuNumber(genre: GenreKey, engine: CreativeEngine, sequence: number): string {
  const gCode = GENRE_PRINT_PRESETS[genre].skuGenreCode;
  const eCode = ENGINE_CODE[engine];
  const seq = String(Math.max(1, Math.floor(sequence))).padStart(3, "0");
  return `KS-${gCode}-${eCode}-${seq}`;
}

export function createGenreSku(
  title: string,
  genre: GenreKey,
  engine: CreativeEngine,
  sequence: number,
  readyForShowcase = true
): GeneratedSkuRecord {
  const preset = GENRE_PRINT_PRESETS[genre];
  return {
    skuNumber: buildSkuNumber(genre, engine, sequence),
    title,
    genre,
    engine,
    printFormat: preset.printFormat,
    previewWatermarked: true,
    printMasterClean: true,
    readyForShowcase
  };
}
