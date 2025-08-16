import type { Routes } from '@/types/routes';

const authRoutes: Routes = {
  signIn: {
    url: '/sign-in',
    key: 'signIn',
    authority: [],
  },
  signUp: {
    url: '/sign-up',
    key: 'signUp',
    authority: [],
  },
  forgotPassword: {
    url: '/forgot-password',
    key: 'forgotPassword',
    authority: [],
  },
  resetPassword: {
    url: '/reset-password',
    key: 'resetPassword',
    authority: [],
  },
  otpVerification: {
    url: '/otp-verification',
    key: 'otpVerification',
    authority: [],
  },
};

export default authRoutes;
