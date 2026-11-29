import { knocksBridge } from "./knocksBridge";

export type KreaPrintFormat = "apparel-dtg-4500x5400" | "square-master-4500x4500" | "banner-wide-6000x3000";

export interface KreaPrintJobInput {
  title: string;
  prompt: string;
  engineLane?: "KREA" | "NANO-BANANA";
  aspectRatio?: string;
  printFormat?: KreaPrintFormat;
  customGraphicName?: string;
  imageBase64?: string;
}

const FORMAT_SPECS: Record<KreaPrintFormat, { width: number; height: number; minDpi: number }> = {
  "apparel-dtg-4500x5400": { width: 4500, height: 5400, minDpi: 300 },
  "square-master-4500x4500": { width: 4500, height: 4500, minDpi: 300 },
  "banner-wide-6000x3000": { width: 6000, height: 3000, minDpi: 300 }
};

export const kreaPrintPipeline = {
  getSpec(printFormat: KreaPrintFormat = "apparel-dtg-4500x5400") {
    return FORMAT_SPECS[printFormat];
  },

  validatePrintReadiness(input: KreaPrintJobInput) {
    const spec = this.getSpec(input.printFormat);
    const hasGraphic = Boolean(input.imageBase64 && input.imageBase64.length > 0);
    return {
      ready: hasGraphic && spec.minDpi >= 300,
      engineLane: input.engineLane || "KREA",
      customGraphicName: input.customGraphicName || "custom-print-graphic",
      targetResolution: `${spec.width}x${spec.height}`,
      targetDpi: spec.minDpi
    };
  },

  async runUnifiedPipeline(shopId: number, input: KreaPrintJobInput) {
    const check = this.validatePrintReadiness(input);
    const hydroStatus = await knocksBridge.dispatchToHydro("restock", {
      engineLane: check.engineLane,
      customGraphicName: check.customGraphicName,
      shopId,
      title: input.title,
      aspectRatio: input.aspectRatio || "3:4",
      printSpec: check
    });

    if (!check.ready || !input.imageBase64) {
      return {
        uploadedToPrintify: false,
        reason: "Awaiting 300 DPI print-ready graphic asset before Printify upload",
        check,
        hydroStatus
      };
    }

    const res = await fetch("/api/printify/uploads/images.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file_name: `${input.title.toLowerCase().replace(/[^a-z0-9-_]+/g, "-")}-${check.targetResolution}.png`,
        contents: input.imageBase64
      })
    });

    const uploadData = await res.json().catch(() => null);
    return {
      uploadedToPrintify: res.ok,
      status: res.status,
      uploadData,
      check,
      hydroStatus
    };
  }
};
