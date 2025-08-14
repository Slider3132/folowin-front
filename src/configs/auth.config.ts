import type { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';

// Временное хранение токенов для передачи в redirect
let oauthTokens: { accessToken: string; refreshToken: string } | null = null;

export default {
  providers: [
    Google({
      clientId: process.env.GOOGLE_AUTH_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_AUTH_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ account }) {
      if (account?.provider === 'google' && account.access_token) {
        try {
          const response = await fetch(
            `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/auth/sign-in-google`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({ access_token: account.access_token }),
            }
          );

          if (!response.ok) {
            console.error('OAuth API request failed:', response.status);
            return false;
          }

          const data = await response.json();

          // Сохраняем токены для использования в redirect
          if (data.success && data.accessToken && data.refreshToken) {
            oauthTokens = {
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
            };
          }

          return data.success === true;
        } catch (error) {
          console.error('Error during OAuth sign-in:', error);
          return false;
        }
      }
      return account?.provider === 'google';
    },
    async jwt() {
      return {};
    },
    async session({ session }) {
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Если это редирект на dashboard и у нас есть OAuth токены
      if (
        (url.includes('/dashboard') || url === `${baseUrl}/dashboard`) &&
        oauthTokens
      ) {
        const successUrl = new URL('/api/auth/oauth-success', baseUrl);
        successUrl.searchParams.set('accessToken', oauthTokens.accessToken);
        successUrl.searchParams.set('refreshToken', oauthTokens.refreshToken);

        // Очищаем токены
        oauthTokens = null;

        return successUrl.toString();
      }

      // Если это относительная ссылка, делаем абсолютной
      if (url.startsWith('/')) {
        return `${baseUrl}${url}`;
      }

      // Если домен совпадает, возвращаем как есть
      if (new URL(url).origin === baseUrl) {
        return url;
      }

      // По умолчанию на главную
      return baseUrl;
    },
  },
} satisfies NextAuthConfig;
