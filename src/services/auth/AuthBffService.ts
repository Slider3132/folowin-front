import { ResetPasswordFormSchema } from '@/components/auth/ResetPassword/ResetPasswordForm';
import { bffClient } from '../../http';

import { API } from '@/configs/api.routes.config';
import {
  SignInDto,
  SignInResponse,
  SignUpDto,
  SignUpResponse,
} from '@/modules/auth/types';

class AuthBffService {
  signUp = async (data: SignUpDto) => {
    return bffClient.post<SignUpResponse>(`${API.AUTH.SIGN_UP}`, data);
  };

  signIn = async (data: SignInDto) => {
    return bffClient.post<SignInResponse>(`${API.AUTH.LOGIN}`, data);
  };

  signOut = async () => {
    return bffClient.post(`${API.AUTH.LOGOUT}`);
  };

  refreshTokens = async () => {
    return bffClient.post(`${API.AUTH.REFRESH}`);
  };

  resetPassword = (data: { token: string } & ResetPasswordFormSchema) => {
    return bffClient.post(`${'API.AUTH.RESET_PASSWORD'}`, data);
  };

  forgotPassword = (data: { email: string }) => {
    return bffClient.post(`${'API.AUTH.FORGOT_PASSWORD'}`, data);
  };

  signInWithGoogle = async (token: string): Promise<SignInResponse> => {
    const { accessToken, refreshToken } = await bffClient.post<SignInResponse>(
      `${API.AUTH.LOGIN_GOOGLE}`,
      { token }
    );

    if (!accessToken) throw new Error('Missing access token');

    return {
      accessToken,
      refreshToken,
    };
  };
}

export const authBffService = new AuthBffService();
