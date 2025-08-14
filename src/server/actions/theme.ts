'use server';

import { themeConfig } from '@/configs/theme.config';
import { COOKIES_KEY } from '@/constants/app.constant';
import type { Theme } from '@/types/theme';
import { cookies } from 'next/headers';

export async function getTheme(): Promise<Theme> {
  const cookieStore = await cookies();
  const storedTheme = cookieStore.get(COOKIES_KEY.THEME)?.value;

  if (storedTheme) {
    try {
      return JSON.parse(storedTheme).state;
    } catch {
      // Fallback если cookie поврежден
      return themeConfig;
    }
  }

  return themeConfig;
}

export async function setTheme(theme: string) {
  const cookieStore = await cookies();

  // Улучшенные настройки cookie
  cookieStore.set(COOKIES_KEY.THEME, theme, {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365, // 1 год
    path: '/',
  });
}
