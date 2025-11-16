import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { apiFetch } from '@/lib/api';

type AuthRedirectMode = 'protected' | 'guest';

export const useCheckAuth = (mode: AuthRedirectMode = 'protected') => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const validateAuth = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      try {
        const response = await apiFetch('/auth/me');

        const authenticated = response.status === 200;

        setIsAuthenticated(authenticated);

        if (mode === 'protected' && !authenticated) {
          router.push('/login');
        } else if (mode === 'guest' && authenticated) {
          router.push('/dashboard');
        } else {
          setIsLoading(false);
        }
      } catch (error) {
        console.log({ error });
        toast.error('Authentication validation failed');
        setIsAuthenticated(false);

        if (mode === 'protected') {
          router.push('/login');
        } else {
          setIsLoading(false);
        }
      }
    };

    validateAuth();
  }, [mode, router]);

  return {
    isLoading,
    isAuthenticated,
  };
};
