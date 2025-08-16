import { API } from '@/configs/api.routes.config';
import { bffClient } from '@/http';
import type {
  SignInDto,
  SignInResponse,
  SignUpDto,
  SignUpResponse,
} from '@/modules/auth/types';

export const authService = {
  signIn: (data: SignInDto) => {
    return bffClient.post<SignInResponse>(API.AUTH.LOGIN, data);
  },
  signUp: (data: SignUpDto) =>
    bffClient.post<SignUpResponse>(API.AUTH.SIGN_UP, data),
  // forgotPassword/resetPassword endpoints should be added to API.AUTH if present in backend
  signOut: () => bffClient.post(API.AUTH.LOGOUT),
};
