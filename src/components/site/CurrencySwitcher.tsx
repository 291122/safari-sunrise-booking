import { currencies, type Currency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import { cn } from "@/lib/utils";

export function CurrencySwitcher({ className }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="radiogroup"
      aria-label="Display prices in"
      className={cn("inline-flex items-center rounded-full border border-current/20 p-0.5 text-xs font-semibold", className)}
    >
      {currencies.map((c: Currency) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={currency === c}
          onClick={() => setCurrency(c)}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            currency === c ? "bg-primary text-primary-foreground" : "opacity-80 hover:opacity-100",
          )}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
