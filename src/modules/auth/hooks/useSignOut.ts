import { useMutation } from '@tanstack/react-query';
import { authService } from '@/modules/auth/services/auth.service';

export const useSignOut = () => {
  return useMutation({
    mutationFn: authService.signOut,
  });
};
