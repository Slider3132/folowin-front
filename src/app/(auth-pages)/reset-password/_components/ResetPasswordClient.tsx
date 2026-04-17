'use client';

import { useResetPassword } from '@/modules/auth';
import ResetPassword, {
  OnResetPasswordSubmitPayload,
} from '@/modules/auth/components/ResetPassword';

import { useSearchParams } from 'next/navigation';

const ResetPasswordClient = () => {
  const searchParams = useSearchParams();

  /** Token or Verification Code ensures the request is tied to the correct user */
  const token = searchParams.get('token');

  const handleResetPassword = async (payload: OnResetPasswordSubmitPayload) => {
    const { mutateAsync } = useResetPassword();
    const { values, setSubmitting, setMessage, setResetComplete } = payload;
    try {
      setSubmitting(true);
      await mutateAsync({
        ...values,
        token: token as string,
      });
      setResetComplete?.(true);
    } catch (error) {
      setMessage(error as string);
    } finally {
      setSubmitting(false);
    }
  };

  return <ResetPassword onResetPasswordSubmit={handleResetPassword} />;
};

export default ResetPasswordClient;
