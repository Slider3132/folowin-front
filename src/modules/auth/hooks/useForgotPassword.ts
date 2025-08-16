import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth.service';

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: { email: string }) => authService.forgotPassword(data),
  });
}
