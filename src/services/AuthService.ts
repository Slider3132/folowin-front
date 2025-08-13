import { API } from '@/configs/api.routes.config';
import { http } from '../http';

import type {
  AuthResponse,
  ForgotPassword,
  ResetPassword,
  SignInCredential,
  SignInResponse,
  SignUpDto,
} from '@/@types/auth';

export async function apiSignUp(data: SignUpDto) {
  return http.post<AuthResponse>(API.AUTH.SIGN_UP, data);
}

export async function apiSignIn(data: SignInCredential) {
  return http.post<AuthResponse>(API.AUTH.LOGIN, data);
}

export async function apiRefreshTokens(refreshToken: string) {
  return http.get<AuthResponse>(API.AUTH.REFRESH, {
    headers: { Authorization: `Bearer ${refreshToken}` },
  });
}

export async function apiSignGoogle(
  token: string
): Promise<SignInResponse & AuthResponse> {
  const { accessToken, refreshToken } = await http.post<AuthResponse>(
    API.AUTH.LOGIN_GOOGLE,
    { token }
  );

  if (!accessToken) throw new Error('Missing access token');

  const data = await http.request<SignInResponse>({
    url: API.USER.PROFILE,
    method: 'get',
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  return {
    ...data,
    accessToken,
    refreshToken,
  };
}

export async function apiForgotPassword<T>(data: ForgotPassword) {
  return http.request<T>({
    url: '/auth/forgot-password',
    method: 'post',
    data,
  });
}

export async function apiResetPassword<T>(data: ResetPassword) {
  return http.request<T>({
    url: '/auth/reset-password',
    method: 'post',
    data,
  });
}
