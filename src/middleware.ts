import { NextResponse, type NextRequest } from 'next/server';

import appConfig from '@/configs/app.config';
import {
  authRoutes as _authRoutes,
  publicRoutes as _publicRoutes,
} from '@/configs/routes.config';
import { COOKIES_KEY, REDIRECT_URL_KEY } from '@/constants/app.constant';
import { HttpMethods } from '@/types/middleware';

const publicRoutes = Object.entries(_publicRoutes).map(([key]) => key);
const authRoutes = Object.entries(_authRoutes).map(([key]) => key);

const apiAuthPrefix = `${appConfig.apiPrefix}/auth`;

function isUserAuthenticated(request: NextRequest): boolean {
  const accessToken = request.cookies.get(COOKIES_KEY.ACCESS_TOKEN)?.value;
  const refreshToken = request.cookies.get(COOKIES_KEY.REFRESH_TOKEN)?.value;
  return !!(accessToken || refreshToken);
}

export default function middleware(req: NextRequest) {
  if (req.method === HttpMethods.OPTIONS) {
    return NextResponse.next();
  }

  const { nextUrl } = req;
  const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
  const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
  const isAuthRoute = authRoutes.includes(nextUrl.pathname);

  const isSignedIn = isUserAuthenticated(req);

  if (isApiAuthRoute) return;

  if (isAuthRoute) {
    if (isSignedIn) {
      return Response.redirect(
        new URL(appConfig.authenticatedEntryPath, nextUrl)
      );
    }
    return;
  }

  if (!isSignedIn && !isPublicRoute) {
    let callbackUrl = nextUrl.pathname;
    if (nextUrl.search) {
      callbackUrl += nextUrl.search;
    }

    return Response.redirect(
      new URL(
        `${appConfig.unAuthenticatedEntryPath}?${REDIRECT_URL_KEY}=${callbackUrl}`,
        nextUrl
      )
    );
  }
  // if (isSignedIn && nextUrl.pathname !== '/access-denied') {
  //   const routeMeta = protectedRoutes[nextUrl.pathname];
  //   // const includedRole = routeMeta?.authority.some((role) =>
  //   //   req.auth?.user?.authority.includes(role)
  //   // );
  //   if (!includedRole) {
  //     return Response.redirect(new URL('/access-denied', nextUrl));
  //   }
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/(dashboard|profile|settings|orders|customers)/:path*',
    '/(sign-in|sign-up|forgot-password|reset-password|otp-verification)',
    '/',
  ],
};
