'use server';

import { SignInResponse } from '@/@types/auth';
import { API } from '@/configs/api.routes.config';
import { http } from '@/http';
import { apiRefreshTokens } from '@/services/AuthService';
import { decodeJwtExp } from '@/utils/jwt';
import type { JWT } from 'next-auth/jwt';

const SHOULD_SYNC_USER_EVERY_MS = 5 * 60 * 1000; // тротлінг підстраховка (5 хв)

function shouldSyncUser(token: JWT) {
  const last = token.lastUserSyncTs as number | undefined;
  return !token.user || !last || Date.now() - last > SHOULD_SYNC_USER_EVERY_MS;
}

export const refreshAccessToken = async (token: JWT): Promise<JWT> => {
  if (!token.refreshToken) return token;

  try {
    // 1) отримаємо нові токени
    const data = await apiRefreshTokens(token.refreshToken as string);
    const accessToken = data.accessToken;

    if (!accessToken) throw new Error('No access token from refresh');

    const accessTokenExp = decodeJwtExp(accessToken);
    let next: JWT = {
      ...token,
      accessToken,
      accessTokenExp,
      refreshToken: data.refreshToken ?? token.refreshToken, // не затираємо старий, якщо бек не прислав новий
      error: undefined,
    };

    // 3) ОБОВʼЯЗКОВО: синхронізуємо юзера (щоб підтягнути нові ролі)
    //    можна без тротлінга (кожен refresh), але залишив мʼяку перевірку на частоту
    if (shouldSyncUser(next)) {
      const me = await http.get<SignInResponse>(API.USER.PROFILE, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      next.user = {
        id: me.id,
        email: me.email,
        firstName: me.firstName,
        lastName: me.lastName,
        roles: me.roles,
      };
      (next as any).lastUserSyncTs = Date.now();
    }

    return next;
  } catch (error) {
    console.error('Refresh token failed:', error);
    return {
      ...token,
      error: 'RefreshFailed',
      // (опційно) зануляти токени, якщо хочеш форсувати signOut наступним кроком
      // accessToken: undefined,
      // refreshToken: undefined,
      // user: undefined,
    };
  }
};
