import { CurrencyOption } from '@/lib/types/deposit';

export const AVAILABLE_CURRENCIES: CurrencyOption[] = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'CLP', name: 'Chilean Peso' }
];

export const EXCHANGE_RATE = 1000; // 1 USD = 1000 CLP

