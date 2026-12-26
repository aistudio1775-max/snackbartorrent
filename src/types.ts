export type Locale = 'ca' | 'es' | 'en' | 'fr';

export type PageId = 'home' | 'history' | 'spaces' | 'gallery' | 'contact';

export type DishCategory =
  | 'tapes'
  | 'amanides'
  | 'entrepans'
  | 'plats'
  | 'postres'
  | 'begudes';

export type GalleryFilter = 'all' | DishCategory;

export type SpaceId = 'interiors' | 'exteriors';

export interface LocalizedText {
  ca: string;
  es: string;
  en: string;
  fr: string;
}

export interface DishItem {
  id: string;
  category: DishCategory;
  name: LocalizedText;
  description?: LocalizedText;
  image?: string;
}

export interface PhotoAsset {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: GalleryFilter | 'space' | 'archive';
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface TimelineEntry {
  id: string;
  year?: number;
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageCaption: LocalizedText;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface SpaceZone {
  id: SpaceId;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: {
    ca: string[];
    es: string[];
    en: string[];
    fr: string[];
  };
  images: PhotoAsset[];
}

export interface GoogleReview {
  id: string;
  author: string;
  meta: LocalizedText;
  date: LocalizedText;
  quote: string;
  rating: number;
  ownerReply?: string;
}
