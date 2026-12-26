import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TranslationPack } from '../data/translations';
import type { Locale, PhotoAsset } from '../types';

interface LightboxProps {
  photos: PhotoAsset[];
  activeIndex: number;
  locale: Locale;
  t: TranslationPack;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  locale,
  t,
  onClose,
  onSelect,
}: LightboxProps) {
  const photo = photos[activeIndex];
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onSelect((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onSelect((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, hasMultiple, onClose, onSelect, photos.length]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption[locale]}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 px-4 py-6 text-white sm:px-8"
      onClick={onClose}
    >
      {/* Top toolbar */}
      <div
        className="mb-4 flex w-full max-w-[1200px] items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-[14px] font-medium tabular-nums text-white/85">
          {activeIndex + 1} / {photos.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="hero-focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-white/60 bg-black/50 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111111]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>{t.gallery.lightboxClose}</span>
        </button>
      </div>

      {/* Main image frame */}
      <div
        className="relative flex w-full max-w-[1200px] flex-1 items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
            aria-label={t.gallery.lightboxPrev}
            className="hero-focus-ring absolute left-2 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-white/60 bg-black/65 text-white transition-colors hover:bg-white hover:text-[#111111] sm:left-4 sm:h-14 sm:w-14"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <img
          src={photo.src}
          alt={photo.alt[locale]}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] max-w-full object-contain shadow-2xl"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % photos.length)}
            aria-label={t.gallery.lightboxNext}
            className="hero-focus-ring absolute right-2 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-white/60 bg-black/65 text-white transition-colors hover:bg-white hover:text-[#111111] sm:right-4 sm:h-14 sm:w-14"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
