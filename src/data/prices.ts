import type { PriceEntry } from '../types';

// Generate dates within last 30 days
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

// Price tiers:
// budget (Lucky, Smart&Final, Costco): baseline
// mid (Safeway, Target, TJ's, Sprouts): +15-25%
// premium (Whole Foods, Bi-Rite, Rainbow): +30-60%
// TJ's own-brand items: competitive even vs budget
// Rainbow organic: competitive vs WF organic
// Bi-Rite: premium but curated

let idCounter = 1;
function entry(productId: string, storeId: string, price: number, daysBack: number, source: PriceEntry['source'] = 'scraped'): PriceEntry {
  const product = productId;
  return {
    id: `pe-${idCounter++}`,
    productId: product,
    storeId,
    price,
    unit: '',
    date: daysAgo(daysBack),
    source,
  };
}

export const priceEntries: PriceEntry[] = [
  // ==================== PRODUCE ====================
  
  // Bananas (per lb)
  entry('banana', 'lucky-excelsior', 0.29, 2),
  entry('banana', 'smartfinal-mission', 0.29, 5),
  entry('banana', 'safeway-castro', 0.49, 1),
  entry('banana', 'traderjoes-masonic', 0.19, 3),
  entry('banana', 'wholefoods-soma', 0.79, 4),
  entry('banana', 'target-metreon', 0.39, 7),
  entry('banana', 'costco-soma', 0.25, 2),

  // Gala Apples (per lb)
  entry('apple-gala', 'lucky-excelsior', 1.29, 3),
  entry('apple-gala', 'safeway-marina', 1.49, 1),
  entry('apple-gala', 'wholefoods-haight', 2.49, 2),
  entry('apple-gala', 'traderjoes-masonic', 1.29, 5),
  entry('apple-gala', 'target-metreon', 1.69, 8),

  // Organic Fuji Apples (per lb)
  entry('apple-org', 'wholefoods-haight', 2.99, 2),
  entry('apple-org', 'rainbow-mission', 2.79, 4),
  entry('apple-org', 'safeway-castro', 2.49, 1),
  entry('apple-org', 'sprouts-bernal', 2.69, 6),
  entry('apple-org', 'traderjoes-masonic', 1.99, 3),

  // Avocados (each)
  entry('avocado', 'lucky-excelsior', 0.99, 2),
  entry('avocado', 'safeway-marina', 1.49, 1),
  entry('avocado', 'wholefoods-soma', 2.49, 3),
  entry('avocado', 'traderjoes-masonic', 0.99, 4),
  entry('avocado', 'birite-mission', 2.25, 5),
  entry('avocado', 'target-metreon', 1.29, 7),

  // Organic Avocados (each)
  entry('avocado-org', 'wholefoods-haight', 2.99, 2),
  entry('avocado-org', 'rainbow-mission', 2.49, 4),
  entry('avocado-org', 'sprouts-bernal', 2.29, 6),
  entry('avocado-org', 'traderjoes-masonic', 1.69, 3),

  // Strawberries (pint)
  entry('strawberry', 'lucky-excelsior', 2.99, 2),
  entry('strawberry', 'safeway-castro', 3.49, 1),
  entry('strawberry', 'wholefoods-soma', 4.99, 3),
  entry('strawberry', 'traderjoes-masonic', 2.49, 5),
  entry('strawberry', 'costco-soma', 5.99, 4), // bigger pack
  entry('strawberry', 'target-metreon', 3.29, 7),

  // Organic Strawberries
  entry('strawberry-org', 'wholefoods-haight', 5.99, 2),
  entry('strawberry-org', 'rainbow-mission', 4.99, 4),
  entry('strawberry-org', 'sprouts-bernal', 4.49, 6),
  entry('strawberry-org', 'safeway-marina', 4.99, 1),

  // Organic Baby Spinach (5oz)
  entry('spinach-org', 'wholefoods-haight', 3.99, 2),
  entry('spinach-org', 'rainbow-mission', 3.49, 4),
  entry('spinach-org', 'safeway-castro', 3.79, 1),
  entry('spinach-org', 'traderjoes-masonic', 2.49, 3),
  entry('spinach-org', 'sprouts-bernal', 3.29, 6),

  // Organic Kale (bunch)
  entry('kale-org', 'wholefoods-haight', 3.49, 2),
  entry('kale-org', 'rainbow-mission', 2.99, 4),
  entry('kale-org', 'birite-mission', 3.75, 5),
  entry('kale-org', 'sprouts-bernal', 2.79, 6),
  entry('kale-org', 'safeway-marina', 2.99, 1),

  // Romaine Hearts
  entry('romaine', 'lucky-excelsior', 2.49, 2),
  entry('romaine', 'safeway-castro', 2.99, 1),
  entry('romaine', 'wholefoods-soma', 3.99, 3),
  entry('romaine', 'costco-soma', 3.49, 4),
  entry('romaine', 'target-metreon', 2.79, 7),

  // Broccoli (bunch)
  entry('broccoli', 'lucky-excelsior', 0.99, 2),
  entry('broccoli', 'safeway-marina', 1.49, 1),
  entry('broccoli', 'wholefoods-soma', 2.49, 3),
  entry('broccoli', 'traderjoes-masonic', 0.99, 5),
  entry('broccoli', 'smartfinal-mission', 1.19, 8),

  // Organic Broccoli
  entry('broccoli-org', 'wholefoods-haight', 3.49, 2),
  entry('broccoli-org', 'rainbow-mission', 2.99, 4),
  entry('broccoli-org', 'safeway-castro', 2.79, 1),
  entry('broccoli-org', 'sprouts-bernal', 2.69, 6),

  // Carrots (2lb bag)
  entry('carrot', 'lucky-excelsior', 1.29, 2),
  entry('carrot', 'safeway-marina', 1.79, 1),
  entry('carrot', 'wholefoods-haight', 2.49, 3),
  entry('carrot', 'traderjoes-masonic', 1.49, 4),
  entry('carrot', 'costco-soma', 3.49, 5), // bigger

  // Vine Tomatoes (lb)
  entry('tomato', 'lucky-excelsior', 1.49, 2),
  entry('tomato', 'safeway-castro', 2.49, 1),
  entry('tomato', 'wholefoods-soma', 3.99, 3),
  entry('tomato', 'birite-mission', 3.50, 5),
  entry('tomato', 'traderjoes-masonic', 1.99, 4),

  // Cherry Tomatoes (pint)
  entry('cherry-tomato', 'lucky-excelsior', 1.99, 2),
  entry('cherry-tomato', 'safeway-marina', 2.99, 1),
  entry('cherry-tomato', 'wholefoods-haight', 4.49, 3),
  entry('cherry-tomato', 'traderjoes-masonic', 1.99, 5),
  entry('cherry-tomato', 'birite-mission', 3.75, 6),

  // Lemons (each)
  entry('lemon', 'lucky-excelsior', 0.49, 2),
  entry('lemon', 'safeway-castro', 0.69, 1),
  entry('lemon', 'wholefoods-haight', 0.99, 3),
  entry('lemon', 'traderjoes-masonic', 0.25, 4),

  // Yellow Onions (3lb bag)
  entry('onion-yellow', 'lucky-excelsior', 1.99, 2),
  entry('onion-yellow', 'safeway-marina', 2.99, 1),
  entry('onion-yellow', 'wholefoods-soma', 3.99, 3),
  entry('onion-yellow', 'costco-soma', 5.99, 4), // 10lb
  entry('onion-yellow', 'traderjoes-masonic', 1.99, 5),

  // Garlic (bulb)
  entry('garlic', 'lucky-excelsior', 0.49, 2),
  entry('garlic', 'safeway-castro', 0.79, 1),
  entry('garlic', 'wholefoods-haight', 1.29, 3),
  entry('garlic', 'traderjoes-masonic', 0.49, 4),

  // Russet Potatoes (5lb)
  entry('potato-russet', 'lucky-excelsior', 2.99, 2),
  entry('potato-russet', 'safeway-marina', 3.99, 1),
  entry('potato-russet', 'wholefoods-soma', 5.99, 3),
  entry('potato-russet', 'costco-soma', 7.99, 4), // 10lb
  entry('potato-russet', 'target-metreon', 3.49, 7),

  // Mushrooms (8oz)
  entry('mushroom', 'lucky-excelsior', 1.99, 2),
  entry('mushroom', 'safeway-marina', 2.99, 1),
  entry('mushroom', 'wholefoods-haight', 3.99, 3),
  entry('mushroom', 'traderjoes-masonic', 2.49, 5),
  entry('mushroom', 'birite-mission', 3.50, 6),

  // Organic Blueberries (pint)
  entry('blueberry-org', 'wholefoods-haight', 5.99, 2),
  entry('blueberry-org', 'rainbow-mission', 4.99, 4),
  entry('blueberry-org', 'safeway-marina', 4.99, 1),
  entry('blueberry-org', 'traderjoes-masonic', 3.99, 3),
  entry('blueberry-org', 'sprouts-bernal', 4.49, 6),

  // ==================== DAIRY & EGGS ====================

  // Large Eggs (dozen)
  entry('eggs-lg', 'lucky-excelsior', 3.49, 2),
  entry('eggs-lg', 'smartfinal-mission', 3.29, 5),
  entry('eggs-lg', 'safeway-castro', 3.99, 1),
  entry('eggs-lg', 'wholefoods-soma', 5.49, 3),
  entry('eggs-lg', 'traderjoes-masonic', 2.99, 4),
  entry('eggs-lg', 'costco-soma', 8.99, 6), // 2 dozen
  entry('eggs-lg', 'target-metreon', 3.79, 7),

  // Free Range Eggs (dozen)
  entry('eggs-free-range', 'wholefoods-haight', 7.99, 2),
  entry('eggs-free-range', 'rainbow-mission', 6.49, 4),
  entry('eggs-free-range', 'safeway-marina', 6.99, 1),
  entry('eggs-free-range', 'birite-mission', 8.50, 5),
  entry('eggs-free-range', 'sprouts-bernal', 5.99, 6),

  // Whole Milk (gallon)
  entry('milk-whole', 'lucky-excelsior', 3.99, 2),
  entry('milk-whole', 'smartfinal-mission', 3.79, 5),
  entry('milk-whole', 'safeway-castro', 4.49, 1),
  entry('milk-whole', 'wholefoods-soma', 5.99, 3),
  entry('milk-whole', 'traderjoes-masonic', 4.29, 4),
  entry('milk-whole', 'costco-soma', 7.49, 6), // 2 gallons
  entry('milk-whole', 'target-metreon', 4.19, 7),

  // Oat Milk (Oatly, qt)
  entry('milk-oat', 'safeway-marina', 4.99, 1),
  entry('milk-oat', 'wholefoods-haight', 5.49, 2),
  entry('milk-oat', 'traderjoes-masonic', 3.99, 3),
  entry('milk-oat', 'target-metreon', 4.49, 7),
  entry('milk-oat', 'rainbow-mission', 5.29, 4),
  entry('milk-oat', 'sprouts-bernal', 4.79, 6),

  // Unsalted Butter (1lb)
  entry('butter-unsalted', 'lucky-excelsior', 4.49, 2),
  entry('butter-unsalted', 'safeway-castro', 4.99, 1),
  entry('butter-unsalted', 'wholefoods-soma', 6.99, 3),
  entry('butter-unsalted', 'traderjoes-masonic', 4.49, 4),
  entry('butter-unsalted', 'costco-soma', 12.99, 5), // 4 sticks
  entry('butter-unsalted', 'target-metreon', 5.29, 7),

  // Organic Valley Butter
  entry('butter-org', 'wholefoods-haight', 8.99, 2),
  entry('butter-org', 'rainbow-mission', 7.99, 4),
  entry('butter-org', 'safeway-marina', 7.49, 1),
  entry('butter-org', 'sprouts-bernal', 7.99, 6),

  // Sharp Cheddar (8oz)
  entry('cheddar', 'lucky-excelsior', 3.49, 2),
  entry('cheddar', 'safeway-castro', 4.49, 1),
  entry('cheddar', 'wholefoods-soma', 6.99, 3),
  entry('cheddar', 'traderjoes-masonic', 3.99, 4),
  entry('cheddar', 'target-metreon', 4.19, 7),
  entry('cheddar', 'birite-mission', 6.50, 5),

  // Fage Greek Yogurt (17oz)
  entry('yogurt-greek', 'lucky-excelsior', 3.99, 2),
  entry('yogurt-greek', 'safeway-marina', 4.99, 1),
  entry('yogurt-greek', 'wholefoods-haight', 5.99, 3),
  entry('yogurt-greek', 'traderjoes-masonic', 3.69, 4),
  entry('yogurt-greek', 'target-metreon', 4.49, 7),
  entry('yogurt-greek', 'costco-soma', 9.99, 5), // 32oz

  // Organic Yogurt (32oz)
  entry('yogurt-org', 'wholefoods-haight', 7.99, 2),
  entry('yogurt-org', 'rainbow-mission', 6.99, 4),
  entry('yogurt-org', 'safeway-castro', 6.49, 1),
  entry('yogurt-org', 'sprouts-bernal', 6.99, 6),

  // Cream Cheese (8oz)
  entry('cream-cheese', 'lucky-excelsior', 2.99, 2),
  entry('cream-cheese', 'safeway-marina', 3.49, 1),
  entry('cream-cheese', 'wholefoods-soma', 4.99, 3),
  entry('cream-cheese', 'traderjoes-masonic', 2.99, 4),
  entry('cream-cheese', 'target-metreon', 3.29, 7),

  // ==================== MEAT & SEAFOOD ====================

  // Chicken Breast (lb)
  entry('chicken-breast', 'lucky-excelsior', 3.99, 2),
  entry('chicken-breast', 'smartfinal-mission', 3.79, 5),
  entry('chicken-breast', 'safeway-castro', 5.99, 1),
  entry('chicken-breast', 'wholefoods-soma', 9.99, 3),
  entry('chicken-breast', 'traderjoes-masonic', 4.99, 4),
  entry('chicken-breast', 'costco-soma', 3.49, 6),

  // Chicken Thighs (lb)
  entry('chicken-thigh', 'lucky-excelsior', 2.49, 2),
  entry('chicken-thigh', 'safeway-marina', 3.49, 1),
  entry('chicken-thigh', 'wholefoods-haight', 6.99, 3),
  entry('chicken-thigh', 'costco-soma', 2.29, 4),
  entry('chicken-thigh', 'target-metreon', 3.29, 7),

  // Ground Beef 80/20 (lb)
  entry('ground-beef-80', 'lucky-excelsior', 5.49, 2),
  entry('ground-beef-80', 'safeway-castro', 6.99, 1),
  entry('ground-beef-80', 'wholefoods-soma', 9.99, 3),
  entry('ground-beef-80', 'costco-soma', 4.99, 4),
  entry('ground-beef-80', 'target-metreon', 6.49, 7),
  entry('ground-beef-80', 'smartfinal-mission', 5.79, 8),

  // Organic Ground Beef (lb)
  entry('ground-beef-org', 'wholefoods-haight', 12.99, 2),
  entry('ground-beef-org', 'rainbow-mission', 10.99, 4),
  entry('ground-beef-org', 'safeway-marina', 9.99, 1),
  entry('ground-beef-org', 'sprouts-bernal', 9.49, 6),

  // Atlantic Salmon (lb)
  entry('salmon-atlantic', 'lucky-excelsior', 8.99, 2),
  entry('salmon-atlantic', 'safeway-castro', 12.99, 1),
  entry('salmon-atlantic', 'wholefoods-soma', 16.99, 3),
  entry('salmon-atlantic', 'costco-soma', 9.99, 4),

  // Wild Alaskan Salmon (lb)
  entry('salmon-wild', 'wholefoods-haight', 19.99, 2),
  entry('salmon-wild', 'rainbow-mission', 17.99, 4),
  entry('salmon-wild', 'safeway-marina', 16.99, 1),
  entry('salmon-wild', 'birite-mission', 21.00, 5),
  entry('salmon-wild', 'sprouts-bernal', 15.99, 6),

  // Shrimp (lb)
  entry('shrimp', 'lucky-excelsior', 7.99, 2),
  entry('shrimp', 'safeway-marina', 9.99, 1),
  entry('shrimp', 'wholefoods-soma', 14.99, 3),
  entry('shrimp', 'costco-soma', 6.99, 4),

  // Ground Turkey (lb)
  entry('ground-turkey', 'lucky-excelsior', 4.99, 2),
  entry('ground-turkey', 'safeway-castro', 5.99, 1),
  entry('ground-turkey', 'wholefoods-haight', 7.99, 3),
  entry('ground-turkey', 'traderjoes-masonic', 4.99, 4),
  entry('ground-turkey', 'target-metreon', 5.49, 7),

  // ==================== PANTRY ====================

  // Barilla Spaghetti (16oz)
  entry('pasta-spaghetti', 'lucky-excelsior', 1.29, 2),
  entry('pasta-spaghetti', 'safeway-marina', 1.79, 1),
  entry('pasta-spaghetti', 'wholefoods-soma', 2.29, 3),
  entry('pasta-spaghetti', 'traderjoes-masonic', 0.99, 4),
  entry('pasta-spaghetti', 'target-metreon', 1.49, 7),
  entry('pasta-spaghetti', 'costco-soma', 6.99, 5), // 6-pack

  // Jasmine Rice (5lb)
  entry('rice-jasmine', 'lucky-excelsior', 4.99, 2),
  entry('rice-jasmine', 'smartfinal-mission', 4.49, 5),
  entry('rice-jasmine', 'safeway-castro', 5.99, 1),
  entry('rice-jasmine', 'wholefoods-soma', 7.99, 3),
  entry('rice-jasmine', 'traderjoes-masonic', 3.99, 4),
  entry('rice-jasmine', 'costco-soma', 14.99, 6), // 25lb

  // Olive Oil (16.9oz)
  entry('olive-oil', 'lucky-excelsior', 7.99, 2),
  entry('olive-oil', 'safeway-marina', 9.99, 1),
  entry('olive-oil', 'wholefoods-haight', 14.99, 3),
  entry('olive-oil', 'traderjoes-masonic', 7.99, 4),
  entry('olive-oil', 'costco-soma', 22.99, 5), // 2 bottles
  entry('olive-oil', 'target-metreon', 9.49, 7),

  // San Marzano Tomatoes (28oz)
  entry('canned-tomato', 'lucky-excelsior', 2.49, 2),
  entry('canned-tomato', 'safeway-castro', 3.49, 1),
  entry('canned-tomato', 'wholefoods-soma', 4.99, 3),
  entry('canned-tomato', 'traderjoes-masonic', 2.29, 4),
  entry('canned-tomato', 'target-metreon', 2.99, 7),

  // Black Beans (15oz)
  entry('canned-beans', 'lucky-excelsior', 0.89, 2),
  entry('canned-beans', 'safeway-marina', 1.19, 1),
  entry('canned-beans', 'wholefoods-haight', 1.79, 3),
  entry('canned-beans', 'traderjoes-masonic', 0.99, 4),
  entry('canned-beans', 'costco-soma', 6.99, 5), // 6-pack
  entry('canned-beans', 'target-metreon', 0.99, 7),

  // Peanut Butter (16oz)
  entry('peanut-butter', 'lucky-excelsior', 3.49, 2),
  entry('peanut-butter', 'safeway-castro', 3.99, 1),
  entry('peanut-butter', 'wholefoods-soma', 6.99, 3),
  entry('peanut-butter', 'traderjoes-masonic', 2.99, 4),
  entry('peanut-butter', 'target-metreon', 3.79, 7),

  // Rolled Oats (42oz)
  entry('oats-rolled', 'lucky-excelsior', 3.99, 2),
  entry('oats-rolled', 'safeway-marina', 4.99, 1),
  entry('oats-rolled', 'wholefoods-haight', 6.49, 3),
  entry('oats-rolled', 'traderjoes-masonic', 3.49, 4),
  entry('oats-rolled', 'costco-soma', 9.99, 5),

  // Quinoa (1lb)
  entry('quinoa', 'lucky-excelsior', 3.99, 2),
  entry('quinoa', 'wholefoods-haight', 6.99, 3),
  entry('quinoa', 'traderjoes-masonic', 3.99, 4),
  entry('quinoa', 'rainbow-mission', 5.99, 5),
  entry('quinoa', 'sprouts-bernal', 4.99, 6),

  // Honey (12oz)
  entry('honey', 'lucky-excelsior', 4.99, 2),
  entry('honey', 'safeway-castro', 5.99, 1),
  entry('honey', 'wholefoods-soma', 9.99, 3),
  entry('honey', 'traderjoes-masonic', 4.49, 4),
  entry('honey', 'rainbow-mission', 7.99, 5),

  // Organic Coconut Oil (14oz)
  entry('coconut-oil', 'wholefoods-haight', 8.99, 3),
  entry('coconut-oil', 'rainbow-mission', 7.49, 5),
  entry('coconut-oil', 'traderjoes-masonic', 5.99, 4),
  entry('coconut-oil', 'sprouts-bernal', 6.99, 6),
  entry('coconut-oil', 'target-metreon', 7.49, 7),

  // ==================== BEVERAGES ====================

  // LaCroix (12-pack)
  entry('sparkling-water', 'lucky-excelsior', 4.99, 2),
  entry('sparkling-water', 'safeway-marina', 5.99, 1),
  entry('sparkling-water', 'wholefoods-soma', 7.49, 3),
  entry('sparkling-water', 'traderjoes-masonic', 4.99, 4),
  entry('sparkling-water', 'costco-soma', 16.99, 5), // 3-pack
  entry('sparkling-water', 'target-metreon', 5.49, 7),

  // Orange Juice (52oz)
  entry('oj', 'lucky-excelsior', 3.99, 2),
  entry('oj', 'safeway-castro', 4.99, 1),
  entry('oj', 'wholefoods-haight', 6.99, 3),
  entry('oj', 'traderjoes-masonic', 3.99, 4),
  entry('oj', 'target-metreon', 4.49, 7),

  // Cold Brew (32oz)
  entry('cold-brew', 'safeway-marina', 7.99, 1),
  entry('cold-brew', 'wholefoods-haight', 9.99, 2),
  entry('cold-brew', 'traderjoes-masonic', 5.99, 3),
  entry('cold-brew', 'sprouts-bernal', 7.49, 6),
  entry('cold-brew', 'rainbow-mission', 8.99, 4),

  // GT Kombucha (16oz)
  entry('kombucha', 'safeway-marina', 3.99, 1),
  entry('kombucha', 'wholefoods-haight', 4.49, 2),
  entry('kombucha', 'rainbow-mission', 3.99, 4),
  entry('kombucha', 'sprouts-bernal', 3.79, 6),
  entry('kombucha', 'birite-mission', 4.50, 5),

  // ==================== FROZEN FOODS ====================

  // Amy's Pizza
  entry('frozen-pizza', 'safeway-marina', 7.99, 1),
  entry('frozen-pizza', 'wholefoods-haight', 9.99, 2),
  entry('frozen-pizza', 'traderjoes-masonic', 5.99, 3),
  entry('frozen-pizza', 'target-metreon', 7.49, 7),
  entry('frozen-pizza', 'rainbow-mission', 8.99, 4),

  // Frozen Edamame (16oz)
  entry('frozen-edamame', 'lucky-excelsior', 2.99, 2),
  entry('frozen-edamame', 'safeway-castro', 3.49, 1),
  entry('frozen-edamame', 'wholefoods-soma', 4.49, 3),
  entry('frozen-edamame', 'traderjoes-masonic', 2.49, 4),
  entry('frozen-edamame', 'costco-soma', 8.99, 5), // 2lbs

  // Mixed Frozen Berries (48oz)
  entry('frozen-berries', 'costco-soma', 10.99, 2),
  entry('frozen-berries', 'safeway-marina', 8.99, 1),
  entry('frozen-berries', 'wholefoods-haight', 12.99, 3),
  entry('frozen-berries', 'traderjoes-masonic', 6.99, 4),
  entry('frozen-berries', 'target-metreon', 8.49, 7),

  // Frozen Spinach (10oz)
  entry('frozen-spinach', 'lucky-excelsior', 1.49, 2),
  entry('frozen-spinach', 'safeway-castro', 1.99, 1),
  entry('frozen-spinach', 'wholefoods-soma', 2.99, 3),
  entry('frozen-spinach', 'traderjoes-masonic', 1.69, 4),
  entry('frozen-spinach', 'target-metreon', 1.79, 7),

  // Häagen-Dazs (pint)
  entry('ice-cream-hd', 'lucky-excelsior', 4.99, 2),
  entry('ice-cream-hd', 'safeway-marina', 5.99, 1),
  entry('ice-cream-hd', 'wholefoods-haight', 6.99, 3),
  entry('ice-cream-hd', 'target-metreon', 5.49, 7),
  entry('ice-cream-hd', 'safeway-castro', 4.99, 9),

  // ==================== BREAD & BAKERY ====================

  // Sourdough (loaf)
  entry('sourdough', 'safeway-marina', 4.49, 1),
  entry('sourdough', 'wholefoods-haight', 7.99, 2),
  entry('sourdough', 'birite-mission', 8.50, 5),
  entry('sourdough', 'traderjoes-masonic', 3.99, 4),
  entry('sourdough', 'rainbow-mission', 6.99, 3),
  entry('sourdough', 'lucky-excelsior', 3.99, 2),

  // Dave's Killer Bread
  entry('whole-wheat', 'lucky-excelsior', 4.99, 2),
  entry('whole-wheat', 'safeway-castro', 5.99, 1),
  entry('whole-wheat', 'wholefoods-soma', 6.99, 3),
  entry('whole-wheat', 'traderjoes-masonic', 4.49, 4),
  entry('whole-wheat', 'target-metreon', 5.49, 7),
  entry('whole-wheat', 'costco-soma', 9.99, 5), // 2-pack

  // Tortillas
  entry('tortillas', 'lucky-excelsior', 2.49, 2),
  entry('tortillas', 'safeway-marina', 3.49, 1),
  entry('tortillas', 'wholefoods-haight', 4.99, 3),
  entry('tortillas', 'traderjoes-masonic', 2.49, 4),
  entry('tortillas', 'target-metreon', 2.99, 7),

  // ==================== SNACKS ====================

  // Sabra Hummus (10oz)
  entry('hummus', 'lucky-excelsior', 3.49, 2),
  entry('hummus', 'safeway-castro', 4.49, 1),
  entry('hummus', 'wholefoods-soma', 5.99, 3),
  entry('hummus', 'traderjoes-masonic', 3.49, 4),
  entry('hummus', 'target-metreon', 4.19, 7),
  entry('hummus', 'birite-mission', 5.25, 5),

  // Siete Chips
  entry('tortilla-chips', 'wholefoods-haight', 5.99, 2),
  entry('tortilla-chips', 'rainbow-mission', 5.49, 4),
  entry('tortilla-chips', 'sprouts-bernal', 4.99, 6),
  entry('tortilla-chips', 'safeway-marina', 5.49, 1),
  entry('tortilla-chips', 'birite-mission', 5.75, 5),

  // RXBAR (12-pack)
  entry('granola-bar', 'costco-soma', 18.99, 2),
  entry('granola-bar', 'wholefoods-soma', 24.99, 3),
  entry('granola-bar', 'safeway-marina', 21.99, 1),
  entry('granola-bar', 'target-metreon', 19.99, 7),
  entry('granola-bar', 'traderjoes-masonic', 17.99, 4),

  // Raw Almonds (16oz)
  entry('almonds', 'lucky-excelsior', 6.99, 2),
  entry('almonds', 'safeway-castro', 8.99, 1),
  entry('almonds', 'wholefoods-haight', 11.99, 3),
  entry('almonds', 'traderjoes-masonic', 6.99, 4),
  entry('almonds', 'costco-soma', 14.99, 5), // 3lb

  // Dark Chocolate
  entry('dark-choc', 'wholefoods-haight', 3.49, 2),
  entry('dark-choc', 'rainbow-mission', 2.99, 4),
  entry('dark-choc', 'birite-mission', 3.75, 5),
  entry('dark-choc', 'safeway-marina', 3.29, 1),
  entry('dark-choc', 'traderjoes-masonic', 2.49, 3),
  entry('dark-choc', 'target-metreon', 3.19, 7),
];

export function getPricesForProduct(productId: string): PriceEntry[] {
  return priceEntries.filter(p => p.productId === productId);
}

export function getLatestPriceForProductAtStore(productId: string, storeId: string): PriceEntry | undefined {
  const entries = priceEntries
    .filter(p => p.productId === productId && p.storeId === storeId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return entries[0];
}

export function getLatestPricesForProduct(productId: string): PriceEntry[] {
  const byStore = new Map<string, PriceEntry>();
  priceEntries
    .filter(p => p.productId === productId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .forEach(p => byStore.set(p.storeId, p));
  return [...byStore.values()];
}
