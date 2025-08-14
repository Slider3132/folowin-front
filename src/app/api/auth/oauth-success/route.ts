import { COOKIES_KEY } from '@/constants/app.constant';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const accessToken = searchParams.get('accessToken');
  const refreshToken = searchParams.get('refreshToken');

  if (!accessToken || !refreshToken) {
    return NextResponse.redirect(new URL('/sign-in', req.url));
  }

  // Создаем redirect response на dashboard
  const response = NextResponse.redirect(new URL('/dashboard', req.url));

  // Устанавливаем cookies
  response.cookies.set(COOKIES_KEY.ACCESS_TOKEN, accessToken, {
    path: '/',
    maxAge: 60 * 15, // 15 минут
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: false,
  });

  response.cookies.set(COOKIES_KEY.REFRESH_TOKEN, refreshToken, {
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 дней
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
  });

  return response;
}
