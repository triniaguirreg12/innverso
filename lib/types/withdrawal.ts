export type WithdrawalCurrency = 'USD' | 'CLP' | 'COP' | 'PEN' | 'ARS';

export type BankAccountType = 'CHECKING' | 'SAVINGS';

export type FundsTransferType = 'wire' | 'cash';

export type WithdrawalTransferMethod = 'bank-transfer' | 'bridge' | 'cash' | 'usdBankTransfer';

// Institution/Bank Information
export interface Institution {
  bankCode: string;
  name: string;
  institutionName: string;
  transferCode: string;
}

// Bank Account Types
export interface BankAccount {
  id: number;
  bank_account_name: string;
  bank_account_number: string;
  bank_account_alias: string;
  bank_account_type: BankAccountType;
  provider: string;
  bank_agency_code?: string;
  bank_code?: string;
  routing_number?: string;
}

// Quote Info from withdrawal calculation
export interface WithdrawalQuoteInfo {
  quoteId: string;
  internalFee: number;
  providerFee: number;
  exchangeRate: number;
}

// Calculate Withdrawal Fee Request
export interface CalculateWithdrawalFeeRequest {
  sourceAmount?: number;
  targetAmount?: number;
  sourceCurrency: string;
  targetCurrency: string;
  funds_transfer_type: FundsTransferType;
  bank_account_id: number;
  bank_account_type: BankAccountType;
}

// Calculate Withdrawal Fee Response
export interface CalculateWithdrawalFeeResponse {
  amount: number; // Target amount in local currency
  amount_usd: number; // Source amount in USD
  fee: number; // Transaction fee
  rate: number; // Exchange rate
  quoteInfo: WithdrawalQuoteInfo;
  unsignedTransaction?: string;
}

// Set Withdrawal Request
export interface SetWithdrawalRequest {
  amount: number; // Amount in USD
  funds_transfer_type: FundsTransferType;
  bank_account_id: number;
  bank_account_type: BankAccountType;
  account_type: BankAccountType;
  rate: number;
  quoteInfo: WithdrawalQuoteInfo;
  unsignedTransaction?: string; // Required for Movemoney (MX) withdrawals
}

// Set Withdrawal Response
export interface SetWithdrawalResponse {
  fee: number;
  amount: number;
  transactionId?: string;
  status?: string;
}

// Make Withdrawal Request (for Movemoney/MX)
export interface MakeWithdrawalRequest {
  amount: number;
  funds_transfer_type: FundsTransferType;
  bank_account_id: number;
  bank_account_type: BankAccountType;
  account_type: BankAccountType;
  rate: number;
  quoteInfo: WithdrawalQuoteInfo;
  sourceCurrency: string;
  targetCurrency: string;
  unsignedTransaction: string; // Required for Movemoney
}

// Make Withdrawal Response
export interface MakeWithdrawalResponse {
  fee: number;
  amount: number;
  transactionId?: string;
  status?: string;
}

// Add Bank Account Request
export interface AddBankAccountRequest {
  bank_account_name: string;
  bank_account_number: string;
  bank_account_alias?: string;
  bank_agency_code?: string;
  bank_code?: string;
  provider: string;
  bank_account_type?: BankAccountType;
  routing_number?: string;
  currencySymbol?: string;
  partner_id?: string;
}

// Delete Bank Account Request
export interface DeleteBankAccountRequest {
  id_account: number;
  provider: string;
}

// Get Available Banks Response
export interface GetAvailableBanksResponse {
  data: BankAccount[];
}

// Get Available Institutions Response
export interface GetAvailableInstitutionsResponse {
  data: Institution[];
}

// Start Kado Withdrawal Request
export interface StartKadoWithdrawalRequest {
  amount: number;
  currency: string;
  type: string; // 'bank-transfer'
}

// Start Kado Withdrawal Response
export interface StartKadoWithdrawalResponse {
  url: string;
}
