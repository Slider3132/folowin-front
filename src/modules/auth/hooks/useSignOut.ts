import { authService } from '@/modules/auth/services/auth.service';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export const useSignOut = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: authService.signOut,
  });
};
