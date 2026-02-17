# 🛒 GrocerySF — San Francisco Grocery Price Tracker

A mobile-first React app for tracking and comparing grocery prices across San Francisco stores. Scan receipts with browser-based OCR, compare prices, and optimize your shopping list.

![GrocerySF](https://img.shields.io/badge/React-18-61dafb?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06b6d4?logo=tailwindcss) ![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite)

## ✨ Features

### 📸 Receipt Scanner (OCR)
- **Browser-based OCR** powered by [Tesseract.js](https://tesseract.projectnaptha.com/) — no backend required
- Take a photo of any grocery receipt → automatically extracts items and prices
- Smart item matching against the product database
- **Demo Mode** — try the full OCR experience with a sample Safeway receipt

### 🔍 Price Comparison Search
- Search 80+ grocery items
- Compare prices across 17 SF store locations
- Filter by neighborhood, store type
- See savings vs most expensive option
- Sort by price, distance, or recency

### 📊 Item Detail & Price History
- Visual price charts per store
- Price trend indicator (rising/falling/stable)
- All current prices sorted cheapest first

### 🛒 Shopping List Optimizer
- Build a shopping list from the price database
- **Smart optimizer** calculates which store gives the best total price for your entire list
- Per-item breakdown showing which store is cheapest for each item
- Quantity tracking

### 🧾 Receipt History
- All scanned receipts saved locally
- Expand to see itemized breakdown
- Running totals and spending stats

## 🏪 SF Grocery Stores Included

| Store | Locations |
|-------|-----------|
| Safeway | Marina, Castro, Potrero Hill |
| Whole Foods | Lower Haight, SoMa (4th St) |
| Trader Joe's | Masonic, Stonestown, North Beach |
| Rainbow Grocery | Mission |
| Bi-Rite Market | Mission, Divisadero (NoPa) |
| Costco | SoMa |
| Target | Metreon (SoMa) |
| Sprouts | Bernal Heights |
| Lucky Supermarkets | Excelsior, Portola |
| Smart & Final | Mission, Bayview |

## 📦 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** — mobile-first, utility-first styling
- **Zustand** — lightweight state management with localStorage persistence
- **React Router** — client-side navigation
- **Tesseract.js** — browser-based OCR (no API key, no backend)
- **Lucide React** — icon library

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/peggytheclaw/grocery-price-tracker.git
cd grocery-price-tracker

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

For the best mobile experience, open in Chrome DevTools with a mobile viewport (iPhone 14 Pro works great).

### Production Build

```bash
npm run build
npm run preview
```

## 📱 Mobile-First Design

The app is designed to be used in a grocery store:
- **Large touch targets** — easy to tap while holding phone
- **Bottom navigation** — thumb-accessible
- **Fresh green color scheme** — grocery app aesthetic
- Optimized for iPhone/Android viewports
- PWA-ready (add to home screen)

## 🗂️ Project Structure

```
src/
├── components/
│   ├── BottomNav.tsx       # Mobile tab bar
│   ├── PriceCard.tsx       # Store price display card
│   ├── PriceChart.tsx      # SVG price history chart
│   └── ReceiptScanner.tsx  # OCR upload component
├── pages/
│   ├── Home.tsx            # Dashboard with search & savings
│   ├── Scanner.tsx         # Receipt OCR scanner
│   ├── Search.tsx          # Price comparison search
│   ├── ItemDetail.tsx      # Product detail + price history
│   ├── ShoppingList.tsx    # List builder + store optimizer
│   └── History.tsx         # Scanned receipts log
├── store/
│   ├── priceStore.ts       # Zustand: price entries
│   ├── receiptStore.ts     # Zustand: scanned receipts
│   └── listStore.ts        # Zustand: shopping lists
├── data/
│   ├── stores.ts           # 17 SF store locations (real addresses)
│   ├── products.ts         # 80+ grocery products
│   └── prices.ts           # 400+ price entries across stores
├── utils/
│   ├── ocr.ts              # Tesseract.js wrapper
│   ├── receiptParser.ts    # Text → structured items
│   └── priceUtils.ts       # Price calculations & formatting
└── types/
    └── index.ts            # TypeScript interfaces
```

## 💾 Data Architecture

All data is stored in **localStorage** — no backend needed.

- **Seed data**: 80+ products × 3-5 stores each = 400+ realistic SF price points
- **User data**: Receipt scans and manual price entries merge with seed data
- **Persistence**: Zustand `persist` middleware handles localStorage sync automatically

### Price Tiers (reflects real SF pricing)
- 🟢 **Budget**: Lucky, Smart & Final, Costco — lowest baseline prices
- 🟡 **Mid**: Safeway, Target, Trader Joe's, Sprouts — 15-25% above budget
- 🔴 **Premium**: Whole Foods, Bi-Rite, Rainbow — 30-60% above budget

Trader Joe's own-brand items are priced competitively even vs budget stores. Rainbow Grocery is competitive on organic items vs Whole Foods.

## 🔬 OCR Implementation

The receipt scanner uses [Tesseract.js](https://tesseract.projectnaptha.com/) for 100% client-side OCR:

```typescript
const { data: { text } } = await Tesseract.recognize(imageFile, 'eng');
```

Receipt parsing looks for lines matching:
- `ITEM NAME    $X.XX` (standard format)
- `ITEM NAME X.XX F` (tax indicator suffix)
- Ignores: SUBTOTAL, TAX, TOTAL, PAYMENT lines

Items are fuzzy-matched against the product database to enable price tracking.

## 🌉 SF-Specific Details

- Real store addresses and neighborhoods (Marina, Castro, Mission, SoMa, etc.)
- Actual GPS coordinates for distance calculations
- Realistic SF price points (produce at Bi-Rite Mission really does cost that much 😅)
- Neighborhood filter to find stores in your area

## 📝 License

MIT — built as a portfolio project by [Peggy](https://github.com/peggytheclaw).
