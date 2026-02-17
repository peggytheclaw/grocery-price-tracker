import type { PriceEntry } from '../types';
import { stores } from '../data/stores';
import { formatPrice } from '../utils/priceUtils';

interface PriceChartProps {
  prices: PriceEntry[];
  storeId: string;
  height?: number;
}

export default function PriceChart({ prices, storeId, height = 120 }: PriceChartProps) {
  const storePrices = prices
    .filter(p => p.storeId === storeId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (storePrices.length === 0) {
    return (
      <div className="flex items-center justify-center h-20 text-sm text-gray-400">
        No price history available
      </div>
    );
  }

  // If only one data point, add a duplicated point for visualization
  const chartData = storePrices.length === 1
    ? [storePrices[0], storePrices[0]]
    : storePrices;

  const prices_arr = chartData.map(p => p.price);
  const minPrice = Math.min(...prices_arr) * 0.95;
  const maxPrice = Math.max(...prices_arr) * 1.05;
  const priceRange = maxPrice - minPrice || 1;

  const width = 300;
  const padding = { top: 10, right: 10, bottom: 25, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Calculate points
  const points = chartData.map((entry, i) => {
    const x = chartData.length === 1 ? chartWidth / 2 : (i / (chartData.length - 1)) * chartWidth;
    const y = chartHeight - ((entry.price - minPrice) / priceRange) * chartHeight;
    return { x: x + padding.left, y: y + padding.top, price: entry.price, date: entry.date };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  // Fill path
  const fillD = `${pathD} L ${points[points.length-1].x.toFixed(1)} ${(chartHeight + padding.top).toFixed(1)} L ${points[0].x.toFixed(1)} ${(chartHeight + padding.top).toFixed(1)} Z`;

  const store = stores.find(s => s.id === storeId);
  const latestPrice = storePrices[storePrices.length - 1].price;
  const firstPrice = storePrices[0].price;
  const trend = latestPrice > firstPrice ? 'up' : latestPrice < firstPrice ? 'down' : 'stable';
  const trendColor = trend === 'up' ? '#ef4444' : trend === 'down' ? '#22c55e' : '#6b7280';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{store?.name || storeId}</span>
        <span className="text-sm font-bold" style={{ color: trendColor }}>
          {formatPrice(latestPrice)}
          {storePrices.length > 1 && (
            <span className="text-xs ml-1">
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
            </span>
          )}
        </span>
      </div>
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
          const y = padding.top + (1 - ratio) * chartHeight;
          const price = minPrice + ratio * priceRange;
          return (
            <g key={ratio}>
              <line
                x1={padding.left}
                y1={y}
                x2={padding.left + chartWidth}
                y2={y}
                stroke="#f3f4f6"
                strokeWidth="1"
              />
              <text
                x={padding.left - 4}
                y={y + 4}
                fontSize="9"
                fill="#9ca3af"
                textAnchor="end"
              >
                ${price.toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* Fill */}
        <path d={fillD} fill="#22c55e" fillOpacity="0.08" />

        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke="#22c55e"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4" fill="white" stroke="#22c55e" strokeWidth="2" />
          </g>
        ))}

        {/* X-axis labels */}
        {storePrices.length > 1 && [0, storePrices.length - 1].map(i => {
          const p = points[i];
          const date = new Date(storePrices[i].date);
          const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          return (
            <text
              key={i}
              x={p.x}
              y={height - 2}
              fontSize="9"
              fill="#9ca3af"
              textAnchor={i === 0 ? 'start' : 'end'}
            >
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// Mini sparkline for dashboard
export function MiniSparkline({ prices }: { prices: number[] }) {
  if (prices.length < 2) return null;
  
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const w = 48;
  const h = 24;
  
  const pts = prices.map((p, i) => {
    const x = (i / (prices.length - 1)) * w;
    const y = h - ((p - min) / range) * (h - 4) - 2;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const trend = prices[prices.length - 1] >= prices[0];
  const color = trend ? '#ef4444' : '#22c55e';

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
