'use client';

import Button from '$components/ui/Button';
import { FForm, FFormItem } from '$components/ui/Form';
import Input from '$components/ui/Input';
import { SignUpDto } from '@/modules/auth/types';
import type { CommonProps } from '@/types/common';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import type { ZodType } from 'zod';
import { z } from 'zod';

type SignUpFormSchema = SignUpDto & {
  confirmPassword: string;
};

export type OnSignUpPayload = {
  values: SignUpFormSchema;
  setSubmitting: (isSubmitting: boolean) => void;
  setMessage: (message: string) => void;
};

export type OnSignUp = (payload: OnSignUpPayload) => void;

interface SignUpFormProps extends CommonProps {
  setMessage: (message: string) => void;
  onSignUp?: OnSignUp;
}

const validationSchema: ZodType<SignUpFormSchema> = z
  .object({
    firstName: z
      .string({ required_error: 'Please enter your first name' })
      .min(1, 'First name is required'),
    lastName: z
      .string({ required_error: 'Please enter your last name' })
      .min(1, 'Last name is required'),
    phone: z
      .string({ required_error: 'Please enter your phone' })
      .min(1, 'Phone is required'),
    email: z
      .string({ required_error: 'Please enter your email' })
      .email('Please enter a valid email'),
    password: z
      .string({ required_error: 'Password Required' })
      .min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string({
      required_error: 'Confirm Password Required',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password not match',
    path: ['confirmPassword'],
  });

const SignUpForm = (props: SignUpFormProps) => {
  const { onSignUp, className, setMessage } = props;

  const [isSubmitting, setSubmitting] = useState<boolean>(false);

  const {
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<SignUpFormSchema>({
    resolver: zodResolver(validationSchema),
  });

  const handleSignUp = async (values: SignUpFormSchema) => {
    if (onSignUp) {
      onSignUp({ values, setSubmitting, setMessage });
    }
  };

  return (
    <div className={className}>
      <FForm onSubmit={handleSubmit(handleSignUp)}>
        <FFormItem
          label="Fist name"
          invalid={Boolean(errors.firstName)}
          errorMessage={errors.firstName?.message}
        >
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                placeholder="Fist Name"
                autoComplete="off"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Last name"
          invalid={Boolean(errors.lastName)}
          errorMessage={errors.lastName?.message}
        >
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                placeholder="Last Name"
                autoComplete="off"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Phone"
          invalid={Boolean(errors.phone)}
          errorMessage={errors.phone?.message}
        >
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                placeholder="Phone"
                autoComplete="off"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Email"
          invalid={Boolean(errors.email)}
          errorMessage={errors.email?.message}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                type="email"
                placeholder="Email"
                autoComplete="off"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Password"
          invalid={Boolean(errors.password)}
          errorMessage={errors.password?.message}
        >
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input
                type="password"
                autoComplete="off"
                placeholder="Password"
                {...field}
              />
            )}
          />
        </FFormItem>
        <FFormItem
          label="Confirm Password"
          invalid={Boolean(errors.confirmPassword)}
          errorMessage={errors.confirmPassword?.message}
        >
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input
                type="password"
                autoComplete="off"
                placeholder="Confirm Password"
                {...field}
              />
            )}
          />
        </FFormItem>
        <Button block loading={isSubmitting} variant="solid" type="submit">
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </Button>
      </FForm>
    </div>
  );
};

export default SignUpForm;
