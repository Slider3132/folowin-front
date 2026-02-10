// src/utils/jwt-decode.ts

import { UserRole } from '$types';

interface JWTPayload {
  sub?: string;
  email?: string;
  roles?: UserRole[];
  authority?: string[];
  exp?: number;
  iat?: number;
  [key: string]: unknown;
}

export function decodeJWT(token: string): JWTPayload | null {
  try {
    // JWT состоит из трех частей, разделенных точками
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }

    // Декодируем payload (вторая часть)
    const payload = parts[1];
    const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));

    return JSON.parse(decodedPayload) as JWTPayload;
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
}

export function getRolesFromToken(token: string): UserRole[] {
  const payload = decodeJWT(token);
  console.log({ getRolesFromToken: payload });

  return payload?.roles ?? [];
}

export function getAuthorityFromToken(token: string): string[] {
  const payload = decodeJWT(token);
  return payload?.authority ?? [];
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeJWT(token);
  if (!payload?.exp) {
    return true;
  }

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}
