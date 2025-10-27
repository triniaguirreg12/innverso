import { useIsAuthenticated } from '@/lib/store/authStore';
import { useEffect, useState } from 'react';

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = useIsAuthenticated();

  return {
    isLoading,
    isAuthenticated
  };
}
