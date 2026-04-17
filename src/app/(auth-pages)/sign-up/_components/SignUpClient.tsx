'use client';

import SignUp, { OnSignUpPayload } from '@/modules/auth/components/SignUp';
import { useSignUp } from '@/modules/auth/hooks/useSignUp';
import { Notification, toast } from '@/shared/components/ui';
import { useRouter } from 'next/navigation';

const SignUpClient = () => {
  const router = useRouter();
  const { mutateAsync: signUp } = useSignUp();
  const handlSignUp = async ({
    values,
    setSubmitting,
    setMessage,
  }: OnSignUpPayload) => {
    try {
      setSubmitting(true);
      const result = await signUp(values);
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
