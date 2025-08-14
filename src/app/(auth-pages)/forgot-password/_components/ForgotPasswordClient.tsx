'use client';

import type { OnForgotPasswordSubmitPayload } from '@/components/auth/ForgotPassword';
import ForgotPassword from '@/components/auth/ForgotPassword';
import Notification from '@/components/ui/Notification';
import { toast } from '@/components/ui/toast';
import { authBffService } from '@/services/auth/AuthBffService';

const ForgotPasswordClient = () => {
  const handleForgotPasswordSubmit = async ({
    values,
    setSubmitting,
    setMessage,
    setEmailSent,
  }: OnForgotPasswordSubmitPayload) => {
    try {
      setSubmitting(true);
      await authBffService.forgotPassword(values);
      toast.push(
        <Notification title="Email sent!" type="success">
          We have sent you an email to reset your password
        </Notification>
      );
      setEmailSent(true);
    } catch (error) {
      setMessage(error as string);
    } finally {
      setSubmitting(false);
    }
  };

  return <ForgotPassword onForgotPasswordSubmit={handleForgotPasswordSubmit} />;
};

export default ForgotPasswordClient;
