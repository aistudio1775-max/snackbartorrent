import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { TranslationPack } from '../data/translations';
import type { Locale, PageId } from '../types';

interface HeroScrollytellingProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  onNavigate: (page: PageId) => void;
}

const COLLAGE_PHOTOS = {
  facade: {
    src: '/assets/aistudio/image_4a6eaa3b.png',
    alt: {
      ca: 'Façana exterior de Snack Bar Torrent a la Plaça Carme Grau',
      es: 'Fachada exterior de Snack Bar Torrent en la Plaça Carme Grau',
      en: 'Exterior facade of Snack Bar Torrent on Plaça Carme Grau',
      fr: 'Façade extérieure du Snack Bar Torrent sur la Plaça Carme Grau',
    },
    caption: {
      ca: 'Plaça Carme Grau, 2',
      es: 'Plaça Carme Grau, 2',
      en: 'Plaça Carme Grau, 2',
      fr: 'Plaça Carme Grau, 2',
    },
  },
  terrace: {
    src: '/assets/aistudio/Captura_de_pantalla_2026-07-01_143111_47d912e4.png',
    alt: {
      ca: 'Terrassa exterior sota el tendal',
      es: 'Terraza exterior bajo el toldo',
      en: 'Outdoor terrace beneath the awning',
      fr: 'Terrasse extérieure sous l’auvent',
    },
    caption: {
      ca: 'La Terrassa',
      es: 'La Terraza',
      en: 'The Terrace',
      fr: 'La Terrasse',
    },
  },
  entrance: {
    src: '/assets/aistudio/Captura_de_pantalla_2026-07-01_154301_40bb8255.png',
    alt: {
      ca: 'Accés principal de vidre i menjador',
      es: 'Acceso principal de cristal y comedor',
      en: 'Glass main entrance and dining room',
      fr: 'Entrée principale vitrée et salle',
    },
    caption: {
      ca: 'Accés interior',
      es: 'Acceso interior',
      en: 'Indoor access',
      fr: 'Accès intérieur',
    },
  },
  chalkboard: {
    src: '/assets/aistudio/Captura_de_pantalla_2026-07-02_140728_18d3fec2.png',
    alt: {
      ca: 'Taules del menjador amb la pissarra de la carta',
      es: 'Mesas del comedor con la pizarra de la carta',
      en: 'Dining room tables beside the menu chalkboard',
      fr: 'Tables de la salle près de l’ardoise du menu',
    },
    caption: {
      ca: 'Taules i carta',
      es: 'Mesas y carta',
      en: 'Tables & menu',
      fr: 'Tables et carte',
    },
  },
  approach: {
    src: '/assets/aistudio/Captura_de_pantalla_2026-07-01_143131_146fbecd.png',
    alt: {
      ca: 'Vista interior cap a la llum natural i la barra',
      es: 'Vista interior hacia la luz natural y la barra',
      en: 'Interior view toward natural light and the bar',
      fr: 'Vue intérieure vers la lumière naturelle et le bar',
    },
    caption: {
      ca: 'Menjador',
      es: 'Comedor',
      en: 'Dining room',
      fr: 'Salle',
    },
  },
  bar: {
    src: '/assets/aistudio/Captura_de_pantalla_2026-07-01_154248_8909101e.png',
    alt: {
      ca: 'Barra principal i menjador de Snack Bar Torrent',
      es: 'Barra principal y comedor de Snack Bar Torrent',
      en: 'Main bar counter and dining room at Snack Bar Torrent',
      fr: 'Comptoir principal et salle du Snack Bar Torrent',
    },
    caption: {
      ca: 'La barra',
      es: 'La barra',
      en: 'Main bar',
      fr: 'Le comptoir',
    },
  },
} as const;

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
const TITLE_STOP = [0, 0.35, 1] as const;
const TITLE_Y_VH = [0, -3, -4] as const;
const TITLE_SCALE = [1, 0.9, 0.88] as const;

