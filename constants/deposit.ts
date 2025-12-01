import { Currency, CurrencyOption } from '@/lib/types/deposit';

export const AVAILABLE_CURRENCIES: CurrencyOption[] = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'CLP', name: 'Chilean Peso' },
  { code: 'PEN', name: 'Peruvian Sol' },
  { code: 'MXN', name: 'Mexican Peso' },
  { code: 'ARS', name: 'Argentine Peso' },
  { code: 'COP', name: 'Colombian Peso' }
];

export const COUNTRY_CURRENCY_MAP: Record<string, Currency> = {
  CL: 'CLP',
  PE: 'PEN',
  MX: 'MXN',
  AR: 'ARS',
  CO: 'COP',
  US: 'USD'
};
export const EXCHANGE_RATE = 1000; // 1 USD = 1000 CLP

export const MINIMUM_DEPOSIT_AMOUNTS: Record<Currency, number> = {
  USD: 10,
  ARS: 25000,
  CLP: 20000,
  MXN: 10000,
  PEN: 100,
  COP: 0
};

// Deposit provider types
export enum DepositProvider {
  KOYWE = 'KOYWE',
  CFX = 'CFX',
  BRIDGE = 'BRIDGE'
}

export enum DepositMethodType {
  BANK = 'BANK',
  CASH = 'CASH'
}

// Country codes that use Koywe for bank deposits
export const KOYWE_COUNTRIES = ['CL', 'PE', 'MX', 'AR'] as const;

// Country codes that use CFX/Bridge
export const USA_COUNTRY = 'US' as const;

// Mapping of countries to their available deposit providers
export const COUNTRY_DEPOSIT_PROVIDERS: Record<
  string,
  Array<{ provider: DepositProvider; method: DepositMethodType }>
> = {
  // Chile, Peru, Mexico, Argentina => Koywe (bank)
  CL: [{ provider: DepositProvider.KOYWE, method: DepositMethodType.BANK }],
  PE: [{ provider: DepositProvider.KOYWE, method: DepositMethodType.BANK }],
  MX: [{ provider: DepositProvider.KOYWE, method: DepositMethodType.BANK }],
  AR: [{ provider: DepositProvider.KOYWE, method: DepositMethodType.BANK }],

  // USA => CFX (cash) and Bridge (bank)
  US: [
    { provider: DepositProvider.CFX, method: DepositMethodType.CASH },
    { provider: DepositProvider.BRIDGE, method: DepositMethodType.BANK }
  ]
};

// Helper function to get available deposit methods for a country
export function getDepositMethodsForCountry(
  countryCode: string | null
): Array<{ provider: DepositProvider; method: DepositMethodType }> {
  if (!countryCode) return [];
  return COUNTRY_DEPOSIT_PROVIDERS[countryCode.toUpperCase()] || [];
}
