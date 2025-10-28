import api from '@/config/api';
import { saveTokens } from '@/lib/services/auth/tokenStorage';
import { authActions } from '@/lib/store/authStore';
import { balanceActions } from '@/lib/store/balanceStore';
import { LoginRequestVariables, LoginResponse } from '@/lib/types/login';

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
    balanceActions.clearBalances();
  } catch (error) {
    throw new Error('Failed to logout');
  }
}
