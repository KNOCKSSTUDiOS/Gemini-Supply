import { STUDIO_OWNER, FUTURE_HIRING_SLOTS } from "./ownerAndHiring";
import { GENRE_PRINT_PRESETS, createGenreSku, type GenreKey, type CreativeEngine } from "./genreSkuEngine";
import { getGeminiSupplySnapshot, formatKnocksSignatureHtml } from "./supplyIntegration";
import { IP_PROTECTION, getProtectionStamp } from "./ipProtection";

export interface StoreIndexEntry {
  indexNo: number;
  skuNumber: string;
  name: string;
  sourceType: "catalog" | "poem-card";
  genre: GenreKey;
  engine: CreativeEngine;
  readyStatus: "READY" | "NEEDS_ASSET";
  commercialHook: string;
}

export function buildStoreIndex() {
  const snap = getGeminiSupplySnapshot();
  const entries: StoreIndexEntry[] = [];
  let counter = 1;

  for (const item of snap.catalog) {
    const genre: GenreKey = item.storeOnly
      ? "studio-core"
      : item.category === "apparel"
        ? "streetwear-drop"
        : "cinematic-scifi";
    const engine = GENRE_PRINT_PRESETS[genre].defaultEngine;
    const rec = createGenreSku(item.name, genre, engine, counter, Boolean(item.cleanPrintReady));
    entries.push({
      indexNo: counter,
      skuNumber: rec.skuNumber,
      name: item.name,
      sourceType: "catalog",
      genre,
      engine,
      readyStatus: item.cleanPrintReady ? "READY" : "NEEDS_ASSET",
      commercialHook: GENRE_PRINT_PRESETS[genre].commercialAngle
    });
    counter += 1;
  }

  for (const poem of snap.poemCards) {
    const genre: GenreKey = "romance-poems";
    const engine: CreativeEngine = "GEMINI";
    const rec = createGenreSku(poem.title, genre, engine, counter, Boolean(poem.readyForApp));
    entries.push({
      indexNo: counter,
      skuNumber: rec.skuNumber,
      name: poem.title,
      sourceType: "poem-card",
      genre,
      engine,
      readyStatus: poem.readyForApp ? "READY" : "NEEDS_ASSET",
      commercialHook: GENRE_PRINT_PRESETS[genre].commercialAngle
    });
    counter += 1;
  }

  return {
    owner: STUDIO_OWNER,
    hiringRoster: FUTURE_HIRING_SLOTS,
    totalIndexedItems: entries.length,
    readyCount: entries.filter((e) => e.readyStatus === "READY").length,
    entries,
    genres: Object.values(GENRE_PRINT_PRESETS),
    protection: {
      policy: IP_PROTECTION,
      storePreview: getProtectionStamp("store-preview"),
      printMaster: getProtectionStamp("print-master")
    },
    signatureHtml: formatKnocksSignatureHtml("script")
  };
}

if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).KNOCKS_OWNER_INDEX = {
    getIndex: buildStoreIndex
  };
}
