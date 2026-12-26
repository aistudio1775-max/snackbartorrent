import { ArrowUp, Sparkles } from 'lucide-react';
import type { TranslationPack } from '../data/translations';
import type { PageId } from '../types';

interface FloatingControlsProps {
  activePage: PageId;
  t: TranslationPack;
  showScrollControls: boolean;
  reducedMotion: boolean;
  onOpenAssistant: () => void;
}

/**
 * Floating AI Assistant trigger (always available) + discreet active section indicator
 * and "Amunt" (Back to Top) button when scrolled down.
 */
export function FloatingControls({
  activePage,
  t,
  showScrollControls,
  reducedMotion,
  onOpenAssistant,
}: FloatingControlsProps) {

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 right-5 z-40 flex items-center justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
      {/* Discreet active section indicator */}
      {showScrollControls ? (
        <div
          aria-live="polite"
          className="pointer-events-auto hidden border border-neutral-300 bg-white px-3.5 py-2 text-[13px] font-medium text-[#181818] shadow-md sm:block"
        >
          {t.nav[activePage]}
        </div>
      ) : (
        <div />
      )}

      <div className="pointer-events-auto ml-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenAssistant}
          aria-label={t.assistant.navLabel}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 border-2 border-[#181818] bg-white px-4 text-[14px] font-semibold text-[#111111] shadow-lg transition-colors duration-200 hover:bg-[#181818] hover:text-white"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{t.assistant.openButton}</span>
        </button>

        {showScrollControls && (
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label={t.backToTop}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 border-2 border-[#181818] bg-[#181818] px-4 text-[14px] font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-white hover:text-[#111111]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToTop}</span>
          </button>
        )}
      </div>
    </div>
  );
}
