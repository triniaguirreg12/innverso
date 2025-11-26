import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
  AcceptQuoteResponse,
  BridgeKYCResponse,
  BridgeKYCStatusResponse,
  BridgeTermsOfServiceUrlResponse,
  CreateBridgeKYCRequest,
  CreateDepositQuoteRequest,
  DepositQuoteResponse,
  UploadPaymentReceiptRequest
} from '@/lib/types/deposit';
import { ApiResponse } from 'apisauce';

/**
 * Create a deposit quote (initiate deposit)
 * POST /deposit/quote
 */
export const createDepositQuote = async (data: CreateDepositQuoteRequest): Promise<DepositQuoteResponse> => {
  const response = await api.post<DepositQuoteResponse, CreateDepositQuoteRequest>(`/deposit/quote`, data);
  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to create deposit quote');
};

/**
 * Accept a deposit quote
 * POST /deposit/quote/:quoteId/order
 */
export const acceptDepositQuote = async (quoteId: number): Promise<AcceptQuoteResponse> => {
  const response = await api.post<AcceptQuoteResponse>(`/deposit/quote/${quoteId}/order`);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to accept deposit quote');
};

/**
 * Upload payment receipt
 * POST /deposit/payment_receipt
 */
export const uploadPaymentReceipt = async ({ orderId, file }: UploadPaymentReceiptRequest): Promise<void> => {
  const formData = new FormData();
  formData.append('orderId', orderId);
  formData.append('file', file as any);

  const response = await api.post<void>(`/deposit/payment_receipt`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok) {
    return;
  }

  throw new Error(response.problem || 'Failed to upload payment receipt');
};

/**
 * Get Bridge KYC status
 * GET /kyc/bridge
 */
export const getBridgeKYCStatus = async (): Promise<BridgeKYCStatusResponse> => {
  const response = await api.get<BridgeKYCStatusResponse>(`/kyc/bridge`);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get Bridge KYC status');
};

/**
 * Get Bridge terms of service URL
 * GET /payment_gateway/bridge/terms_of_service_url
 */
export const getBridgeTermsOfServiceUrl = async (): Promise<BridgeTermsOfServiceUrlResponse> => {
  const response = await api.get<BridgeTermsOfServiceUrlResponse>(
    `/payment_gateway/bridge/terms_of_service_url`
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get Bridge terms of service URL');
};

/**
 * Create Bridge KYC with signed agreement ID
 * POST /kyc/bridge
 */
export const createBridgeKYC = async (data: CreateBridgeKYCRequest): Promise<BridgeKYCResponse> => {
  const response = await api.post<BridgeKYCResponse, CreateBridgeKYCRequest>(`/kyc/bridge`, data);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to create Bridge KYC');
};
