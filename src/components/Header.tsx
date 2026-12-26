import { useEffect, useState } from 'react';
import { Menu, Phone, Sparkles, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurant';
import { LOCALE_LABELS, LOCALE_NAMES, type TranslationPack } from '../data/translations';
import type { Locale, PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onOpenAssistant: () => void;
  t: TranslationPack;
  isHeaderScrolled: boolean;
}

const NAV_ITEMS: PageId[] = ['history', 'spaces', 'gallery', 'contact'];
const LOCALES: Locale[] = ['ca', 'es', 'en', 'fr'];

export function Header({
  activePage,
  onNavigate,
  locale,
  onLocaleChange,
  onOpenAssistant,
  t,
  isHeaderScrolled,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Transparent header only at the very top of Home (where dark-scrimmed hero photo sits behind)
  const isTransparent = activePage === 'home' && !isHeaderScrolled && !mobileMenuOpen;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-[#181818] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/65 via-black/30 to-transparent text-white border-b border-transparent'
            : 'bg-white text-[#181818] border-b border-neutral-200/90 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
        }`}
      >
        {/* Reading progress bar (2px) — GPU scaleX driven via CSS custom property */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full overflow-hidden bg-transparent"
        >
          <div
            className={`h-full origin-left transition-colors duration-300 ${
              isTransparent ? 'bg-white' : 'bg-[#181818]'
            }`}
            style={{ transform: 'scaleX(var(--scroll-progress, 0))' }}
          />
        </div>

        <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8 lg:px-10">
          {/* Zone 1: Brand wordmark (single line) */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-[Georgia] text-[15px] font-semibold tracking-[0.06em] transition-colors duration-300 sm:text-[18px] xl:text-[20px] ${
              isTransparent ? 'text-white hero-focus-ring' : 'text-[#111111]'
            }`}
            aria-label={`${RESTAURANT_CONFIG.name} — ${t.nav.home}`}
          >
            SNACK BAR TORRENT
          </button>

          {/* Zone 2: 4 independent view links */}
          <nav
            aria-label={t.footer.navigationTitle}
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((page) => {
              const isActive = activePage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handleNavClick(page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-[15px] font-medium transition-[opacity,transform] duration-200 active:scale-[0.98] ${
                    isTransparent
                      ? `hero-focus-ring ${isActive ? 'text-white opacity-100' : 'text-white/90 hover:opacity-100'}`
                      : isActive
                        ? 'text-[#111111]'
                        : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {t.nav[page]}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isTransparent ? 'bg-white' : 'bg-[#181818]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + primary phone action + mobile drawer trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className={`hidden items-center gap-0.5 text-[13px] font-medium sm:flex ${
                isTransparent ? 'text-white/85' : 'text-neutral-600'
              }`}
            >
              {LOCALES.map((code, index) => {
                const selected = locale === code;
                return (
                  <span key={code} className="inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => onLocaleChange(code)}
                      aria-label={LOCALE_NAMES[code]}
                      aria-pressed={selected}
                      className={`cursor-pointer whitespace-nowrap shrink-0 px-1.5 py-1 transition-colors ${
                        isTransparent
                          ? `hero-focus-ring ${
                              selected
                                ? 'font-bold text-white underline underline-offset-4'
                                : 'text-white/80 hover:text-white'
                            }`
                          : selected
                            ? 'font-bold text-[#111111] underline underline-offset-4'
                            : 'text-neutral-500 hover:text-[#111111]'
                      }`}
                    >
                      {LOCALE_LABELS[code]}
                    </button>
                    {index < LOCALES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={isTransparent ? 'text-white/40' : 'text-neutral-300'}
                      >
                        /
                      </span>
                    )}
                  </span>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenAssistant}
              className={`hidden h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border px-3.5 text-[14px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] sm:inline-flex ${
                isTransparent
                  ? 'hero-focus-ring border-white/80 bg-black/30 text-white hover:bg-white hover:text-[#111111]'
                  : 'border-[#181818] bg-white text-[#111111] hover:bg-[#181818] hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.assistant.openButton}</span>
            </button>

            <a
              href={RESTAURANT_CONFIG.phoneHref}
              className={`inline-flex h-10 items-center gap-2 whitespace-nowrap shrink-0 px-3.5 text-[14px] font-semibold tabular-nums transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] sm:px-4 ${
                isTransparent
                  ? 'hero-focus-ring border border-white/85 bg-black/35 text-white hover:bg-white hover:text-[#111111]'
                  : 'bg-[#181818] text-white hover:bg-neutral-800'
              }`}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{RESTAURANT_CONFIG.phoneDisplay}</span>
              <span className="sm:hidden">{t.callNow}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.menuClose : t.menuOpen}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center shrink-0 lg:hidden ${
                isTransparent
                  ? 'hero-focus-ring border border-white/75 text-white hover:bg-white/15'
                  : 'border border-neutral-300 text-[#181818] hover:bg-neutral-100'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="absolute top-full right-0 max-h-[calc(100dvh-70px)] w-[min(88vw,340px)] overflow-y-auto border-t border-b border-l border-neutral-200 bg-white px-5 py-6 text-[#181818] shadow-2xl lg:hidden"
          >
            <nav aria-label={t.footer.navigationTitle} className="flex flex-col gap-2">
              {NAV_ITEMS.map((page) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handleNavClick(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[52px] cursor-pointer items-center justify-between border px-4 py-3 text-left text-[17px] font-semibold transition-colors ${
                      isActive
                        ? 'border-[#181818] bg-[#181818] text-white'
                        : 'border-neutral-200 bg-white text-[#181818] hover:border-[#181818]'
                    }`}
                  >
                    <span>{t.nav[page]}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAssistant();
                }}
                className="flex min-h-[52px] cursor-pointer items-center justify-between border border-[#181818] bg-[#181818] px-4 py-3 text-left text-[17px] font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {t.assistant.navLabel}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </nav>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5">
              <div className="flex items-center gap-1.5" role="group" aria-label="Language">
                {LOCALES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    aria-pressed={locale === code}
                    className={`min-h-[42px] cursor-pointer border px-3 text-[14px] font-semibold transition-colors ${
                      locale === code
                        ? 'border-[#181818] bg-[#181818] text-white'
                        : 'border-neutral-300 bg-white text-[#181818] hover:border-[#181818]'
                    }`}
                  >
                    {LOCALE_LABELS[code]}
                  </button>
                ))}
              </div>
              <a
                href={RESTAURANT_CONFIG.phoneHref}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#181818] px-4 text-[15px] font-semibold tabular-nums text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {RESTAURANT_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
