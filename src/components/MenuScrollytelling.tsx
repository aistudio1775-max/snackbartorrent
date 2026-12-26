import { useEffect, useRef } from 'react';
import { Expand } from 'lucide-react';
import type { TranslationPack } from '../data/translations';
import type { Locale, PhotoAsset } from '../types';

interface MenuScrollytellingProps {
  bannerSrc: string;
  bannerAlt: string;
  featuredDishes: PhotoAsset[];
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

/** Fast allocation-free piecewise linear interpolation */
function interp(value: number, input: readonly number[], output: readonly number[]): number {
  const last = input.length - 1;
  if (value <= input[0]) return output[0];
  if (value >= input[last]) return output[last];
  for (let i = 0; i < last; i++) {
    const start = input[i];
    const end = input[i + 1];
    if (value >= start && value <= end) {
      const t = (value - start) / (end - start);
      return output[i] + (output[i + 1] - output[i]) * t;
    }
  }
  return output[last];
}

// Pre-allocated keyframe arrays (no per-frame garbage collection)
const BANNER_STOP = [0, 0.25, 0.65, 1] as const;
const BANNER_SCALE = [1, 0.94, 0.8, 0.76] as const;
const BANNER_Y_VH = [0, -3, -15, -17] as const;
const BANNER_ROT = [0, -0.5, -1.2, -1.5] as const;

const DISH_0_STOP = [0.16, 0.44, 1] as const;
const DISH_0_X_VW = [-62, -26, -28] as const;
const DISH_0_Y_VH = [16, 8, 6] as const;
const DISH_0_ROT = [-12, -4.5, -3.5] as const;
const DISH_0_SCALE = [0.84, 1, 0.95] as const;
const DISH_0_OP_STOP = [0.16, 0.26, 1] as const;
const DISH_0_OP = [0, 1, 1] as const;

const DISH_1_STOP = [0.38, 0.66, 1] as const;
const DISH_1_X_VW = [62, 26, 28] as const;
const DISH_1_Y_VH = [14, 7, 5] as const;
const DISH_1_ROT = [12, 4.5, 3.5] as const;
const DISH_1_SCALE = [0.84, 1, 0.95] as const;
const DISH_1_OP_STOP = [0.38, 0.48, 1] as const;
const DISH_1_OP = [0, 1, 1] as const;

const DISH_2_STOP = [0.62, 0.9, 1] as const;
const DISH_2_Y_VH = [56, 15, 13] as const;
const DISH_2_ROT = [4, 0, 0] as const;
const DISH_2_SCALE = [0.82, 1.03, 1] as const;
const DISH_2_OP_STOP = [0.62, 0.72, 1] as const;
const DISH_2_OP = [0, 1, 1] as const;

const BANNER_CAPTIONS: Record<Locale, string> = {
  ca: 'La nostra cuina',
  es: 'Nuestra cocina',
  en: 'From our kitchen',
  fr: 'Notre cuisine',
};

const STAGE_LABELS: Record<Locale, [string, string, string, string]> = {
  ca: ['01 · La carta', '02 · Patates braves', '03 · Tres pisos', '04 · Amanida de salmó'],
  es: ['01 · La carta', '02 · Patatas bravas', '03 · Tres pisos', '04 · Ensalada de salmón'],
  en: ['01 · The menu', '02 · Patatas bravas', '03 · Club sandwich', '04 · Salmon salad'],
  fr: ['01 · La carte', '02 · Patatas braves', '03 · Sandwich trois étages', '04 · Salade de saumon'],
};

const SCROLL_HINT: Record<Locale, string> = {
  ca: 'Desplaça ↓',
  es: 'Desplaza ↓',
  en: 'Scroll ↓',
  fr: 'Défiler ↓',
};

export function MenuScrollytelling({
  bannerSrc,
  bannerAlt,
  featuredDishes,
  locale,
  t,
  reducedMotion,
  onOpenLightbox,
}: MenuScrollytellingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLElement>(null);
  const dish0Ref = useRef<HTMLElement>(null);
  const dish1Ref = useRef<HTMLElement>(null);
  const dish2Ref = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
  const stageLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const layers: Array<HTMLElement | null> = [
      bannerRef.current,
      dish0Ref.current,
      dish1Ref.current,
      dish2Ref.current,
      progressRef.current,
      hintRef.current,
    ];

    const labels = STAGE_LABELS[locale];
    let vw = window.innerWidth / 100;
    let vh = window.innerHeight / 100;
    let scrollableHeight = Math.max(1, container.offsetHeight - window.innerHeight);
    let containerTopDoc = 0;
    let containerBottomDoc = container.offsetHeight;

    let rafId = 0;
    let idleTimer = 0;
    let layersPromoted = false;
    let isNearViewport = false;
    let targetProgress = 0;
    let currentProgress = -1;
    let lastStageIdx = -1;

    const measure = () => {
      vw = window.innerWidth / 100;
      vh = window.innerHeight / 100;
      const rect = container.getBoundingClientRect();
      const height = container.offsetHeight;
      containerTopDoc = rect.top + window.scrollY;
      containerBottomDoc = containerTopDoc + height;
      scrollableHeight = Math.max(1, height - window.innerHeight);
    };

    const setWillChange = (active: boolean) => {
      if (layersPromoted === active) return;
      layersPromoted = active;
      const value = active ? 'transform, opacity' : 'auto';
      for (let i = 0; i < layers.length; i++) {
        const el = layers[i];
        if (el) el.style.willChange = value;
      }
    };

    const applyCard = (
      el: HTMLElement | null,
      xPx: number,
      yPx: number,
      scale: number,
      rotate: number,
      opacity: number,
    ) => {
      if (!el) return;
      if (opacity <= 0.001) {
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        return;
      }
      el.style.visibility = 'visible';
      el.style.opacity = opacity >= 0.999 ? '1' : opacity.toFixed(3);
      el.style.transform = `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rotate.toFixed(2)}deg)`;
    };

    const render = (p: number) => {
      // Update bottom stage caption only when stage changes (zero DOM churn)
      const stageIdx = p < 0.18 ? 0 : p < 0.42 ? 1 : p < 0.66 ? 2 : 3;
      if (stageIdx !== lastStageIdx) {
        lastStageIdx = stageIdx;
        if (stageLabelRef.current) {
          stageLabelRef.current.textContent = labels[stageIdx];
        }
      }

      // Progress hairline (GPU scaleX only)
      if (progressRef.current) {
        const sx = 0.06 + p * 0.94;
        progressRef.current.style.transform = `scaleX(${sx.toFixed(4)})`;
      }

      // Subtle scroll cue fade-out
      if (hintRef.current) {
        const ho = Math.max(0, 1 - p / 0.16);
        hintRef.current.style.opacity = ho <= 0.001 ? '0' : ho.toFixed(3);
        hintRef.current.style.visibility = ho <= 0.001 ? 'hidden' : 'visible';
      }

      // 1. Panoramic kitchen banner anchors top-center and eases back
      applyCard(
        bannerRef.current,
        0,
        interp(p, BANNER_STOP, BANNER_Y_VH) * vh,
        interp(p, BANNER_STOP, BANNER_SCALE),
        interp(p, BANNER_STOP, BANNER_ROT),
        1,
      );

      // 2. Patates braves glides in from left
      applyCard(
        dish0Ref.current,
        interp(p, DISH_0_STOP, DISH_0_X_VW) * vw,
        interp(p, DISH_0_STOP, DISH_0_Y_VH) * vh,
        interp(p, DISH_0_STOP, DISH_0_SCALE),
        interp(p, DISH_0_STOP, DISH_0_ROT),
        interp(p, DISH_0_OP_STOP, DISH_0_OP),
      );

      // 3. Tres pisos sweeps in from right
      applyCard(
        dish1Ref.current,
        interp(p, DISH_1_STOP, DISH_1_X_VW) * vw,
        interp(p, DISH_1_STOP, DISH_1_Y_VH) * vh,
        interp(p, DISH_1_STOP, DISH_1_SCALE),
        interp(p, DISH_1_STOP, DISH_1_ROT),
        interp(p, DISH_1_OP_STOP, DISH_1_OP),
      );

      // 4. Salmon salad rises cleanly to center foreground
      applyCard(
        dish2Ref.current,
        0,
        interp(p, DISH_2_STOP, DISH_2_Y_VH) * vh,
        interp(p, DISH_2_STOP, DISH_2_SCALE),
        interp(p, DISH_2_STOP, DISH_2_ROT),
        interp(p, DISH_2_OP_STOP, DISH_2_OP),
      );
    };

    const readTargetProgress = () => {
      const raw = (window.scrollY - containerTopDoc) / scrollableHeight;
      return raw < 0 ? 0 : raw > 1 ? 1 : raw;
    };

    const tick = () => {
      rafId = 0;
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        render(currentProgress);
        if (idleTimer) window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          setWillChange(false);
          idleTimer = 0;
        }, 250);
        return;
      }

      currentProgress += diff * 0.24;
      render(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (
        !isNearViewport &&
        (window.scrollY < containerTopDoc - window.innerHeight - 200 ||
          window.scrollY > containerBottomDoc + 200)
      ) {
        return;
      }
      targetProgress = readTargetProgress();
      if (idleTimer) {
        window.clearTimeout(idleTimer);
        idleTimer = 0;
      }
      setWillChange(true);
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measure();
      targetProgress = readTargetProgress();
      currentProgress = targetProgress;
      render(currentProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries[0]?.isIntersecting ?? false;
        if (isNearViewport) {
          measure();
          onScroll();
        }
      },
      { rootMargin: '250px 0px 250px 0px' },
    );
    observer.observe(container);

    measure();
    targetProgress = readTargetProgress();
    currentProgress = targetProgress;
    render(currentProgress);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimer) window.clearTimeout(idleTimer);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      setWillChange(false);
    };
  }, [reducedMotion, locale]);

  if (reducedMotion || featuredDishes.length < 3) {
    return (
      <div className="mt-10 space-y-6">
        <div className="overflow-hidden bg-neutral-200">
          <img
            src={bannerSrc}
            alt={bannerAlt}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover"
          />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {featuredDishes.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(featuredDishes, index)}
              aria-label={t.gallery.openLightbox}
              className="group block w-full cursor-pointer"
            >
              <div className="overflow-hidden bg-neutral-200">
                <img
                  src={photo.src}
                  alt={photo.alt[locale]}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const [dish0, dish1, dish2] = featuredDishes;

  return (
    <div ref={containerRef} className="relative mt-10 min-h-[220vh] w-full">
      <div className="sticky top-[68px] flex h-[calc(100vh-68px)] min-h-[540px] max-h-[900px] w-full flex-col justify-between overflow-hidden py-6 sm:py-8">
        {/* Layered gallery stage */}
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center">
          {/* 1. Panoramic kitchen banner */}
          <figure
            ref={bannerRef}
            className="absolute z-10 w-full max-w-[1040px] bg-white p-1.5 shadow-[0_14px_32px_rgba(0,0,0,0.12)] [backface-visibility:hidden] [contain:layout_style_paint] sm:p-2.5"
          >
            <img
              src={bannerSrc}
              alt={bannerAlt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="block h-auto w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[11px] font-medium tracking-[0.06em] text-neutral-600 sm:text-[12px]">
              <span>{BANNER_CAPTIONS[locale]}</span>
              <span className="tabular-nums text-neutral-400">01</span>
            </figcaption>
          </figure>

          {/* 2. Patates braves from left */}
          <figure
            ref={dish0Ref}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-20 w-[48vw] max-w-[360px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.18)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[36vw] sm:p-2 lg:w-[27vw]"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(featuredDishes, 0)}
              aria-label={t.gallery.openLightbox}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative overflow-hidden bg-neutral-100">
                <img
                  src={dish0.src}
                  alt={dish0.alt[locale]}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center bg-white/90 text-[#111111] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <figcaption className="mt-1.5 flex items-center justify-between gap-2 px-1 pb-0.5 text-[10px] font-medium tracking-[0.04em] text-neutral-700 sm:text-[12px]">
                <span className="truncate">{dish0.caption[locale]}</span>
                <span className="shrink-0 tabular-nums text-neutral-400">02</span>
              </figcaption>
            </button>
          </figure>

          {/* 3. Tres pisos from right */}
          <figure
            ref={dish1Ref}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-20 w-[48vw] max-w-[360px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.18)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[36vw] sm:p-2 lg:w-[27vw]"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(featuredDishes, 1)}
              aria-label={t.gallery.openLightbox}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative overflow-hidden bg-neutral-100">
                <img
                  src={dish1.src}
                  alt={dish1.alt[locale]}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center bg-white/90 text-[#111111] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <figcaption className="mt-1.5 flex items-center justify-between gap-2 px-1 pb-0.5 text-[10px] font-medium tracking-[0.04em] text-neutral-700 sm:text-[12px]">
                <span className="truncate">{dish1.caption[locale]}</span>
                <span className="shrink-0 tabular-nums text-neutral-400">03</span>
              </figcaption>
            </button>
          </figure>

          {/* 4. Salmon salad rises cleanly to center foreground */}
          <figure
            ref={dish2Ref}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-30 w-[56vw] max-w-[400px] bg-white p-1.5 shadow-[0_20px_42px_rgba(0,0,0,0.22)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[40vw] sm:p-2.5 lg:w-[29vw]"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(featuredDishes, 2)}
              aria-label={t.gallery.openLightbox}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative overflow-hidden bg-neutral-100">
                <img
                  src={dish2.src}
                  alt={dish2.alt[locale]}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center bg-white/90 text-[#111111] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <figcaption className="mt-1.5 flex items-center justify-between gap-2 px-1 pb-0.5 text-[11px] font-semibold tracking-[0.04em] text-[#111111] sm:text-[12px]">
                <span className="truncate">{dish2.caption[locale]}</span>
                <span className="shrink-0 tabular-nums text-neutral-500">04</span>
              </figcaption>
            </button>
          </figure>
        </div>

        {/* Bottom quiet narrative counter + GPU progress hairline */}
        <div className="relative z-40 mx-auto w-full max-w-[1040px]">
          <div className="flex items-center justify-between gap-4">
            <span
              ref={stageLabelRef}
              className="font-sans text-[12px] font-semibold tracking-[0.12em] text-[#181818] uppercase tabular-nums"
            >
              {STAGE_LABELS[locale][0]}
            </span>
            <span
              ref={hintRef}
              className="font-sans text-[12px] font-medium tracking-[0.12em] text-neutral-500"
            >
              {SCROLL_HINT[locale]}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-3 h-[2px] w-full overflow-hidden bg-neutral-300/70"
          >
            <div
              ref={progressRef}
              style={{ transform: 'scaleX(0.06)' }}
              className="h-full w-full origin-left bg-[#181818]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
