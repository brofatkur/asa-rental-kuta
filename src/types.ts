export type Language = 'id' | 'en' | 'cn' | 'ar';

export interface Scooter {
  id: string;
  name: string;
  cc: string;
  priceOriginal: number; // 24h normal price
  priceSameDay: number;  // 8h same day price
  category: 'Standard' | 'Premium';
  image: string;
  tag?: string;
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
  bikeRented: string;
  text: string;
  verified: boolean;
  locationArea?: string;
}

export interface AddonItem {
  id: string;
  titleId: string;
  titleEn: string;
  priceOriginal: number;
  priceDiscounted: number;
  discountPercent: number;
  unit: string;
  noteId: string;
  noteEn: string;
  isPopular?: boolean;
}

export interface LiveBookingEvent {
  id: string;
  name: string;
  location: string;
  bike: string;
  duration: string;
  timeAgo: string;
  avatar: string;
  serviceType: string;
}
