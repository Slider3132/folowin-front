import { API } from '@/configs/api.endpoints.config';
import { serverClient } from '@/http/clients/server-external';
import {
  SignInDto,
  SignInResponse,
  SignUpDto,
  SignUpResponse,
} from '@/modules/auth/types';

export const authServerService = {
  signUp: async (data: SignUpDto) => {
    return serverClient.post<SignUpResponse>(API.AUTH.SIGN_UP, data);
  },
  signIn: async (data: SignInDto) => {
    return serverClient.post<SignInResponse>(API.AUTH.LOGIN, data);
  },
  refreshTokens: async (refreshToken: string): Promise<SignInResponse> => {
    const response = await serverClient.get<SignInResponse>(API.AUTH.REFRESH, {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
    return response;
  },
  signInWithGoogle: async (token: string): Promise<SignInResponse> => {
    const { accessToken, refreshToken } =
      await serverClient.post<SignInResponse>(API.AUTH.LOGIN_GOOGLE, { token });
    if (!accessToken) throw new Error('Missing access token');
    return {
      accessToken,
      refreshToken,
    };
  },
  logout: async (refreshToken: string) => {
    try {
      await serverClient.post(API.AUTH.LOGOUT, { refreshToken });
    } catch {
      // ignore errors
    }
  },
};
