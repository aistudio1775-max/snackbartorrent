import { useEffect, useState } from 'react';

export interface ScrollMetrics {
  isHeaderScrolled: boolean;
  showScrollControls: boolean;
  reducedMotion: boolean;
}

/**
 * Provides GPU-friendly scroll state without triggering React re-renders on every pixel.
 * Continuous values (--scroll-y, --scroll-progress) are written directly to :root CSS
 * variables inside requestAnimationFrame. React state only updates when boolean UI
 * thresholds (48px header, 360px floating controls) or reduced-motion change.
 */
export function useScrollMetrics(): ScrollMetrics {
  const [metrics, setMetrics] = useState<ScrollMetrics>(() => {
    const initialY = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    return {
      isHeaderScrolled: initialY >= 48,
      showScrollControls: initialY > 360,
      reducedMotion:
        typeof window !== 'undefined'
          ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
          : false,
    };
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rootStyle = document.documentElement.style;
    let rafId = 0;
    let lastScrollY = -1;
    let lastDocHeight = -1;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const reducedMotion = mediaQuery.matches;

      if (scrollY !== lastScrollY || docHeight !== lastDocHeight) {
        lastScrollY = scrollY;
        lastDocHeight = docHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

        rootStyle.setProperty('--scroll-y', scrollY.toFixed(1));
        rootStyle.setProperty('--scroll-progress', progress.toFixed(4));

        const nextHeaderScrolled = scrollY >= 48;
        const nextShowControls = scrollY > 360;

        setMetrics((prev) => {
          if (
            prev.isHeaderScrolled === nextHeaderScrolled &&
            prev.showScrollControls === nextShowControls &&
            prev.reducedMotion === reducedMotion
          ) {
            return prev;
          }
          return {
            isHeaderScrolled: nextHeaderScrolled,
            showScrollControls: nextShowControls,
            reducedMotion,
          };
        });
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handleMediaChange = () => {
      lastScrollY = -1;
      scheduleUpdate();
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return metrics;
}
