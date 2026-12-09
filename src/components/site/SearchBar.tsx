import { useNavigate } from "@tanstack/react-router";
import { CalendarDays, MapPin, Search, Compass, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { destinations } from "@/data/destinations";
import { categoryLabels, categoryOrder } from "@/data/products";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { addDays, format } from "date-fns";

export function SearchBar({ className }: { className?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);

  function submit(e: FormEvent) {
    e.preventDefault();
    navigate({
      to: "/tours",
      search: {
        date: date || undefined,
        guests,
        q: q.trim() || undefined,
        destination: destination || undefined,
        category: (category || undefined) as Category | undefined,
      },
    });
  }

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Find experiences"
      className={cn(
        "grid gap-2 rounded-2xl bg-card p-2 text-card-foreground shadow-lift sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      <label className="flex items-center gap-3 rounded-xl px-4 py-2 md:rounded-full">
        <Search className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">What would you like to do?</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Balloon, beach, game drive…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </label>
      <label className="flex items-center gap-3 rounded-xl px-4 py-2 md:border-l md:rounded-none">
        <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">Destination</span>
        <select value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full cursor-pointer bg-transparent text-sm outline-none">
          <option value="">Anywhere in Kenya</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-3 rounded-xl px-4 py-2 md:border-l md:rounded-none">
        <Compass className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">Type of experience</span>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full cursor-pointer bg-transparent text-sm outline-none">
          <option value="">All experiences</option>
          {categoryOrder.map((c) => (
            <option key={c} value={c}>{categoryLabels[c]}</option>
          ))}
        </select>
      </label>
      <label className="flex min-w-0 items-center gap-3 rounded-xl px-4 py-2">
        <CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="sr-only">Travel date</span>
        <input type="date" aria-label="Travel date" value={date} onChange={(e) => setDate(e.target.value)} min={format(addDays(new Date(), 1), "yyyy-MM-dd")} className="min-w-0 w-full bg-transparent text-sm outline-none" />
      </label>
      <label className="flex min-w-0 items-center gap-3 rounded-xl px-4 py-2">
        <Users className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="text-sm">Guests</span>
        <input type="number" aria-label="Guests" min={1} max={50} value={guests} onChange={(e) => setGuests(e.target.valueAsNumber)} className="min-w-0 w-full bg-transparent text-sm outline-none" />
      </label>
      <Button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:rounded-full"
      >
        <Search className="h-4 w-4" aria-hidden />
        Search
      </Button>
    </form>
  );
}
