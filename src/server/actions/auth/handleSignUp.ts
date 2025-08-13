'use server';

import type { SignUpDto } from '@/@types/auth';
import { apiSignUp } from '@/services/AuthService';

export const onSignUpWithCredentials = async (values: SignUpDto) => {
  try {
    const tokens = await apiSignUp(values);
    return {
      tokens,
    };
  } catch (error: any) {
    if (error.response.data) {
      return { ...error.response.data };
    }
    throw error;
  }
};
