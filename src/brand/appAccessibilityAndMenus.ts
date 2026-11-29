import { IP_PROTECTION, getProtectionStamp } from "./ipProtection";
import { getGeminiSupplySnapshot, formatKnocksSignatureHtml } from "./supplyIntegration";

export interface AppMenuSection {
  id: string;
  label: string;
  ariaLabel: string;
  shortcut?: string;
}

export const GEMINI_SUPPLY_MENUS: AppMenuSection[] = [
  { id: "catalog", label: "Catalog & Prints", ariaLabel: "Catalog and print presets menu", shortcut: "Alt+1" },
  { id: "poems", label: "Poem Cards & Signature", ariaLabel: "Poem cards and KNOCKSSTUDiOS signature menu", shortcut: "Alt+2" },
  { id: "protection", label: "Watermarks & Copyright", ariaLabel: "Watermarks, copyrights, and IP protection menu", shortcut: "Alt+3" },
  { id: "export", label: "Sync & Export", ariaLabel: "Channel sync and export menu", shortcut: "Alt+4" }
];

export function getAppShellState() {
  return {
    menus: GEMINI_SUPPLY_MENUS,
    accessibility: {
      keyboardNavigation: true,
      ariaLabelsEnabled: true,
      highContrastDefault: true,
      skipToContentSupported: true
    },
    protection: {
      policy: IP_PROTECTION,
      previewStamp: getProtectionStamp("store-preview"),
      printMasterStamp: getProtectionStamp("print-master")
    },
    supply: getGeminiSupplySnapshot(),
    signaturePreviewHtml: formatKnocksSignatureHtml("script")
  };
}

if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).KNOCKS_APP_SHELL = {
    menus: GEMINI_SUPPLY_MENUS,
    getState: getAppShellState
  };
}
