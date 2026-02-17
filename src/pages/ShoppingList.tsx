import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Minus, Zap, X, Check } from 'lucide-react';
import { useListStore } from '../store/listStore';
import { usePriceStore } from '../store/priceStore';
import { products } from '../data/products';
import { stores } from '../data/stores';
import { formatPrice, optimizeShoppingList } from '../utils/priceUtils';

export default function ShoppingList() {
  const navigate = useNavigate();
  const { lists, activeListId, getActiveList, addToActiveList, removeItem, updateItemQuantity, createList, clearList } = useListStore();
  const { prices } = usePriceStore();

  const [showOptimizer, setShowOptimizer] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeList = getActiveList();

  // Auto-create a list if none exists
  if (!activeListId && lists.length === 0) {
    createList('My Grocery List');
  }

  const listItems = activeList?.items || [];

  const searchResults = useMemo(() => {
    if (!searchQuery || searchQuery.length < 2) return [];
    return products
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 6);
  }, [searchQuery]);

  const optimizations = useMemo(() => {
    if (!showOptimizer || listItems.length === 0) return [];
    return optimizeShoppingList(
      listItems.map(i => ({ productId: i.productId, quantity: i.quantity })),
      prices
    ).sort((a, b) => a.totalCost - b.totalCost);
  }, [showOptimizer, listItems, prices]);

  const totalAtCheapest = useMemo(() => {
    if (listItems.length === 0) return 0;
    let total = 0;
    for (const item of listItems) {
      const itemPrices = prices
        .filter(p => p.productId === item.productId)
        .map(p => p.price);
      if (itemPrices.length > 0) {
        total += Math.min(...itemPrices) * item.quantity;
      }
    }
    return total;
  }, [listItems, prices]);

  return (
    <div className="page-container">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold text-gray-900">Shopping List</h1>
          <div className="flex gap-2">
            {listItems.length > 0 && (
              <button
                onClick={() => activeListId && clearList(activeListId)}
                className="text-gray-400 p-1"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>
        {activeList && (
          <p className="text-sm text-gray-500">{activeList.name} · {listItems.length} items</p>
        )}
      </div>

      <div className="px-4 pt-4">
        {/* Add Items Search */}
        <div className="mb-4">
          {showSearch ? (
            <div className="card p-3">
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for items to add..."
                  className="input flex-1"
                  autoFocus
                />
                <button onClick={() => { setShowSearch(false); setSearchQuery(''); }} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>
              {searchResults.length > 0 && (
                <div className="space-y-1">
                  {searchResults.map(product => {
                    const isAdded = listItems.some(i => i.productId === product.id);
                    const productPrices = prices.filter(p => p.productId === product.id).map(p => p.price);
                    const minPrice = productPrices.length ? Math.min(...productPrices) : null;
                    return (
                      <button
                        key={product.id}
                        onClick={() => { addToActiveList(product.id); setSearchQuery(''); }}
                        className={`w-full flex items-center gap-2 p-2.5 rounded-xl text-left
                          ${isAdded ? 'bg-primary-50' : 'hover:bg-gray-50'}`}
                      >
                        <span className="text-xl">{product.imageEmoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                          {minPrice && <p className="text-xs text-gray-400">from {formatPrice(minPrice)}</p>}
                        </div>
                        {isAdded ? (
                          <Check size={16} className="text-primary-600 flex-shrink-0" />
                        ) : (
                          <Plus size={16} className="text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowSearch(true)}
              className="w-full card p-3.5 flex items-center gap-2 text-primary-600 active:bg-gray-50"
            >
              <Plus size={18} />
              <span className="font-medium text-sm">Add items to list</span>
            </button>
          )}
        </div>

        {listItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🛒</div>
            <p className="text-gray-500 font-medium">Your list is empty</p>
            <p className="text-sm text-gray-400 mt-1">Add items to compare prices</p>
            <button
              onClick={() => setShowSearch(true)}
              className="btn-primary mt-4"
            >
              Add Items
            </button>
          </div>
        ) : (
          <>
            {/* List Items */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Items</p>
                {totalAtCheapest > 0 && (
                  <p className="text-xs text-gray-400">
                    Best total: <span className="font-bold text-primary-600">{formatPrice(totalAtCheapest)}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                {listItems.map(item => {
                  const product = products.find(p => p.id === item.productId);
                  if (!product) return null;
                  const productPrices = prices.filter(p => p.productId === item.productId);
                  const priceValues = productPrices.map(p => p.price);
                  const minPrice = priceValues.length ? Math.min(...priceValues) : null;
                  const cheapestStore = minPrice !== null
                    ? stores.find(s => s.id === productPrices.find(p => p.price === minPrice)?.storeId)
                    : null;

                  return (
                    <div key={item.id} className="card p-3 flex items-center gap-3">
                      <button
                        onClick={() => navigate(`/item/${product.id}`)}
                        className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      >
                        {product.imageEmoji}
                      </button>
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => navigate(`/item/${product.id}`)}
                          className="text-left w-full"
                        >
                          <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
                          {cheapestStore && minPrice && (
                            <p className="text-xs text-emerald-600">
                              Best: {formatPrice(minPrice)} @ {cheapestStore.chain}
                            </p>
                          )}
                        </button>
                      </div>
                      {/* Qty controls */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => item.quantity <= 1
                            ? removeItem(activeListId!, item.id)
                            : updateItemQuantity(activeListId!, item.id, item.quantity - 1)
                          }
                          className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center active:bg-gray-200"
                        >
                          {item.quantity <= 1 ? <Trash2 size={12} className="text-red-400" /> : <Minus size={12} />}
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateItemQuantity(activeListId!, item.id, item.quantity + 1)}
                          className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center active:bg-gray-200"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      {minPrice && (
                        <span className="text-sm font-bold text-gray-700 flex-shrink-0 w-14 text-right">
                          {formatPrice(minPrice * item.quantity)}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Optimize Button */}
            <button
              onClick={() => setShowOptimizer(!showOptimizer)}
              className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white
                         rounded-2xl p-4 flex items-center justify-center gap-2 font-semibold
                         shadow-md shadow-primary-100 active:from-primary-700 active:to-primary-600 mb-4"
            >
              <Zap size={18} />
              {showOptimizer ? 'Hide Optimizer' : 'Optimize: Find Best Store'}
            </button>

            {/* Optimizer Results */}
            {showOptimizer && optimizations.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Where to shop
                </p>
                {optimizations.slice(0, 5).map((opt, idx) => (
                  <div key={opt.store.id} className={`card p-4 mb-2 ${idx === 0 ? 'border-2 border-primary-200 bg-primary-50' : ''}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{opt.store.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{opt.store.chain}</p>
                          {idx === 0 && (
                            <span className="badge bg-primary-100 text-primary-700">Best total</span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">
                          {opt.itemsCovered}/{opt.totalItems} items · {opt.store.neighborhood}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">{formatPrice(opt.totalCost)}</p>
                        {idx > 0 && optimizations[0].totalCost > 0 && (
                          <p className="text-xs text-red-400">
                            +{formatPrice(opt.totalCost - optimizations[0].totalCost)} more
                          </p>
                        )}
                      </div>
                    </div>
                    {/* Per-item breakdown */}
                    <div className="space-y-1 pt-2 border-t border-gray-100">
                      {opt.itemDetails.filter(i => i.price > 0).map(item => (
                        <div key={item.product.id} className="flex items-center justify-between text-xs">
                          <span className="text-gray-600 flex items-center gap-1">
                            {item.isCheapest && <span className="text-primary-500">★</span>}
                            {item.product.name}
                          </span>
                          <span className={`font-medium ${item.isCheapest ? 'text-primary-600' : 'text-gray-500'}`}>
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="text-xs text-gray-400 text-center mt-2">
                  ★ = cheapest for that item
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
