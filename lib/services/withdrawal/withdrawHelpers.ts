import { BankAccountType, WithdrawalCurrency, WithdrawalTransferMethod } from '@/lib/types/withdrawal';

/**
 * Detects the provider based on country code
 * @param countryCode - Two-letter country code
 * @returns Provider string
 */
export const detectWithdrawalProvider = (countryCode: string): string => {
  switch (countryCode) {
    case 'CL':
    case 'CO':
    case 'PE':
    case 'AR':
      return 'koywe';
    case 'MX':
      return 'move_money';
    case 'US':
      return 'bridge'; // or 'kado' depending on the flow
    default:
      return 'koywe';
  }
};

/**
 * Checks if a country supports Koywe withdrawals
 * @param countryCode - Two-letter country code
 * @returns boolean indicating if Koywe is supported
 */
export const isKoyweWithdrawalSupported = (countryCode: string): boolean => {
  const supportedCountries = ['CL', 'CO', 'PE', 'AR'];
  return supportedCountries.includes(countryCode);
};

/**
 * Gets the currency code for a country
 * @param countryCode - Two-letter country code
 * @returns Currency code
 */
export const getCurrencyForCountry = (countryCode: string): WithdrawalCurrency => {
  switch (countryCode) {
    case 'CL':
      return 'CLP';
    case 'CO':
      return 'COP';
    case 'PE':
      return 'PEN';
    case 'AR':
      return 'ARS';
    default:
      return 'USD';
  }
};

/**
 * Gets the minimum withdrawal amount for a country
 * @param countryCode - Two-letter country code
 * @param currency - Currency code
 * @returns Minimum amount or null
 */
export const getMinimumWithdrawalAmount = (
  countryCode: string,
  currency: string
): { amount: number; currency: string } | null => {
  // Default minimum for USD
  if (currency === 'USD') {
    return { amount: 10, currency: 'USD' };
  }

  // Chile minimum
  if (countryCode === 'CL' && currency === 'CLP') {
    return { amount: 10000, currency: 'CLP' };
  }

  return null;
};

/**
 * Validates if the withdrawal amount meets the minimum requirement
 * @param amount - Withdrawal amount
 * @param countryCode - Two-letter country code
 * @param currency - Currency code
 * @returns Object with isValid flag and error message
 */
export const validateWithdrawalAmount = (
  amount: number,
  countryCode: string,
  currency: string
): { isValid: boolean; error?: string } => {
  const minWithdrawal = getMinimumWithdrawalAmount(countryCode, currency);

  if (!minWithdrawal) {
    return { isValid: true };
  }

  if (amount < minWithdrawal.amount) {
    return {
      isValid: false,
      error: `Amount must be at least ${minWithdrawal.amount} ${minWithdrawal.currency}`
    };
  }

  return { isValid: true };
};

/**
 * Checks if bank account type is required for a country
 * @param countryCode - Two-letter country code
 * @returns boolean indicating if account type is required
 */
export const isBankAccountTypeRequired = (countryCode: string): boolean => {
  const countriesRequiringAccountType = ['CL', 'CO', 'PE', 'AR', 'MX', 'BR', 'DO', 'GT'];
  return countriesRequiringAccountType.includes(countryCode);
};

/**
 * Gets display name for bank account type
 * @param accountType - Bank account type
 * @returns Display name
 */
export const getBankAccountTypeDisplayName = (accountType: BankAccountType): string => {
  return accountType === 'checking' ? 'Checking' : 'Savings';
};

/**
 * Converts bank account type to API format string
 * Matches Flutter's AccountTypeHelper.getApiStringAccountType
 * @param accountType - Bank account type ('checking' | 'savings')
 * @returns API format string
 */
export const getApiStringAccountType = (accountType: BankAccountType): string => {
  // API expects lowercase format
  return accountType === 'checking' ? 'checking' : 'savings';
};

/**
 * Validates bank account number format (basic validation)
 * @param accountNumber - Bank account number
 * @param countryCode - Two-letter country code
 * @returns Object with isValid flag and error message
 */
export const validateBankAccountNumber = (
  accountNumber: string,
  countryCode: string
): { isValid: boolean; error?: string } => {
  if (!accountNumber || accountNumber.trim().length === 0) {
    return {
      isValid: false,
      error: 'Account number is required'
    };
  }

  // Chile - CLABE format (18 digits for MX, but checking basic requirements)
  if (countryCode === 'MX' && accountNumber.length !== 18) {
    return {
      isValid: false,
      error: 'Account number must be 18 digits for Mexico'
    };
  }

  return { isValid: true };
};

/**
 * Formats bank account number for display (masks middle digits)
 * @param accountNumber - Full account number
 * @returns Masked account number
 */
export const formatBankAccountNumber = (accountNumber: string): string => {
  if (accountNumber.length <= 4) {
    return accountNumber;
  }

  const lastFour = accountNumber.slice(-4);
  const masked = '*'.repeat(Math.min(accountNumber.length - 4, 8));
  return `${masked}${lastFour}`;
};

/**
 * Gets supported currencies for withdrawal by country
 * @param countryCode - Two-letter country code
 * @returns Array of supported currency codes
 */
export const getSupportedWithdrawalCurrencies = (countryCode: string): WithdrawalCurrency[] => {
  const localCurrency = getCurrencyForCountry(countryCode);

  // All Koywe countries support both local currency and USD
  if (isKoyweWithdrawalSupported(countryCode)) {
    return [localCurrency, 'USD'];
  }

  return ['USD'];
};

/**
 * Validates if withdrawal should use Kado flow
 * @param countryCode - Two-letter country code
 * @param transferMethod - Transfer method type
 * @returns boolean indicating if Kado flow should be used
 */
export const validateWithdrawKado = (
  countryCode: string,
  transferMethod: WithdrawalTransferMethod
): boolean => {
  return countryCode === 'US' && transferMethod === 'bank-transfer';
};

/**
 * Validates if withdrawal should use Movemoney flow
 * @param countryCode - Two-letter country code
 * @param transferMethod - Transfer method type
 * @returns boolean indicating if Movemoney flow should be used
 */
export const validateWithdrawMovemoney = (
  countryCode: string,
  transferMethod: WithdrawalTransferMethod
): boolean => {
  return countryCode === 'MX' && transferMethod === 'bank-transfer';
};

/**
 * Validates if withdrawal should use Bridge flow
 * @param countryCode - Two-letter country code
 * @param transferMethod - Transfer method type
 * @returns boolean indicating if Bridge flow should be used
 */
export const validateWithdrawBridge = (
  countryCode: string,
  transferMethod: WithdrawalTransferMethod
): boolean => {
  return countryCode === 'US' && transferMethod === 'bridge';
};

/**
 * Validates if withdrawal should use Koywe flow
 * @param countryCode - Two-letter country code
 * @param transferMethod - Transfer method type
 * @returns boolean indicating if Koywe flow should be used
 */
export const validateWithdrawKoywe = (
  countryCode: string,
  transferMethod: WithdrawalTransferMethod
): boolean => {
  const koyweCountries = ['CL', 'CO', 'PE', 'AR'];
  const isKoyweCountry = koyweCountries.includes(countryCode);
  const isKoyweWithdrawal =
    transferMethod === 'bank-transfer' || transferMethod === 'usdBankTransfer';
  return isKoyweCountry && isKoyweWithdrawal;
};
