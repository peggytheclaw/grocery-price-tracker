import type { Product } from '../types';

export const products: Product[] = [
  // === PRODUCE ===
  { id: 'banana', name: 'Bananas', category: 'Produce', unit: 'lb', imageEmoji: '🍌' },
  { id: 'apple-gala', name: 'Gala Apples', category: 'Produce', unit: 'lb', imageEmoji: '🍎' },
  { id: 'apple-org', name: 'Organic Fuji Apples', category: 'Produce', unit: 'lb', imageEmoji: '🍎', organic: true },
  { id: 'avocado', name: 'Avocados', category: 'Produce', unit: 'each', imageEmoji: '🥑' },
  { id: 'avocado-org', name: 'Organic Avocados', category: 'Produce', unit: 'each', imageEmoji: '🥑', organic: true },
  { id: 'strawberry', name: 'Strawberries', category: 'Produce', unit: 'pint', imageEmoji: '🍓' },
  { id: 'strawberry-org', name: 'Organic Strawberries', category: 'Produce', unit: 'pint', imageEmoji: '🍓', organic: true },
  { id: 'spinach-org', name: 'Organic Baby Spinach', category: 'Produce', unit: '5oz', imageEmoji: '🥬', organic: true },
  { id: 'kale-org', name: 'Organic Kale', category: 'Produce', unit: 'bunch', imageEmoji: '🥬', organic: true },
  { id: 'romaine', name: 'Romaine Hearts', category: 'Produce', unit: '3-pack', imageEmoji: '🥗' },
  { id: 'broccoli', name: 'Broccoli', category: 'Produce', unit: 'bunch', imageEmoji: '🥦' },
  { id: 'broccoli-org', name: 'Organic Broccoli', category: 'Produce', unit: 'bunch', imageEmoji: '🥦', organic: true },
  { id: 'carrot', name: 'Carrots', category: 'Produce', unit: '2lb bag', imageEmoji: '🥕' },
  { id: 'tomato', name: 'Vine Tomatoes', category: 'Produce', unit: 'lb', imageEmoji: '🍅' },
  { id: 'cherry-tomato', name: 'Cherry Tomatoes', category: 'Produce', unit: 'pint', imageEmoji: '🍅' },
  { id: 'lemon', name: 'Lemons', category: 'Produce', unit: 'each', imageEmoji: '🍋' },
  { id: 'lime', name: 'Limes', category: 'Produce', unit: 'each', imageEmoji: '🍋' },
  { id: 'onion-yellow', name: 'Yellow Onions', category: 'Produce', unit: '3lb bag', imageEmoji: '🧅' },
  { id: 'garlic', name: 'Garlic', category: 'Produce', unit: 'bulb', imageEmoji: '🧄' },
  { id: 'potato-russet', name: 'Russet Potatoes', category: 'Produce', unit: '5lb bag', imageEmoji: '🥔' },
  { id: 'mushroom', name: 'Cremini Mushrooms', category: 'Produce', unit: '8oz', imageEmoji: '🍄' },
  { id: 'cucumber', name: 'Cucumber', category: 'Produce', unit: 'each', imageEmoji: '🥒' },
  { id: 'bellpepper', name: 'Bell Pepper (red)', category: 'Produce', unit: 'each', imageEmoji: '🫑' },
  { id: 'mango', name: 'Mango', category: 'Produce', unit: 'each', imageEmoji: '🥭' },
  { id: 'blueberry-org', name: 'Organic Blueberries', category: 'Produce', unit: 'pint', imageEmoji: '🫐', organic: true },

  // === DAIRY & EGGS ===
  { id: 'eggs-lg', name: 'Large Eggs', category: 'Dairy & Eggs', unit: 'dozen', imageEmoji: '🥚' },
  { id: 'eggs-free-range', name: 'Free Range Eggs', category: 'Dairy & Eggs', unit: 'dozen', imageEmoji: '🥚', organic: true },
  { id: 'milk-whole', name: 'Whole Milk', category: 'Dairy & Eggs', unit: 'gallon', imageEmoji: '🥛' },
  { id: 'milk-oat', name: 'Oat Milk (Oatly)', category: 'Dairy & Eggs', unit: 'qt', imageEmoji: '🥛', brand: 'Oatly' },
  { id: 'milk-almond', name: 'Unsweetened Almond Milk', category: 'Dairy & Eggs', unit: '64oz', imageEmoji: '🥛' },
  { id: 'butter-unsalted', name: 'Unsalted Butter', category: 'Dairy & Eggs', unit: '1lb', imageEmoji: '🧈' },
  { id: 'butter-org', name: 'Organic Valley Butter', category: 'Dairy & Eggs', unit: '1lb', imageEmoji: '🧈', organic: true, brand: 'Organic Valley' },
  { id: 'cheddar', name: 'Sharp Cheddar Cheese', category: 'Dairy & Eggs', unit: '8oz', imageEmoji: '🧀' },
  { id: 'parmesan', name: 'Parmesan Cheese', category: 'Dairy & Eggs', unit: '6oz', imageEmoji: '🧀' },
  { id: 'yogurt-greek', name: 'Fage Greek Yogurt', category: 'Dairy & Eggs', unit: '17oz', imageEmoji: '🥣', brand: 'Fage' },
  { id: 'yogurt-org', name: 'Organic Whole Milk Yogurt', category: 'Dairy & Eggs', unit: '32oz', imageEmoji: '🥣', organic: true },
  { id: 'cream-cheese', name: 'Cream Cheese', category: 'Dairy & Eggs', unit: '8oz', imageEmoji: '🧀' },
  { id: 'sour-cream', name: 'Sour Cream', category: 'Dairy & Eggs', unit: '16oz', imageEmoji: '🥛' },

  // === MEAT & SEAFOOD ===
  { id: 'chicken-breast', name: 'Chicken Breast', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🍗' },
  { id: 'chicken-thigh', name: 'Chicken Thighs (bone-in)', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🍗' },
  { id: 'ground-beef-80', name: 'Ground Beef 80/20', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🥩' },
  { id: 'ground-beef-org', name: 'Organic Ground Beef', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🥩', organic: true },
  { id: 'salmon-atlantic', name: 'Atlantic Salmon Fillet', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🐟' },
  { id: 'salmon-wild', name: 'Wild Alaskan Salmon', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🐟' },
  { id: 'shrimp', name: 'Large Shrimp (26/30)', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🍤' },
  { id: 'ground-turkey', name: 'Ground Turkey', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🦃' },
  { id: 'pork-chops', name: 'Pork Loin Chops', category: 'Meat & Seafood', unit: 'lb', imageEmoji: '🥩' },

  // === PANTRY / DRY GOODS ===
  { id: 'pasta-spaghetti', name: 'Barilla Spaghetti', category: 'Pantry / Dry Goods', unit: '16oz', imageEmoji: '🍝', brand: 'Barilla' },
  { id: 'rice-jasmine', name: 'Jasmine Rice', category: 'Pantry / Dry Goods', unit: '5lb bag', imageEmoji: '🍚' },
  { id: 'olive-oil', name: 'Extra Virgin Olive Oil', category: 'Pantry / Dry Goods', unit: '16.9oz', imageEmoji: '🫙' },
  { id: 'canned-tomato', name: 'San Marzano Tomatoes', category: 'Pantry / Dry Goods', unit: '28oz can', imageEmoji: '🍅' },
  { id: 'canned-beans', name: 'Black Beans', category: 'Pantry / Dry Goods', unit: '15oz can', imageEmoji: '🫘' },
  { id: 'chickpeas', name: 'Chickpeas', category: 'Pantry / Dry Goods', unit: '15oz can', imageEmoji: '🫘' },
  { id: 'chicken-broth', name: 'Chicken Broth', category: 'Pantry / Dry Goods', unit: '32oz', imageEmoji: '🍲' },
  { id: 'peanut-butter', name: 'Peanut Butter (creamy)', category: 'Pantry / Dry Goods', unit: '16oz', imageEmoji: '🥜' },
  { id: 'oats-rolled', name: 'Rolled Oats', category: 'Pantry / Dry Goods', unit: '42oz', imageEmoji: '🌾' },
  { id: 'quinoa', name: 'Quinoa', category: 'Pantry / Dry Goods', unit: '1lb', imageEmoji: '🌾' },
  { id: 'almond-flour', name: 'Almond Flour', category: 'Pantry / Dry Goods', unit: '16oz', imageEmoji: '🌰' },
  { id: 'honey', name: 'Raw Honey', category: 'Pantry / Dry Goods', unit: '12oz', imageEmoji: '🍯' },
  { id: 'coconut-oil', name: 'Organic Coconut Oil', category: 'Pantry / Dry Goods', unit: '14oz', imageEmoji: '🥥', organic: true },
  { id: 'soy-sauce', name: 'Soy Sauce', category: 'Pantry / Dry Goods', unit: '10oz', imageEmoji: '🍶' },
  { id: 'salsa', name: 'Chunky Salsa', category: 'Pantry / Dry Goods', unit: '16oz', imageEmoji: '🫙' },

  // === BEVERAGES ===
  { id: 'sparkling-water', name: 'LaCroix Sparkling Water', category: 'Beverages', unit: '12-pack', imageEmoji: '💧', brand: 'LaCroix' },
  { id: 'oj', name: 'Orange Juice (not from concentrate)', category: 'Beverages', unit: '52oz', imageEmoji: '🍊' },
  { id: 'cold-brew', name: 'Chameleon Cold Brew', category: 'Beverages', unit: '32oz', imageEmoji: '☕', brand: 'Chameleon' },
  { id: 'kombucha', name: 'GT Synergy Kombucha', category: 'Beverages', unit: '16oz', imageEmoji: '🍵', brand: 'GT' },
  { id: 'coffee-grounds', name: "Peet's Major Dickason Coffee", category: 'Beverages', unit: '10oz', imageEmoji: '☕', brand: "Peet's" },
  { id: 'green-tea', name: 'Green Tea (Yogi)', category: 'Beverages', unit: '16-pack', imageEmoji: '🍵', brand: 'Yogi' },

  // === FROZEN FOODS ===
  { id: 'frozen-pizza', name: 'Amy\'s Cheese Pizza', category: 'Frozen Foods', unit: 'each', imageEmoji: '🍕', brand: "Amy's" },
  { id: 'frozen-edamame', name: 'Frozen Edamame', category: 'Frozen Foods', unit: '16oz', imageEmoji: '🫘' },
  { id: 'frozen-berries', name: 'Mixed Frozen Berries', category: 'Frozen Foods', unit: '48oz', imageEmoji: '🫐' },
  { id: 'frozen-spinach', name: 'Frozen Chopped Spinach', category: 'Frozen Foods', unit: '10oz', imageEmoji: '🥬' },
  { id: 'frozen-salmon', name: 'Wild Salmon Fillets (frozen)', category: 'Frozen Foods', unit: '12oz', imageEmoji: '🐟' },
  { id: 'ice-cream-hd', name: "Häagen-Dazs Ice Cream", category: 'Frozen Foods', unit: 'pint', imageEmoji: '🍨', brand: 'Häagen-Dazs' },
  { id: 'frozen-cauliflower', name: 'Frozen Cauliflower Rice', category: 'Frozen Foods', unit: '16oz', imageEmoji: '🥦' },

  // === BREAD & BAKERY ===
  { id: 'sourdough', name: 'Sourdough Loaf', category: 'Bread & Bakery', unit: 'loaf', imageEmoji: '🍞' },
  { id: 'whole-wheat', name: 'Dave\'s Killer Bread', category: 'Bread & Bakery', unit: 'loaf', imageEmoji: '🍞', brand: "Dave's Killer Bread" },
  { id: 'english-muffin', name: 'English Muffins', category: 'Bread & Bakery', unit: '6-pack', imageEmoji: '🥯' },
  { id: 'tortillas', name: 'Flour Tortillas', category: 'Bread & Bakery', unit: '10-pack', imageEmoji: '🌮' },
  { id: 'croissant', name: 'Butter Croissants', category: 'Bread & Bakery', unit: '4-pack', imageEmoji: '🥐' },

  // === SNACKS ===
  { id: 'hummus', name: 'Sabra Classic Hummus', category: 'Snacks', unit: '10oz', imageEmoji: '🫙', brand: 'Sabra' },
  { id: 'tortilla-chips', name: 'Siete Grain Free Chips', category: 'Snacks', unit: '5oz', imageEmoji: '🌽', brand: 'Siete' },
  { id: 'popcorn', name: 'Lesser Evil Popcorn', category: 'Snacks', unit: '5oz', imageEmoji: '🍿', brand: 'Lesser Evil' },
  { id: 'granola-bar', name: 'RXBar Variety Pack', category: 'Snacks', unit: '12-pack', imageEmoji: '🍫', brand: 'RXBAR' },
  { id: 'almonds', name: 'Raw Almonds', category: 'Snacks', unit: '16oz', imageEmoji: '🌰' },
  { id: 'dark-choc', name: 'Endangered Species Dark Chocolate 88%', category: 'Snacks', unit: '3oz', imageEmoji: '🍫' },
  { id: 'trail-mix', name: 'Trail Mix (Unsalted)', category: 'Snacks', unit: '14oz', imageEmoji: '🥜' },
  { id: 'pretzel', name: 'Pretzels', category: 'Snacks', unit: '16oz', imageEmoji: '🥨' },
];

export const getProductById = (id: string) => products.find(p => p.id === id);

export const getProductsByCategory = (category: string) =>
  products.filter(p => p.category === category);

export const categories = [...new Set(products.map(p => p.category))];

export const categoryEmojis: Record<string, string> = {
  'Produce': '🥦',
  'Dairy & Eggs': '🥛',
  'Meat & Seafood': '🥩',
  'Pantry / Dry Goods': '🫙',
  'Beverages': '🥤',
  'Frozen Foods': '🧊',
  'Bread & Bakery': '🍞',
  'Snacks': '🍿',
};
