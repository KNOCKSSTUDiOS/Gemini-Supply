import { catalogRegistry } from "./catalogRegistry";
import { kreaPrintPipeline } from "../bridge/kreaPrintPipeline";

export const POEM_CARD_THEME = {
  background: "#0B0B0D",
  accentRed: "#D9162E",
  hotpinkDotOnly: "#FF1E56",
  signatureScript: "KNOCKSSTUDiOS"
} as const;

export function formatKnocksSignatureHtml(style: "script" = "script"): string {
  return `<span data-sig="${style}" style="color:${POEM_CARD_THEME.accentRed};font-style:italic;">— KNOCKSSTUD<span style="color:${POEM_CARD_THEME.hotpinkDotOnly};font-style:normal;">i</span>OS</span>`;
}

export function getGeminiSupplySnapshot() {
  return {
    theme: POEM_CARD_THEME,
    catalog: catalogRegistry.getAllCatalog(),
    storeLogos: catalogRegistry.getStoreLogos(),
    poemCards: catalogRegistry.getPoemCards(),
    engines: catalogRegistry.getEngineLanes(),
    printFormats: ["apparel-dtg-4500x5400", "square-master-4500x4500", "banner-wide-6000x3000"] as const,
    pipeline: kreaPrintPipeline
  };
}

if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).KNOCKS_SUPPLY = {
    getSnapshot: getGeminiSupplySnapshot,
    formatSignature: formatKnocksSignatureHtml
  };
}
