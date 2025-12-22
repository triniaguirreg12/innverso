import { authActions } from '@/lib/store/authStore';
import type { AuthTokens } from '@/lib/store/types';

interface TokenData {
  accessToken: string;
}

export function saveTokens(tokens: TokenData): void {
  try {
    authActions.setAccessToken(tokens.accessToken);
  } catch (error) {
    throw new Error('Failed to save authentication tokens', { cause: error });
  }
}

export function saveOtpToken(accessToken: string): void {
  try {
    authActions.setOtpToken(accessToken);
  } catch (error) {
    throw new Error('Failed to save OTP token', { cause: error });
  }
}

export function getAccessToken(): string | null {
  try {
    return authActions.getAccessToken();
  } catch (error) {
    throw new Error('Failed to get access token', { cause: error });
  }
}

export function getTokens(): AuthTokens | null {
  try {
    const accessToken = authActions.getAccessToken();
    const requestId = authActions.getRequestId();
    const countryCode = authActions.getCountryCode();

    if (!accessToken) {
      return null;
    }

    return {
      accessToken,
      requestId,
      countryCode
    };
  } catch (error) {
    throw new Error('Failed to get tokens', { cause: error });
  }
}

export function clearTokens(): void {
  try {
    authActions.clearTokens();
  } catch (error) {
    throw new Error('Failed to clear authentication tokens', { cause: error });
  }
}

export function isAuthenticated(): boolean {
  try {
    return authActions.isAuthenticated();
  } catch (error) {
    throw new Error('Failed to check authentication', { cause: error });
  }
}
