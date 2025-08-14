'use client';

import { authBffService } from '@/services/auth/AuthBffService';
import { clearAccessToken } from '@/utils/cookie-tokens';
import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const router = useRouter();

  return async () => {
    try {
      // Вызываем BFF сервис для выхода
      await authBffService.signOut();
    } catch (error) {
      // Игнорируем ошибки API, всё равно очищаем токены локально
      console.warn('Logout API error:', error);
    } finally {
      // Очищаем access token на клиенте (client-side cookie)
      // Refresh token уже очищен сервером (httpOnly cookie)
      clearAccessToken();

      // Перенаправляем на страницу входа
      router.push('/sign-in');
    }
  };
};
