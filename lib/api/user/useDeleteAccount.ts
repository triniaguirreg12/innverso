import { closeAccount } from '@/lib/services/user/user';
import type { ApiErrorResponse } from 'apisauce';
import { createMutation } from 'react-query-kit';

import { handleServerResponse } from '../handleServerResponse';

export const useDeleteAccount = createMutation<void, void, ApiErrorResponse<void>>({
  mutationFn: async () => {
    const response = await closeAccount();
    return handleServerResponse(response);
  }
});

