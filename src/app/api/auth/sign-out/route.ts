import {
  clearTokensFromCookies,
  getRefreshTokenFromCookie,
} from '@modules/auth/server/actions/auth.actions';
import { authServerService } from '@modules/auth/server/services/auth.server.service';
import { NextRequest, NextResponse } from 'next/server';

/**
 * API route для выхода из системы
 * Очищает токены из cookies и уведомляет backend о выходе
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    // Получаем refresh token из server-side cookies
    const refreshToken = await getRefreshTokenFromCookie();

    // Если есть refresh token, уведомляем backend о выходе
    if (refreshToken) {
      await authServerService.logout(refreshToken);
    }

    // Очищаем токены из cookies на сервере
    await clearTokensFromCookies();

    return NextResponse.json({ success: true });
  } catch (error) {
    // В случае ошибки всё равно очищаем токены локально
    try {
      await clearTokensFromCookies();
    } catch {
      // Игнорируем ошибки очистки cookies
    }

    return NextResponse.json({ success: true });
  }
}
