'use client';

import type {
  OnOauthSignInPayload,
  OnSignInPayload,
} from '@/components/auth/SignIn';
import SignIn from '@/components/auth/SignIn';
import appConfig from '@/configs/app.config';
import { REDIRECT_URL_KEY } from '@/constants/app.constant';
import { globalRefresh } from '@/lib/auth/refresh';
import handleOauthSignIn from '@/server/actions/auth/handleOauthSignIn';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';

const SignInClient = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl =
    searchParams.get(REDIRECT_URL_KEY) || appConfig.authenticatedEntryPath;

  const handleSignIn = async ({
    values,
    setSubmitting,
    setMessage,
  }: OnSignInPayload) => {
    setSubmitting(true);
    try {
      // 1) клієнтський логін без редіректу
      const res = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (res?.error) {
        setMessage(res.error);
        setSubmitting(false);
        return;
      }

      // 2) одразу після успіху — оновлюємо session-cookie NextAuth і беремо свіжий access
      await globalRefresh();

      // 3) навігація вже з валідним access у tokenStore
      router.replace(callbackUrl);
    } catch (e) {
      setMessage('Something went wrong!');
      setSubmitting(false);
    }
  };

  const handleOAuthSignIn = async ({ type }: OnOauthSignInPayload) => {
    if (type === 'google') {
      // для OAuth нормальний flow з редіректом до провайдера
      await handleOauthSignIn('google');
    }
  };

  return <SignIn onSignIn={handleSignIn} onOauthSignIn={handleOAuthSignIn} />;
};

export default SignInClient;
