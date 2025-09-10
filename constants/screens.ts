import { Href } from 'expo-router';

export const Screens = {
  MARKET_REAL_ESTATE: '/market/real-estate',
  MARKET_EQUITIES: '/market/equities',
  MARKET_CRYPTO: '/market/crypto',
  MARKET_P2P: '/market/p2p'
} as const satisfies Record<string, Href>;
