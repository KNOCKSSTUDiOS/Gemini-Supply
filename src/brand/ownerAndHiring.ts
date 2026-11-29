export interface OwnerProfile {
  role: "OWNER";
  studio: "KNOCKSSTUDiOS";
  ownerName: "gtamayo";
  brandMark: "KNOCKSSTUDiOS";
  hotpinkDotHex: "#FF1E56";
  crimsonHex: "#D9162E";
  obsidianHex: "#0B0B0D";
  permissions: readonly ["full-catalog", "pricing-and-routing", "ip-and-watermarks", "hiring-and-roles", "social-and-commercials"];
}

export interface FutureRoleSlot {
  roleId: string;
  title: string;
  department: "Print & SKU Ops" | "Social & Commercials" | "Store & Fulfillment";
  status: "OPEN_FOR_FUTURE_HIRE";
  accessScope: readonly string[];
}

export const STUDIO_OWNER: OwnerProfile = {
  role: "OWNER",
  studio: "KNOCKSSTUDiOS",
  ownerName: "gtamayo",
  brandMark: "KNOCKSSTUDiOS",
  hotpinkDotHex: "#FF1E56",
  crimsonHex: "#D9162E",
  obsidianHex: "#0B0B0D",
  permissions: [
    "full-catalog",
    "pricing-and-routing",
    "ip-and-watermarks",
    "hiring-and-roles",
    "social-and-commercials"
  ]
};

export const FUTURE_HIRING_SLOTS: readonly FutureRoleSlot[] = [
  {
    roleId: "ROLE-PRINT-SKU",
    title: "Print & SKU Ops Specialist",
    department: "Print & SKU Ops",
    status: "OPEN_FOR_FUTURE_HIRE",
    accessScope: ["krea-nano-gemini-queues", "sku-numbering", "print-master-checks"]
  },
  {
    roleId: "ROLE-SOCIAL-COMMS",
    title: "Social & Commercial Creator",
    department: "Social & Commercials",
    status: "OPEN_FOR_FUTURE_HIRE",
    accessScope: ["store-index-viewer", "commercial-scripts", "preview-assets"]
  },
  {
    roleId: "ROLE-FULFILL-QA",
    title: "Fulfillment & Channel QA",
    department: "Store & Fulfillment",
    status: "OPEN_FOR_FUTURE_HIRE",
    accessScope: ["pod-routing", "order-sla-checks", "csv-json-exports"]
  }
];
