import { API } from '@/configs/api.endpoints.config';
import { bffClient } from '@/http';
import type {
  SignInDto,
  SignInResponse,
  SignUpDto,
  SignUpResponse,
} from '@/modules/auth/types';
import { ResetPasswordFormSchema } from '../components/ResetPassword/ResetPasswordForm';

export const authService = {
  signIn: (data: SignInDto) => {
    return bffClient.post<SignInResponse>(API.AUTH.LOGIN, data);
  },
  signUp: (data: SignUpDto) =>
    bffClient.post<SignUpResponse>(API.AUTH.SIGN_UP, data),
  // forgotPassword/resetPassword endpoints should be added to API.AUTH if present in backend
  signOut: () => bffClient.post(API.AUTH.LOGOUT),

  refreshTokens: async () => bffClient.post(`${API.AUTH.REFRESH}`),

  resetPassword: (data: { token: string } & ResetPasswordFormSchema) =>
    bffClient.post('API.AUTH.RESET_PASSWORD', data),

  forgotPassword: (data: { email: string }) =>
    bffClient.post(`${'API.AUTH.FORGOT_PASSWORD'}`, data),

  signInWithGoogle: async (token: string): Promise<SignInResponse> => {
    const { accessToken, refreshToken } = await bffClient.post<SignInResponse>(
      `${API.AUTH.LOGIN_GOOGLE}`,
      { token }
    );

    if (!accessToken) throw new Error('Missing access token');

    return {
      accessToken,
      refreshToken,
    };
  },
};
