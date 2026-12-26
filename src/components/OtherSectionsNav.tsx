import { ArrowRight } from 'lucide-react';
import type { TranslationPack } from '../data/translations';
import type { PageId } from '../types';

interface OtherSectionsNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  t: TranslationPack;
}

const ALL_PAGES: PageId[] = ['home', 'history', 'spaces', 'gallery', 'contact'];

/**
 * Senior-friendly high-contrast rectangular navigation buttons
 * displayed at the bottom of every view before the footer.
 */
export function OtherSectionsNav({ activePage, onNavigate, t }: OtherSectionsNavProps) {
  const destinations = ALL_PAGES.filter((page) => page !== activePage);

  return (
    <section
      aria-labelledby="other-sections-heading"
      className="border-t-2 border-neutral-200 bg-[#F7F7F5] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="other-sections-heading"
            className="font-serif text-[26px] font-semibold tracking-tight text-[#111111] sm:text-[32px]"
          >
            {t.otherSectionsTitle}
          </h2>
          <p className="text-[15px] text-neutral-600">
            {t.otherSectionsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {destinations.map((page, index) => {
            const isDark = index % 2 === 0;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className={`group flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 border-2 px-5 py-3.5 text-left text-[16px] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-all duration-200 sm:text-[17px] ${
                  isDark
                    ? 'border-[#181818] bg-[#181818] text-white hover:bg-white hover:text-[#111111]'
                    : 'border-[#181818] bg-white text-[#111111] hover:bg-[#181818] hover:text-white'
                }`}
              >
                <span className="truncate">{t.nav[page]}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
