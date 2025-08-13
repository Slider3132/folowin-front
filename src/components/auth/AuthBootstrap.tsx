// src/components/auth/AuthBootstrap.tsx
'use client';
import { bootstrapAccess } from '@/lib/auth/refresh';
import { onAuthLogout, onAuthRefreshed } from '@/lib/token-store';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

let inflight: Promise<void> | null = null;
const runAuthBootstrap = () => {
  if (inflight) return inflight;
  inflight = (async () => {
    await bootstrapAccess();
  })().finally(() => {
    inflight = null;
  });
  return inflight;
};

export const AuthBootstrap = () => {
  const mounted = useRef(false);
  const queryClient = useQueryClient();
  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    runAuthBootstrap();

    const onFocus = () => runAuthBootstrap();
    const onVisibility = () =>
      document.visibilityState === 'visible' && runAuthBootstrap();

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const unsubscribeRefreshed = onAuthRefreshed(() => {
      queryClient.invalidateQueries({
        predicate: (q) => q.meta?.auth === true,
      });
    });
    const unsubscribeLogout = onAuthLogout(() => {
      queryClient.removeQueries({ predicate: (q) => q.meta?.auth === true });
    });

    return () => {
      unsubscribeRefreshed();
      unsubscribeLogout();
    };
  }, [queryClient]);

  return null;
};
