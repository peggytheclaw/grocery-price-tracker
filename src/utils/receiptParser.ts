import { products } from '../data/products';

// Patterns to ignore (tax, subtotals, etc.)
const IGNORE_PATTERNS = [
  /^(sub)?total/i,
  /^tax/i,
  /^change/i,
  /^cash/i,
  /^credit/i,
  /^debit/i,
  /^balance/i,
  /^payment/i,
  /^visa/i,
  /^mastercard/i,
  /^amex/i,
  /^thank/i,
  /^welcome/i,
  /^please/i,
  /^receipt/i,
  /^store/i,
  /^cashier/i,
  /^date/i,
  /^time/i,
  /^savings/i,
  /^loyalty/i,
  /^member/i,
  /^\d{4,}/,  // long numbers
  /^phone/i,
  /^address/i,
];

// Price pattern: number at end of line, with optional $
const PRICE_PATTERN = /\$?(\d+\.\d{2})\s*[TFN]?\s*$/;
// Remove common receipt noise from item names
const NOISE_CHARS = /[*#@]/g;

export interface ParsedReceiptLine {
  rawName: string;
  price: number;
  matched: boolean;
  productId?: string;
}

export function parseReceiptText(text: string): ParsedReceiptLine[] {
  const lines = text.split('\n');
  const items: ParsedReceiptLine[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.length < 3) continue;

    // Check if line should be ignored
    if (IGNORE_PATTERNS.some(p => p.test(line))) continue;

    // Try to extract price
    const priceMatch = line.match(PRICE_PATTERN);
    if (!priceMatch) continue;

    const price = parseFloat(priceMatch[1]);
    if (price <= 0 || price > 500) continue; // sanity check

    // Extract item name (everything before the price)
    const namePart = line
      .slice(0, line.lastIndexOf(priceMatch[0]))
      .trim()
      .replace(NOISE_CHARS, '')
      .trim();

    if (!namePart || namePart.length < 2) continue;

    // Skip if the name is just a number or very short
    if (/^\d+$/.test(namePart)) continue;

    // Try to match to known products
    const { matched, productId } = matchToProduct(namePart);

    items.push({
      rawName: cleanItemName(namePart),
      price,
      matched,
      productId,
    });
  }

  return items;
}

function cleanItemName(name: string): string {
  return name
    .replace(/\s+/g, ' ')
    .replace(/[^a-zA-Z0-9\s%\/&'.-]/g, '')
    .trim()
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function matchToProduct(rawName: string): { matched: boolean; productId?: string } {
  const normalizedName = rawName.toLowerCase();

  // Try exact or partial matches against product names
  const keywords: Record<string, string> = {
    'banana': 'banana',
    'apple': 'apple-gala',
    'avocado': 'avocado',
    'strawberry': 'strawberry',
    'spinach': 'spinach-org',
    'kale': 'kale-org',
    'broccoli': 'broccoli',
    'carrot': 'carrot',
    'tomato': 'tomato',
    'onion': 'onion-yellow',
    'garlic': 'garlic',
    'potato': 'potato-russet',
    'mushroom': 'mushroom',
    'egg': 'eggs-lg',
    'milk': 'milk-whole',
    'butter': 'butter-unsalted',
    'cheddar': 'cheddar',
    'cheese': 'cheddar',
    'yogurt': 'yogurt-greek',
    'chicken breast': 'chicken-breast',
    'ground beef': 'ground-beef-80',
    'salmon': 'salmon-atlantic',
    'shrimp': 'shrimp',
    'turkey': 'ground-turkey',
    'pasta': 'pasta-spaghetti',
    'spaghetti': 'pasta-spaghetti',
    'rice': 'rice-jasmine',
    'olive oil': 'olive-oil',
    'peanut butter': 'peanut-butter',
    'oat': 'oats-rolled',
    'honey': 'honey',
    'hummus': 'hummus',
    'chips': 'tortilla-chips',
    'bread': 'sourdough',
    'sourdough': 'sourdough',
    'tortilla': 'tortillas',
    'almond': 'almonds',
    'chocolate': 'dark-choc',
    'sparkling water': 'sparkling-water',
    'lacroix': 'sparkling-water',
    'orange juice': 'oj',
    'kombucha': 'kombucha',
    'granola': 'granola-bar',
    'cream cheese': 'cream-cheese',
    'sour cream': 'sour-cream',
    'blueberry': 'blueberry-org',
    'mango': 'mango',
    'frozen': 'frozen-berries',
    'pizza': 'frozen-pizza',
    'edamame': 'frozen-edamame',
    'ice cream': 'ice-cream-hd',
    'bagel': 'english-muffin',
    'english muffin': 'english-muffin',
    'croissant': 'croissant',
    'quinoa': 'quinoa',
    'coconut oil': 'coconut-oil',
    'popcorn': 'popcorn',
    'bean': 'canned-beans',
    'chickpea': 'chickpeas',
    'broth': 'chicken-broth',
    'salsa': 'salsa',
  };

  for (const [keyword, productId] of Object.entries(keywords)) {
    if (normalizedName.includes(keyword)) {
      return { matched: true, productId };
    }
  }

  // Try fuzzy match against product database
  for (const product of products) {
    if (normalizedName.includes(product.name.toLowerCase().split(' ')[0])) {
      return { matched: true, productId: product.id };
    }
  }

  return { matched: false };
}

// Demo receipt text for testing
export const DEMO_RECEIPT_TEXT = `
SAFEWAY
15 Marina Blvd
San Francisco, CA 94123
(415) 555-0123

DATE: 02/15/2026  TIME: 3:42PM
CASHIER: ALEX T.
TRANS#: 8847291

BANANAS          1.09
ORGANIC SPINACH  3.79 F
EGGS LARGE       3.99 F
WHOLE MILK       4.49 F
CHICKEN BREAST   11.98
PASTA SPAGHETTI  1.79 F
CANNED TOMATOES  3.49 F
BLACK BEANS      1.19 F
OLIVE OIL        9.99 F
PEANUT BUTTER    3.99 F
AVOCADO          2.99
CHERRY TOMATO    2.99 F
SOURDOUGH BREAD  4.49 F
HUMMUS           4.49 F
CHEDDAR CHEESE   4.49 F

               --------
SUBTOTAL        $63.63
TAX 9.875%       $2.87
TOTAL           $66.50

VISA CREDIT CARD $66.50
THANK YOU FOR SHOPPING AT SAFEWAY
`;
