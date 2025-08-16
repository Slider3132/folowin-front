import { useMutation } from '@tanstack/react-query';
import { authService } from '@/modules/auth/services/auth.service';
import type { SignInDto, SignInResponse } from '@/modules/auth/types';

export const useSignIn = () => {
  return useMutation<SignInResponse, Error, SignInDto>({
    mutationFn: authService.signIn,
  });
};
