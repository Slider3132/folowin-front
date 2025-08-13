// src/app/api/auth/logout/route.ts

import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET!;
const isProd = process.env.NODE_ENV === 'production';
const SESSION_COOKIE = `${isProd ? '__Secure-' : ''}authjs.session-token`;

const NEST_URL = process.env.NEST_API || process.env.NEXT_PUBLIC_API!;

export async function POST(req: NextRequest, resp: NextResponse) {
  try {
    const jwt = await getToken({
      req,
      secret: NEXTAUTH_SECRET,
      salt: SESSION_COOKIE,
    });

    const rt = jwt?.refreshToken as string | undefined;

    if (rt) {
      await fetch(`${NEST_URL}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: rt }),
        cache: 'no-store',
      }).catch(() => {});
    }

    const del = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const,
      path: '/',
      maxAge: 0,
    };
    resp.cookies.set(
      `${isProd ? '__Secure-' : ''}authjs.session-token`,
      '',
      del
    );
    resp.cookies.set(
      `${isProd ? '__Secure-' : ''}next-auth.session-token`,
      '',
      del
    ); // legacy
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: true });
  }
}
