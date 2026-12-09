import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { products, categoryLabels, categoryOrder } from "@/data/products";
import { destinations, getDestination } from "@/data/destinations";
import type { Category } from "@/data/types";
import {
  filterProducts,
  sortLabels,
  durationLabels,
  type SortKey,
  type DurationFilter,
} from "@/lib/filter-products";
import { useCurrency } from "@/lib/currency-context";
import { cn } from "@/lib/utils";
import { parseTravelSearch, type TravelSearch } from "@/lib/travel-search";
import { Button } from "@/components/ui/button";

export interface ToursSearch extends TravelSearch {
  minRating?: number | undefined;
  q?: string | undefined;
  category?: Category | undefined;
  destination?: string | undefined;
  maxPrice?: number | undefined;
  duration?: DurationFilter | undefined;
  sort?: SortKey | undefined;
}

const PRICE_CEILING = Math.ceil(Math.max(...products.map((p) => p.priceKES)) / 5000) * 5000;

export const Route = createFileRoute("/tours/")({
  validateSearch: (raw: Record<string, unknown>): ToursSearch => {
    const s = raw as { [K in keyof ToursSearch]?: unknown };
    return {
    ...parseTravelSearch(raw),
    minRating: typeof raw["minRating"] === "number" && [4, 4.5].includes(raw["minRating"]) ? raw["minRating"] : undefined,
    q: typeof s.q === "string" && s.q.trim() ? s.q : undefined,
    category: categoryOrder.includes(s.category as Category) ? (s.category as Category) : undefined,
    destination: typeof s.destination === "string" && getDestination(s.destination) ? s.destination : undefined,
    maxPrice: typeof s.maxPrice === "number" && s.maxPrice > 0 ? s.maxPrice : undefined,
    duration: typeof s.duration === "string" && s.duration in durationLabels ? (s.duration as DurationFilter) : undefined,
    sort: typeof s.sort === "string" && s.sort in sortLabels ? (s.sort as SortKey) : undefined,
    };
  },
  staticData: { sitemap: true },
  head: () => {
    const title = "Kenya safaris, day trips, stays & transfers | Lejiona Tours And Travels";
    const description =
      "Browse and compare Kenya safaris, Maasai Mara balloon flights, beach villas, airport transfers and private guides. Filter by destination, price and trip length.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ToursPage,
});

function ToursPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/tours/" });
  const results = useMemo(() => filterProducts(products, search), [search]);
  const [q, setQ] = useState(search.q ?? "");

  const update = (patch: Partial<ToursSearch>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });

  useEffect(() => setQ(search.q ?? ""), [search.q]);
  useEffect(() => {
    const t = setTimeout(() => {
      if ((search.q ?? "") !== q.trim()) update({ q: q.trim() || undefined });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const activeCount = [search.destination, search.maxPrice, search.duration, search.minRating, search.date, search.guests].filter(Boolean).length;
  const dest = search.destination ? getDestination(search.destination) : undefined;
  const heading = search.category ? categoryLabels[search.category] : dest ? `Experiences in ${dest.name}` : "Explore Kenya";

  return (
    <div className="pt-28 md:pt-32">
      <section className="container-page">
        <p className="eyebrow text-primary">
          <Link to="/" className="hover:underline">Home</Link> / Experiences
        </p>
        <h1 className="mt-3 text-4xl font-light md:text-6xl">{heading}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Safaris, coast stays and mountain adventures, with local guides and clear prices.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          <Chip active={!search.category} onClick={() => update({ category: undefined })}>All</Chip>
          {categoryOrder.map((c) => (
            <Chip key={c} active={search.category === c} onClick={() => update({ category: c })}>
              {categoryLabels[c]}
            </Chip>
          ))}
        </div>
      </section>

      <section className="container-page mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-28 rounded-2xl border bg-card p-6">
            <Filters search={search} update={update} />
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search experiences</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or place" className="field pl-10" />
            </label>
            <div className="flex gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" type="button" className="field inline-flex w-auto items-center gap-2 lg:hidden">
                    <SlidersHorizontal className="h-4 w-4" /> Filters{activeCount > 0 && ` (${activeCount})`}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="overflow-y-auto">
                  <SheetTitle className="font-display text-2xl">Filters</SheetTitle>
                  <div className="mt-6"><Filters search={search} update={update} /></div>
                </SheetContent>
              </Sheet>
              <label className="flex-1 sm:flex-none">
                <span className="sr-only">Sort by</span>
                <select
                  value={search.sort ?? "recommended"}
                  onChange={(e) => update({ sort: e.target.value === "recommended" ? undefined : (e.target.value as SortKey) })}
                  className="field cursor-pointer sm:w-56"
                >
                  {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                    <option key={k} value={k}>{sortLabels[k]}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? "experience" : "experiences"} found
          </p>

          {results.length > 0 ? (
            <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 3} travel={{ date: search.date, guests: search.guests }} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed p-12 text-center">
              <p className="font-display text-2xl">Nothing matches those filters</p>
              <p className="mt-2 text-sm text-muted-foreground">Try a wider price range, or ask us — we arrange plenty that isn't listed.</p>
              <div className="mt-6 flex justify-center gap-3">
                <Link to="/tours" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Clear all filters</Link>
                <Link to="/contact" className="rounded-full border px-5 py-2.5 text-sm font-semibold hover:bg-muted">Ask us</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Button
      variant="outline"
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
      )}
    >
      {children}
    </Button>
  );
}

function Filters({ search, update }: { search: ToursSearch; update: (p: Partial<ToursSearch>) => void }) {
  const { format } = useCurrency();
  const [price, setPrice] = useState(search.maxPrice ?? PRICE_CEILING);
  useEffect(() => setPrice(search.maxPrice ?? PRICE_CEILING), [search.maxPrice]);

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="eyebrow mb-3 text-muted-foreground">Destination</legend>
        <select
          value={search.destination ?? ""}
          onChange={(e) => update({ destination: e.target.value || undefined })}
          className="field cursor-pointer"
          aria-label="Destination"
        >
          <option value="">Anywhere in Kenya</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="eyebrow mb-3 text-muted-foreground">Travel details</legend>
        <label className="block text-sm">Travel date
          <input type="date" className="field mt-2" value={search.date ?? ""} onChange={(e) => update({ date: e.target.value || undefined })} />
        </label>
        <label className="block text-sm">Guests
          <input type="number" min={1} max={50} className="field mt-2" value={search.guests ?? ""} placeholder="Any group size" onChange={(e) => update({ guests: Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : undefined })} />
        </label>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3 text-muted-foreground">Guest rating</legend>
        <select aria-label="Minimum rating" className="field" value={search.minRating ?? ""} onChange={(e) => update({ minRating: e.target.value ? Number(e.target.value) : undefined })}>
          <option value="">All ratings</option>
          <option value="4">4 stars &amp; up</option>
          <option value="4.5">4.5 stars &amp; up</option>
        </select>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3 text-muted-foreground">Maximum price</legend>
        <p className="mb-4 text-sm font-semibold">{price >= PRICE_CEILING ? "Any price" : `Up to ${format(price)}`}</p>
        <Slider
          min={5000}
          max={PRICE_CEILING}
          step={5000}
          value={[price]}
          onValueChange={([v]) => setPrice(v ?? PRICE_CEILING)}
          onValueCommit={([v]) => update({ maxPrice: v == null || v >= PRICE_CEILING ? undefined : v })}
          aria-label="Maximum price"
        />
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3 text-muted-foreground">Trip length</legend>
        <div className="space-y-2">
          {(Object.keys(durationLabels) as DurationFilter[]).map((d) => (
            <label key={d} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name="duration"
                checked={(search.duration ?? "any") === d}
                onChange={() => update({ duration: d === "any" ? undefined : d })}
                className="h-4 w-4 accent-primary"
              />
              {durationLabels[d]}
            </label>
          ))}
        </div>
      </fieldset>

      <Link to="/tours" search={{ category: search.category }} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
        <X className="h-4 w-4" /> Reset filters
      </Link>
    </div>
  );
}
