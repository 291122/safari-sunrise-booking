import { describe, expect, it } from "vitest";
import { formatPrice, convertFromKES } from "@/lib/currency";
import { bookingTotalKES, isDepartureDay } from "@/lib/pricing";
import { filterProducts } from "@/lib/filter-products";
import { products } from "@/data/products";

describe("currency", () => {
  it("shows KES as whole shillings", () => {
    expect(formatPrice(168000, "KES")).toBe("KES 168,000");
  });
  it("converts KES to USD at 129 KES per dollar", () => {
    expect(formatPrice(129000, "USD")).toBe("$1,000");
  });
  it("converts KES to EUR at 150 KES per euro", () => {
    expect(convertFromKES(150000, "EUR")).toBe(1000);
  });
});

describe("booking totals", () => {
  it("multiplies per-person prices by guests", () => {
    expect(bookingTotalKES({ priceKES: 10000, priceUnit: "person" }, { guests: 3, units: 5 })).toBe(30000);
  });
  it("multiplies per-night prices by nights, not guests", () => {
    expect(bookingTotalKES({ priceKES: 20000, priceUnit: "night" }, { guests: 4, units: 3 })).toBe(60000);
  });
  it("charges per-vehicle prices once", () => {
    expect(bookingTotalKES({ priceKES: 6500, priceUnit: "vehicle" }, { guests: 5, units: 1 })).toBe(6500);
  });
});

describe("departure days", () => {
  const today = new Date(2026, 10, 17); // Tue 17 Nov 2026
  it("does not allow booking today", () => {
    expect(isDepartureDay(new Date(2026, 10, 17), today)).toBe(false);
  });
  it("only allows the product's departure weekdays", () => {
    expect(isDepartureDay(new Date(2026, 10, 19), today, [1, 4])).toBe(true); // Thursday
    expect(isDepartureDay(new Date(2026, 10, 20), today, [1, 4])).toBe(false); // Friday
  });
});

describe("listing filters", () => {
  it("filters by category", () => {
    const r = filterProducts(products, { category: "accommodation" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.category === "accommodation")).toBe(true);
  });
  it("sorts by price low to high", () => {
    const r = filterProducts(products, { sort: "price-asc" });
    const first = r[0];
    const last = r.at(-1);
    if (!first || !last) throw new Error("Expected sample products");
    expect(first.priceKES).toBeLessThanOrEqual(last.priceKES);
  });
  it("drops products above the max price", () => {
    expect(filterProducts(products, { maxPrice: 10000 }).every((p) => p.priceKES <= 10000)).toBe(true);
  });
});
