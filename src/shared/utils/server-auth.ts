// src/utils/server-auth.ts
import { COOKIES_KEY } from '@/constants/app.constant';
import { Roles } from '@/types/user.type';
import { cookies } from 'next/headers';
import {
  getAuthorityFromToken,
  getRolesFromToken,
  isTokenExpired,
} from './jwt-decode';

export async function getServerRoles(): Promise<Roles[]> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIES_KEY.ACCESS_TOKEN)?.value;

    if (!token) {
      return [];
    }

    if (isTokenExpired(token)) {
      return [];
    }

    return getRolesFromToken(token);
  } catch (error) {
    console.error('Error getting server roles:', error);
    return [];
  }
}

export async function getServerAuthority(): Promise<string[]> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIES_KEY.ACCESS_TOKEN)?.value;

    if (!token) {
      return [];
    }

    if (isTokenExpired(token)) {
      return [];
    }

    return getAuthorityFromToken(token);
  } catch (error) {
    console.error('Error getting server authority:', error);
    return [];
  }
}

export async function isServerAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIES_KEY.ACCESS_TOKEN)?.value;

    if (!token) {
      return false;
    }

    return !isTokenExpired(token);
  } catch (error) {
    console.error('Error checking server authentication:', error);
    return false;
  }
}
