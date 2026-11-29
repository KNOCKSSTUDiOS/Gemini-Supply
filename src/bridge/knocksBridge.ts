export interface PrintifyShop {
  id: number;
  title: string;
  sales_channel: string;
}

export const KNOCKS_SHOPS: PrintifyShop[] = [
  { id: 20974431, title: "KNOCKS INK AND CUSTOMS", sales_channel: "storefront" },
  { id: 21160663, title: "My Tiktok Shop", sales_channel: "tiktok" },
  { id: 21233861, title: "KNOCKSSTUDiOS", sales_channel: "custom_integration" },
  { id: 21626972, title: "KNOCKS INK & CUSTOMS", sales_channel: "etsy" }
];

export const knocksBridge = {
  async getShops(): Promise<PrintifyShop[]> {
    const res = await fetch("/api/printify/shops.json");
    if (!res.ok) throw new Error(`Printify shops HTTP ${res.status}`);
    return res.json();
  },

  async getProducts(shopId: number) {
    const res = await fetch(`/api/printify/shops/${shopId}/products.json`);
    if (!res.ok) throw new Error(`Printify products HTTP ${res.status}`);
    return res.json();
  },

  async getOrders(shopId: number, page = 1) {
    const res = await fetch(`/api/printify/shops/${shopId}/orders.json?page=${page}`);
    if (!res.ok) throw new Error(`Printify orders HTTP ${res.status}`);
    return res.json();
  },

  async getWebhooks(shopId: number) {
    const res = await fetch(`/api/printify/shops/${shopId}/webhooks.json`);
    if (!res.ok) throw new Error(`Printify webhooks HTTP ${res.status}`);
    return res.json();
  },

  async checkRestockAlerts(shopId: number) {
    const data = await this.getProducts(shopId);
    const items = Array.isArray(data?.data) ? data.data : [];
    return items.map((product: any) => {
      const unavailable = (product.variants || []).filter((v: any) => !v.is_available || !v.is_enabled);
      return {
        productId: product.id,
        title: product.title,
        unavailableCount: unavailable.length,
        needsRestock: unavailable.length > 0
      };
    });
  },

  async getShippingPipeline(shopId: number) {
    const data = await this.getOrders(shopId);
    const orders = Array.isArray(data?.data) ? data.data : [];
    return orders.map((order: any) => ({
      orderId: order.id,
      status: order.status,
      shipments: order.shipments || [],
      createdAt: order.created_at
    }));
  },

  async dispatchToHydro(channel: "restock" | "shipping" | "email" | "storefront-qa", payload: Record<string, unknown>) {
    const res = await fetch("/api/hydro/manifest.webmanifest");
    return {
      hydroOnline: res.ok,
      channel,
      timestamp: new Date().toISOString(),
      payload
    };
  }
};
