import type { SignInCredential, SignInResponse } from '@/@types/auth';
import { http } from '@/http';
import { refreshAccessToken } from '@/server/actions/auth/handleRefresh';
import { apiSignGoogle, apiSignIn } from '@/services/AuthService';
import { decodeJwtExp } from '@/utils/jwt';
import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { API } from './api.routes.config';

const CLOCK_SKEW_SEC = 60;

export default {
  session: { strategy: 'jwt' },

  providers: [
    Google({
      clientId: process.env.GOOGLE_AUTH_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_AUTH_CLIENT_SECRET!,
    }),

    Credentials({
      name: 'credentials',
      credentials: {
        email: {
          label: 'Email:',
          type: 'text',
          placeholder: 'Enter your username',
        },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const { accessToken, refreshToken } = await apiSignIn(
            credentials as SignInCredential
          );
          if (!accessToken) return null;

          // ⬇️ беремо профіль через наш http-клієнт (Bearer)
          const user = await http.get<SignInResponse>(API.USER.PROFILE, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });

          return {
            id: user.id,
            email: user.email,
            avatar: user.avatar,
            firstName: user.firstName,
            lastName: user.lastName,
            roles: user.roles,
            accessToken,
            refreshToken,
          };
        } catch {
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        const { accessToken, refreshToken, ...data } = await apiSignGoogle(
          account.access_token!
        );

        user.accessToken = accessToken;
        user.refreshToken = refreshToken;
        user.id = data.id!;
        user.email = data.email!;
        user.firstName = data.firstName!;
        user.lastName = data.lastName!;
        user.roles = data.roles!;
      }
      return true;
    },

    async jwt({ user, token, session, trigger }) {
      // прибираємо зайві поля від стандартної схеми
      delete (token as any).name;
      delete (token as any).picture;
      delete (token as any).sub;

      // manual update з клієнта: синхронізуємо user у токені
      if (trigger === 'update' && session?.user) {
        token.user = {
          id: session.user.id!,
          email: session.user.email!,
          firstName: session.user.firstName!,
          lastName: session.user.lastName!,
          roles: session.user.roles,
        };
      }

      // Перша ітерація після логіну — переносимо все в токен
      if (user) {
        const u = user as any;
        token.accessToken = u.accessToken;
        token.refreshToken = u.refreshToken;
        token.accessTokenExp = u.accessToken
          ? decodeJwtExp(u.accessToken)
          : undefined;

        token.user = {
          id: u.id,
          email: u.email,
          firstName: u.firstName,
          lastName: u.lastName,
          roles: u.roles,
        };
        return token;
      }

      // Якщо є refresh і access — перевіряємо exp та оновлюємо за потреби
      if (token.refreshToken && token.accessToken) {
        const now = Math.floor(Date.now() / 1000);
        const exp = token.accessTokenExp as number | undefined;

        if (exp && now >= exp - CLOCK_SKEW_SEC) {
          // всередині викликається Nest /auth/refresh і повертається оновлений JWT
          const updated = await refreshAccessToken(token as any);
          return updated as any;
        }
        // якщо exp невідомий — залишаємо як є (клієнт доб'є по 401)
      }

      return token;
    },

    async session({ session, token }) {
      const u = (token as any).user;
      return {
        ...session,
        user: {
          id: u?.id ?? '',
          email: u?.email ?? '',
          firstName: u?.firstName ?? '',
          lastName: u?.lastName ?? '',
          roles: u?.roles ?? [],
        },
      };
    },
  },

  // (опційно) events.signOut → повідомити Nest /auth/logout з refreshToken
} satisfies NextAuthConfig;
