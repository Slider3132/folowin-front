/** enum-like константи (єдине джерело правди для назв подій) */
export const AuthEvent = {
  REFRESHED: 'auth:refreshed',
  LOGOUT: 'auth:logout',
  EXPIRING: 'auth:expiring',
} as const;

/** Імена подій як union тип */
export type AuthEvent = (typeof AuthEvent)[keyof typeof AuthEvent];
