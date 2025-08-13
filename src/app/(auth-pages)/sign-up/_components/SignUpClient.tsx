'use client';

import type { OnSignUpPayload } from '@/components/auth/SignUp';
import SignUp from '@/components/auth/SignUp';
import Notification from '@/components/ui/Notification';
import toast from '@/components/ui/toast';
import { onSignUpWithCredentials } from '@/server/actions/auth/handleSignUp';
import { useRouter } from 'next/navigation';

const SignUpClient = () => {
  const router = useRouter();

  const handlSignUp = async ({
    values,
    setSubmitting,
    setMessage,
  }: OnSignUpPayload) => {
    try {
      setSubmitting(true);
      const result = await onSignUpWithCredentials(values);
      if ('error' in result) {
        throw result;
      }
      toast.push(
        <Notification title="Account created!" type="success">
          You can now sign in from our sign in page
        </Notification>
      );
      router.push('/sign-in');
    } catch (error: any) {
      setMessage(error.message as string);
    } finally {
      setSubmitting(false);
    }
  };

  return <SignUp onSignUp={handlSignUp} />;
};

export default SignUpClient;
