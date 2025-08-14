import { User } from '@/types/user.type';

export type SignInDto = {
  email: string;
  password: string;
};

export type SignInResponse = {
  accessToken: string;
  refreshToken: string;
};

// export type SignInResponse = User & {
//   password: string;
// };

export type SignUpDto = Omit<User, 'id' | 'roles'> & {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
};

export type SignUpResponse = {
  accessToken: string;
  refreshToken: string;
};

export type ForgotPassword = {
  email: string;
};

export type ResetPassword = {
  newPassword: string;
  confirmPassword: string;
  token: string;
};
