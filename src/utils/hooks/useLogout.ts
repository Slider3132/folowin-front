'use client';

import { tokenStore } from '@/lib/token-store';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const router = useRouter();

  return async () => {
    try {
      // 1) відкликаємо refresh на бекенді (через наш BFF-роут)
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      // 2) чистимо NextAuth-сесію (cookie)
      await signOut({ redirect: false });
      // 3) чистимо in-memory access токен
      tokenStore.clear();
      // 4) SPA-перехід на сторінку логіну (підстав свій шлях)
      router.replace('/sign-in');
    }
  };
};
