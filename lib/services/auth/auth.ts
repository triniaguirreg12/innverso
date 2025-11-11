import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { Screens } from '@/constants/screens';
import { saveTokens } from '@/lib/services/auth/tokenStorage';
import { authActions } from '@/lib/store';
import { balanceActions } from '@/lib/store/balanceStore';
import {
  CreateSoftUserRequestVariables,
  SoftUserResponse,
  UpdateSoftUserRequestVariables
} from '@/lib/types/auth';
import {
  CheckUserAuthenticatedResponse,
  LoginRequestVariables,
  LoginResponse,
  SendOtpRequestVariables,
  SendOtpResponse,
  UserResponse,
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
  const accessToken = authActions.getAccessToken();

  if (!accessToken) {
    return { isAuthenticated: false };
  }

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

export const createSoftUser = async ({
  phoneNumber,
  countryCode,
  partnerId
}: CreateSoftUserRequestVariables): Promise<ApiResponse<void>> => {
  try {
    const requestBody = {
      phone: phoneNumber,
      country_code: countryCode,
      partner_id: partnerId
    };

    const response = await api.post<void>(`/soft_users`, requestBody);

    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
      authActions.setRequestId(requestId);
    }

    if (response.status === 201) {
      authActions.setCountryCode(countryCode);
      return response;
    } else if (response.status === 409) {
      throw new Error(
        JSON.stringify({
          type: 'phoneAlreadyExists',
          message: 'Phone number already exists',
          status: response.status,
          data: response.data
        })
      );
    } else {
      throw new Error(
        JSON.stringify({
          type: 'customLogicError',
          message: `Unexpected status: ${response.status}`,
          problem: response.problem,
          status: response.status,
          data: response.data
        })
      );
    }
  } catch (error: any) {
    if (
      error.message &&
      (error.message.includes('phoneAlreadyExists') || error.message.includes('customLogicError'))
    ) {
      throw error;
    }

    throw new Error(
      JSON.stringify({
        type: 'networkError',
        message: 'Failed to create soft user',
        originalError: error.message || String(error)
      })
    );
  }
};

export const getSoftUserMe = async (): Promise<ApiResponse<SoftUserResponse>> => {
  const response = await api.get<SoftUserResponse>(`/soft_users/me`, {
    partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
  });

  const requestIdHeader = response.headers?.[REQUEST_ID_HEADER];
  if (requestIdHeader) {
    authActions.setRequestId(requestIdHeader);
  }

  return response;
};

export const patchSoftUserMe = async (
  data: UpdateSoftUserRequestVariables
): Promise<ApiResponse<SoftUserResponse>> => {
  try {
    const response = await api.patch<SoftUserResponse>(`/soft_users/me`, {
      ...data,
      partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
    });
    const requestIdHeader = response.headers?.[REQUEST_ID_HEADER];
    if (requestIdHeader) {
      authActions.setRequestId(requestIdHeader);
    }

    if (response.status === 200) {
      return response;
    } else if (response.status === 409) {
      throw new Error(
        JSON.stringify({
          type: 'emailConflict',
          message: 'Email already exists',
          statusCode: 409
        })
      );
    } else if (!response.ok) {
      throw new Error(
        JSON.stringify({
          type: 'customLogicError',
          message: 'Status is not 200',
          status: response.status,
          problem: response.problem
        })
      );
    }

    return response;
  } catch (error: any) {
    if (error.message && error.message.includes('emailConflict')) {
      throw error;
    }
    throw new Error(
      JSON.stringify({
        type: 'patchSoftUserError',
        message: 'Failed to update soft user',
        originalError: error.message
      })
    );
  }
};

export const convertToFullUser = async ({ partnerId }: { partnerId: string }): Promise<ApiResponse<void>> =>
  await api.post<void>(
    `/soft_users/full_user`,
    {
      partner_id: partnerId
    },
    {
      timeout: 40000
    }
  );

export const getUser = async (): Promise<ApiResponse<UserResponse>> =>
  await api.get<UserResponse>(`/users/current`);
