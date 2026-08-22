import { useCallback, useRef, useSyncExternalStore } from 'react';
import { progressStore } from '../store/progressStore';

/** Throttled progress for React UI. */
export function useThrottledProgress(fps = 30) {
  const latestRef = useRef(progressStore.get());
  const cachedRef = useRef(progressStore.get());

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const interval = 1000 / fps;
      let lastEmit = 0;
      let raf = 0;

      const unsub = progressStore.subscribe((p) => {
        latestRef.current = p;
        const now = performance.now();
        if (now - lastEmit >= interval) {
          lastEmit = now;
          cachedRef.current = p;
          onStoreChange();
          return;
        }
        if (!raf) {
          raf = requestAnimationFrame(() => {
            raf = 0;
            lastEmit = performance.now();
            cachedRef.current = latestRef.current;
            onStoreChange();
          });
        }
      });

      return () => {
        unsub();
        if (raf) cancelAnimationFrame(raf);
      };
    },
    [fps],
  );

  const getSnapshot = useCallback(() => cachedRef.current, []);
  const getServerSnapshot = useCallback(() => 0, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useNavScrolledFromProgress() {
  const cached = useRef(progressStore.get() > 0.03);

  const subscribe = useCallback((onStoreChange: () => void) => {
    return progressStore.subscribe((p) => {
      const next = p > 0.03;
      if (next !== cached.current) {
        cached.current = next;
        onStoreChange();
      }
    });
  }, []);

  const getSnapshot = useCallback(() => cached.current, []);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
