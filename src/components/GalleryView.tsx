import { useState } from 'react';
import { Expand } from 'lucide-react';
import { DISHES, GALLERY_PHOTOS, PHOTOS } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { DishCategory, GalleryFilter, Locale, PhotoAsset } from '../types';
import { RevealFrame } from './RevealFrame';

interface GalleryViewProps {
  locale: Locale;
  t: TranslationPack;
  reducedMotion: boolean;
  onOpenLightbox: (photos: PhotoAsset[], index: number) => void;
}

const FILTER_ORDER: GalleryFilter[] = [
  'all',
  'amanides',
  'entrepans',
  'plats',
  'postres',
  'tapes',
  'begudes',
];

const CATEGORY_ORDER: DishCategory[] = [
  'tapes',
  'amanides',
  'entrepans',
  'plats',
  'postres',
  'begudes',
];

export function GalleryView({
  locale,
  t,
  reducedMotion,
  onOpenLightbox,
}: GalleryViewProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const visibleCategories =
    filter === 'all' ? CATEGORY_ORDER : [filter as DishCategory];

  const handleOpenDishPhoto = (dishId: string) => {
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish?.image) return;
    const matchIndex = GALLERY_PHOTOS.findIndex((p) => p.src === dish.image);
    if (matchIndex >= 0) {
      onOpenLightbox(GALLERY_PHOTOS, matchIndex);
    } else {
      const singleAsset: PhotoAsset = {
        id: dish.id,
        src: dish.image,
        alt: dish.name,
        caption: dish.name,
        category: dish.category,
        aspect: 'landscape',
      };
      onOpenLightbox([singleAsset], 0);
    }
  };

  return (
    <div className="bg-white pt-[68px]">
      {/* Page Header */}
      <section className="mx-auto max-w-[1280px] border-b border-neutral-200 px-5 pt-14 pb-10 sm:px-8 lg:px-10 lg:pt-20 lg:pb-12">
        <p className="font-sans text-[13px] font-semibold tracking-[0.16em] text-neutral-500">
          {t.gallery.pageLabel}
        </p>
        <h1 className="mt-3 font-serif text-[46px] leading-[1.06] font-semibold text-[#111111] sm:text-[62px]">
          {t.gallery.pageTitle}
        </h1>
        <p className="mt-5 max-w-3xl text-[18px] leading-[1.65] text-neutral-700">
          {t.gallery.lead}
        </p>

        <RevealFrame reducedMotion={reducedMotion} className="mt-8 overflow-hidden bg-neutral-100">
          <img
            src={PHOTOS.menuBanner}
            alt={t.gallery.pageTitle}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover"
          />
        </RevealFrame>

        {/* Interactive Category Filter Buttons (5 exact categories + Veure tots) */}
        <div
          role="group"
          aria-label={t.gallery.filterLabel}
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {FILTER_ORDER.map((key) => {
            const isActive = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={isActive}
                className={`min-h-[46px] cursor-pointer whitespace-nowrap border px-5 text-[15px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] ${
                  isActive
                    ? 'border-[#181818] bg-[#181818] text-white'
                    : 'border-neutral-300 bg-white text-[#181818] hover:border-[#181818]'
                }`}
              >
                {t.gallery.filters[key]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Complete 26-dish catalog */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-serif text-[32px] font-semibold text-[#111111] sm:text-[40px]">
            {t.gallery.dishesHeading}
          </h2>
          <p className="text-[14px] font-medium tabular-nums text-neutral-600">
            {t.gallery.dishCount(
              visibleCategories.reduce(
                (sum, cat) => sum + DISHES.filter((d) => d.category === cat).length,
                0,
              ),
            )}
          </p>
        </div>

        <div key={reducedMotion ? undefined : filter} className={`space-y-14 ${reducedMotion ? '' : 'view-enter'}`}>
          {visibleCategories.map((category) => {
            const items = DISHES.filter((dish) => dish.category === category);
            return (
              <div key={category} className="border-t-2 border-[#181818] pt-6">
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[30px] font-semibold text-[#111111] sm:text-[36px]">
                    {t.gallery.categories[category]}
                  </h3>
                  <span className="text-[14px] font-medium tabular-nums text-neutral-500">
                    {t.gallery.dishCount(items.length)}
                  </span>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((dish) => (
                    <li
                      key={dish.id}
                      className="flex flex-col justify-between border-b border-neutral-200 pb-4"
                    >
                      {dish.image ? (
                        <button
                          type="button"
                          onClick={() => handleOpenDishPhoto(dish.id)}
                          className="group flex cursor-pointer items-center gap-4 text-left"
                        >
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-neutral-100">
                            <img
                              src={dish.image}
                              alt={dish.name[locale]}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[17px] font-semibold leading-snug text-[#111111] group-hover:underline underline-offset-4">
                              {dish.name[locale]}
                            </p>
                            {dish.description && (
                              <p className="mt-1 text-[14px] leading-snug text-neutral-600">
                                {dish.description[locale]}
                              </p>
                            )}
                            <p className="mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-neutral-500">
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.gallery.withPhotoLabel}</span>
                            </p>
                          </div>
                        </button>
                      ) : (
                        <div className="flex min-h-[48px] flex-col justify-center">
                          <p className="text-[17px] font-semibold leading-snug text-[#181818]">
                            {dish.name[locale]}
                          </p>
                          {dish.description && (
                            <p className="mt-1 text-[14px] leading-snug text-neutral-600">
                              {dish.description[locale]}
                            </p>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 border-l-2 border-[#181818] bg-[#F8F8F6] px-6 py-5">
          <p className="font-sans text-[12px] font-semibold tracking-[0.14em] text-[#111111] uppercase">
            {t.gallery.allergenTitle}
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700">
            {t.gallery.allergenNote}
          </p>
        </div>

        <p className="mt-6 border-t border-neutral-200 pt-5 text-[15px] leading-relaxed text-neutral-600">
          {t.gallery.menuNote}
        </p>
      </section>

      {/* Masonry Cross-Column Parallax Photo Gallery (NO captions, NO 'Fotos destacadas' heading) */}
      <section className="border-t border-neutral-200 bg-[#F8F8F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          {filteredPhotos.length === 0 ? (
            <p className="border border-neutral-300 bg-white px-6 py-8 text-[16px] text-neutral-700">
              {t.gallery.noPhotosForCategory}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPhotos.map((photo, index) => {
                const column = index % 3;
                const shiftTransform =
                  column === 1
                    ? 'translate3d(0, clamp(-30px, calc((var(--scroll-y, 0) - 650) * -0.04px), 30px), 0)'
                    : 'translate3d(0, clamp(-22px, calc((var(--scroll-y, 0) - 650) * 0.028px), 22px), 0)';

                return (
                  <RevealFrame
                    key={photo.id}
                    reducedMotion={reducedMotion}
                    delayMs={(index % 3) * 75}
                  >
                    <div
                      className="motion-reduce-static"
                      style={{
                        transform: reducedMotion ? undefined : shiftTransform,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(filteredPhotos, index)}
                        aria-label={t.gallery.openLightbox}
                        className="group block w-full cursor-pointer"
                      >
                        <div className="overflow-hidden bg-neutral-200 shadow-xs transition-shadow duration-300 group-hover:shadow-lg">
                          <img
                            src={photo.src}
                            alt={photo.alt[locale]}
                            referrerPolicy="no-referrer"
                            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${
                              photo.aspect === 'portrait'
                                ? 'aspect-[4/5]'
                                : photo.aspect === 'square'
                                  ? 'aspect-square'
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
          )}
        </div>
      </section>
    </div>
  );
}
