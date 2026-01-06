import enActions from '@/locales/en/actions.json';
import enAuth from '@/locales/en/auth.json';
import enCommon from '@/locales/en/common.json';
import enDashboard from '@/locales/en/dashboard.json';
import enDeposit from '@/locales/en/deposit.json';
import enMarket from '@/locales/en/market.json';
import enPortfolio from '@/locales/en/portfolio.json';
import enTransactions from '@/locales/en/transactions.json';
import enWithdrawal from '@/locales/en/withdrawal.json';
import esActions from '@/locales/es/actions.json';
import esAuth from '@/locales/es/auth.json';
import esCommon from '@/locales/es/common.json';
import esDashboard from '@/locales/es/dashboard.json';
import esDeposit from '@/locales/es/deposit.json';
import esMarket from '@/locales/es/market.json';
import esPortfolio from '@/locales/es/portfolio.json';
import esTransactions from '@/locales/es/transactions.json';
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
    withdrawal: esWithdrawal,
    transactions: esTransactions
  },
  en: {
    common: enCommon,
    dashboard: enDashboard,
    market: enMarket,
    portfolio: enPortfolio,
    actions: enActions,
    auth: enAuth,
    deposit: enDeposit,
    withdrawal: enWithdrawal,
    transactions: enTransactions
  }
} as const;

void i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources,
  lng: 'es',
  fallbackLng: 'es',
  ns: ['common', 'dashboard', 'market', 'portfolio', 'auth', 'deposit', 'withdrawal', 'transactions'],
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  react: { useSuspense: false }
});

export default i18n;
