import { tokenStore } from '@/lib/token-store';

/**
 * Чекає поки зʼявиться accessToken у tokenStore.
 * Повертає токен або null по таймауту / відміні.
 *
 * @param ms       таймаут очікування (ms). За замовчуванням 1500.
 * @param abortSignal   AbortSignal для відміни очікування (опційно).
 */
export async function waitForToken(
  ms = 1500,
  abortSignal?: AbortSignal
): Promise<string | null> {
  const existing = tokenStore.get();
  if (existing) return existing;

  return new Promise((resolve) => {
    let done = false;

    const finish = (val: string | null) => {
      if (done) return;
      done = true;
      try {
        clearTimeout(timer);
      } catch {}
      try {
        off && off();
      } catch {}
      if (abortSignal) {
        try {
          abortSignal.removeEventListener('abort', onAbort);
        } catch {}
      }
      resolve(val);
    };

    const onAbort = () => finish(null);

    const timer = setTimeout(() => finish(null), ms);

    let off: () => void = () => {};
    off = tokenStore.onChange(({ accessToken }) => {
      if (accessToken) finish(accessToken);
    });

    if (abortSignal) {
      if (abortSignal.aborted) return onAbort();
      abortSignal.addEventListener('abort', onAbort);
    }
  });
}
