// src/utils/cookie-tokens.ts

import { COOKIES_KEY } from '@/constants/app.constant';
import Cookies from 'js-cookie';

export function getAccessToken(): string | undefined {
  return Cookies.get(COOKIES_KEY.ACCESS_TOKEN);
}

export function clearAccessToken(options?: Cookies.CookieAttributes) {
  Cookies.remove(COOKIES_KEY.ACCESS_TOKEN, { path: '/', ...options });
}
