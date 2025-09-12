import { Href } from 'expo-router';

export const Screens = {
  MARKET_REAL_ESTATE: '/market/real-estate',
  MARKET_EQUITIES: '/market/equities',
  MARKET_CRYPTO: '/market/crypto',
  MARKET_P2P: '/market/p2p',
  MARKET_REAL_ESTATE_DETAILS: '/market/real-estate-details',
  ACTIONS_DETAILS: '/actions/:id'
} as const satisfies Record<string, Href>;
