import { CalendarDays, Minus, Plus, ShieldCheck } from "lucide-react";
import { format as formatDate } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { WhatsAppIcon } from "@/components/site/WhatsAppButton";
import type { Product } from "@/data/types";
import { useCurrency } from "@/lib/currency-context";
import { bookingTotalKES, departureLabel, isDepartureDay, unitLabel } from "@/lib/pricing";
import { site, whatsappLink } from "@/config/site";

export interface BookingState {
  date?: Date | undefined;
  guests: number;
  units: number;
}

export function BookingPanel({
  product,
  state,
  onChange,
}: {
  product: Product;
  state: BookingState;
  onChange: (s: BookingState) => void;
}) {
  const { format, currency } = useCurrency();
  const total = bookingTotalKES(product, state);
  const unitWord = product.priceUnit === "night" ? "Nights" : product.priceUnit === "day" ? "Days" : null;
  const today = new Date();

  const message = [
    `Hello Lejiona! I'd like to book: ${product.title}`,
    `Date: ${state.date ? formatDate(state.date, "EEE d MMM yyyy") : "flexible"}`,
    `Guests: ${state.guests}`,
    unitWord ? `${unitWord}: ${state.units}` : null,
    `Estimated total: ${format(total)}${currency !== "KES" ? ` (KES ${total.toLocaleString("en-US")})` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-lift">
      <p className="text-sm text-muted-foreground">From</p>
      <p className="font-display text-3xl">
        {format(product.priceKES)} <span className="font-sans text-sm text-muted-foreground">{unitLabel[product.priceUnit]}</span>
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{departureLabel(product.departureWeekdays)}</p>

      <div className="mt-6 space-y-4">
        <div>
          <span className="mb-1.5 block text-sm font-medium" id="date-label">Date</span>
          <Popover>
            <PopoverTrigger asChild>
              <button type="button" aria-labelledby="date-label" className="field flex items-center justify-between text-left">
                <span className={state.date ? "" : "text-muted-foreground"}>
                  {state.date ? formatDate(state.date, "EEE d MMM yyyy") : "Choose a date"}
                </span>
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={state.date}
                onSelect={(d) => onChange({ ...state, date: d ?? undefined })}
                disabled={(d) => !isDepartureDay(d, today, product.departureWeekdays)}
                startMonth={today}
              />
            </PopoverContent>
          </Popover>
        </div>

        <Stepper label="Guests" value={state.guests} min={1} max={product.maxGuests} onChange={(guests) => onChange({ ...state, guests })} />
        {unitWord && (
          <Stepper label={unitWord} value={state.units} min={1} max={30} onChange={(units) => onChange({ ...state, units })} />
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">Estimated total</span>
        <span className="font-display text-2xl" aria-live="polite">{format(total)}</span>
      </div>
      {product.priceUnit === "vehicle" && (
        <p className="mt-1 text-xs text-muted-foreground">One price for the whole vehicle, up to {product.maxGuests} guests.</p>
      )}

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01]"
      >
        <WhatsAppIcon className="h-4 w-4" /> Request to book
      </a>
      <a
        href={`mailto:${site.email}?subject=${encodeURIComponent(`Booking request: ${product.title}`)}&body=${encodeURIComponent(message)}`}
        className="mt-2 flex h-11 w-full items-center justify-center rounded-full border text-sm font-semibold hover:bg-muted"
      >
        Request by email
      </a>
      <p className="mt-4 flex gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 shrink-0 text-forest" aria-hidden />
        No payment now. We confirm availability first, then send M-Pesa or card payment details.
      </p>
    </div>
  );
}

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-muted disabled:opacity-40">
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-muted disabled:opacity-40">
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
