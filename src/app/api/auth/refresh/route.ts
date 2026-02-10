import {
  clearTokensFromCookies,
  refreshTokensFromCookie,
} from '@/modules/auth/server/actions/auth.actions';
import { NextRequest, NextResponse } from 'next/server';

/**
 * API route для обновления access токена
 * Использует refresh токен из httpOnly cookie
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const result = await refreshTokensFromCookie();

    if (!result.success) {
      clearTokensFromCookies();
      return NextResponse.json(
        { error: result.error || 'Refresh failed' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      accessToken: result.accessToken,
      success: true,
    });
  } catch (error) {
    console.error('Refresh endpoint error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
