import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, X, Check, ChevronDown, Loader2, Sparkles, FlaskConical } from 'lucide-react';
import { recognizeReceipt } from '../utils/ocr';
import { parseReceiptText, DEMO_RECEIPT_TEXT, type ParsedReceiptLine } from '../utils/receiptParser';
import { stores } from '../data/stores';
import { products } from '../data/products';
import { usePriceStore } from '../store/priceStore';
import { useReceiptStore } from '../store/receiptStore';
import type { Receipt, PriceEntry } from '../types';

type ScanState = 'idle' | 'processing' | 'reviewing' | 'saving' | 'done';

export default function Scanner() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addPriceEntries } = usePriceStore();
  const { addReceipt } = useReceiptStore();

  const [scanState, setScanState] = useState<ScanState>('idle');
  const [progress, setProgress] = useState(0);
  const [parsedItems, setParsedItems] = useState<ParsedReceiptLine[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0].id);
  const [showStoreSelector, setShowStoreSelector] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedStore = stores.find(s => s.id === selectedStoreId) || stores[0];

  const processReceipt = useCallback(async (imageFile: File) => {
    setScanState('processing');
    setProgress(0);
    setErrorMsg(null);

    try {
      const url = URL.createObjectURL(imageFile);
      setImageUrl(url);

      const { text, confidence } = await recognizeReceipt(imageFile, setProgress);
      console.log('OCR confidence:', confidence, '%');

      const items = parseReceiptText(text);

      if (items.length === 0) {
        setErrorMsg('Could not find any items on the receipt. Try a clearer photo or use Demo Mode.');
        setScanState('idle');
        return;
      }

      setParsedItems(items);
      setScanState('reviewing');
    } catch (err) {
      console.error('OCR error:', err);
      setErrorMsg('OCR failed. Please try again or use Demo Mode.');
      setScanState('idle');
    }
  }, []);

  const loadDemo = useCallback(() => {
    setScanState('processing');
    setProgress(0);
    setErrorMsg(null);
    setImageUrl(null);

    // Simulate processing
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      const items = parseReceiptText(DEMO_RECEIPT_TEXT);
      setParsedItems(items);
      setScanState('reviewing');
      setSelectedStoreId('safeway-marina'); // demo is from Safeway Marina
    }, 2000);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processReceipt(file);
  };

  const handleRemoveItem = (index: number) => {
    setParsedItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setScanState('saving');

    const now = new Date().toISOString().split('T')[0];
    const newPriceEntries: PriceEntry[] = [];

    for (const item of parsedItems) {
      if (!item.productId) continue;
      newPriceEntries.push({
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        productId: item.productId,
        storeId: selectedStoreId,
        price: item.price,
        unit: '',
        date: now,
        source: 'receipt',
      });
    }

    const receipt: Receipt = {
      id: `receipt-${Date.now()}`,
      storeId: selectedStoreId,
      date: now,
      items: parsedItems.map(item => ({
        productId: item.productId,
        rawName: item.rawName,
        price: item.price,
        quantity: 1,
      })),
      total: parsedItems.reduce((s, i) => s + i.price, 0),
      imageUrl: imageUrl || undefined,
      source: imageUrl ? 'ocr' : 'demo',
    };

    addPriceEntries(newPriceEntries);
    addReceipt(receipt);

    setScanState('done');
    setTimeout(() => navigate('/history'), 1500);
  };

  const handleReset = () => {
    setScanState('idle');
    setParsedItems([]);
    setImageUrl(null);
    setProgress(0);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="page-container">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Scan Receipt</h1>
          {scanState !== 'idle' && (
            <button onClick={handleReset} className="text-gray-400 p-1">
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Idle State */}
        {scanState === 'idle' && (
          <>
            {errorMsg && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-4 text-sm text-red-600">
                {errorMsg}
              </div>
            )}

            {/* Upload Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-primary-200 rounded-2xl p-8 text-center
                         bg-primary-50/50 active:bg-primary-50 cursor-pointer transition-colors mb-4"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Camera size={28} className="text-primary-600" />
              </div>
              <p className="font-semibold text-gray-900 mb-1">Take a photo of your receipt</p>
              <p className="text-sm text-gray-500 mb-3">
                Our OCR technology will automatically extract all items and prices
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <Upload size={12} />
                <span>Tap to select photo or take picture</span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {/* Demo Mode */}
            <div className="card p-4 mb-4 bg-amber-50 border-amber-100">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FlaskConical size={18} className="text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm mb-0.5">Demo Mode</p>
                  <p className="text-xs text-gray-600 mb-3">
                    Try the OCR experience with a sample Safeway receipt — no photo needed.
                  </p>
                  <button
                    onClick={loadDemo}
                    className="btn-primary w-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center gap-2"
                  >
                    <Sparkles size={14} />
                    Load Sample Receipt
                  </button>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="card p-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">📸 Tips for best results</p>
              <ul className="text-xs text-gray-500 space-y-1.5">
                <li className="flex gap-2"><span>✓</span> Good lighting, no shadows</li>
                <li className="flex gap-2"><span>✓</span> Receipt flat and fully visible</li>
                <li className="flex gap-2"><span>✓</span> Camera held directly above</li>
                <li className="flex gap-2"><span>✓</span> All text in focus</li>
              </ul>
            </div>
          </>
        )}

        {/* Processing State */}
        {scanState === 'processing' && (
          <div className="text-center py-12">
            {imageUrl && (
              <div className="w-32 h-40 mx-auto mb-6 rounded-xl overflow-hidden shadow-lg">
                <img src={imageUrl} alt="Receipt" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Loader2 size={28} className="text-primary-600 animate-spin" />
            </div>
            <p className="font-semibold text-gray-900 mb-2 animate-scan">
              {imageUrl ? 'Reading your receipt...' : 'Loading demo...'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              {imageUrl ? 'OCR powered by Tesseract.js' : 'Preparing sample data'}
            </p>
            <div className="bg-gray-100 rounded-full h-2 mx-8 overflow-hidden">
              <div
                className="bg-primary-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">{Math.round(Math.min(progress, 100))}%</p>
          </div>
        )}

        {/* Review State */}
        {scanState === 'reviewing' && (
          <>
            {/* Store Selector */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Store</p>
              <button
                onClick={() => setShowStoreSelector(!showStoreSelector)}
                className="w-full card p-3 flex items-center gap-3 active:bg-gray-50"
              >
                <span className="text-2xl">{selectedStore.emoji}</span>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-gray-900">{selectedStore.name}</p>
                  <p className="text-xs text-gray-500">{selectedStore.neighborhood} · {selectedStore.address}</p>
                </div>
                <ChevronDown size={16} className={`text-gray-400 transition-transform ${showStoreSelector ? 'rotate-180' : ''}`} />
              </button>

              {showStoreSelector && (
                <div className="card mt-1 overflow-auto max-h-48">
                  {stores.map(store => (
                    <button
                      key={store.id}
                      onClick={() => { setSelectedStoreId(store.id); setShowStoreSelector(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2.5 text-left
                        border-b border-gray-50 last:border-0
                        ${store.id === selectedStoreId ? 'bg-primary-50' : 'hover:bg-gray-50'}`}
                    >
                      <span>{store.emoji}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{store.name}</p>
                        <p className="text-xs text-gray-400">{store.neighborhood}</p>
                      </div>
                      {store.id === selectedStoreId && (
                        <Check size={14} className="text-primary-600 ml-auto" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Items */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Items Found ({parsedItems.length})
                </p>
                <p className="text-xs text-gray-400">
                  Total: ${parsedItems.reduce((s, i) => s + i.price, 0).toFixed(2)}
                </p>
              </div>

              <div className="space-y-1.5">
                {parsedItems.map((item, i) => {
                  const matchedProduct = item.productId ? products.find(p => p.id === item.productId) : null;
                  return (
                    <div key={i} className="card p-3 flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0
                        ${item.matched ? 'bg-primary-50' : 'bg-gray-50'}`}>
                        {matchedProduct?.imageEmoji || '📦'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.rawName}</p>
                        {matchedProduct && (
                          <p className="text-xs text-primary-600">→ {matchedProduct.name}</p>
                        )}
                        {!matchedProduct && (
                          <p className="text-xs text-gray-400">Unmatched item</p>
                        )}
                      </div>
                      <span className="font-bold text-sm text-gray-900 flex-shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                      <button
                        onClick={() => handleRemoveItem(i)}
                        className="text-gray-300 active:text-red-400 flex-shrink-0"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pb-4">
              <button onClick={handleSave} className="btn-primary w-full flex items-center justify-center gap-2">
                <Check size={16} />
                Save {parsedItems.filter(i => i.productId).length} Price Updates
              </button>
              <button onClick={handleReset} className="btn-secondary w-full">
                Discard & Start Over
              </button>
            </div>
          </>
        )}

        {/* Done State */}
        {(scanState === 'saving' || scanState === 'done') && (
          <div className="text-center py-16">
            <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center
              ${scanState === 'done' ? 'bg-primary-100' : 'bg-gray-50'}`}>
              {scanState === 'done'
                ? <Check size={36} className="text-primary-600" strokeWidth={2.5} />
                : <Loader2 size={28} className="text-primary-400 animate-spin" />}
            </div>
            <p className="text-lg font-bold text-gray-900">
              {scanState === 'done' ? 'Prices Saved!' : 'Saving...'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {scanState === 'done' ? 'Your price data has been updated' : 'Please wait...'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
