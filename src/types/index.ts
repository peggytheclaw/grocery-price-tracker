export interface Product {
  id: string;
  name: string;
  category: string;
  unit: string; // 'lb', 'oz', 'each', 'gallon', 'dozen', 'pint', 'qt', 'bag', 'bunch', 'loaf', 'can', 'box', 'bottle', 'pack'
  imageEmoji?: string;
  organic?: boolean;
  brand?: string;
}

export interface PriceEntry {
  id: string;
  productId: string;
  storeId: string;
  price: number;
  unit: string;
  date: string; // ISO date string
  source: 'receipt' | 'manual' | 'scraped';
  notes?: string;
}

export interface Store {
  id: string;
  name: string;
  chain: string;
  address: string;
  neighborhood: string;
  lat: number;
  lng: number;
  hours: string;
  emoji?: string;
  tier: 'budget' | 'mid' | 'premium'; // for display
}

export interface ReceiptItem {
  productId?: string;
  rawName: string;
  price: number;
  quantity: number;
  matched?: boolean;
}

export interface Receipt {
  id: string;
  storeId: string;
  date: string;
  items: ReceiptItem[];
  total: number;
  imageUrl?: string;
  source: 'ocr' | 'manual' | 'demo';
}

export interface ShoppingListItem {
  id: string;
  productId: string;
  quantity: number;
  addedAt: string;
  targetPrice?: number;
}

export interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingListItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PriceComparison {
  product: Product;
  prices: Array<{
    store: Store;
    price: PriceEntry;
    distance?: number;
  }>;
  cheapest: Store;
  mostExpensive: Store;
  savings: number;
  averagePrice: number;
  trend: 'up' | 'down' | 'stable';
}

export interface StoreOptimization {
  store: Store;
  totalCost: number;
  itemsCovered: number;
  totalItems: number;
  itemDetails: Array<{
    product: Product;
    price: number;
    isCheapest: boolean;
  }>;
}

export type Category = 
  | 'Produce'
  | 'Dairy & Eggs'
  | 'Meat & Seafood'
  | 'Pantry / Dry Goods'
  | 'Beverages'
  | 'Frozen Foods'
  | 'Bread & Bakery'
  | 'Snacks'
  | 'Other';

export type SortOption = 'price' | 'distance' | 'recent';
export type FilterNeighborhood = string | 'all';
