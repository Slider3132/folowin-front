import type { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import { API } from './api.endpoints.config';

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
            `${process.env.NEXT_URL}${API.AUTH.LOGIN_GOOGLE}`,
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

          if (data.success && data.accessToken && data.refreshToken) {
            return `/api/auth/oauth-success?accessToken=${data.accessToken}&refreshToken=${data.refreshToken}`;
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
  },
} satisfies NextAuthConfig;
