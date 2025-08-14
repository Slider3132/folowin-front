import { setTokensInCookies } from '@/server/actions/auth';
import { authApiService } from '@/services/auth/AuthApiService';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    const { accessToken, refreshToken } = await authApiService.signIn({
      email,
      password,
    });

    const response = NextResponse.json({
      accessToken: accessToken,
      success: true,
    });

    await setTokensInCookies(accessToken, refreshToken);

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Invalid credentials' },
      { status: error?.status || 401 }
    );
  }
}
