import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { Locale, PageId } from '../types';

interface FooterProps {
  locale: Locale;
  t: TranslationPack;
  onNavigate: (page: PageId) => void;
  copiedField: 'phone' | 'email' | null;
  onCopy: (value: string, field: 'phone' | 'email') => void;
}

const NAV_PAGES: PageId[] = ['home', 'history', 'spaces', 'gallery', 'contact'];

export function Footer({ locale, t, onNavigate, copiedField, onCopy }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 bg-[#141414] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-[34px] font-semibold tracking-tight text-white">
              {RESTAURANT_CONFIG.name}
            </h2>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-neutral-300">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-[15px] text-neutral-200">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <a
                href={RESTAURANT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-focus-ring underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                {RESTAURANT_CONFIG.fullAddress}
              </a>
            </div>

            {/* Social icons */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={RESTAURANT_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook @snackbartorrent"
                className="hero-focus-ring inline-flex h-11 w-11 items-center justify-center border border-neutral-700 text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
                </svg>
              </a>
              <a
                href={RESTAURANT_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @snackbartorrent"
                className="hero-focus-ring inline-flex h-11 w-11 items-center justify-center border border-neutral-700 text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
            {/* External guides */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-neutral-400">
              <a
                href={RESTAURANT_CONFIG.externalLinks.tripAdvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-focus-ring underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                TripAdvisor
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={RESTAURANT_CONFIG.externalLinks.ohGarrotxa}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-focus-ring underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                OH! Garrotxa
              </a>
            </div>
          </div>

          {/* Unified opening hours column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-400">
              {t.footer.hoursTitle}
            </h3>
            <dl className="mt-4 space-y-3 text-[15px]">
              {RESTAURANT_CONFIG.openingHours.rows.map((row) => (
                <div
                  key={row.id}
                  className="flex items-baseline justify-between gap-3 border-b border-neutral-800 pb-2.5"
                >
                  <dt className="text-neutral-300">{row.days[locale]}</dt>
                  <dd className="whitespace-nowrap font-semibold tabular-nums text-white">
                    {typeof row.hours === 'string' ? row.hours : row.hours[locale]}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[13px] leading-relaxed text-neutral-400">
              {RESTAURANT_CONFIG.openingHours.summerNote[locale]}
            </p>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-400">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="hero-focus-ring inline-flex items-center gap-2.5 text-[16px] font-semibold tabular-nums text-white hover:underline underline-offset-4"
                >
                  <Phone className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(RESTAURANT_CONFIG.phoneDisplay, 'phone')}
                  className="hero-focus-ring inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-neutral-700 px-2.5 text-[13px] font-medium text-neutral-200 transition-colors hover:border-white hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copyPhone}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col gap-2 border-b border-neutral-800 pb-3">
                <a
                  href={RESTAURANT_CONFIG.emailHref}
                  className="hero-focus-ring inline-flex items-center gap-2.5 break-all text-[15px] text-neutral-200 hover:text-white hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(RESTAURANT_CONFIG.email, 'email')}
                  className="hero-focus-ring inline-flex min-h-[34px] w-fit cursor-pointer items-center gap-1.5 border border-neutral-700 px-2.5 text-[13px] font-medium text-neutral-200 transition-colors hover:border-white hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-400">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_PAGES.map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="hero-focus-ring cursor-pointer text-[15px] text-neutral-300 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {t.nav[page]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-neutral-800 pt-7 text-[14px] text-neutral-400 sm:flex-row sm:items-center">
          <p>
            © {year} {t.footer.rights}
          </p>
          <p className="tabular-nums">1968 – {year}</p>
        </div>
      </div>
    </footer>
  );
}
