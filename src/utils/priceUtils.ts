import type { PriceEntry, Store, PriceComparison, StoreOptimization } from '../types';
import { stores, calculateDistance, SF_CENTER } from '../data/stores';
import { products } from '../data/products';

export { calculateDistance, SF_CENTER };

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDistance(miles: number): string {
  if (miles < 0.1) return 'Nearby';
  if (miles < 1) return `${(miles * 5280).toFixed(0)} ft`;
  return `${miles.toFixed(1)} mi`;
}

export function calculateSavings(prices: PriceEntry[]): number {
  if (prices.length < 2) return 0;
  const sorted = [...prices].sort((a, b) => a.price - b.price);
  return sorted[sorted.length - 1].price - sorted[0].price;
}

export function getPriceTrend(allPrices: PriceEntry[], storeId: string): 'up' | 'down' | 'stable' {
  const storePrices = allPrices
    .filter(p => p.storeId === storeId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  if (storePrices.length < 2) return 'stable';
  const oldest = storePrices[0].price;
  const newest = storePrices[storePrices.length - 1].price;
  const diff = (newest - oldest) / oldest;
  
  if (diff > 0.03) return 'up';
  if (diff < -0.03) return 'down';
  return 'stable';
}

export function buildPriceComparison(
  productId: string,
  latestPrices: PriceEntry[],
  allPrices: PriceEntry[],
  userLat = SF_CENTER.lat,
  userLng = SF_CENTER.lng
): PriceComparison | null {
  const product = products.find(p => p.id === productId);
  if (!product) return null;

  const pricesWithStores = latestPrices
    .map(price => {
      const store = stores.find(s => s.id === price.storeId);
      if (!store) return null;
      const distance = calculateDistance(userLat, userLng, store.lat, store.lng);
      return { store, price, distance };
    })
    .filter(Boolean) as Array<{ store: Store; price: PriceEntry; distance: number }>;

  if (pricesWithStores.length === 0) return null;

  const sorted = [...pricesWithStores].sort((a, b) => a.price.price - b.price.price);
  const cheapest = sorted[0].store;
  const mostExpensive = sorted[sorted.length - 1].store;
  const savings = sorted[sorted.length - 1].price.price - sorted[0].price.price;
  const averagePrice = pricesWithStores.reduce((s, p) => s + p.price.price, 0) / pricesWithStores.length;

  // Determine trend based on all prices
  const productPrices = allPrices.filter(p => p.productId === productId);
  const avgTrend = getPriceTrend(productPrices, cheapest.id);

  return {
    product,
    prices: sorted,
    cheapest,
    mostExpensive,
    savings,
    averagePrice,
    trend: avgTrend,
  };
}

export function optimizeShoppingList(
  listItems: Array<{ productId: string; quantity: number }>,
  availablePrices: PriceEntry[]
): StoreOptimization[] {
  // For each store, calculate total cost
  const storeIds = [...new Set(availablePrices.map(p => p.storeId))];

  return storeIds
    .map(storeId => {
      const store = stores.find(s => s.id === storeId);
      if (!store) return null;

      const itemDetails: StoreOptimization['itemDetails'] = [];
      let totalCost = 0;
      let itemsCovered = 0;

      for (const { productId, quantity } of listItems) {
        const product = products.find(p => p.id === productId);
        if (!product) continue;

        // Get best price at this store
        const storePrice = availablePrices
          .filter(p => p.productId === productId && p.storeId === storeId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

        if (storePrice) {
          // Check if this is the cheapest for this item across all stores
          const allStorePrices = availablePrices
            .filter(p => p.productId === productId)
            .reduce((map, p) => {
              if (!map.has(p.storeId) || new Date(p.date) > new Date(map.get(p.storeId)!.date)) {
                map.set(p.storeId, p);
              }
              return map;
            }, new Map<string, PriceEntry>());

          const cheapestPrice = Math.min(...[...allStorePrices.values()].map(p => p.price));
          
          itemDetails.push({
            product,
            price: storePrice.price * quantity,
            isCheapest: storePrice.price <= cheapestPrice + 0.01,
          });
          totalCost += storePrice.price * quantity;
          itemsCovered++;
        } else {
          itemDetails.push({
            product,
            price: 0,
            isCheapest: false,
          });
        }
      }

      return {
        store,
        totalCost,
        itemsCovered,
        totalItems: listItems.length,
        itemDetails,
      } as StoreOptimization;
    })
    .filter(Boolean) as StoreOptimization[];
}

export function getBiggestSavings(
  prices: PriceEntry[]
): Array<{ productId: string; savings: number; cheapestStoreId: string; expensiveStoreId: string }> {
  const byProduct = new Map<string, PriceEntry[]>();
  prices.forEach(p => {
    if (!byProduct.has(p.productId)) byProduct.set(p.productId, []);
    byProduct.get(p.productId)!.push(p);
  });

  const savings: Array<{ productId: string; savings: number; cheapestStoreId: string; expensiveStoreId: string }> = [];

  byProduct.forEach((entries, productId) => {
    // Get latest per store
    const latestByStore = new Map<string, PriceEntry>();
    entries
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .forEach(e => latestByStore.set(e.storeId, e));

    const storeEntries = [...latestByStore.values()];
    if (storeEntries.length < 2) return;

    const sorted = storeEntries.sort((a, b) => a.price - b.price);
    const diff = sorted[sorted.length - 1].price - sorted[0].price;
    
    if (diff > 0) {
      savings.push({
        productId,
        savings: diff,
        cheapestStoreId: sorted[0].storeId,
        expensiveStoreId: sorted[sorted.length - 1].storeId,
      });
    }
  });

  return savings.sort((a, b) => b.savings - a.savings);
}
