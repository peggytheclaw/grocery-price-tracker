import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal, X, ChevronRight } from 'lucide-react';
import { products, categories, categoryEmojis } from '../data/products';
import { stores, neighborhoods } from '../data/stores';
import { usePriceStore } from '../store/priceStore';
import { formatPrice } from '../utils/priceUtils';
import type { SortOption } from '../types';

export default function Search() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { getLatestPricesForProduct } = usePriceStore();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('price');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    if (q) setQuery(q);
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, selectedCategory]);

  // Enrich with price data
  const enrichedProducts = useMemo(() => {
    return filteredProducts.map(product => {
      let latestPrices = getLatestPricesForProduct(product.id);

      // Filter by neighborhood
      if (selectedNeighborhood !== 'all') {
        latestPrices = latestPrices.filter(p => {
          const store = stores.find(s => s.id === p.storeId);
          return store?.neighborhood === selectedNeighborhood;
        });
      }

      const priceValues = latestPrices.map(p => p.price);
      const minPrice = priceValues.length ? Math.min(...priceValues) : null;
      const maxPrice = priceValues.length ? Math.max(...priceValues) : null;
      const cheapestStore = minPrice !== null
        ? stores.find(s => s.id === latestPrices.find(p => p.price === minPrice)?.storeId)
        : null;

      return {
        product,
        latestPrices,
        minPrice,
        maxPrice,
        cheapestStore,
        storeCount: latestPrices.length,
        savings: maxPrice !== null && minPrice !== null ? maxPrice - minPrice : 0,
      };
    }).filter(item => item.storeCount > 0 || !selectedNeighborhood || selectedNeighborhood === 'all');
  }, [filteredProducts, selectedNeighborhood, getLatestPricesForProduct]);

  const sortedProducts = useMemo(() => {
    return [...enrichedProducts].sort((a, b) => {
      if (sortBy === 'price') {
        const ap = a.minPrice ?? Infinity;
        const bp = b.minPrice ?? Infinity;
        return ap - bp;
      }
      return 0;
    });
  }, [enrichedProducts, sortBy]);

  const handleSearch = (q: string) => {
    setQuery(q);
    setSearchParams(prev => {
      if (q) prev.set('q', q);
      else prev.delete('q');
      return prev;
    });
  };

  return (
    <div className="page-container">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-3 sticky top-0 z-40">
        <h1 className="text-xl font-bold text-gray-900 mb-3">Compare Prices</h1>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={e => handleSearch(e.target.value)}
              placeholder="Search any grocery item..."
              className="input pl-9 pr-8"
              autoFocus={!selectedCategory}
            />
            {query && (
              <button
                onClick={() => handleSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary px-3 flex items-center gap-1.5 ${showFilters ? '!bg-primary-50 !border-primary-300 !text-primary-700' : ''}`}
          >
            <SlidersHorizontal size={16} />
            <span>Filter</span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-3 space-y-3 pb-2">
            {/* Categories */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Category</p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`badge whitespace-nowrap ${!selectedCategory ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                >
                  All
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat === selectedCategory ? '' : cat)}
                    className={`badge whitespace-nowrap ${cat === selectedCategory ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {categoryEmojis[cat]} {cat.split('/')[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            {/* Neighborhood */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Neighborhood</p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                <button
                  onClick={() => setSelectedNeighborhood('all')}
                  className={`badge whitespace-nowrap ${selectedNeighborhood === 'all' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                >
                  All SF
                </button>
                {neighborhoods.map(n => (
                  <button
                    key={n}
                    onClick={() => setSelectedNeighborhood(n === selectedNeighborhood ? 'all' : n)}
                    className={`badge whitespace-nowrap ${n === selectedNeighborhood ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Sort by</p>
              <div className="flex gap-1.5">
                {(['price', 'distance', 'recent'] as SortOption[]).map(opt => (
                  <button
                    key={opt}
                    onClick={() => setSortBy(opt)}
                    className={`badge capitalize ${sortBy === opt ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active category filter badge */}
        {selectedCategory && !showFilters && (
          <div className="mt-2 flex gap-1.5">
            <span className="badge bg-primary-100 text-primary-700">
              {categoryEmojis[selectedCategory]} {selectedCategory}
              <button onClick={() => setSelectedCategory('')} className="ml-1">
                <X size={10} />
              </button>
            </span>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="px-4 pt-4">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-gray-500 font-medium">No items found</p>
            <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 mb-3">
              {sortedProducts.length} items · sorted by {sortBy}
            </p>
            <div className="space-y-2">
              {sortedProducts.map(({ product, minPrice, maxPrice, cheapestStore, storeCount, savings }) => (
                <button
                  key={product.id}
                  onClick={() => navigate(`/item/${product.id}`)}
                  className="w-full card p-3.5 flex items-center gap-3 text-left active:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {product.imageEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-sm text-gray-900 truncate">{product.name}</p>
                      {product.organic && (
                        <span className="badge bg-green-100 text-green-700 flex-shrink-0 text-[10px]">
                          🌿 Organic
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {product.unit} · {storeCount > 0 ? `${storeCount} stores` : 'No prices'}
                      {cheapestStore && ` · Best: ${cheapestStore.chain}`}
                    </p>
                    {savings > 0.01 && (
                      <p className="text-xs text-emerald-600 font-medium mt-0.5">
                        Save up to {formatPrice(savings)}
                      </p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    {minPrice !== null ? (
                      <>
                        <p className="font-bold text-primary-600">{formatPrice(minPrice)}</p>
                        {maxPrice !== null && maxPrice > minPrice && (
                          <p className="text-xs text-gray-400">–{formatPrice(maxPrice)}</p>
                        )}
                      </>
                    ) : (
                      <p className="text-xs text-gray-400">No data</p>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
