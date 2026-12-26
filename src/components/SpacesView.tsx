import { PHOTOS, SPACE_ZONES } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { Locale, PageId, PhotoAsset } from '../types';
import { RevealFrame } from './RevealFrame';

interface SpacesViewProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

export function SpacesView({
  locale,
  t,
  reducedMotion,
  onNavigate,
  onOpenLightbox,
}: SpacesViewProps) {
  const allSpacePhotos: PhotoAsset[] = SPACE_ZONES.flatMap((zone) => zone.images);

  const findGlobalIndex = (photoId: string) =>
    allSpacePhotos.findIndex((p) => p.id === photoId);

  return (
    <div className="bg-white pt-[68px]">
      {/* Page Header */}
      <section className="mx-auto max-w-[1280px] border-b border-neutral-200 px-5 pt-14 pb-12 sm:px-8 lg:px-10 lg:pt-20 lg:pb-16">
        <p className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-500">
          {t.spaces.pageLabel}
        </p>
        <h1 className="mt-3 font-serif text-[46px] leading-[1.06] font-semibold text-[#111111] sm:text-[62px]">
          {t.spaces.pageTitle}
        </h1>
        <p className="mt-5 max-w-3xl text-[18px] leading-[1.65] text-neutral-700">
          {t.spaces.lead}
        </p>

        <RevealFrame reducedMotion={reducedMotion} className="mt-8 overflow-hidden bg-neutral-100">
          <img
            src={PHOTOS.spacesBanner}
            alt={t.spaces.pageTitle}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover"
          />
        </RevealFrame>
      </section>

      {/* Three Highlighted Zones */}
      <section className="mx-auto max-w-[1280px] divide-y divide-neutral-200 px-5 sm:px-8 lg:px-10">
        {SPACE_ZONES.map((zone, zoneIdx) => {
          const reversed = zoneIdx % 2 === 1;
          const zoneAnchor = zoneIdx * 420;

          return (
            <div
              key={zone.id}
              className="grid grid-cols-1 items-start gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24"
            >
              {/* Zone Copy */}
              <div
                className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <p className="font-sans text-[13px] font-semibold tracking-[0.14em] text-neutral-500 tabular-nums">
                  0{zoneIdx + 1} · {zone.subtitle[locale]}
                </p>
                <h2 className="mt-3 font-serif text-[36px] leading-[1.1] font-semibold text-[#111111] sm:text-[46px]">
                  {zone.title[locale]}
                </h2>
                <p className="mt-5 text-[17px] leading-[1.7] text-neutral-700">
                  {zone.description[locale]}
                </p>

                <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                  {zone.highlights[locale].map((item) => (
                    <li
                      key={item}
                      className="py-3.5 text-[15px] font-medium text-[#181818]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Zone Photo Masonry with cross-parallax */}
              <div
                className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {zone.images.map((photo, imgIdx) => {
                    const isLead = imgIdx === 0;
                    const direction = imgIdx % 2 === 0 ? 0.0225 : -0.0225;

                    return (
                      <RevealFrame
                        key={photo.id}
                        reducedMotion={reducedMotion}
                        delayMs={imgIdx * 80}
                        className={isLead && zone.images.length % 2 === 1 ? 'sm:col-span-2' : ''}
                      >
                        <div
                          className="motion-reduce-static"
                          style={{
                            transform: reducedMotion
                              ? undefined
                              : `translate3d(0, clamp(-14px, calc((var(--scroll-y, 0) - ${zoneAnchor}) * ${direction}px), 14px), 0)`,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox(allSpacePhotos, findGlobalIndex(photo.id))
                            }
                            aria-label={`${t.spaces.viewPhoto}: ${photo.caption[locale]}`}
                            className="group block w-full cursor-pointer text-left"
                          >
                            <div className="overflow-hidden bg-neutral-100">
                              <img
                                src={photo.src}
                                alt={photo.alt[locale]}
                                referrerPolicy="no-referrer"
                                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                                  isLead && zone.id === 'interiors'
                                    ? 'h-auto'
                                    : isLead && zone.images.length % 2 === 1
                                      ? 'aspect-[16/9]'
                                      : 'aspect-[4/3]'
                                }`}
                              />
                            </div>
                          </button>
                        </div>
                      </RevealFrame>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* All-day Services */}
      <section className="border-t border-neutral-200 bg-[#F8F8F6] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[34px] font-semibold text-[#111111] sm:text-[44px]">
              {t.spaces.servicesHeading}
            </h2>
            <p className="mt-2 text-[17px] text-neutral-600">
              {t.spaces.servicesSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {t.spaces.servicesList.map((service, index) => (
              <div
                key={service.title}
                className="border-t border-neutral-300 pt-5"
              >
                <p className="text-[12px] font-semibold tabular-nums text-neutral-500">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-serif text-[26px] font-semibold text-[#111111]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-700">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
