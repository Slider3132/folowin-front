'use client';

import type {
  OnOauthSignInPayload,
  OnSignInPayload,
} from '@/components/auth/SignIn';
import SignIn from '@/components/auth/SignIn';
import appConfig from '@/configs/app.config';
import { REDIRECT_URL_KEY } from '@/constants/app.constant';
import { useSignIn } from '@/modules/auth/hooks';
import handleOAuthSignIn from '@/server/actions/auth/handleOauthSignIn';
import { useRouter, useSearchParams } from 'next/navigation';

const SignInClient = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl =
    searchParams.get(REDIRECT_URL_KEY) || appConfig.authenticatedEntryPath;

  const { mutateAsync: signIn, isPending } = useSignIn();

  const handleSignIn = async ({
    values,
    setSubmitting,
    setMessage,
  }: OnSignInPayload) => {
    setSubmitting(true);
    try {
      await signIn({
        email: values.email,
        password: values.password,
      });
      router.replace(callbackUrl);
    } catch (e) {
      console.log(e);
      setMessage('Something went wrong!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialSignIn = async ({
    type,
    setMessage,
  }: OnOauthSignInPayload) => {
    if (type === 'google') {
      try {
        await handleOAuthSignIn('google', callbackUrl);
      } catch (error) {
        console.error('OAuth sign-in error:', error);
        setMessage?.('Failed to sign in with Google. Please try again.');
      }
    }
  };

  return <SignIn onSignIn={handleSignIn} onOauthSignIn={handleSocialSignIn} />;
};

export default SignInClient;
