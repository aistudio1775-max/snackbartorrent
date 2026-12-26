import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PHOTOS, RESTAURANT_CONFIG } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { Locale } from '../types';
import { RevealFrame } from './RevealFrame';
import { ReviewsSection } from './ReviewsSection';

interface ContactViewProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  copiedField: 'phone' | 'email' | null;
  onCopy: (value: string, field: 'phone' | 'email') => void;
}

export function ContactView({
  locale,
  t,
  reducedMotion,
  copiedField,
  onCopy,
}: ContactViewProps) {
  return (
    <div className="bg-white pt-[68px]">
      {/* Page Header */}
      <section className="mx-auto max-w-[1280px] border-b border-neutral-200 px-5 pt-14 pb-12 sm:px-8 lg:px-10 lg:pt-20 lg:pb-16">
        <p className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-500">
          {t.contact.pageLabel}
        </p>
        <h1 className="mt-3 font-serif text-[46px] leading-[1.06] font-semibold text-[#111111] sm:text-[62px]">
          {t.contact.pageTitle}
        </h1>
        <p className="mt-5 max-w-3xl text-[18px] leading-[1.65] text-neutral-700">
          {t.contact.lead}
        </p>
      </section>

      {/* Main Contact & Unified Hours Grid */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Phone, Email, Address, Socials */}
          <div className="space-y-10 lg:col-span-6">
            {/* Phone */}
            <div className="border-t-2 border-[#181818] pt-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-neutral-500">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.phoneHeading.toUpperCase()}</span>
              </div>
              <p className="mt-2 text-[15px] text-neutral-600">{t.contact.phoneHint}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="inline-flex min-h-[56px] items-center gap-3 bg-[#181818] px-7 text-[22px] font-bold tabular-nums text-white transition-colors hover:bg-neutral-800"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(RESTAURANT_CONFIG.phoneDisplay, 'phone')}
                  className="inline-flex min-h-[56px] cursor-pointer items-center gap-2 border-2 border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{t.copyPhone}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Email */}
            <div className="border-t border-neutral-300 pt-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-neutral-500">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.emailHeading.toUpperCase()}</span>
              </div>
              <p className="mt-2 text-[15px] text-neutral-600">{t.contact.emailHint}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={RESTAURANT_CONFIG.emailHref}
                  className="break-all text-[19px] font-semibold text-[#111111] underline decoration-neutral-400 underline-offset-4 transition-colors hover:decoration-[#111111]"
                >
                  {RESTAURANT_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(RESTAURANT_CONFIG.email, 'email')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#181818] bg-white px-4 text-[14px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Address */}
            <div className="border-t border-neutral-300 pt-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-neutral-500">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.addressHeading.toUpperCase()}</span>
              </div>
              <p className="mt-3 font-serif text-[28px] font-semibold text-[#111111]">
                {RESTAURANT_CONFIG.addressLine}
              </p>
              <p className="text-[17px] font-medium text-neutral-800">
                {RESTAURANT_CONFIG.cityLine}
              </p>
              <p className="mt-2 text-[15px] text-neutral-600">
                {t.contact.addressDirections}
              </p>
              <a
                href={RESTAURANT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] items-center gap-2 border border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
              >
                <span>{t.contact.openMaps}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Social Media */}
            <div className="border-t border-neutral-300 pt-6">
              <h2 className="text-[13px] font-semibold tracking-[0.14em] text-neutral-500">
                {t.contact.socialsHeading.toUpperCase()}
              </h2>
              <p className="mt-2 text-[15px] text-neutral-600">{t.contact.socialsHint}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
                  </svg>
                  <span>Facebook · @snackbartorrent</span>
                </a>
                <a
                  href={RESTAURANT_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram · @snackbartorrent</span>
                </a>
              </div>
            </div>
            {/* External Guides & Reviews */}
            <div className="border-t border-neutral-300 pt-6">
              <h2 className="text-[13px] font-semibold tracking-[0.14em] text-neutral-500">
                {t.contact.guidesHeading.toUpperCase()}
              </h2>
              <p className="mt-2 text-[15px] text-neutral-600">{t.contact.guidesHint}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_CONFIG.externalLinks.tripAdvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  <span>{t.contact.tripAdvisorLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.externalLinks.ohGarrotxa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#181818] bg-white px-5 text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#181818] hover:text-white"
                >
                  <span>{t.contact.ohGarrotxaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Unified Opening Hours Card + Landmark Photo */}
          <div className="space-y-8 lg:col-span-6">
            <div className="border-2 border-[#181818] bg-[#F8F8F6] p-7 sm:p-10">
              <div className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.14em] text-neutral-600">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.hoursHeading.toUpperCase()}</span>
              </div>

              <dl className="mt-6 divide-y divide-neutral-300">
                {RESTAURANT_CONFIG.openingHours.rows.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-4"
                  >
                    <dt className="text-[18px] font-medium text-[#181818]">
                      {row.days[locale]}
                    </dt>
                    <dd className="text-[20px] font-bold tabular-nums text-[#111111]">
                      {typeof row.hours === 'string' ? row.hours : row.hours[locale]}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 border-t border-neutral-300 pt-5 text-[15px] leading-relaxed text-neutral-700">
                {RESTAURANT_CONFIG.openingHours.note[locale]}
              </p>
            </div>

            <RevealFrame reducedMotion={reducedMotion}>
              <div className="overflow-hidden bg-neutral-100">
                <img
                  src={PHOTOS.squareSculpture}
                  alt="Snack Bar Torrent"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </RevealFrame>
          </div>
        </div>
      </section>

      <ReviewsSection locale={locale} t={t} reducedMotion={reducedMotion} />
    </div>
  );
}
