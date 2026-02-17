import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Trash2, ShoppingBag } from 'lucide-react';
import { useReceiptStore } from '../store/receiptStore';
import { stores } from '../data/stores';
import { products } from '../data/products';
import { formatPrice, formatDate } from '../utils/priceUtils';

export default function History() {
  const navigate = useNavigate();
  const { receipts, removeReceipt } = useReceiptStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const sortedReceipts = [...receipts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="page-container">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 sticky top-0 z-40">
        <h1 className="text-xl font-bold text-gray-900">Receipt History</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {receipts.length} receipt{receipts.length !== 1 ? 's' : ''} scanned
        </p>
      </div>

      <div className="px-4 pt-4">
        {sortedReceipts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🧾</div>
            <p className="text-gray-500 font-medium">No receipts yet</p>
            <p className="text-sm text-gray-400 mt-1">Scan your first receipt to track prices</p>
            <button
              onClick={() => navigate('/scan')}
              className="btn-primary mt-4"
            >
              Scan Receipt
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {sortedReceipts.map(receipt => {
              const store = stores.find(s => s.id === receipt.storeId);
              const isExpanded = expandedId === receipt.id;
              const matchedItems = receipt.items.filter(i => i.productId);

              return (
                <div key={receipt.id} className="card overflow-hidden">
                  {/* Receipt Header */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : receipt.id)}
                    className="w-full p-4 flex items-center gap-3 text-left active:bg-gray-50"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0
                      ${receipt.source === 'demo' ? 'bg-amber-50' : 'bg-primary-50'}`}>
                      {store?.emoji || '🏪'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="font-semibold text-sm text-gray-900">{store?.name || 'Unknown Store'}</p>
                        {receipt.source === 'demo' && (
                          <span className="badge bg-amber-100 text-amber-700 text-[10px]">Demo</span>
                        )}
                        {receipt.source === 'ocr' && (
                          <span className="badge bg-blue-100 text-blue-700 text-[10px]">OCR</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {formatDate(receipt.date)} · {receipt.items.length} items ·{' '}
                        {matchedItems.length} matched
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-gray-900">{formatPrice(receipt.total)}</p>
                      {isExpanded
                        ? <ChevronUp size={16} className="text-gray-400 ml-auto mt-1" />
                        : <ChevronDown size={16} className="text-gray-400 ml-auto mt-1" />}
                    </div>
                  </button>

                  {/* Expanded Items */}
                  {isExpanded && (
                    <div className="border-t border-gray-100">
                      {/* Receipt image if available */}
                      {receipt.imageUrl && (
                        <div className="p-3 pb-0">
                          <img
                            src={receipt.imageUrl}
                            alt="Receipt"
                            className="w-full h-32 object-cover rounded-xl"
                          />
                        </div>
                      )}

                      {/* Items list */}
                      <div className="p-3">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                          Items
                        </p>
                        <div className="space-y-1.5">
                          {receipt.items.map((item, idx) => {
                            const product = item.productId ? products.find(p => p.id === item.productId) : null;
                            return (
                              <div key={idx} className="flex items-center gap-2">
                                <span className="text-sm flex-shrink-0">
                                  {product?.imageEmoji || '📦'}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs text-gray-700 truncate">
                                    {product?.name || item.rawName}
                                  </p>
                                  {product && (
                                    <p className="text-[10px] text-gray-400">{product.category}</p>
                                  )}
                                </div>
                                <span className="text-xs font-semibold text-gray-700 flex-shrink-0">
                                  {formatPrice(item.price)}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Total */}
                        <div className="mt-3 pt-2 border-t border-gray-100 flex justify-between">
                          <span className="text-sm font-semibold text-gray-700">Total</span>
                          <span className="text-sm font-bold text-gray-900">{formatPrice(receipt.total)}</span>
                        </div>

                        {/* Actions */}
                        <div className="mt-3 flex gap-2">
                          <button
                            onClick={() => navigate(`/search`)}
                            className="flex-1 btn-secondary text-xs py-2 flex items-center justify-center gap-1"
                          >
                            <ShoppingBag size={12} />
                            Compare Prices
                          </button>
                          <button
                            onClick={() => removeReceipt(receipt.id)}
                            className="btn-secondary text-xs py-2 px-3 text-red-400 border-red-100"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Stats */}
        {receipts.length > 0 && (
          <div className="mt-4 card p-4 bg-gray-50">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Summary</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{receipts.length}</p>
                <p className="text-xs text-gray-500">Receipts</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">
                  {receipts.reduce((s, r) => s + r.items.length, 0)}
                </p>
                <p className="text-xs text-gray-500">Items tracked</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-primary-600">
                  {formatPrice(receipts.reduce((s, r) => s + r.total, 0))}
                </p>
                <p className="text-xs text-gray-500">Total spent</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
