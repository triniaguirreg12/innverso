import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
  AcceptCryptoDepositRequest,
  CreateCryptoDepositQuoteRequest,
  CreateCryptoWithdrawalQuoteRequest,
  CryptoDepositBankResponse,
  CryptoDepositQuoteResponse,
  CryptoDepositUrlResponse,
  CryptoWithdrawalQuoteResponse,
  GetAvailableCryptosResponse,
  GetCryptoBalancesResponse,
  SetCryptoWithdrawalRequest,
  SetCryptoWithdrawalResponse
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

export const acceptCryptoDepositWithUrl = async (
  data: AcceptCryptoDepositRequest
): Promise<CryptoDepositUrlResponse> => {
  const response = await api.post<CryptoDepositUrlResponse, AcceptCryptoDepositRequest>(
    '/crypto/deposit/accept/url',
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to accept crypto deposit with URL');
};

export const acceptCryptoDepositWithBankAccount = async (
  data: AcceptCryptoDepositRequest
): Promise<CryptoDepositBankResponse> => {
  const response = await api.post<CryptoDepositBankResponse, AcceptCryptoDepositRequest>(
    '/crypto/deposit/accept/bank-account',
    data
  );

  console.log('acceptCryptoDepositWithBankAccount response', response);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to accept crypto deposit with bank account');
};

export const getCryptoBalances = async (): Promise<GetCryptoBalancesResponse> => {
  const response = await api.get<GetCryptoBalancesResponse>('/crypto/balances');

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get crypto balances');
};

export const createCryptoWithdrawalQuote = async (
  data: CreateCryptoWithdrawalQuoteRequest
): Promise<CryptoWithdrawalQuoteResponse> => {
  const response = await api.post<CryptoWithdrawalQuoteResponse, CreateCryptoWithdrawalQuoteRequest>(
    '/crypto/withdrawal/quote',
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to create crypto withdrawal quote');
};

export const setCryptoWithdrawal = async (
  data: SetCryptoWithdrawalRequest
): Promise<SetCryptoWithdrawalResponse> => {
  const response = await api.post<SetCryptoWithdrawalResponse, SetCryptoWithdrawalRequest>(
    '/crypto/withdrawal/set',
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to set crypto withdrawal');
};
