import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PriceEntry } from '../types';
import { priceEntries as seedPrices } from '../data/prices';

interface PriceStore {
  prices: PriceEntry[];
  addPriceEntries: (entries: PriceEntry[]) => void;
  addSinglePrice: (entry: PriceEntry) => void;
  getPricesForProduct: (productId: string) => PriceEntry[];
  getLatestPricesForProduct: (productId: string) => PriceEntry[];
  getLatestPriceAtStore: (productId: string, storeId: string) => PriceEntry | undefined;
  clearUserPrices: () => void;
}

export const usePriceStore = create<PriceStore>()(
  persist(
    (set, get) => ({
      prices: seedPrices,

      addPriceEntries: (entries) => {
        set(state => ({
          prices: [...state.prices, ...entries]
        }));
      },

      addSinglePrice: (entry) => {
        set(state => ({
          prices: [...state.prices, entry]
        }));
      },

      getPricesForProduct: (productId) => {
        return get().prices.filter(p => p.productId === productId);
      },

      getLatestPricesForProduct: (productId) => {
        const byStore = new Map<string, PriceEntry>();
        get().prices
          .filter(p => p.productId === productId)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .forEach(p => byStore.set(p.storeId, p));
        return [...byStore.values()];
      },

      getLatestPriceAtStore: (productId, storeId) => {
        return get().prices
          .filter(p => p.productId === productId && p.storeId === storeId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      },

      clearUserPrices: () => {
        set({ prices: seedPrices });
      },
    }),
    {
      name: 'grocery-prices',
      // Only persist user-added prices (source !== 'scraped') to keep storage small
      partialize: (state) => ({
        prices: state.prices.filter(p => p.source !== 'scraped')
      }),
      merge: (persisted: any, current) => ({
        ...current,
        prices: [...seedPrices, ...(persisted?.prices || [])]
      }),
    }
  )
);
