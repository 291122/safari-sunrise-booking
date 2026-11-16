export type Category = "safari" | "day-trip" | "accommodation" | "transfer" | "guide";
export type Region = "savannah" | "coast" | "mountains" | "city";
export type PriceUnit = "person" | "night" | "vehicle" | "day";

export interface Destination {
  id: string;
  name: string;
  region: Region;
  lat: number;
  lng: number;
  blurb: string;
  image: string;
}

export interface ItineraryStep {
  label: string; // "Day 1" or "05:30"
  title: string;
  description: string;
}

export interface Review {
  name: string;
  country: string;
  rating: number;
  date: string; // ISO
  text: string;
}

export interface Product {
  slug: string;
  title: string;
  category: Category;
  destinationId: string;
  location: string;
  summary: string;
  description: string[];
  priceKES: number;
  priceUnit: PriceUnit;
  /** Days, half-day = 0.5. Accommodation uses 1 (per night). */
  durationDays: number;
  durationLabel: string;
  rating: number;
  maxGuests: number;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  video?: { mp4: string; webm: string };
  highlights: string[];
  itinerary: ItineraryStep[];
  inclusions: string[];
  exclusions: string[];
  lat: number;
  lng: number;
  /** Weekdays a departure runs (0 = Sunday). Omit for daily. */
  departureWeekdays?: number[];
  featured?: boolean;
  reviews: Review[];
}
