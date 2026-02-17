import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Camera, TrendingDown, ChevronRight, MapPin, Sparkles } from 'lucide-react';
import { usePriceStore } from '../store/priceStore';
import { products } from '../data/products';
import { stores } from '../data/stores';
import { getBiggestSavings, formatPrice } from '../utils/priceUtils';
import { categoryEmojis } from '../data/products';

const CATEGORIES = Object.entries(categoryEmojis);

export default function Home() {
  const navigate = useNavigate();
  const { prices } = usePriceStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof products>([]);

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q);
    if (q.length >= 2) {
      const filtered = products
        .filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const biggestSavings = getBiggestSavings(prices).slice(0, 3);

  const getProductName = (id: string) => products.find(p => p.id === id)?.name || id;
  const getStoreName = (id: string) => stores.find(s => s.id === id)?.chain || id;
  const getProductEmoji = (id: string) => products.find(p => p.id === id)?.imageEmoji || '🛒';

  // Recent comparisons (popular items)
  const popularItems = ['banana', 'eggs-lg', 'milk-whole', 'avocado', 'chicken-breast', 'sourdough'];

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-600 to-primary-500 px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-primary-100 text-sm font-medium">San Francisco</p>
            <h1 className="text-white text-2xl font-bold">GrocerySF</h1>
          </div>
          <div className="flex items-center gap-1 bg-primary-700/50 rounded-full px-3 py-1.5">
            <MapPin size={12} className="text-primary-200" />
            <span className="text-primary-100 text-xs">SF, CA</span>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="mt-4 relative">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              placeholder="Search groceries, compare prices..."
              className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white text-sm shadow-lg
                         focus:outline-none focus:ring-2 focus:ring-primary-200 placeholder-gray-400"
              autoComplete="off"
            />
          </div>

          {/* Autocomplete */}
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl z-10 overflow-hidden">
              {suggestions.map(product => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => navigate(`/item/${product.id}`)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 active:bg-gray-100 border-b border-gray-50 last:border-0"
                >
                  <span className="text-xl">{product.imageEmoji}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                    <p className="text-xs text-gray-400">{product.category} · {product.unit}</p>
                  </div>
                  <ChevronRight size={14} className="text-gray-300 ml-auto" />
                </button>
              ))}
            </div>
          )}
        </form>
      </div>

      <div className="px-4 -mt-3">
        {/* Scan Receipt Button */}
        <button
          onClick={() => navigate('/scan')}
          className="w-full bg-white rounded-2xl shadow-md p-4 mb-4 flex items-center gap-3 
                     border border-primary-100 active:scale-[0.98] transition-transform"
        >
          <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
            <Camera size={22} className="text-primary-600" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-gray-900">Scan Your Receipt</p>
            <p className="text-xs text-gray-500">Track prices automatically with OCR</p>
          </div>
          <div className="ml-auto bg-primary-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
            Try it
          </div>
        </button>

        {/* Biggest Savings Today */}
        {biggestSavings.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-amber-500" />
              <h2 className="text-base font-bold text-gray-900">Biggest Savings Today</h2>
            </div>
            <div className="space-y-2">
              {biggestSavings.map(({ productId, savings, cheapestStoreId, expensiveStoreId }) => (
                <button
                  key={productId}
                  onClick={() => navigate(`/item/${productId}`)}
                  className="w-full card p-3 flex items-center gap-3 active:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {getProductEmoji(productId)}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{getProductName(productId)}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {getStoreName(cheapestStoreId)} vs {getStoreName(expensiveStoreId)}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="flex items-center gap-1 text-emerald-600">
                      <TrendingDown size={14} />
                      <span className="font-bold text-sm">Save {formatPrice(savings)}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Browse by Category */}
        <div className="mb-5">
          <h2 className="text-base font-bold text-gray-900 mb-3">Browse by Category</h2>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map(([cat, emoji]) => (
              <button
                key={cat}
                onClick={() => navigate(`/search?category=${encodeURIComponent(cat)}`)}
                className="flex flex-col items-center gap-1 p-3 bg-white rounded-2xl shadow-sm 
                           border border-gray-100 active:scale-95 transition-transform"
              >
                <span className="text-2xl">{emoji}</span>
                <span className="text-[10px] text-gray-600 font-medium text-center leading-tight">
                  {cat.split('/')[0].trim()}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Items */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">Popular Comparisons</h2>
            <button
              onClick={() => navigate('/search')}
              className="text-primary-600 text-sm font-medium"
            >
              See all
            </button>
          </div>
          <div className="space-y-2">
            {popularItems.map(productId => {
              const product = products.find(p => p.id === productId);
              if (!product) return null;
              const productPrices = prices.filter(p => p.productId === productId);
              if (productPrices.length === 0) return null;
              
              const latestByStore = new Map<string, number>();
              productPrices
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .forEach(p => latestByStore.set(p.storeId, p.price));
              
              const allPrices = [...latestByStore.values()];
              const minP = Math.min(...allPrices);
              const maxP = Math.max(...allPrices);
              const cheapestStore = stores.find(s => s.id === [...latestByStore.entries()].find(([, v]) => v === minP)?.[0]);

              return (
                <button
                  key={productId}
                  onClick={() => navigate(`/item/${productId}`)}
                  className="w-full card p-3 flex items-center gap-3 active:bg-gray-50 transition-colors"
                >
                  <span className="text-2xl w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl flex-shrink-0">
                    {product.imageEmoji}
                  </span>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">
                      {cheapestStore?.chain} · {allPrices.length} stores
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-sm text-primary-600">{formatPrice(minP)}</p>
                    {maxP > minP && (
                      <p className="text-xs text-gray-400">up to {formatPrice(maxP)}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
