import { useEffect, useRef } from 'react';
import { siteConfig } from '../config/site';
import { progressStore } from '../store/progressStore';
import { setScrollApi } from '../utils/scrollTo';

export function useExperienceScroll(enabled: boolean) {
  const lenisRef = useRef<{
    destroy: () => void;
    raf: (t: number) => void;
    scrollTo: (target: number, options?: { duration?: number }) => void;
  } | null>(null);

  useEffect(() => {
    const readNative = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressStore.set(max > 0 ? window.scrollY / max : 0);
    };

    if (!enabled) {
      setScrollApi({
        scrollTo: (top, options) => {
          window.scrollTo({
            top,
            behavior: options?.immediate ? 'auto' : 'smooth',
          });
        },
      });
      readNative();
      window.addEventListener('scroll', readNative, { passive: true });
      window.addEventListener('resize', readNative);
      return () => {
        setScrollApi(null);
        window.removeEventListener('scroll', readNative);
        window.removeEventListener('resize', readNative);
      };
    }

    let disposed = false;
    let frame = 0;

    const boot = async () => {
      const { default: Lenis } = await import('@studio-freight/lenis');
      if (disposed) return;

      const lenis = new Lenis({
        duration: 1.35,
        smoothWheel: siteConfig.enableSmoothScroll,
        wheelMultiplier: 0.8,
        touchMultiplier: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenisRef.current = lenis;
      setScrollApi({
        scrollTo: (top, options) => lenis.scrollTo(top, options),
      });

      lenis.on('scroll', () => {
        progressStore.set(lenis.progress);
      });

      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
      readNative();
    };

    void boot();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      setScrollApi(null);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);
}
