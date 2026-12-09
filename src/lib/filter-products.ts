import type { Category, Product } from "@/data/types";
import { parseISO } from "date-fns";
import { isDepartureDay } from "@/lib/pricing";
import type { TravelSearch } from "@/lib/travel-search";

export type SortKey = "recommended" | "price-asc" | "price-desc" | "rating" | "duration";
export type DurationFilter = "any" | "short" | "multi" | "long";

export interface ProductFilters extends TravelSearch {
  minRating?: number | undefined;
  q?: string | undefined;
  category?: Category | undefined;
  destination?: string | undefined;
  /** Maximum price in KES. */
  maxPrice?: number | undefined;
  duration?: DurationFilter | undefined;
  sort?: SortKey | undefined;
}

export const sortLabels: Record<SortKey, string> = {
  recommended: "Recommended",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
  duration: "Shortest first",
};

export const durationLabels: Record<DurationFilter, string> = {
  any: "Any length",
  short: "A day or less",
  multi: "2–4 days",
  long: "5 days or more",
};

function matchesDuration(days: number, filter: DurationFilter) {
  switch (filter) {
    case "any":
      return true;
    case "short":
      return days <= 1;
    case "multi":
      return days >= 2 && days <= 4;
    case "long":
      return days >= 5;
  }
}

export function filterProducts(list: Product[], f: ProductFilters) {
  const q = f.q?.trim().toLowerCase();
  const result = list.filter((p) => {
    if (f.minRating != null && p.rating < f.minRating) return false;
    if (f.guests != null && p.maxGuests < f.guests) return false;
    if (f.date && !isDepartureDay(parseISO(f.date), new Date(), p.departureWeekdays)) return false;
    if (f.category && p.category !== f.category) return false;
    if (f.destination && p.destinationId !== f.destination) return false;
    if (f.maxPrice != null && p.priceKES > f.maxPrice) return false;
    if (f.duration && !matchesDuration(p.durationDays, f.duration)) return false;
    if (q) {
      const hay = `${p.title} ${p.location} ${p.summary} ${p.highlights.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sort = f.sort ?? "recommended";
  const sorted = [...result];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.priceKES - b.priceKES);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.priceKES - a.priceKES);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "duration":
      sorted.sort((a, b) => a.durationDays - b.durationDays);
      break;
    case "recommended":
      sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.rating - a.rating);
      break;
  }
  return sorted;
}
