import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Receipt } from '../types';

interface ReceiptStore {
  receipts: Receipt[];
  addReceipt: (receipt: Receipt) => void;
  removeReceipt: (id: string) => void;
  getReceiptById: (id: string) => Receipt | undefined;
  clearReceipts: () => void;
}

export const useReceiptStore = create<ReceiptStore>()(
  persist(
    (set, get) => ({
      receipts: [],

      addReceipt: (receipt) => {
        set(state => ({
          receipts: [receipt, ...state.receipts]
        }));
      },

      removeReceipt: (id) => {
        set(state => ({
          receipts: state.receipts.filter(r => r.id !== id)
        }));
      },

      getReceiptById: (id) => {
        return get().receipts.find(r => r.id === id);
      },

      clearReceipts: () => {
        set({ receipts: [] });
      },
    }),
    {
      name: 'grocery-receipts',
    }
  )
);
