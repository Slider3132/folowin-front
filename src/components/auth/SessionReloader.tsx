'use client';
import { onAuthLogout, onAuthRefreshed } from '@/lib/token-store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const SessionReloader = () => {
  const router = useRouter();
  useEffect(() => {
    const offRefreshed = onAuthRefreshed(() => {
      router.refresh();
    });
    const offLogout = onAuthLogout(() => {
      router.refresh();
    });
    return () => {
      offRefreshed();
      offLogout();
    };
  }, [router]);
  return null;
};
