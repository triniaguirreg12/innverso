import { useIsAuthenticated } from '@/lib/store/authStore';

export function useAuth() {
  const isAuthenticated = useIsAuthenticated();

  return {
    isAuthenticated
  };
}
