import { HEADERS } from '@/constants/api';
import { authActions } from '@/lib/store';
import { create } from 'apisauce';
import Constants from 'expo-constants';

const createApi = () => {
  const baseURL =
    process.env.EXPO_PUBLIC_API_BASE_URL || (Constants.expoConfig?.extra as any)?.API_BASE_URL || undefined;

  const newApi = create({
    baseURL,
    timeout: 15000,
    headers: {
      [HEADERS.CONTENT_TYPE]: 'application/json'
    }
  });

  newApi.addRequestTransform(request => {
    const isAuthEndpoint = request.url === '/auth/otp';

    if (isAuthEndpoint) {
      return;
    }

    const token = authActions.getAccessToken();
    if (token) {
      if (request.headers) {
        request.headers[HEADERS.AUTHORIZATION] = `Bearer ${token}`;
      } else {
        request.headers = {
          [HEADERS.AUTHORIZATION]: `Bearer ${token}`
        };
      }
    }
  });

  newApi.addResponseTransform(response => {
    if (response.status === 401) {
      const isAuthEndpoint =
        response.config?.url === '/auth/otp' || response.config?.url === '/auth/otp/validate';

      if (!isAuthEndpoint) {
        import('@/lib/services/auth/auth').then(({ logout }) => {
          logout();
        });
      }
    }
  });

  return newApi;
};

const api = createApi();

export default api;
