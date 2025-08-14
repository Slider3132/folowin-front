import appConfig from '@/configs/app.config';
import authConfig from '@/configs/auth.config';
import NextAuth from 'next-auth';

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: appConfig.unAuthenticatedEntryPath,
    error: appConfig.unAuthenticatedEntryPath,
  },
  ...authConfig,
});
