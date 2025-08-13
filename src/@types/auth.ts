import { User } from './user.type';

export type SignInCredential = {
  email: string;
  password: string;
};

export type SignInResponse = User & {
  password: string;
};

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
};

export type SignUpDto = Omit<User, ''> & {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
};

export type ForgotPassword = {
  email: string;
};

export type ResetPassword = {
  newPassword: string;
  confirmPassword: string;
  token: string;
};

export type AuthRequestStatus = 'success' | 'failed' | '';

export type AuthResult = Promise<{
  status: AuthRequestStatus;
  message: string;
}>;

export type Token = {
  accessToken: string;
  refereshToken?: string;
};

export type OauthSignInCallbackPayload = {
  onSignIn: (tokens: Token, user?: User) => void;
  redirect: () => void;
};

export interface BffLoginResponse {
  accessToken: string;
  accessExp?: number;
}

export interface BffRefreshResponse {
  accessToken: string;
  accessExp?: number;
}

export type BffLogoutResponse = { success: true };
