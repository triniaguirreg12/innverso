import { getUser } from '@/lib/services/auth/auth';
import { UserResponse } from '@/lib/types/login';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

import { handleServerResponse } from '../handleServerResponse';

export const useUser = createQuery<UserResponse, void, ApiErrorResponse<UserResponse>>({
  queryKey: ['/users/current'],
  fetcher: async () => {
    const response = await getUser();
    return handleServerResponse(response);
  },
  retry: (failureCount, error: any) => {
    if (error?.status === 401) {
      return false;
    }
    return failureCount < 1;
  }
});
