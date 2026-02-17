import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ShoppingList, ShoppingListItem } from '../types';

interface ListStore {
  lists: ShoppingList[];
  activeListId: string | null;
  
  createList: (name: string) => string;
  deleteList: (id: string) => void;
  setActiveList: (id: string) => void;
  
  addItem: (listId: string, item: Omit<ShoppingListItem, 'id' | 'addedAt'>) => void;
  removeItem: (listId: string, itemId: string) => void;
  updateItemQuantity: (listId: string, itemId: string, qty: number) => void;
  clearList: (listId: string) => void;
  
  getActiveList: () => ShoppingList | undefined;
  addToActiveList: (productId: string, quantity?: number) => void;
  isInActiveList: (productId: string) => boolean;
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export const useListStore = create<ListStore>()(
  persist(
    (set, get) => ({
      lists: [],
      activeListId: null,

      createList: (name) => {
        const id = generateId();
        const list: ShoppingList = {
          id,
          name,
          items: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({
          lists: [...state.lists, list],
          activeListId: state.activeListId ?? id,
        }));
        return id;
      },

      deleteList: (id) => {
        set(state => ({
          lists: state.lists.filter(l => l.id !== id),
          activeListId: state.activeListId === id
            ? state.lists.find(l => l.id !== id)?.id ?? null
            : state.activeListId,
        }));
      },

      setActiveList: (id) => {
        set({ activeListId: id });
      },

      addItem: (listId, item) => {
        set(state => ({
          lists: state.lists.map(l => {
            if (l.id !== listId) return l;
            // Don't add duplicates
            const exists = l.items.find(i => i.productId === item.productId);
            if (exists) {
              return {
                ...l,
                items: l.items.map(i =>
                  i.productId === item.productId
                    ? { ...i, quantity: i.quantity + item.quantity }
                    : i
                ),
                updatedAt: new Date().toISOString(),
              };
            }
            return {
              ...l,
              items: [...l.items, { ...item, id: generateId(), addedAt: new Date().toISOString() }],
              updatedAt: new Date().toISOString(),
            };
          })
        }));
      },

      removeItem: (listId, itemId) => {
        set(state => ({
          lists: state.lists.map(l =>
            l.id !== listId ? l : {
              ...l,
              items: l.items.filter(i => i.id !== itemId),
              updatedAt: new Date().toISOString(),
            }
          )
        }));
      },

      updateItemQuantity: (listId, itemId, qty) => {
        set(state => ({
          lists: state.lists.map(l =>
            l.id !== listId ? l : {
              ...l,
              items: l.items.map(i =>
                i.id !== itemId ? i : { ...i, quantity: Math.max(1, qty) }
              ),
              updatedAt: new Date().toISOString(),
            }
          )
        }));
      },

      clearList: (listId) => {
        set(state => ({
          lists: state.lists.map(l =>
            l.id !== listId ? l : {
              ...l,
              items: [],
              updatedAt: new Date().toISOString(),
            }
          )
        }));
      },

      getActiveList: () => {
        const { lists, activeListId } = get();
        return lists.find(l => l.id === activeListId);
      },

      addToActiveList: (productId, quantity = 1) => {
        const { activeListId, createList, addItem } = get();
        let listId = activeListId;
        if (!listId) {
          listId = createList('My List');
        }
        addItem(listId, { productId, quantity });
      },

      isInActiveList: (productId) => {
        const list = get().getActiveList();
        return list?.items.some(i => i.productId === productId) ?? false;
      },
    }),
    {
      name: 'grocery-lists',
    }
  )
);
