import { useMutation } from '@tanstack/react-query';
import { authService } from '@/modules/auth/services/auth.service';
import type { SignUpDto, SignUpResponse } from '@/modules/auth/types';

export const useSignUp = () => {
  return useMutation<SignUpResponse, Error, SignUpDto>({
    mutationFn: (data) => authService.signUp(data),
  });
};
