import { KoywePaymentMethod } from '@/lib/types/deposit';

/**
 * Maps country code to Koywe payment method
 * @param countryCode - Two-letter country code (e.g., 'CL', 'CO', 'PE', 'AR', 'MX')
 * @param isInterbank - Optional flag for Peru interbank transfers
 * @param isUSD - Optional flag for Peru USD transfers
 * @returns Koywe payment method string
 */
export const getKoywePaymentMethod = (
  countryCode: string,
  isInterbank = false,
  isUSD = false
): KoywePaymentMethod | null => {
  switch (countryCode) {
    case 'CL':
      return 'KHIPU';
    case 'CO':
      return 'PSE';
    case 'PE':
      if (isUSD) {
        return isInterbank ? 'WIREUSDPE-INTERBANK' : 'WIREUSDPE';
      }
      return isInterbank ? 'WIREPE-INTERBANK' : 'WIREPE';
    case 'AR':
      return 'WIREAR';
    case 'MX':
      return 'WIREMX';
    default:
      return null;
  }
};

/**
 * Checks if a country supports Koywe deposits
 * @param countryCode - Two-letter country code
 * @returns boolean indicating if Koywe is supported
 */
export const isKoyweSupported = (countryCode: string): boolean => {
  const supportedCountries = ['CL', 'CO', 'PE', 'AR', 'MX'];
  return supportedCountries.includes(countryCode);
};

/**
 * Gets the minimum deposit amount for a country
 * @param countryCode - Two-letter country code
 * @param currency - Currency code
 * @returns Minimum amount or null
 */
export const getMinimumDepositAmount = (
  countryCode: string,
  currency: string
): { amount: number; currency: string } | null => {
  // Argentina has a minimum deposit requirement
  if (countryCode === 'AR') {
    if (currency === 'USD') {
      return { amount: 25, currency: 'USD' };
    }
    if (currency === 'ARS') {
      return { amount: 25000, currency: 'ARS' };
    }
  }

  return null;
};

/**
 * Validates if the deposit amount meets the minimum requirement
 * @param amount - Deposit amount
 * @param countryCode - Two-letter country code
 * @param currency - Currency code
 * @returns Object with isValid flag and error message
 */
export const validateDepositAmount = (
  amount: number,
  countryCode: string,
  currency: string
): { isValid: boolean; error?: string } => {
  const minDeposit = getMinimumDepositAmount(countryCode, currency);

  if (!minDeposit) {
    return { isValid: true };
  }

  if (amount < minDeposit.amount) {
    return {
      isValid: false,
      error: `Amount must be at least ${minDeposit.amount} ${minDeposit.currency}`
    };
  }

  return { isValid: true };
};