const HINT_STOP = [0, 0.08] as const;
const HINT_OPACITY = [1, 0] as const;

const FACADE_SCALE_STOP = [0, 0.16, 0.55, 1] as const;
const FACADE_SCALE = [1.0, 0.95, 0.78, 0.74] as const;
const FACADE_Y_STOP = [0, 0.16, 0.65, 1] as const;
const FACADE_Y_VH = [6, 4, -6, -7] as const;
const FACADE_X_STOP = [0, 0.2, 0.65, 1] as const;
const FACADE_X_VW = [0, 0, -2, -3] as const;
const FACADE_ROT_STOP = [0, 0.2, 1] as const;
const FACADE_ROT = [0, -1.5, -2.5] as const;

const TERRACE_STOP = [0.12, 0.34, 1] as const;
const TERRACE_X_VW = [-80, -28, -30] as const;
const TERRACE_Y_VH = [6, -4, -7] as const;
const TERRACE_ROT = [-16, -6, -5] as const;
const TERRACE_SCALE = [0.82, 1, 0.94] as const;
const TERRACE_OP_STOP = [0.12, 0.2, 1] as const;
const TERRACE_OP = [0, 1, 1] as const;

const ENTRANCE_STOP = [0.32, 0.54, 1] as const;
const ENTRANCE_X_VW = [18, 26, 28] as const;
const ENTRANCE_Y_VH = [78, 16, 14] as const;
const ENTRANCE_ROT = [10, 4, 3] as const;
const ENTRANCE_SCALE = [0.86, 1, 0.94] as const;
const ENTRANCE_OP_STOP = [0.32, 0.4, 1] as const;
const ENTRANCE_OP = [0, 1, 1] as const;

const CHALK_STOP = [0.52, 0.69, 1] as const;
const CHALK_X_VW = [80, 27, 28] as const;
const CHALK_Y_VH = [-12, -12, -14] as const;
const CHALK_ROT = [15, 5, 4] as const;
const CHALK_SCALE = [0.82, 1, 0.92] as const;
const CHALK_OP_STOP = [0.52, 0.6, 1] as const;
const CHALK_OP = [0, 1, 1] as const;

const APPROACH_STOP = [0.68, 0.84, 1] as const;
const APPROACH_X_VW = [-44, -18, -19] as const;
const APPROACH_Y_VH = [-72, 17, 15] as const;
const APPROACH_ROT = [-12, -3.5, -3] as const;
const APPROACH_SCALE = [0.84, 1, 0.94] as const;
const APPROACH_OP_STOP = [0.68, 0.75, 1] as const;
const APPROACH_OP = [0, 1, 1] as const;

const BAR_STOP = [0.82, 0.98, 1] as const;
const BAR_Y_VH = [76, 6, 5] as const;
const BAR_SCALE = [0.8, 1.02, 1] as const;
const BAR_ROT = [4, 0, 0] as const;
const BAR_OP_STOP = [0.82, 0.89, 1] as const;
const BAR_OP = [0, 1, 1] as const;

