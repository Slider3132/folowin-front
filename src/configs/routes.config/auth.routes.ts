import type { Routes } from '@/types/routes';

const authRoutes: Routes = {
  '/sign-in': {
    url: '/sign-in',
    key: 'signIn',
    authority: [],
  },
  '/sign-up': {
    url: '/sign-up',
    key: 'signUp',
    authority: [],
  },
  '/forgot-password': {
    url: '/forgot-password',
    key: 'forgotPassword',
    authority: [],
  },
  '/reset-password': {
    url: '/reset-password',
    key: 'resetPassword',
    authority: [],
  },
  '/otp-verification': {
    url: '/otp-verification',
    key: 'otpVerification',
    authority: [],
  },
};

export default authRoutes;
