import { format, isValid, parseISO } from "date-fns";

export interface TravelSearch {
  date?: string | undefined;
  guests?: number | undefined;
}

/** Share URL validation between discovery and booking requests. */
export function parseTravelSearch(raw: Record<string, unknown>): TravelSearch {
  const value = raw["date"];
  const parsed = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? parseISO(value) : undefined;
  const date = parsed && isValid(parsed) && format(parsed, "yyyy-MM-dd") === value ? value as string : undefined;
  const guests = raw["guests"];
  return {
    date,
    guests: typeof guests === "number" && Number.isInteger(guests) && guests >= 1 && guests <= 50 ? guests : undefined,
  };
}