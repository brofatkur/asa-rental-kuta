export type Language = 'id' | 'en' | 'cn' | 'ar';

export type LocalizedString = Record<Language, string>;

export interface Scooter {
  id: string;
  name: string;
  cc: string;
  priceOriginal: number; // 24h normal price
  priceSameDay: number;  // 8h same day price
  category: 'Standard' | 'Premium';
  image: string;
  tag?: string;
  tagI18n?: LocalizedString;
  bestseller?: boolean;
  stockLeft: number;
  viewersCount: number;
}

export interface Review {
  id: number;
  name: string;
  cityOrCountry: string;
  avatar: string;
  rating: number;
  date: string;
  dateI18n?: LocalizedString;
  bikeRented: string;
  text: string;
  verified: boolean;
  locationArea?: string;
  locationAreaI18n?: LocalizedString;
}

export interface AddonItem {
  id: string;
  titleId: string;
  titleEn: string;
  title: LocalizedString;
  priceOriginal: number;
  priceDiscounted: number;
  discountPercent: number;
  unit: string;
  unitI18n: LocalizedString;
  noteId: string;
  noteEn: string;
  note: LocalizedString;
  isPopular?: boolean;
}

export interface LiveBookingEvent {
  id: string;
  name: string;
  location: string;
  bike: string;
  duration: string;
  durationI18n: LocalizedString;
  timeAgo: string;
  timeAgoI18n: LocalizedString;
  avatar: string;
  serviceType: string;
  serviceTypeI18n: LocalizedString;
}

export interface FaqItem {
  q: LocalizedString;
  a: LocalizedString;
}
