import type { Store } from '../types';

export const stores: Store[] = [
  // Safeway locations
  {
    id: 'safeway-marina',
    name: 'Safeway Marina',
    chain: 'Safeway',
    address: '15 Marina Blvd, San Francisco, CA 94123',
    neighborhood: 'Marina',
    lat: 37.8065,
    lng: -122.4329,
    hours: '6am–11pm daily',
    emoji: '🏪',
    tier: 'mid',
  },
  {
    id: 'safeway-castro',
    name: 'Safeway Castro',
    chain: 'Safeway',
    address: '2020 Market St, San Francisco, CA 94114',
    neighborhood: 'Castro',
    lat: 37.7706,
    lng: -122.4298,
    hours: '24 hours',
    emoji: '🏪',
    tier: 'mid',
  },
  {
    id: 'safeway-potrero',
    name: 'Safeway Potrero Hill',
    chain: 'Safeway',
    address: '2350 Noriega St, San Francisco, CA 94122',
    neighborhood: 'Potrero Hill',
    lat: 37.7532,
    lng: -122.4717,
    hours: '6am–midnight daily',
    emoji: '🏪',
    tier: 'mid',
  },

  // Whole Foods
  {
    id: 'wholefoods-haight',
    name: 'Whole Foods Haight',
    chain: 'Whole Foods',
    address: '1765 California St, San Francisco, CA 94109',
    neighborhood: 'Lower Haight',
    lat: 37.7889,
    lng: -122.4220,
    hours: '7am–10pm daily',
    emoji: '🌿',
    tier: 'premium',
  },
  {
    id: 'wholefoods-soma',
    name: 'Whole Foods 4th St',
    chain: 'Whole Foods',
    address: '399 4th St, San Francisco, CA 94107',
    neighborhood: 'SoMa',
    lat: 37.7792,
    lng: -122.3989,
    hours: '7am–10pm daily',
    emoji: '🌿',
    tier: 'premium',
  },

  // Trader Joe's
  {
    id: 'traderjoes-masonic',
    name: "Trader Joe's Masonic",
    chain: "Trader Joe's",
    address: '3 Masonic Ave, San Francisco, CA 94118',
    neighborhood: 'Lower Haight',
    lat: 37.7749,
    lng: -122.4418,
    hours: '8am–9pm daily',
    emoji: '🌺',
    tier: 'mid',
  },
  {
    id: 'traderjoes-stonestown',
    name: "Trader Joe's Stonestown",
    chain: "Trader Joe's",
    address: '265 Winston Dr, San Francisco, CA 94132',
    neighborhood: 'Stonestown',
    lat: 37.7288,
    lng: -122.4767,
    hours: '8am–9pm daily',
    emoji: '🌺',
    tier: 'mid',
  },
  {
    id: 'traderjoes-northbeach',
    name: "Trader Joe's North Beach",
    chain: "Trader Joe's",
    address: '401 Bay St, San Francisco, CA 94133',
    neighborhood: 'North Beach',
    lat: 37.8045,
    lng: -122.4099,
    hours: '8am–9pm daily',
    emoji: '🌺',
    tier: 'mid',
  },

  // Rainbow Grocery
  {
    id: 'rainbow-mission',
    name: 'Rainbow Grocery',
    chain: 'Rainbow Grocery',
    address: '1745 Folsom St, San Francisco, CA 94103',
    neighborhood: 'Mission',
    lat: 37.7693,
    lng: -122.4148,
    hours: '9am–9pm daily',
    emoji: '🌈',
    tier: 'premium',
  },

  // Bi-Rite
  {
    id: 'birite-mission',
    name: 'Bi-Rite Market Mission',
    chain: 'Bi-Rite',
    address: '3639 18th St, San Francisco, CA 94110',
    neighborhood: 'Mission',
    lat: 37.7617,
    lng: -122.4263,
    hours: '9am–9pm daily',
    emoji: '🍎',
    tier: 'premium',
  },
  {
    id: 'birite-divisadero',
    name: 'Bi-Rite Market Divisadero',
    chain: 'Bi-Rite',
    address: '550 Divisadero St, San Francisco, CA 94117',
    neighborhood: 'NoPa',
    lat: 37.7747,
    lng: -122.4378,
    hours: '9am–9pm daily',
    emoji: '🍎',
    tier: 'premium',
  },

  // Costco
  {
    id: 'costco-soma',
    name: 'Costco SoMa',
    chain: 'Costco',
    address: '450 10th St, San Francisco, CA 94103',
    neighborhood: 'SoMa',
    lat: 37.7707,
    lng: -122.4121,
    hours: 'Mon–Fri 10am–8:30pm, Sat 9:30am–6pm, Sun 10am–6pm',
    emoji: '🏬',
    tier: 'budget',
  },

  // Target
  {
    id: 'target-metreon',
    name: 'Target Metreon',
    chain: 'Target',
    address: '1 Metreon Way, San Francisco, CA 94103',
    neighborhood: 'SoMa',
    lat: 37.7847,
    lng: -122.4023,
    hours: '8am–10pm daily',
    emoji: '🎯',
    tier: 'mid',
  },

  // Sprouts
  {
    id: 'sprouts-bernal',
    name: 'Sprouts Bernal Heights',
    chain: 'Sprouts',
    address: '3530 Cortland Ave, San Francisco, CA 94110',
    neighborhood: 'Bernal Heights',
    lat: 37.7399,
    lng: -122.4157,
    hours: '7am–10pm daily',
    emoji: '🌱',
    tier: 'mid',
  },

  // Lucky Supermarkets
  {
    id: 'lucky-excelsior',
    name: 'Lucky Supermarket Excelsior',
    chain: 'Lucky',
    address: '3750 Mission St, San Francisco, CA 94110',
    neighborhood: 'Excelsior',
    lat: 37.7288,
    lng: -122.4298,
    hours: '6am–11pm daily',
    emoji: '🍀',
    tier: 'budget',
  },
  {
    id: 'lucky-portola',
    name: 'Lucky Supermarket Portola',
    chain: 'Lucky',
    address: '2640 San Bruno Ave, San Francisco, CA 94134',
    neighborhood: 'Portola',
    lat: 37.7232,
    lng: -122.4049,
    hours: '6am–11pm daily',
    emoji: '🍀',
    tier: 'budget',
  },

  // Smart & Final
  {
    id: 'smartfinal-mission',
    name: 'Smart & Final Mission',
    chain: 'Smart & Final',
    address: '1496 Potrero Ave, San Francisco, CA 94110',
    neighborhood: 'Mission',
    lat: 37.7547,
    lng: -122.4058,
    hours: '6am–11pm daily',
    emoji: '💰',
    tier: 'budget',
  },
  {
    id: 'smartfinal-bayview',
    name: 'Smart & Final Bayview',
    chain: 'Smart & Final',
    address: '5290 3rd St, San Francisco, CA 94124',
    neighborhood: 'Bayview',
    lat: 37.7301,
    lng: -122.3904,
    hours: '6am–11pm daily',
    emoji: '💰',
    tier: 'budget',
  },
];

export const getStoreById = (id: string): Store | undefined =>
  stores.find(s => s.id === id);

export const getStoresByChain = (chain: string): Store[] =>
  stores.filter(s => s.chain === chain);

export const neighborhoods = [...new Set(stores.map(s => s.neighborhood))].sort();

// User's approximate location (default: SF city center)
export const SF_CENTER = { lat: 37.7749, lng: -122.4194 };

export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3959; // miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) ** 2 + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLng/2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