export function HeroScrollytelling({
  locale,
  t,
  reducedMotion,
  onNavigate,
}: HeroScrollytellingProps) {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const facadeRef = useRef<HTMLElement>(null);
  const terraceRef = useRef<HTMLElement>(null);
  const entranceRef = useRef<HTMLElement>(null);
  const chalkboardRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const layers: Array<HTMLElement | null> = [
      titleRef.current,
      hintRef.current,
      progressRef.current,
      facadeRef.current,
      terraceRef.current,
      entranceRef.current,
      chalkboardRef.current,
      approachRef.current,
      barRef.current,
    ];

    let vw = window.innerWidth / 100;
    let vh = window.innerHeight / 100;
    let scrollableHeight = Math.max(1, container.offsetHeight - window.innerHeight);
    let containerTopDoc = 0;
    let containerBottomDoc = container.offsetHeight;

    let rafId = 0;
    let idleTimer = 0;
    let layersPromoted = false;
    let isNearViewport = true;
    let targetProgress = 0;
    let currentProgress = -1;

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
      // Title & hint
      const titleEl = titleRef.current;
      if (titleEl) {
        const ty = interp(p, TITLE_STOP, TITLE_Y_VH) * vh;
        const ts = interp(p, TITLE_STOP, TITLE_SCALE);
        titleEl.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${ts.toFixed(4)})`;
      }

      const hintEl = hintRef.current;
      if (hintEl) {
        const ho = interp(p, HINT_STOP, HINT_OPACITY);
        hintEl.style.opacity = ho <= 0.001 ? '0' : ho.toFixed(3);
        hintEl.style.visibility = ho <= 0.001 ? 'hidden' : 'visible';
      }

      // Progress hairline (GPU scaleX only)
      const progEl = progressRef.current;
      if (progEl) {
        const sx = 0.05 + p * 0.95;
        progEl.style.transform = `scaleX(${sx.toFixed(4)})`;
      }

      // 1. Exterior facade base anchor (0%–15%)
      applyCard(
        facadeRef.current,
        interp(p, FACADE_X_STOP, FACADE_X_VW) * vw,
        interp(p, FACADE_Y_STOP, FACADE_Y_VH) * vh,
        interp(p, FACADE_SCALE_STOP, FACADE_SCALE),
        interp(p, FACADE_ROT_STOP, FACADE_ROT),
        1,
      );

      // 2. Terrace from left (15%–35%)
      applyCard(
        terraceRef.current,
        interp(p, TERRACE_STOP, TERRACE_X_VW) * vw,
        interp(p, TERRACE_STOP, TERRACE_Y_VH) * vh,
        interp(p, TERRACE_STOP, TERRACE_SCALE),
        interp(p, TERRACE_STOP, TERRACE_ROT),
        interp(p, TERRACE_OP_STOP, TERRACE_OP),
      );

      // 3. Entrance from bottom-right (35%–55%)
      applyCard(
        entranceRef.current,
        interp(p, ENTRANCE_STOP, ENTRANCE_X_VW) * vw,
        interp(p, ENTRANCE_STOP, ENTRANCE_Y_VH) * vh,
        interp(p, ENTRANCE_STOP, ENTRANCE_SCALE),
        interp(p, ENTRANCE_STOP, ENTRANCE_ROT),
        interp(p, ENTRANCE_OP_STOP, ENTRANCE_OP),
      );

      // 4. Chalkboard from right (55%–70%)
      applyCard(
        chalkboardRef.current,
        interp(p, CHALK_STOP, CHALK_X_VW) * vw,
        interp(p, CHALK_STOP, CHALK_Y_VH) * vh,
        interp(p, CHALK_STOP, CHALK_SCALE),
        interp(p, CHALK_STOP, CHALK_ROT),
        interp(p, CHALK_OP_STOP, CHALK_OP),
      );

      // 5. Indoor dining room from top-left (70%–85%)
      applyCard(
        approachRef.current,
        interp(p, APPROACH_STOP, APPROACH_X_VW) * vw,
        interp(p, APPROACH_STOP, APPROACH_Y_VH) * vh,
        interp(p, APPROACH_STOP, APPROACH_SCALE),
        interp(p, APPROACH_STOP, APPROACH_ROT),
        interp(p, APPROACH_OP_STOP, APPROACH_OP),
      );

      // 6. Main bar rising center foreground (85%–100%)
      applyCard(
        barRef.current,
        0,
        interp(p, BAR_STOP, BAR_Y_VH) * vh,
        interp(p, BAR_STOP, BAR_SCALE),
        interp(p, BAR_STOP, BAR_ROT),
        interp(p, BAR_OP_STOP, BAR_OP),
      );
    };

    const readTargetProgress = () => {
      const raw = (window.scrollY - containerTopDoc) / scrollableHeight;
      return raw < 0 ? 0 : raw > 1 ? 1 : raw;
    };

    const tick = () => {
      rafId = 0;
      const diff = targetProgress - currentProgress;

      // Snap cleanly when converged and release GPU layers after brief idle window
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

      // Silky frame-synced damping (snappy on trackpads, smooth on notched wheels)
      currentProgress += diff * 0.24;
      render(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!isNearViewport && window.scrollY > containerBottomDoc + 120) {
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

    // Pause scroll math once user scrolls well past the storytelling block
    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries[0]?.isIntersecting ?? true;
        if (isNearViewport) {
          onScroll();
        }
      },
      { rootMargin: '200px 0px 200px 0px' },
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
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        aria-label="Snack Bar Torrent"
        className="bg-[#121210] px-5 pt-28 pb-16 text-white sm:px-8 lg:px-10 lg:pt-32 lg:pb-20"
      >
        <div className="mx-auto max-w-[1280px] text-center">
          <p className="font-sans text-[12px] font-medium tracking-[0.2em] text-neutral-400">
            Plaça Carme Grau, 2 · Amer
          </p>
          <h1 className="mt-3 font-['Playfair_Display',Georgia,serif] text-[42px] leading-[1.04] font-semibold tracking-tight text-white sm:text-[64px]">
            SNACK BAR TORRENT
          </h1>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {Object.entries(COLLAGE_PHOTOS).map(([key, photo]) => (
              <figure key={key} className="bg-white p-1.5 shadow-xl">
                <img
                  src={photo.src}
                  alt={photo.alt[locale]}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-1.5 px-1 pb-0.5 text-left text-[11px] font-medium text-neutral-700">
                  {photo.caption[locale]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Snack Bar Torrent"
      className="relative min-h-[300vh] w-full bg-[#121210] text-white"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-4 pt-20 pb-7 sm:px-8 lg:px-10">
        {/* Subtle atmospheric radial sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.06),transparent_65%)]"
        />

        {/* Fixed / Semi-fixed Header Title reacting subtly to scroll */}
        <div
          ref={titleRef}
          className="relative z-40 mx-auto w-full max-w-[1280px] text-center [backface-visibility:hidden]"
        >
          <p className="hero-stagger font-sans text-[12px] font-medium tracking-[0.2em] text-neutral-300 sm:text-[13px]">
            Plaça Carme Grau, 2 · Amer
          </p>
          <h1
            className="hero-stagger mt-2 font-['Playfair_Display',Georgia,serif] text-[36px] leading-[1.03] font-semibold tracking-tight text-white sm:text-[54px] lg:text-[68px]"
            style={{ animationDelay: '90ms' }}
          >
            SNACK BAR TORRENT
          </h1>
        </div>

        {/* Living Layered Collage Stage (6 real photos arriving from different directions & stacking) */}
        <div className="relative mx-auto flex w-full max-w-[1340px] flex-1 items-center justify-center">
          {/* 1. Exterior facade base anchor (0%–15%) */}
          <figure
            ref={facadeRef}
            className="absolute z-10 w-[86vw] max-w-[680px] bg-white p-1.5 shadow-[0_18px_38px_rgba(0,0,0,0.48)] [backface-visibility:hidden] [contain:layout_style_paint] sm:p-2.5 lg:w-[48vw]"
          >
            <img
              src={COLLAGE_PHOTOS.facade.src}
              alt={COLLAGE_PHOTOS.facade.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[11px] font-medium tracking-[0.06em] text-neutral-700 sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.facade.caption[locale]}</span>
              <span className="tabular-nums text-neutral-400">01</span>
            </figcaption>
          </figure>

          {/* 2. Terrace enters from left (15%–35%) */}
          <figure
            ref={terraceRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-20 w-[44vw] max-w-[300px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.5)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[30vw] sm:p-2 lg:w-[21vw]"
          >
            <img
              src={COLLAGE_PHOTOS.terrace.src}
              alt={COLLAGE_PHOTOS.terrace.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[10px] font-medium tracking-[0.06em] text-neutral-700 sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.terrace.caption[locale]}</span>
              <span className="tabular-nums text-neutral-400">02</span>
            </figcaption>
          </figure>

          {/* 3. Entrance & vestibule enters from bottom-right (35%–55%) */}
          <figure
            ref={entranceRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-20 w-[46vw] max-w-[340px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.5)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[32vw] sm:p-2 lg:w-[23vw]"
          >
            <img
              src={COLLAGE_PHOTOS.entrance.src}
              alt={COLLAGE_PHOTOS.entrance.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[10px] font-medium tracking-[0.06em] text-neutral-700 sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.entrance.caption[locale]}</span>
              <span className="tabular-nums text-neutral-400">03</span>
            </figcaption>
          </figure>

          {/* 4. Dining chalkboard enters from right (55%–70%) */}
          <figure
            ref={chalkboardRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-30 w-[44vw] max-w-[290px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.52)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[29vw] sm:p-2 lg:w-[20vw]"
          >
            <img
              src={COLLAGE_PHOTOS.chalkboard.src}
              alt={COLLAGE_PHOTOS.chalkboard.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[10px] font-medium tracking-[0.06em] text-neutral-700 sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.chalkboard.caption[locale]}</span>
              <span className="tabular-nums text-neutral-400">04</span>
            </figcaption>
          </figure>

          {/* 5. Indoor dining view descends from top-left (70%–85%) */}
          <figure
            ref={approachRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="absolute z-30 w-[42vw] max-w-[260px] bg-white p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.52)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[26vw] sm:p-2 lg:w-[18vw]"
          >
            <img
              src={COLLAGE_PHOTOS.approach.src}
              alt={COLLAGE_PHOTOS.approach.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[10px] font-medium tracking-[0.06em] text-neutral-700 sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.approach.caption[locale]}</span>
              <span className="tabular-nums text-neutral-400">05</span>
            </figcaption>
          </figure>

          {/* 6. Main bar rises to center foreground to crown the collage (85%–100%) */}
          <figure
            ref={barRef}
            style={{ opacity: 0, visibility: 'hidden' }}
            className="relative z-40 w-[68vw] max-w-[420px] bg-white p-1.5 shadow-[0_20px_44px_rgba(0,0,0,0.58)] [backface-visibility:hidden] [contain:layout_style_paint] sm:w-[44vw] sm:p-2.5 lg:w-[30vw]"
          >
            <img
              src={COLLAGE_PHOTOS.bar.src}
              alt={COLLAGE_PHOTOS.bar.alt[locale]}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-1.5 flex items-center justify-between px-1 pb-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#111111] sm:text-[12px]">
              <span>{COLLAGE_PHOTOS.bar.caption[locale]}</span>
              <span className="tabular-nums text-neutral-500">06</span>
            </figcaption>
          </figure>
        </div>

        {/* Bottom quiet CTA row + scroll hairline */}
        <div className="relative z-40 mx-auto w-full max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="hero-focus-ring inline-flex min-h-[42px] cursor-pointer items-center gap-2 bg-white px-5 text-[14px] font-semibold text-[#111111] transition-[background-color,transform] duration-200 hover:bg-neutral-200 active:scale-[0.98] whitespace-nowrap"
              >
                <span>{t.home.dishesCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <span
              ref={hintRef}
              className="font-sans text-[12px] font-medium tracking-[0.14em] text-neutral-300"
            >
              Scroll ↓
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-full overflow-hidden bg-white/15"
          >
            <div
              ref={progressRef}
              style={{ transform: 'scaleX(0.05)' }}
              className="h-full w-full origin-left bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
