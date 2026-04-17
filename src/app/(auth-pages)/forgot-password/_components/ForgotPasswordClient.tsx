'use client';

import Notification from '$components/ui/Notification';
import { toast } from '$components/ui/toast';
import ForgotPassword, {
  OnForgotPasswordSubmitPayload,
} from '@/modules/auth/components/ForgotPassword';
import { useForgotPassword } from '@/modules/auth/hooks/useForgotPassword';

const ForgotPasswordClient = () => {
  const { mutate } = useForgotPassword();
  const handleForgotPasswordSubmit = async ({
    values,
    setSubmitting,
    setMessage,
    setEmailSent,
  }: OnForgotPasswordSubmitPayload) => {
    try {
      setSubmitting(true);
      await mutate(values);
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
