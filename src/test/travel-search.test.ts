import { describe, expect, it, vi } from "vitest";
import { parseTravelSearch } from "@/lib/travel-search";
import { filterProducts } from "@/lib/filter-products";
import { products } from "@/data/products";

describe("travel search", () => {
  it("preserves a real calendar date and guest count", () => {
    expect(parseTravelSearch({ date: "2027-01-14", guests: 3 })).toEqual({ date: "2027-01-14", guests: 3 });
  });
  it("rejects invalid dates and guest counts", () => {
    expect(parseTravelSearch({ date: "2027-02-30", guests: 0 })).toEqual({ date: undefined, guests: undefined });
    expect(parseTravelSearch({ guests: 2.5 }).guests).toBeUndefined();
    expect(parseTravelSearch({ guests: 51 }).guests).toBeUndefined();
  });
  it("only returns products with room for the requested guests", () => {
    const example = products[0];
    if (!example) throw new Error("Expected sample catalog");
    expect(filterProducts([{ ...example, slug: "small", maxGuests: 2 }, { ...example, slug: "large", maxGuests: 6 }], { guests: 3 }).map((p) => p.slug)).toEqual(["large"]);
  });
  it("filters by a minimum rating of 4.5", () => {
    const example = products[0];
    if (!example) throw new Error("Expected sample catalog");
    expect(filterProducts([{ ...example, slug: "low", rating: 4.4 }, { ...example, slug: "high", rating: 4.5 }], { minRating: 4.5 }).map((p) => p.slug)).toEqual(["high"]);
  });
  it("matches the selected date to departure weekdays", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 1));
    try {
      const example = products[0];
      if (!example) throw new Error("Expected sample catalog");
      const monday = { ...example, slug: "monday", departureWeekdays: [1] };
      const thursday = { ...example, slug: "thursday", departureWeekdays: [4] };
      expect(filterProducts([monday, thursday], { date: "2027-01-14" }).map((p) => p.slug)).toEqual(["thursday"]);
      expect(filterProducts([monday, thursday], { date: "2026-12-31" })).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });
});