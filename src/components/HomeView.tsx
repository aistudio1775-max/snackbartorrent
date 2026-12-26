import { ArrowRight } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  PHOTOS,
  RESTAURANT_CONFIG,
  SPACE_ZONES,
} from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { ChatMessage, Locale, PageId, PhotoAsset } from '../types';
import { AssistantPanel } from './AssistantPanel';
import { HeroScrollytelling } from './HeroScrollytelling';
import { MenuScrollytelling } from './MenuScrollytelling';
import { RevealFrame } from './RevealFrame';
import { ReviewsSection } from './ReviewsSection';

interface HomeViewProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  messages: ChatMessage[];
  onMessagesChange: (next: ChatMessage[]) => void;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

export function HomeView({
  locale,
  t,
  reducedMotion,
  messages,
  onMessagesChange,
  onNavigate,
  onOpenLightbox,
}: HomeViewProps) {
  const featuredDishes = GALLERY_PHOTOS.filter((p) => p.category !== 'archive').slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. Integrated 6-photo Scroll-Linked Hero (min-h-[320vh] + sticky stage) */}
      <HeroScrollytelling
        locale={locale}
        t={t}
        reducedMotion={reducedMotion}
        onNavigate={onNavigate}
      />

      {/* 2. Quiet Single-Row Essentials Strip (#ubicacion) */}
      <section
        id="ubicacion"
        aria-label={t.hero.stripContact}
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-neutral-200 px-5 sm:grid-cols-3 sm:divide-y-0 sm:px-8 lg:px-10">
          <RevealFrame reducedMotion={reducedMotion} delayMs={0} className="py-5 sm:py-6 sm:pr-6">
            <p className="text-[12px] font-medium tracking-[0.12em] text-neutral-500">
              {t.hero.stripAddress}
            </p>
            <a
              href={RESTAURANT_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[15px] font-medium text-[#111111] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-[#111111]"
            >
              {RESTAURANT_CONFIG.addressLine}, Amer
            </a>
          </RevealFrame>

          <RevealFrame
            reducedMotion={reducedMotion}
            delayMs={60}
            className="py-5 sm:border-l sm:border-neutral-200 sm:px-6 sm:py-6"
          >
            <p className="text-[12px] font-medium tracking-[0.12em] text-neutral-500">
              {t.hero.stripHours}
            </p>
            <p className="mt-1 text-[15px] font-medium text-[#111111]">
              {RESTAURANT_CONFIG.openingHours.summary[locale]}
            </p>
          </RevealFrame>

          <RevealFrame
            reducedMotion={reducedMotion}
            delayMs={120}
            className="py-5 sm:border-l sm:border-neutral-200 sm:py-6 sm:pl-6"
          >
            <p className="text-[12px] font-medium tracking-[0.12em] text-neutral-500">
              {t.hero.stripContact}
            </p>
            <a
              href={RESTAURANT_CONFIG.phoneHref}
              className="mt-1 inline-block text-[15px] font-semibold tabular-nums text-[#111111] underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-[#111111]"
            >
              {RESTAURANT_CONFIG.phoneDisplay}
            </a>
          </RevealFrame>
        </div>
      </section>

      {/* 3. Restored Embedded AI Assistant */}
      <section
        id="assistant"
        aria-labelledby="assistant-heading"
        className="border-b border-neutral-200 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <RevealFrame reducedMotion={reducedMotion} className="lg:col-span-4 lg:pt-4">
            <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-neutral-500">
              {t.assistant.eyebrow.toUpperCase()}
            </p>
            <h2
              id="assistant-heading"
              className="mt-3 font-serif text-[36px] leading-[1.08] font-semibold text-[#111111] sm:text-[46px]"
            >
              {t.assistant.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-neutral-700">
              {t.assistant.subtitle}
            </p>
            <div className="mt-6 border-t border-neutral-200 pt-5 text-[14px] leading-relaxed text-neutral-600">
              <p className="font-semibold tabular-nums text-[#111111]">{RESTAURANT_CONFIG.phoneDisplay}</p>
              <p className="mt-0.5">{RESTAURANT_CONFIG.fullAddress}</p>
            </div>
          </RevealFrame>

          <RevealFrame reducedMotion={reducedMotion} delayMs={80} className="lg:col-span-8">
            <AssistantPanel
              locale={locale}
              t={t}
              messages={messages}
              onMessagesChange={onMessagesChange}
            />
          </RevealFrame>
        </div>
      </section>

      {/* 4. Spaces Chapter */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <RevealFrame reducedMotion={reducedMotion}>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-neutral-500">
                {t.home.spacesLabel}
              </p>
              <h2 className="mt-2 font-serif text-[34px] leading-[1.1] font-semibold text-[#111111] sm:text-[44px]">
                {t.home.spacesTitle}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-neutral-600">
                {t.home.spacesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('spaces')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 border-b border-[#181818] pb-1.5 text-[15px] font-semibold text-[#111111] transition-[opacity,transform] hover:opacity-70 active:scale-[0.98] whitespace-nowrap"
            >
              <span>{t.home.spacesCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </RevealFrame>

        <RevealFrame reducedMotion={reducedMotion} delayMs={60} className="mt-10 overflow-hidden bg-neutral-100">
          <img
            src={PHOTOS.spacesBanner}
            alt={t.spaces.pageTitle}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover"
          />
        </RevealFrame>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPACE_ZONES.map((zone, idx) => (
            <RevealFrame key={zone.id} reducedMotion={reducedMotion} delayMs={80 + idx * 70}>
              <button
                type="button"
                onClick={() => onNavigate('spaces')}
                className="group block w-full cursor-pointer text-left active:scale-[0.99] transition-transform duration-150"
              >
                <div className="overflow-hidden bg-neutral-100">
                  <img
                    src={zone.images[0].src}
                    alt={zone.title[locale]}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-4 border-b border-neutral-200 pb-3">
                  <span className="font-serif text-[24px] font-semibold text-[#111111]">
                    {zone.title[locale]}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#111111]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </RevealFrame>
          ))}
        </div>
      </section>

      {/* 5. Kitchen & Menu Chapter (#carta) */}
      <section id="carta" className="border-t border-neutral-200 bg-[#F8F8F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <RevealFrame reducedMotion={reducedMotion}>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-neutral-500">
                  {t.home.dishesLabel}
                </p>
                <h2 className="mt-2 font-serif text-[34px] leading-[1.1] font-semibold text-[#111111] sm:text-[44px]">
                  {t.home.dishesTitle}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-neutral-600">
                  {t.home.dishesSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 bg-[#181818] px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-neutral-800 active:scale-[0.98] whitespace-nowrap"
              >
                <span>{t.home.dishesCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </RevealFrame>

          <MenuScrollytelling
            bannerSrc={PHOTOS.menuBanner}
            bannerAlt={t.home.dishesTitle}
            featuredDishes={featuredDishes}
            locale={locale}
            t={t}
            reducedMotion={reducedMotion}
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </section>

      {/* 6. Refined Google Reviews */}
      <ReviewsSection locale={locale} t={t} reducedMotion={reducedMotion} />

      {/* 7. Compact Heritage Note (#nosotros) */}
      <section id="nosotros" className="border-t border-neutral-200 bg-[#F8F8F6] py-14 lg:py-16">
        <RevealFrame
          reducedMotion={reducedMotion}
          className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10"
        >
          <div className="flex items-center gap-5">
            <img
              src={PHOTOS.archive1968}
              alt="Snack Bar Torrent 1968"
              referrerPolicy="no-referrer"
              className="hidden h-20 w-28 shrink-0 object-cover grayscale sm:block"
            />
            <div>
              <p className="font-sans text-[12px] font-medium tracking-[0.14em] text-neutral-500 tabular-nums">
                {t.home.heritageLabel} · 1968
              </p>
              <p className="mt-1 font-['Times_New_Roman'] text-[24px] leading-snug font-semibold text-[#111111] sm:text-[28px]">
                {t.home.motto}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 border border-[#181818] bg-white px-5 text-[14px] font-semibold text-[#111111] transition-[background-color,color,transform] duration-200 hover:bg-[#181818] hover:text-white active:scale-[0.98] whitespace-nowrap"
          >
            <span>{t.nav.history}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </RevealFrame>
      </section>
    </div>
  );
}
