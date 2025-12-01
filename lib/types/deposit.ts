export type Currency = 'USD' | 'CLP' | 'COP' | 'PEN' | 'ARS' | 'MXN';

export interface CurrencyOption {
  code: Currency;
  name: string;
}

export interface DepositQuote {
  originalAmount: number;
  convertedAmount: number;
}

// Koywe Payment Methods
export type KoywePaymentMethod =
  | 'WIREPE'
  | 'WIREPE-INTERBANK'
  | 'WIREUSDPE'
  | 'WIREUSDPE-INTERBANK'
  | 'WIREAR'
  | 'WIREMX'
  | 'KHIPU'
  | 'PSE';

// Create Deposit Quote Request
export interface CreateDepositQuoteRequest {
  sourceCurrency: string;
  targetCurrency: string;
  type: string;
  sourceAmount?: number;
  targetAmount?: number;
  method?: KoywePaymentMethod;
}

// Deposit Quote Response
export interface DepositQuoteResponse {
  quoteId: number;
  exchangeRate: number;
  fee: number;
  currency: string;
  expirationTime: number;
  amountInCurrency: number;
  amountInUsd: number;
}

// Accept Quote Response - Redirect Type
export interface DepositRedirectInfo {
  fee: number;
  conversion: {
    usdAmount: number;
    amount: number;
    currency: string;
    rate: number;
  };
}

export interface DepositRedirectResponse {
  url: string;
  info: DepositRedirectInfo;
}

export interface AcceptQuoteRedirectResponse {
  action: 'redirect';
  data: string;
  redirect: DepositRedirectResponse;
}

// Accept Quote Response - Bank Transfer Type
export interface BankDetails {
  id?: string;
  name?: string;
  code?: string;
  beneficiary_name?: string;
  address?: string;
}

export interface BankData {
  account_number?: string;
  details: BankDetails;
  routing_number?: string;
  memo?: string;
}

export interface TransferDetails {
  fee: number;
  conversion: {
    usdAmount: number;
    amount: number;
    currency: string;
    rate: number;
  };
  order_id?: string;
  memo?: string;
}

export interface BankParams {
  bank: BankData;
  info: TransferDetails;
}

export interface AcceptQuoteBankResponse {
  action: 'pay_with_bank';
  data: string;
  bank_params: BankParams;
}

// Union type for Accept Quote Response
export type AcceptQuoteResponse = AcceptQuoteRedirectResponse | AcceptQuoteBankResponse;

// Payment Receipt Upload Request
export interface UploadPaymentReceiptRequest {
  orderId: string;
  file: File | Blob;
}

// Deposit Method Option for UI
export interface DepositMethodOption {
  id: string;
  provider: string;
  methodType: string;
  title: string;
  description: string;
  icon?: string;
}

// Retailer types
export interface Retailer {
  id?: string;
  retailerId: string;
  retailerName: string;
  retailerSlug: string;
  name: string;
  icon?: any; // Image source (require() result)
  address?: string;
  latitude?: number;
  longitude?: number;
  city?: string;
  state?: string;
  zipcode?: string;
  phone?: string;
  locations?: LocationItem[]; // All locations for this retailer
}

export interface LocationItem {
  locationId: string;
  address: string;
  state: string;
  city: string;
  phone: string;
  zipcode: string;
  latitude: string;
  longitude: string;
  customerFee: number;
}

export interface LocationResult {
  locations: LocationItem[];
  retailerId: string;
  retailerName: string;
  retailerSlug: string;
}

export interface RetailerGroup {
  retailerId: string;
  retailerName: string;
  retailerSlug: string;
  icon?: any;
  locations: LocationItem[];
}

export interface GetRetailersRequest {
  region_code: string;
  zipcode?: string;
  latitude?: string;
  longitude?: string;
}

export interface GetRetailersResponse {
  results: LocationResult[];
}

// Cash Deposit types
export interface CreateCashDepositRequest {
  retailerId: string;
}

export interface CashDepositResponse {
  depositId: string;
  barcode: string;
  referenceCode: string;
  amount: number;
  currency: string;
  retailer: Retailer;
}

// Bridge KYC Status Response
export interface BridgeKYCStatusResponse {
  status: string;
}

// Bridge Terms of Service URL Response
export interface BridgeTermsOfServiceUrlResponse {
  url: string;
}

// Bridge KYC Creation Request
export interface CreateBridgeKYCRequest {
  signedAgreementId: string;
}

// Bridge KYC Creation Response
export interface BridgeKYCResponse {
  id?: string;
  status?: string;
}
