// src/app/api/auth/refresh/route.ts
import { refreshAccessToken } from '@/server/actions/auth/handleRefresh';
import { encode, getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET!;
const isProd = process.env.NODE_ENV === 'production';
const SESSION_COOKIE = `${isProd ? '__Secure-' : ''}authjs.session-token`;
const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // 30 днів

export async function POST(req: NextRequest) {
  const jwt = await getToken({
    req,
    secret: NEXTAUTH_SECRET,
  });

  if (!jwt?.refreshToken) {
    return NextResponse.json({ error: 'No refresh token' }, { status: 401 });
  }

  const updated = await refreshAccessToken(jwt);

  if (updated.error || !updated.accessToken) {
    return NextResponse.json({ error: 'Refresh failed' }, { status: 401 });
  }

  const encoded = await encode({
    token: updated,
    secret: NEXTAUTH_SECRET,
    salt: SESSION_COOKIE, // беремо автоматично
    maxAge: SESSION_MAX_AGE,
  });

  const resp = NextResponse.json({
    accessToken: updated.accessToken,
    accessExp: updated.accessTokenExp,
  });

  resp.cookies.set(SESSION_COOKIE, encoded, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });

  return resp;
}
