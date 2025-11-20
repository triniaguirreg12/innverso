import { Href } from 'expo-router';

export const Screens = {
  MARKET_REAL_ESTATE: '/market/real-estate',
  MARKET_EQUITIES: '/market/equities',
  MARKET_CRYPTO: '/market/crypto',
  MARKET_P2P: '/market/p2p',
  MARKET_REAL_ESTATE_DETAILS: '/market/real-estate/real-estate-details',
  ACTIONS_DETAILS: '/actions/[id]',
  CRYPTO_DETAILS: '/market/crypto/[id]',
  BUY_REAL_ESTATE_TOKENS: '/market/real-estate/buy-real-estate-tokens',
  BUY_REAL_ESTATE_TOKENS_CONFIRMATION: '/market/real-estate/buy-real-estate-tokens-confirmation',
  PURCHASE_CONFIRMATIONS: '/market/purchase-confirmation',
  DASHBOARD: '/(tabs)',
  STOCK_CONFIRMATION: '/market/stocks/buy-stock-confirmation',
  BUY_STOCK_ACTIONS: '/market/stocks/buy-stock-actions',
  BUY_CRYPTO_ACTIONS: '/market/crypto/buy-crypto-tokens',
  BUY_CRYPTO_TOKENS_CONFIRMATION: '/market/crypto/buy-crypto-tokens-confirmation',
  AUTH_INDEX: '/',
  AUTH_LOGIN: '/auth/login',
  AUTH_VERIFY_OTP: '/auth/verify-otp',
  AUTH_ONBOARDING_START: '/auth/onboarding/start',
  AUTH_ONBOARDING_SELECT_COUNTRY: '/auth/onboarding/select-country',
  AUTH_ONBOARDING_ENTER_EMAIL: '/auth/onboarding/enter-email',
  AUTH_ONBOARDING_OPERATIONAL_ADDRESS: '/auth/onboarding/operational-address',
  AUTH_ONBOARDING_VERIFY_IDENTITY: '/auth/onboarding/verify-identity',
  AUTH_ONBOARDING_VERIFF_WEBVIEW: '/auth/onboarding/veriff-webview',
  AUTH_ONBOARDING_PROCESSING_VERIFICATION: '/auth/onboarding/processing-verification',
  AUTH_ONBOARDING_PERSONAL_INFORMATION: '/auth/onboarding/personal-information',
  WELCOME_SCREEN: '/auth/welcome',
  SETTINGS: '/settings',
  DEPOSIT_METHODS: '/deposit',
  DEPOSIT_QUOTE: '/deposit/quote',
  DEPOSIT_QUOTE_RESULT: '/deposit/quote-result',
  DEPOSIT_KOYWE_WEBVIEW: '/deposit/koywe-webview',
  DEPOSIT_RECEIPT: '/deposit/receipt',
  DEPOSIT_CASH_INSTRUCTIONS: '/deposit/cash-instructions',
  WITHDRAWAL_METHODS: '/withdrawal',
  WITHDRAWAL_QUOTE: '/withdrawal/quote',
  WITHDRAWAL_QUOTE_RESULT: '/withdrawal/quote-result',
  WITHDRAWAL_SELECT_INSTITUTION: '/withdrawal/select-institution',
  WITHDRAWAL_ADD_BANK_ACCOUNT: '/withdrawal/add-bank-account'
} as const satisfies Record<string, Href>;

export const PROTECTED_ROUTES = [
  '(tabs)',
  'market',
  'actions',
  'settings',
  'portfolio',
  'deposit',
  'withdrawal'
] as const;
export const AUTH_ROUTES = ['auth'] as const;
