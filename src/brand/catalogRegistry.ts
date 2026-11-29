import { KNOCKS_CATALOG, POEM_CARDS, type CatalogCategory } from "./catalogManifest";
import { BRAND_LOGOS, ENGINE_LANES } from "./brandIdentity";

export const catalogRegistry = {
  getAllCatalog() {
    return KNOCKS_CATALOG;
  },
  getByCategory(category: CatalogCategory) {
    return KNOCKS_CATALOG.filter((item) => item.category === category);
  },
  getStoreLogos() {
    return KNOCKS_CATALOG.filter((item) => item.storeOnly);
  },
  getPoemCards() {
    return POEM_CARDS;
  },
  getBrandSlots() {
    return BRAND_LOGOS;
  },
  getEngineLanes() {
    return ENGINE_LANES;
  }
};
