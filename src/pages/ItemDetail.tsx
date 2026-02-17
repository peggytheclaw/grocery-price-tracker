import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Check, TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { products } from '../data/products';
import { stores } from '../data/stores';
import { usePriceStore } from '../store/priceStore';
import { useListStore } from '../store/listStore';
import { formatPrice, calculateDistance, SF_CENTER } from '../utils/priceUtils';
import PriceCard from '../components/PriceCard';
import PriceChart from '../components/PriceChart';

export default function ItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getLatestPricesForProduct, getPricesForProduct } = usePriceStore();
  const { isInActiveList, addToActiveList } = useListStore();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="text-center p-8">
          <p className="text-2xl mb-2">😕</p>
          <p className="text-gray-500">Product not found</p>
          <button onClick={() => navigate(-1)} className="btn-primary mt-4">Go Back</button>
        </div>
      </div>
    );
  }

  const latestPrices = getLatestPricesForProduct(product.id);
  const allPrices = getPricesForProduct(product.id);
  const inList = isInActiveList(product.id);

  // Sort by price
  const sortedPrices = [...latestPrices].sort((a, b) => a.price - b.price);
  const cheapestPrice = sortedPrices[0]?.price;
  const mostExpensivePrice = sortedPrices[sortedPrices.length - 1]?.price;
  const savings = mostExpensivePrice - cheapestPrice;

  // Price trend (avg across all stores over time)
  const avgTrend = (() => {
    if (allPrices.length < 2) return 'stable' as const;
    const sorted = [...allPrices].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const half = Math.floor(sorted.length / 2);
    const oldAvg = sorted.slice(0, half).reduce((s, p) => s + p.price, 0) / half;
    const newAvg = sorted.slice(half).reduce((s, p) => s + p.price, 0) / (sorted.length - half);
    const diff = (newAvg - oldAvg) / oldAvg;
    if (diff > 0.03) return 'up' as const;
    if (diff < -0.03) return 'down' as const;
    return 'stable' as const;
  })();

  const TrendIcon = avgTrend === 'up' ? TrendingUp : avgTrend === 'down' ? TrendingDown : Minus;
  const trendColor = avgTrend === 'up' ? 'text-red-500' : avgTrend === 'down' ? 'text-emerald-500' : 'text-gray-400';
  const trendLabel = avgTrend === 'up' ? 'Prices rising' : avgTrend === 'down' ? 'Prices falling' : 'Prices stable';

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-gray-600 mb-3"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
            {product.imageEmoji}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="badge bg-gray-100 text-gray-600">{product.category}</span>
              <span className="text-xs text-gray-400">per {product.unit}</span>
              {product.organic && (
                <span className="badge bg-green-100 text-green-700">🌿 Organic</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Price Summary Cards */}
        {sortedPrices.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-5">
            <div className="card p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Cheapest</p>
              <p className="text-xl font-bold text-primary-600">{formatPrice(cheapestPrice)}</p>
              <p className="text-[10px] text-gray-400 mt-0.5 truncate">
                {stores.find(s => s.id === sortedPrices[0].storeId)?.chain}
              </p>
            </div>
            <div className="card p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Average</p>
              <p className="text-xl font-bold text-gray-700">
                {formatPrice(sortedPrices.reduce((s, p) => s + p.price, 0) / sortedPrices.length)}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">{sortedPrices.length} stores</p>
            </div>
            <div className="card p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">Trend</p>
              <div className={`flex items-center justify-center gap-1 ${trendColor}`}>
                <TrendIcon size={18} strokeWidth={2.5} />
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5">{trendLabel}</p>
            </div>
          </div>
        )}

        {/* Savings Banner */}
        {savings > 0.01 && (
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 mb-5 flex items-center gap-2">
            <TrendingDown size={18} className="text-emerald-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Save {formatPrice(savings)} by choosing wisely
              </p>
              <p className="text-xs text-emerald-600">
                vs buying at {stores.find(s => s.id === sortedPrices[sortedPrices.length-1]?.storeId)?.chain}
              </p>
            </div>
          </div>
        )}

        {/* Price by Store */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900">Prices by Store</h2>
            <span className="text-xs text-gray-400">Cheapest first</span>
          </div>
          
          {sortedPrices.length === 0 ? (
            <div className="card p-6 text-center text-gray-400">
              <Info size={24} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">No prices tracked yet</p>
              <p className="text-xs mt-1">Scan a receipt to add prices</p>
            </div>
          ) : (
            sortedPrices.map((priceEntry, idx) => {
              const store = stores.find(s => s.id === priceEntry.storeId);
              if (!store) return null;
              const distance = calculateDistance(SF_CENTER.lat, SF_CENTER.lng, store.lat, store.lng);
              const savingsVsExpensive = mostExpensivePrice - priceEntry.price;

              return (
                <PriceCard
                  key={priceEntry.id}
                  store={store}
                  price={priceEntry.price}
                  date={priceEntry.date}
                  distance={distance}
                  isCheapest={idx === 0}
                  savingsVsMostExpensive={savingsVsExpensive > 0.01 ? savingsVsExpensive : undefined}
                  trend={avgTrend}
                />
              );
            })
          )}
        </div>

        {/* Price History Chart */}
        {allPrices.length >= 2 && sortedPrices.length > 0 && (
          <div className="mb-5">
            <h2 className="text-base font-bold text-gray-900 mb-3">Price History</h2>
            <div className="card p-4">
              <PriceChart
                prices={allPrices}
                storeId={sortedPrices[0].storeId}
                height={130}
              />
              {sortedPrices.length > 1 && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center">
                    Showing price history for {stores.find(s => s.id === sortedPrices[0].storeId)?.chain}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add to list */}
        <div className="pb-4">
          <button
            onClick={() => !inList && addToActiveList(product.id)}
            className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold
              ${inList
                ? 'bg-primary-50 text-primary-600 border-2 border-primary-200'
                : 'bg-primary-600 text-white active:bg-primary-700'
              } transition-all`}
          >
            {inList ? <Check size={18} /> : <Plus size={18} />}
            {inList ? 'Added to Shopping List' : 'Add to Shopping List'}
          </button>
        </div>
      </div>
    </div>
  );
}
