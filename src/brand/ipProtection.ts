export type ProtectionScope = "store-preview" | "print-master" | "poem-card" | "app-source";

export interface IpProtectionPolicy {
  owner: "KNOCKSSTUDiOS";
  author: "gtamayo";
  copyrightNotice: "© KNOCKSSTUDiOS — All Rights Reserved";
  watermarkLabel: "© KNOCKSSTUDiOS";
  applyWatermarkOnStorePreview: boolean;
  stripWatermarkOnPrintMaster: boolean;
  blockThirdPartyBrandMarks: boolean;
}

export const IP_PROTECTION: IpProtectionPolicy = {
  owner: "KNOCKSSTUDiOS",
  author: "gtamayo",
  copyrightNotice: "© KNOCKSSTUDiOS — All Rights Reserved",
  watermarkLabel: "© KNOCKSSTUDiOS",
  applyWatermarkOnStorePreview: true,
  stripWatermarkOnPrintMaster: true,
  blockThirdPartyBrandMarks: true
};

export function getProtectionStamp(scope: ProtectionScope) {
  if (scope === "store-preview") {
    return {
      watermarked: IP_PROTECTION.applyWatermarkOnStorePreview,
      label: IP_PROTECTION.watermarkLabel,
      notice: IP_PROTECTION.copyrightNotice
    };
  }
  if (scope === "print-master") {
    return {
      watermarked: false,
      label: null,
      notice: IP_PROTECTION.copyrightNotice
    };
  }
  return {
    watermarked: false,
    label: null,
    notice: IP_PROTECTION.copyrightNotice
  };
}
