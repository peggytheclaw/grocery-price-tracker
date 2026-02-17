import { TrendingDown, TrendingUp, Minus, MapPin, Clock } from 'lucide-react';
import { formatPrice, formatDate, formatDistance } from '../utils/priceUtils';
import type { Store } from '../types';

interface PriceCardProps {
  store: Store;
  price: number;
  date: string;
  distance?: number;
  isCheapest?: boolean;
  savingsVsMostExpensive?: number;
  trend?: 'up' | 'down' | 'stable';
  onClick?: () => void;
  compact?: boolean;
}

export default function PriceCard({
  store,
  price,
  date,
  distance,
  isCheapest,
  savingsVsMostExpensive,
  trend,
  onClick,
  compact = false,
}: PriceCardProps) {
  const tierColors = {
    budget: 'bg-blue-50 border-blue-100',
    mid: 'bg-gray-50 border-gray-100',
    premium: 'bg-amber-50 border-amber-100',
  };

  return (
    <div
      onClick={onClick}
      className={`
        card p-3 mb-2 border-2 transition-all duration-150
        ${isCheapest ? 'border-primary-300 bg-primary-50' : tierColors[store.tier]}
        ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}
        animate-fade-in-up
      `}
    >
      <div className="flex items-center justify-between">
        {/* Store Info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className={`
            w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0
            ${isCheapest ? 'bg-primary-100' : 'bg-white shadow-sm'}
          `}>
            {store.emoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm text-gray-900 truncate">
                {store.chain}
              </span>
              {isCheapest && (
                <span className="badge bg-primary-100 text-primary-700 flex-shrink-0">
                  Best price
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              {distance !== undefined && (
                <span className="flex items-center gap-0.5 text-xs text-gray-500">
                  <MapPin size={10} />
                  {formatDistance(distance)}
                </span>
              )}
              <span className="flex items-center gap-0.5 text-xs text-gray-400">
                <Clock size={10} />
                {formatDate(date)}
              </span>
            </div>
            {!compact && (
              <p className="text-xs text-gray-400 truncate mt-0.5">{store.neighborhood}</p>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="text-right flex-shrink-0 ml-3">
          <div className="flex items-center gap-1 justify-end">
            {trend && trend !== 'stable' && (
              trend === 'up'
                ? <TrendingUp size={14} className="text-red-400" />
                : <TrendingDown size={14} className="text-emerald-500" />
            )}
            {trend === 'stable' && <Minus size={14} className="text-gray-300" />}
            <span className={`text-xl font-bold ${isCheapest ? 'text-primary-700' : 'text-gray-900'}`}>
              {formatPrice(price)}
            </span>
          </div>
          {savingsVsMostExpensive !== undefined && savingsVsMostExpensive > 0 && (
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
              Save {formatPrice(savingsVsMostExpensive)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
