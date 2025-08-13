import { User as AppUser } from './user.type';

declare module 'next-auth' {
  interface Session {
    user: Omit<User, 'accessToken' | 'refreshToken'>;
    // ВАЖЛИВО: токени у Session не тримаємо, щоб випадково не віддати на клієнт
  }

  interface User extends AppUser {
    accessToken?: string;
    refreshToken?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExp?: number; // unix seconds з payload access JWT
    error?: string;
    lastUserSyncTs?: number;
    user?: {
      id: string;
      roles: Roles[];
      email: string;
      firstName: string;
      lastName: string;
    };
  }
}
