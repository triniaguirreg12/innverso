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
    if (request.headers) {
      request.headers[HEADERS.AUTHORIZATION] = `Bearer ${authActions.getAccessToken() || ''}`;
    } else {
      request.headers = {
        [HEADERS.AUTHORIZATION]: `Bearer ${authActions.getAccessToken() || ''}`
      };
    }
  });

  return newApi;
};

const api = createApi();

export default api;
