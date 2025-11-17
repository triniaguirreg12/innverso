import esActions from '@/locales/es/actions.json';
import esAuth from '@/locales/es/auth.json';
import esCommon from '@/locales/es/common.json';
import esDashboard from '@/locales/es/dashboard.json';
import esDeposit from '@/locales/es/deposit.json';
import esMarket from '@/locales/es/market.json';
import esPortfolio from '@/locales/es/portfolio.json';
import esWithdrawal from '@/locales/es/withdrawal.json';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    common: esCommon,
    dashboard: esDashboard,
    market: esMarket,
    portfolio: esPortfolio,
    actions: esActions,
    auth: esAuth,
    deposit: esDeposit,
    withdrawal: esWithdrawal
  }
} as const;

// Initialize i18next for React Native / Expo
void i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources,
  lng: 'es',
  fallbackLng: 'es',
  ns: ['common', 'dashboard', 'market', 'portfolio', 'auth', 'deposit', 'withdrawal'],
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  react: { useSuspense: false }
});

export default i18n;
