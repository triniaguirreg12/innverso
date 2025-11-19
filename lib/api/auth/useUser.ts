import { getUser } from '@/lib/services/auth/auth';
import { authActions } from '@/lib/store';
import { UserResponse } from '@/lib/types/login';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

import { handleServerResponse } from '../handleServerResponse';

export const useUser = createQuery<UserResponse, void, ApiErrorResponse<UserResponse>>({
  queryKey: ['/users/current'],
  fetcher: async () => {
    const response = await getUser();
    const data = handleServerResponse(response);
    
    // Save countryCode to Zustand store when user data is fetched
    if (data?.country_code) {
      authActions.setCountryCode(data.country_code);
    }
    
    return data;
  },
  retry: (failureCount, error: any) => {
    if (error?.status === 401) {
      return false;
    }
    return failureCount < 1;
  }
});
