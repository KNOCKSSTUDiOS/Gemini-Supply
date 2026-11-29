export type EngineId = "KREA" | "NANO-BANANA" | "KNOCKS-FORGE";

export interface BrandLogoSlot {
  id: string;
  label: string;
  targetProduct: string;
  status: "create-own" | "ready";
}

export interface GraphicsEngineLane {
  id: EngineId;
  label: string;
  mode: "external-temporary" | "ground-up-custom";
  status: "temporary" | "building" | "active";
}

export const BRAND_LOGOS: BrandLogoSlot[] = [
  {
    id: "water-jug-logo",
    label: "Water Jug Own Logo",
    targetProduct: "Drinkware / Water Jugs",
    status: "create-own"
  },
  {
    id: "shirt-logo",
    label: "Shirt Own Logo",
    targetProduct: "Apparel / Tees",
    status: "create-own"
  },
  {
    id: "gemini-supply-logo",
    label: "GEMINI-SUPPLY Own Logo",
    targetProduct: "GEMINI-SUPPLY App & Prints",
    status: "create-own"
  }
];

export const ENGINE_LANES: GraphicsEngineLane[] = [
  { id: "KREA", label: "KREA Engine", mode: "external-temporary", status: "temporary" },
  { id: "NANO-BANANA", label: "Nano Banana Engine", mode: "external-temporary", status: "temporary" },
  { id: "KNOCKS-FORGE", label: "KNOCKS-FORGE (Ground-Up Engine)", mode: "ground-up-custom", status: "building" }
];
