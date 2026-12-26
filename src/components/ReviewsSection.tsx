import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import {
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_SUMMARY,
  RESTAURANT_CONFIG,
} from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { Locale } from '../types';

interface ReviewsSectionProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
}

export function ReviewsSection({ locale, t, reducedMotion }: ReviewsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = GOOGLE_REVIEWS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const visibleReviews = [0, 1, 2].map((offset) => {
    const idx = (startIndex + offset) % total;
    return {
      review: GOOGLE_REVIEWS[idx],
      offset,
    };
  });

  return (
    <section
      aria-labelledby="reviews-heading"
      onKeyDown={handleKeyDown}
      className="border-t border-neutral-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-neutral-500">
              {t.reviews.eyebrow}
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-serif text-[34px] leading-[1.1] font-semibold text-[#111111] sm:text-[42px]"
            >
              {t.reviews.title}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-serif text-[42px] leading-none font-semibold tabular-nums text-[#111111]">
                {GOOGLE_REVIEWS_SUMMARY.rating}
              </span>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#181818]"
                  aria-label="4 out of 5 stars"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${star <= 4 ? 'fill-[#181818]' : 'text-neutral-300'}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-[13px] tabular-nums text-neutral-600">
                  {t.reviews.countLabel(GOOGLE_REVIEWS_SUMMARY.totalReviews)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.reviews.prevReview}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-neutral-300 text-[#111111] transition-[background-color,color,border-color,transform] duration-200 hover:border-[#181818] hover:bg-[#181818] hover:text-white active:scale-[0.98]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.reviews.nextReview}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#181818] bg-[#181818] text-white transition-[background-color,transform] duration-200 hover:bg-neutral-800 active:scale-[0.98]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Open Hairline Quote Columns (no heavy card boxes or reply clutter) */}
        <div
          key={reducedMotion ? undefined : startIndex}
          aria-live="polite"
          className={`mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 ${
            reducedMotion ? '' : 'view-enter'
          }`}
        >
          {visibleReviews.map(({ review, offset }) => (
            <article
              key={`${review.id}-${offset}`}
              className={`flex flex-col justify-between border-t border-neutral-300 pt-6 ${
                offset === 1 ? 'hidden md:flex' : offset === 2 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#181818]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${
                        star <= review.rating ? 'fill-[#181818]' : 'text-neutral-300'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#181818]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-baseline justify-between gap-3 text-[13px]">
                <span className="font-semibold text-[#111111]">{review.author}</span>
                <span className="shrink-0 text-neutral-500">{review.date[locale]}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <a
            href={RESTAURANT_CONFIG.externalLinks.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 border-b border-neutral-400 pb-1 text-[14px] font-medium text-[#111111] transition-colors hover:border-[#111111]"
          >
            <span>{t.reviews.googleCta}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
