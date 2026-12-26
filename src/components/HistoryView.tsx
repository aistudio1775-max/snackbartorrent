import { useEffect, useRef, useState } from 'react';
import { Check, Expand } from 'lucide-react';
import { RESTAURANT_CONFIG, TIMELINE_ENTRIES } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { Locale, PhotoAsset } from '../types';

interface HistoryViewProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

export function HistoryView({
  locale,
  t,
  reducedMotion,
  onOpenLightbox,
}: HistoryViewProps) {
  const currentYear = 2026;
  const yearsTotal = currentYear - RESTAURANT_CONFIG.foundedYear;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const milestoneRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);
  const [activeIndex, setActiveIndex] = useState(
    reducedMotion ? TIMELINE_ENTRIES.length - 1 : 0,
  );

  const count = TIMELINE_ENTRIES.length;
  const currentEntry = TIMELINE_ENTRIES[activeIndex] ?? TIMELINE_ENTRIES[0];

  // Real-time bidirectional scroll-scrubbing via requestAnimationFrame
  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      setActiveIndex(count - 1);
      return;
    }

    let rafId = 0;

    const measure = () => {
      const trackEl = trackRef.current;
      if (!trackEl) return;

      const viewportCenter = window.innerHeight * 0.52;
      const trackRect = trackEl.getBoundingClientRect();

      const firstEl = milestoneRefs.current[0];
      const lastEl = milestoneRefs.current[count - 1];

      const startY = firstEl ? firstEl.getBoundingClientRect().top + 24 : trackRect.top;
      const endY = lastEl ? lastEl.getBoundingClientRect().top + 24 : trackRect.bottom;
      const span = Math.max(1, endY - startY);

      const rawProgress = (viewportCenter - startY) / span;
      setProgress(Math.max(0, Math.min(1, rawProgress)));

      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      milestoneRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const nodeY = rect.top + Math.min(60, rect.height * 0.3);
        const distance = Math.abs(nodeY - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const schedule = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [count, reducedMotion]);

  const archivePhotos: PhotoAsset[] = TIMELINE_ENTRIES.map((entry) => ({
    id: `arch-${entry.id}`,
    src: entry.image,
    alt: entry.imageAlt,
    caption: entry.imageCaption,
    category: 'archive',
    aspect: 'landscape',
  }));

  const jumpToMilestone = (idx: number) => {
    const el = milestoneRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <div className="bg-white pt-[68px]">
      {/* Clean Editorial Header */}
      <section className="mx-auto max-w-[1280px] border-b border-neutral-200 px-5 pt-14 pb-12 sm:px-8 lg:px-10 lg:pt-20 lg:pb-14">
        <p className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-500">
          1968 – {currentYear}
        </p>
        <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="font-serif text-[46px] leading-[1.06] font-semibold text-[#111111] sm:text-[62px]">
            {t.history.pageTitle}
          </h1>
          <div className="flex items-baseline gap-3 border-t border-neutral-200 pt-4 lg:border-t-0 lg:pt-0">
            <span className="editorial-numeral text-[52px] leading-none font-medium italic text-[#111111] sm:text-[64px]">
              {yearsTotal}
            </span>
            <span className="max-w-[120px] text-[14px] font-medium leading-tight text-neutral-600">
              {t.history.yearsLabel}
            </span>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[18px] leading-[1.65] text-neutral-700">
          {t.history.lead}
        </p>

        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-[12px] font-semibold tracking-[0.14em] text-neutral-500">
              {t.history.foundedCardLabel.toUpperCase()}
            </dt>
            <dd className="mt-1.5 font-serif text-[24px] font-semibold text-[#111111]">
              {RESTAURANT_CONFIG.foundedDate[locale]}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold tracking-[0.14em] text-neutral-500">
              {t.history.familyCardLabel.toUpperCase()}
            </dt>
            <dd className="mt-1.5 font-serif text-[24px] font-semibold text-[#111111]">
              {t.history.familyCardValue}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold tracking-[0.14em] text-neutral-500">
              {t.history.generationCardLabel.toUpperCase()}
            </dt>
            <dd className="mt-1.5 font-serif text-[24px] font-semibold text-[#111111]">
              {t.history.generationCardValue}
            </dd>
          </div>
        </dl>
      </section>

      {/* Two-Column Sticky + Scroll-Completing Vertical Timeline */}
      <section
        aria-labelledby="timeline-heading"
        className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
      >
        <div className="mb-10 max-w-2xl lg:mb-14">
          <h2
            id="timeline-heading"
            className="font-['Times_New_Roman'] text-[32px] font-semibold text-[#111111] sm:text-[42px]"
          >
            {t.history.timelineHeading}
          </h2>
          <p className="mt-2 text-[16px] leading-relaxed text-neutral-600">
            {t.history.timelineInstruction}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column: Title, Editorial Stage/Year Display, Synchronized Photo & Legend */}
          <div className="lg:col-span-5">
            <div className="border border-neutral-200 bg-[#F8F8F6] p-6 sm:p-8 lg:sticky lg:top-[104px]">
              <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-neutral-500">
                {t.history.stickyTitle.toUpperCase()}
              </p>

              <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-neutral-300 pb-4 font-[Georgia]">
                {currentEntry.year ? (
                  <span className="editorial-numeral font-[Georgia]! text-[52px] leading-none font-bold italic text-[#111111] sm:text-[62px]">
                    {currentEntry.year}
                  </span>
                ) : (
                  <span className="font-[Georgia] text-[36px] leading-tight font-bold italic text-[#111111] sm:text-[42px]">
                    {currentEntry.label[locale]}
                  </span>
                )}
                <div className="shrink-0 text-right">
                  <p className="editorial-numeral text-[18px] font-medium text-[#181818]">
                    {activeIndex + 1} / {count}
                  </p>
                  <p className="text-[12px] font-medium text-neutral-500">
                    {Math.round(progress * 100)}%
                  </p>
                </div>
              </div>

              {/* Synchronized horizontal progress bar */}
              <div
                aria-hidden="true"
                className="mt-4 h-[3px] w-full overflow-hidden bg-neutral-200"
              >
                <div
                  className="h-full origin-left bg-[#181818] transition-[transform] duration-150 ease-out motion-reduce-static"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>

              {/* Synchronized Historical Photograph */}
              <button
                type="button"
                onClick={() => onOpenLightbox(archivePhotos, activeIndex)}
                aria-label={t.gallery.openLightbox}
                className="group relative mt-6 block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-neutral-200"
              >
                {TIMELINE_ENTRIES.map((entry, idx) => (
                  <img
                    key={entry.id}
                    src={entry.image}
                    alt={entry.imageAlt[locale]}
                    referrerPolicy="no-referrer"
                    aria-hidden={idx !== activeIndex}
                    className={`absolute inset-0 h-full w-full object-cover ${
                      idx === 0 ? 'grayscale' : ''
                    } ${
                      reducedMotion
                        ? ''
                        : 'transition-opacity duration-500 ease-in-out group-hover:scale-[1.03]'
                    } ${idx === activeIndex ? 'opacity-100' : 'opacity-0'}`}
                  />
                ))}
                <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center border border-white/80 bg-black/65 text-white transition-colors group-hover:bg-white group-hover:text-[#111111]">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              {/* Synchronized Legend */}
              <div className="mt-4 min-h-[54px]">
                <p className="font-serif text-[22px] font-semibold leading-snug text-[#111111]">
                  {currentEntry.title[locale]}
                </p>
                <p className="mt-1 text-[13px] text-neutral-600">
                  {currentEntry.imageCaption[locale]}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Chronological Axis & Scroll-Completing Rail */}
          <div ref={trackRef} className="relative lg:col-span-7">
            {/* Base light-gray vertical rail */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[19px] w-[3px] bg-neutral-200 sm:left-[21px]"
            >
              {/* Charcoal inner progress line driven by scroll */}
              <div
                className="h-full w-full origin-top bg-[#181818] will-change-transform motion-reduce-static"
                style={{ transform: `scaleY(${progress})` }}
              />
            </div>

            <ol className="relative space-y-12 sm:space-y-20 lg:space-y-28">
              {TIMELINE_ENTRIES.map((entry, idx) => {
                const isCompleted = reducedMotion ? true : idx < activeIndex;
                const isActive = reducedMotion ? idx === count - 1 : idx === activeIndex;
                const isPending = !reducedMotion && idx > activeIndex;

                const statusLabel = isActive
                  ? t.history.statusActive
                  : isCompleted
                    ? t.history.statusCompleted
                    : t.history.statusPending;

                return (
                  <li
                    key={entry.id}
                    ref={(el) => {
                      milestoneRefs.current[idx] = el;
                    }}
                    className={`relative pl-14 sm:pl-16 transition-opacity duration-300 ${
                      isPending ? 'opacity-55' : 'opacity-100'
                    }`}
                  >
                    {/* Timeline Node Button */}
                    <button
                      type="button"
                      onClick={() => jumpToMilestone(idx)}
                      aria-label={`${entry.title[locale]} — ${statusLabel}`}
                      className={`absolute top-5 left-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-[3px] transition-all duration-300 sm:h-11 sm:w-11 ${
                        isActive
                          ? 'scale-110 border-[#181818] bg-[#181818] text-white shadow-[0_0_0_7px_rgba(24,24,24,0.12)]'
                          : isCompleted
                            ? 'border-[#181818] bg-[#181818] text-white'
                            : 'border-neutral-300 bg-white text-neutral-500 hover:border-[#181818]'
                      }`}
                    >
                      {isCompleted && !isActive ? (
                        <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      ) : (
                        <span className="editorial-numeral text-[14px] font-medium">
                          {idx + 1}
                        </span>
                      )}
                    </button>

                    {/* Milestone Card */}
                    <article
                      className={`border p-6 transition-all duration-300 sm:p-8 ${
                        isActive
                          ? 'border-[#181818] bg-white shadow-md'
                          : isCompleted
                            ? 'border-neutral-400 bg-white'
                            : 'border-neutral-200 bg-[#FAFAFA]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[12px] font-semibold tracking-[0.14em] ${
                            isActive
                              ? 'text-[#111111]'
                              : isCompleted
                                ? 'text-neutral-700'
                                : 'text-neutral-400'
                          }`}
                        >
                          {entry.year ? `${entry.year} · ` : ''}
                          {statusLabel.toUpperCase()}
                        </span>
                        <span className="editorial-numeral text-[15px] text-neutral-500">
                          {idx + 1} / {count}
                        </span>
                      </div>

                      <h3
                        className={`mt-3 leading-[1.12] font-semibold sm:text-[36px] ${
                          entry.year
                            ? 'editorial-numeral text-[34px] italic'
                            : 'font-serif text-[30px]'
                        } ${isPending ? 'text-neutral-600' : 'text-[#111111]'}`}
                      >
                        {entry.title[locale]}
                      </h3>

                      <p
                        className={`mt-3 text-[16px] leading-[1.7] sm:text-[17px] ${
                          isPending ? 'text-neutral-500' : 'text-neutral-700'
                        }`}
                      >
                        {entry.body[locale]}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Motto Quote */}
      <section className="border-t border-neutral-200 bg-[#F8F8F6] py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="font-serif text-[32px] leading-snug font-semibold italic text-[#111111] sm:text-[44px]">
            “{t.history.motto}”
          </p>
          <p className="editorial-numeral mt-4 text-[16px] tracking-[0.06em] text-neutral-600">
            {RESTAURANT_CONFIG.name} · 1968 – {currentYear}
          </p>
        </div>
      </section>
    </div>
  );
}
