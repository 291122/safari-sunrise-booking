import type { PriceUnit, Product } from "@/data/types";

export const unitLabel: Record<PriceUnit, string> = {
  person: "per person",
  night: "per night",
  vehicle: "per vehicle",
  day: "per day",
};

export interface BookingInput {
  guests: number;
  /** Nights for stays, days for hires/guides. Ignored for per-person and per-vehicle. */
  units: number;
}

/** Total price in KES for a booking request. */
export function bookingTotalKES(product: Pick<Product, "priceKES" | "priceUnit">, input: BookingInput) {
  const guests = Math.max(1, Math.floor(input.guests));
  const units = Math.max(1, Math.floor(input.units));
  switch (product.priceUnit) {
    case "person":
      return product.priceKES * guests;
    case "night":
    case "day":
      return product.priceKES * units;
    case "vehicle":
      return product.priceKES;
  }
}

/** Whether a calendar date can be booked for this product. */
export function isDepartureDay(date: Date, today: Date, departureWeekdays?: number[]) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (d <= t) return false; // bookings start from tomorrow
  if (!departureWeekdays || departureWeekdays.length === 0) return true;
  return departureWeekdays.includes(d.getDay());
}

const weekdayNames = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];

export function departureLabel(departureWeekdays?: number[]) {
  if (!departureWeekdays || departureWeekdays.length === 0) return "Runs daily";
  const names = departureWeekdays.map((d) => weekdayNames[d]);
  return `Departs ${names.length > 1 ? names.slice(0, -1).join(", ") + " & " + names.at(-1) : names[0]}`;
}
