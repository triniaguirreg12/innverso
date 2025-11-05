import api from '@/config/api';
import { Screens } from '@/constants/screens';
import { saveTokens } from '@/lib/services/auth/tokenStorage';
import { balanceActions } from '@/lib/store/balanceStore';
import {
  CheckUserAuthenticatedResponse,
  LoginRequestVariables,
  LoginResponse,
  SendOtpRequestVariables,
  SendOtpResponse,
  VerifyOtpRequestVariables,
  VerifyOtpResponse
} from '@/lib/types/login';
import {
  KYCVerifiedInformation,
  RequestVerificationRequestVariables,
  RequestVerificationResponse
} from '@/lib/types/verification';
import { ApiResponse } from 'apisauce';
import { router } from 'expo-router';

import { clearTokens } from './tokenStorage';

export const loginForPartners = async ({
  userId,
  clientId,
  clientSecret
}: LoginRequestVariables): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse, LoginRequestVariables>(`/auth/login-for-partners`, {
    user_id: userId,
    client_id: clientId,
    client_secret: clientSecret
  });

  if (response.ok && response.data) {
    saveTokens({
      accessToken: response.data?.access_token || ''
    });

    return response.data;
  }

  throw new Error(response.problem || 'Failed to login for partners');
};

export function logout(): void {
  try {
    clearTokens();
    router.replace({
      pathname: Screens.AUTH_INDEX
    });
  } catch (error) {
    throw new Error('Failed to logout');
  }
}

export const sendOtp = async ({
  phoneNumber,
  language,
  partnerId
}: SendOtpRequestVariables): Promise<SendOtpResponse> => {
  const response = await api.post<SendOtpResponse, SendOtpRequestVariables>(`/auth/otp`, {
    phone: phoneNumber,
    language,
    partnerId
  });

  if (response.ok && response.data) {
    saveTokens({
      accessToken: response.data?.access_token || ''
    });
    return response.data;
  }

  throw new Error(response.problem || 'Failed to send OTP');
};

export const verifyOtp = async ({
  otp,
  partnerId
}: VerifyOtpRequestVariables): Promise<VerifyOtpResponse> => {
  const response = await api.post<VerifyOtpResponse, VerifyOtpRequestVariables>(`/auth/otp/validate`, {
    otp,
    partner_id: partnerId
  });

  if (response.ok && response.data) {
    return response.data;
  }
  throw new Error(response.problem || 'Failed to verify OTP');
};

export const checkAuth = async (): Promise<CheckUserAuthenticatedResponse | null> => {
  const response = await api.get<CheckUserAuthenticatedResponse>(`/users/current`);
  if (response.status === 401) {
    return { isAuthenticated: false };
  }

  if (response.ok && response.data) {
    return { isAuthenticated: true };
  }

  return { isAuthenticated: false };
};

export const requestVerificationSession = async (
  variables: RequestVerificationRequestVariables
): Promise<ApiResponse<RequestVerificationResponse, RequestVerificationRequestVariables>> =>
  await api.post<RequestVerificationResponse, RequestVerificationRequestVariables>(`/kyc/link`, variables);

export const requestKYCStatus = async (): Promise<ApiResponse<KYCVerifiedInformation>> =>
  await api.get<KYCVerifiedInformation>(`/kyc/status`);
