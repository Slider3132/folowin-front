import { NextResponse, type NextRequest } from 'next/server';

import appConfig from '@/configs/app.config';
import {
  authRoutes as _authRoutes,
  protectedRoutes as _protectedRoutes,
  publicRoutes as _publicRoutes,
} from '@/configs/routes.config';
import { COOKIES_KEY, REDIRECT_URL_KEY } from '@/constants/app.constant';
import { HttpMethods, type RouteHandler } from '@/types/middleware';
import {
  buildRedirectUrl,
  extractFullUrl,
  hasRequiredRole,
  routeUtils,
} from './shared/utils';

const publicRouteUrls = Object.values(_publicRoutes).map((r) => r.url);
const authRouteUrls = Object.values(_authRoutes).map((r) => r.url);
const protectedRouteUrls = Object.values(_protectedRoutes).map((r) => r.url);

function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

function isUserAuthenticated(request: NextRequest): boolean {
  const accessToken = request.cookies.get(COOKIES_KEY.ACCESS_TOKEN)?.value;
  const refreshToken = request.cookies.get(COOKIES_KEY.REFRESH_TOKEN)?.value;
  return !!(accessToken || refreshToken);
}

const handleAuthRoute: RouteHandler = (pathname, isSignedIn, nextUrl) => {
  if (!routeUtils.isAuthRoute(pathname, authRouteUrls)) return undefined;

  if (isSignedIn) {
    return NextResponse.redirect(
      new URL(appConfig.authenticatedEntryPath, nextUrl)
    );
  }

  return undefined;
};

const handleProtectedRoute: RouteHandler = (pathname, isSignedIn, nextUrl) => {
  // Skip if user is already authenticated
  if (isSignedIn) return undefined;

  // Skip auth routes - they should be handled by handleAuthRoute
  if (routeUtils.isAuthRoute(pathname, authRouteUrls)) return undefined;

  // Skip public routes
  if (routeUtils.isPublicRoute(pathname, publicRouteUrls)) return undefined;

  // Don't redirect if we're already on the login page to prevent loops
  if (pathname === appConfig.unAuthenticatedEntryPath) return undefined;

  const callbackUrl = extractFullUrl(nextUrl);

  const redirectUrl = buildRedirectUrl(
    `${nextUrl.origin}${appConfig.unAuthenticatedEntryPath}`,
    callbackUrl,
    REDIRECT_URL_KEY
  );

  return NextResponse.redirect(redirectUrl);
};

/**
 * Handles role-based authorization for protected routes
 * TODO: Implement when role-based access control is needed
 */
const handleRoleBasedAuthorization: RouteHandler = (
  pathname,
  _isSignedIn,
  nextUrl,
  userRoles = []
) => {
  // Skip access-denied page to prevent redirect loops
  if (pathname === '/access-denied') return undefined;

  const routeMeta = _protectedRoutes[pathname];
  const requiredRoles = routeMeta?.authority ?? [];

  // Check if user has required roles
  if (!hasRequiredRole(userRoles, requiredRoles)) {
    return NextResponse.redirect(new URL('/access-denied', nextUrl));
  }

  return undefined;
};

export default function middleware(req: NextRequest) {
  // Skip OPTIONS requests for CORS preflight
  if (req.method === HttpMethods.OPTIONS) {
    return NextResponse.next();
  }

  const { nextUrl } = req;
  const pathname = normalizePath(nextUrl.pathname);
  const isSignedIn = isUserAuthenticated(req);

  // Since API routes are excluded from matcher, we only need to handle page routes
  const handlers = [
    () => handleAuthRoute(pathname, isSignedIn, nextUrl),
    () => handleProtectedRoute(pathname, isSignedIn, nextUrl),
  ];

  for (const handler of handlers) {
    const response = handler();
    if (response) return response;
  }

  // Allow request to continue
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/(dashboard|profile|settings)/:path*',
    '/(sign-in|sign-up|forgot-password|reset-password|otp-verification)',
    '/',
  ],
};
