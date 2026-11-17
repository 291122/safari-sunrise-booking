import { useCurrency } from "@/lib/currency-context";
import { unitLabel } from "@/lib/pricing";
import type { PriceUnit } from "@/data/types";
import { cn } from "@/lib/utils";

export function Price({
  amountKES,
  unit,
  className,
  from = true,
}: {
  amountKES: number;
  unit?: PriceUnit;
  className?: string;
  from?: boolean;
}) {
  const { format } = useCurrency();
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-1", className)}>
      {from && <span className="text-xs opacity-75">From</span>}
      <span className="font-semibold">{format(amountKES)}</span>
      {unit && <span className="text-xs opacity-75">{unitLabel[unit]}</span>}
    </span>
  );
}
