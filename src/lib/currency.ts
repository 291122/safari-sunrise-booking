export type Currency = "KES" | "USD" | "EUR";

export const currencies: Currency[] = ["KES", "USD", "EUR"];

/**
 * Kenyan shillings per one unit of each currency.
 * Fixed display rates (assumption) — replace with a live rate feed in a later stage.
 */
export const KES_PER: Record<Currency, number> = {
  KES: 1,
  USD: 129,
  EUR: 150,
};

export function convertFromKES(amountKES: number, currency: Currency) {
  return amountKES / KES_PER[currency];
}

export function formatPrice(amountKES: number, currency: Currency) {
  const value = convertFromKES(amountKES, currency);
  // Shillings are shown as whole numbers; USD/EUR rounded to whole units too.
  const rounded = Math.round(value);
  if (currency === "KES") {
    return `KES ${rounded.toLocaleString("en-US")}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(rounded);
}
