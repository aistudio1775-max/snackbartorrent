import { useEffect, useRef, type ReactNode } from 'react';

interface RevealFrameProps {
  children: ReactNode;
  className?: string;
  reducedMotion?: boolean;
  delayMs?: number;
}

/**
 * Scroll-reveal component using IntersectionObserver (threshold: 0.1, once: true).
 * Explicitly toggles the DOM `.is-visible` class on `.reveal` elements.
 * Never hides content when prefers-reduced-motion is active.
 */
export function RevealFrame({
  children,
  className = '',
  reducedMotion = false,
  delayMs = 0,
}: RevealFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`reveal ${reducedMotion ? 'is-visible' : ''} ${className}`.trim()}
      style={
        reducedMotion || delayMs === 0
          ? undefined
          : { transitionDelay: `${delayMs}ms` }
      }
    >
      {children}
    </div>
  );
}
