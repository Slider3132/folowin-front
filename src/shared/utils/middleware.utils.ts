/**
 * Utility functions for middleware operations
 */

/**
 * Creates a JSON error response for API routes
 */
export function createApiErrorResponse(
  message: string,
  status: number = 401
): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

/**
 * Builds a redirect URL with callback parameters
 */
export function buildRedirectUrl(
  baseUrl: string,
  callbackUrl: string,
  callbackKey: string = 'redirectUrl'
): URL {
  const url = new URL(baseUrl);
  // Don't double-encode the URL - just set it directly
  url.searchParams.set(callbackKey, callbackUrl);
  return url;
}

/**
 * Extracts the full URL (pathname + search) from a Next.js URL object
 */
export function extractFullUrl(nextUrl: URL): string {
  return nextUrl.pathname + (nextUrl.search || '');
}

/**
 * Checks if user has any of the required roles
 */
export function hasRequiredRole(
  userRoles: string[],
  requiredRoles: string[]
): boolean {
  if (requiredRoles.length === 0) return true;
  return requiredRoles.some((role) => userRoles.includes(role));
}

/**
 * Route type detection utilities
 */
export const routeUtils = {
  isApiRoute: (pathname: string, apiPrefix: string): boolean =>
    pathname.startsWith(apiPrefix),

  isApiAuthRoute: (pathname: string, apiAuthPrefix: string): boolean =>
    pathname.startsWith(apiAuthPrefix),

  isPublicRoute: (pathname: string, publicRoutes: string[]): boolean =>
    publicRoutes.includes(pathname),

  isAuthRoute: (pathname: string, authRouteUrls: string[]): boolean =>
    authRouteUrls.includes(pathname),

  isProtectedRoute: (pathname: string, protectedRoutes: string[]): boolean =>
    protectedRoutes.includes(pathname),
} as const;
