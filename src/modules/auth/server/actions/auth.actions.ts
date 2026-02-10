'use server';

import { COOKIES_KEY } from '@/constants/app.constant';
import { authServerService } from '@/modules/auth/server/services/auth.server.service';
import { cookies } from 'next/headers';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Server action для получения refresh токена из cookies
 */
export async function getRefreshTokenFromCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIES_KEY.REFRESH_TOKEN)?.value;
}

export async function getServerToken(
  tokenType: keyof Pick<typeof COOKIES_KEY, 'ACCESS_TOKEN' | 'REFRESH_TOKEN'>
): Promise<string | undefined> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIES_KEY[tokenType])?.value;
  } catch {
    return undefined;
  }
}

/**
 * Server action для обновления токенов
 */
export async function refreshTokensFromCookie(): Promise<{
  success: boolean;
  accessToken?: string;
  refreshToken?: string;
  error?: string;
}> {
  try {
    const refreshToken = await getRefreshTokenFromCookie();

    if (!refreshToken) {
      return { success: false, error: 'No refresh token' };
    }

    // Получаем новые токены от API
    const { accessToken, refreshToken: newRefreshToken } =
      await authServerService.refreshTokens(refreshToken);

    if (!accessToken) {
      return { success: false, error: 'No access token received' };
    }

    // Устанавливаем новые токены в cookies
    await setTokensInCookies(accessToken, newRefreshToken || refreshToken);

    return {
      success: true,
      accessToken,
      refreshToken: newRefreshToken || refreshToken,
    };
  } catch (error) {
    console.error('Token refresh failed:', error);
    return { success: false, error: 'Refresh failed' };
  }
}

/**
 * Server action для установки токенов в cookies
 */
export async function setTokensInCookies(
  accessToken: string,
  refreshToken: string
): Promise<void> {
  const cookieStore = await cookies();

  // Устанавливаем access token (доступен клиенту)
  cookieStore.set(COOKIES_KEY.ACCESS_TOKEN, accessToken, {
    httpOnly: false,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 15, // 15 минут
  });

  // Устанавливаем refresh token (только сервер)
  cookieStore.set(COOKIES_KEY.REFRESH_TOKEN, refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 дней
  });
}

/**
 * Server action для очистки токенов из cookies
 */
export async function clearTokensFromCookies(): Promise<void> {
  const cookieStore = await cookies();

  // Очищаем access token (обычная cookie, доступная клиенту)
  cookieStore.set(COOKIES_KEY.ACCESS_TOKEN, '', {
    httpOnly: false,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 0,
  });

  // Очищаем refresh token (httpOnly cookie, только сервер)
  cookieStore.set(COOKIES_KEY.REFRESH_TOKEN, '', {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 0,
  });
}
