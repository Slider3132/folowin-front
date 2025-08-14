import { ResetPasswordFormSchema } from '@/components/auth/ResetPassword/ResetPasswordForm';
import { bffClient } from '../../http';

import {
  SignInDto,
  SignInResponse,
  SignUpDto,
  SignUpResponse,
} from '@/modules/auth/types';

class AuthBffService {
  private url = '/auth';

  signUp = async (data: SignUpDto) => {
    return bffClient.post<SignUpResponse>(`${this.url}/sign-up`, data);
  };

  signIn = async (data: SignInDto) => {
    return bffClient.post<SignInResponse>(`${this.url}/sign-in`, data);
  };

  signOut = async () => {
    return bffClient.post(`${this.url}/sign-out`);
  };

  refreshTokens = async () => {
    return bffClient.post(`${this.url}/refresh`);
  };

  resetPassword = (data: { token: string } & ResetPasswordFormSchema) => {
    return bffClient.post(`${this.url}/reset-password`, data);
  };

  forgotPassword = (data: { email: string }) => {
    return bffClient.post(`${this.url}/forgot-password`, data);
  };

  signInWithGoogle = async (token: string): Promise<SignInResponse> => {
    const { accessToken, refreshToken } = await bffClient.post<SignInResponse>(
      `${this.url}/sign-in-google`,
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
