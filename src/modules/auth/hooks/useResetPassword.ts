import { useMutation } from '@tanstack/react-query';
import type { ResetPasswordFormSchema } from '../components/ResetPassword/ResetPasswordForm';
import { authService } from '../services/auth.service';

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: { token: string } & ResetPasswordFormSchema) =>
      authService.resetPassword(data),
  });
}
