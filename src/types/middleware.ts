/**
 * HTTP methods handled by middleware
 */
export const HttpMethods = {
  OPTIONS: 'OPTIONS',
} as const;

/**
 * Route handler function type
 */
export type RouteHandler = (
  pathname: string,
  isSignedIn: boolean,
  nextUrl: URL,
  userRoles?: string[]
) => Response | undefined;

/**
 * API route handler function type
 */
export type ApiRouteHandler = (
  pathname: string,
  isSignedIn: boolean
) => Response | undefined;
