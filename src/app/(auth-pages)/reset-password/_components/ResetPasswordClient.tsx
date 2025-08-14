'use client';

import type { OnResetPasswordSubmitPayload } from '@/components/auth/ResetPassword';
import ResetPassword from '@/components/auth/ResetPassword';
import { authBffService } from '@/services/auth/AuthBffService';

import { useSearchParams } from 'next/navigation';

const ResetPasswordClient = () => {
  const searchParams = useSearchParams();

  /** Token or Verification Code ensures the request is tied to the correct user */
  const token = searchParams.get('token');

  const handleResetPassword = async (payload: OnResetPasswordSubmitPayload) => {
    const { values, setSubmitting, setMessage, setResetComplete } = payload;
    try {
      setSubmitting(true);
      await authBffService.resetPassword({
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
