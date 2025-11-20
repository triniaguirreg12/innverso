import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
  CreateCryptoDepositQuoteRequest,
  CryptoDepositQuoteResponse,
  GetAvailableCryptosResponse
} from '@/lib/types/crypto';

export const getAvailableCryptos = async (): Promise<GetAvailableCryptosResponse> => {
  const response = await api.get<GetAvailableCryptosResponse>('/crypto/available');

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get available cryptos');
};

export const createCryptoDepositQuote = async (
  data: CreateCryptoDepositQuoteRequest
): Promise<CryptoDepositQuoteResponse> => {
  const response = await api.post<CryptoDepositQuoteResponse, CreateCryptoDepositQuoteRequest>(
    '/crypto/deposit/quote',
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to create crypto deposit quote');
};

