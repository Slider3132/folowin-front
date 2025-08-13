import NextAuth from 'next-auth';
import { NextResponse } from 'next/server';

import appConfig from '@/configs/app.config';
import authConfig from '@/configs/auth.config';
import {
  authRoutes as _authRoutes,
  publicRoutes as _publicRoutes,
} from '@/configs/routes.config';
import { REDIRECT_URL_KEY } from '@/constants/app.constant';

const { auth } = NextAuth(authConfig);

const publicRoutes = Object.keys(_publicRoutes);
const authRoutes = Object.keys(_authRoutes);

const apiPrefix = appConfig.apiPrefix; // наприклад, '/api'
const apiAuthPrefix = `${apiPrefix}/auth`;

function normPath(p: string) {
  return p.replace(/\/+$/, '') || '/';
}

export default auth((req) => {
  if (req.method === 'OPTIONS') return NextResponse.next();

  const { nextUrl } = req;
  const pathname = normPath(nextUrl.pathname);
  const isSignedIn = !!req.auth;

  const isApiRoute = pathname.startsWith(apiPrefix);
  const isApiAuthRoute = pathname.startsWith(apiAuthPrefix);
  const isPublicRoute = publicRoutes.includes(pathname);
  const isAuthRoute = authRoutes.includes(pathname);

  // 1) API: скіпаємо /api/auth, інші /api — віддаємо 401 JSON, без редіректів
  if (isApiRoute) {
    if (isApiAuthRoute) return; // пропускаємо
    if (!isSignedIn) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    // (опц.) тут можна перевіряти ролі для /api, якщо треба
    return; // авторизовані API — пропускаємо
  }

  // 2) Якщо це auth-роут (login/…)
  if (isAuthRoute) {
    if (isSignedIn) {
      return NextResponse.redirect(
        new URL(appConfig.authenticatedEntryPath, nextUrl)
      );
    }
    return; // пускаємо на /auth/* анонімних
  }

  // 3) Захищені сторінки: редіректимо неавторизованих на логін
  if (!isSignedIn && !isPublicRoute) {
    let callbackUrl = nextUrl.pathname;
    if (nextUrl.search) callbackUrl += nextUrl.search;

    const url = new URL(
      `${appConfig.unAuthenticatedEntryPath}?${REDIRECT_URL_KEY}=${encodeURIComponent(callbackUrl)}`,
      nextUrl
    );
    return NextResponse.redirect(url);
  }

  // 4) (Опц.) Ролі для сторінок
  // if (isSignedIn && pathname !== '/access-denied') {
  //   const routeMeta = _protectedRoutes[pathname];
  //   const need = routeMeta?.authority ?? [];
  //   const have = req.auth?.user?.roles ?? [];
  //   const ok = need.length === 0 || need.some(r => have.includes(r));
  //   if (!ok) return NextResponse.redirect(new URL('/access-denied', nextUrl));
  // }

  return; // пропускаємо все інше
});

export const config = {
  // Не чіпаємо /api тут (ми самі обробляємо всередині по префіксу)
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/'],
};
