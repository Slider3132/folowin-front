import { authServerService } from '@/modules/auth/server/services/auth.server.service';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { access_token } = await req.json();

    if (!access_token) {
      return NextResponse.json(
        { error: 'Access token is required' },
        { status: 400 }
      );
    }

    const { accessToken, refreshToken } =
      await authServerService.signInWithGoogle(access_token);

    if (!accessToken || !refreshToken) {
      throw new Error('Missing tokens from backend');
    }

    // Возвращаем токены для NextAuth callback
    return NextResponse.json({
      success: true,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('Error in sign-in-google:', error);
    return NextResponse.json(
      {
        error: 'Authentication failed',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
