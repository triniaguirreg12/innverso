import { loginForPartners } from '@/lib/services/auth';
import type { LoginRequestVariables, LoginResponse } from '@/lib/types/login';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const useLogin = createQuery<LoginResponse, LoginRequestVariables, ApiErrorResponse<LoginResponse>>({
  queryKey: ['/auth/login-for-partners'],
  fetcher: variables => loginForPartners(variables)
});
