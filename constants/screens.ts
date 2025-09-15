import { Href } from 'expo-router';

export const Screens = {
  MARKET_REAL_ESTATE: '/market/real-estate',
  MARKET_EQUITIES: '/market/equities',
  MARKET_CRYPTO: '/market/crypto',
  MARKET_P2P: '/market/p2p',
  MARKET_REAL_ESTATE_DETAILS: '/market/real-estate-details',
  ACTIONS_DETAILS: '/actions/:id',
  BUY_REAL_ESTATE_TOKENS: '/market/buy-real-estate-tokens',
  BUY_REAL_ESTATE_TOKENS_CONFIRMATION: '/market/buy-real-estate-tokens-confirmation',
  PURCHASE_CONFIRMATIONS: '/market/purchase-confirmation',
  DASHBOARD: '/(tabs)'
} as const satisfies Record<string, Href>;
