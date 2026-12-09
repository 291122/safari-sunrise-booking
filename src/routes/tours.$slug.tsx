import { ClientOnly, createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, MapPin, Users, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { parseISO } from "date-fns";
import { parseTravelSearch, type TravelSearch } from "@/lib/travel-search";
import { Calendar } from "@/components/ui/calendar";
import { Gallery } from "@/components/tour/Gallery";
import { BookingPanel, type BookingState } from "@/components/tour/BookingPanel";
import { KenyaMap } from "@/components/site/KenyaMap";
import { ProductCard } from "@/components/site/ProductCard";
import { RatingBadge, Stars } from "@/components/site/Rating";
import { Reveal } from "@/components/site/Reveal";
import { useCurrency } from "@/lib/currency-context";
import { departureLabel, isDepartureDay, unitLabel } from "@/lib/pricing";
import { getProduct, products, categoryLabels } from "@/data/products";
import { getDestination } from "@/data/destinations";
import type { Product } from "@/data/types";
import { site } from "@/config/site";

export const Route = createFileRoute("/tours/$slug")({
  validateSearch: parseTravelSearch,
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  staticData: { sitemap: true },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) {
      return { meta: [{ title: `Experience not found | ${site.name}` }, { name: "robots", content: "noindex" }] };
    }
    const title = `${p.title} | ${site.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Product", "TouristTrip"],
            name: p.title,
            description: p.summary,
            touristType: categoryLabels[p.category],
            itinerary: {
              "@type": "ItemList",
              itemListElement: p.itinerary.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.label}: ${s.title}` })),
            },
            offers: {
              "@type": "Offer",
              price: p.priceKES,
              priceCurrency: "KES",
              availability: "https://schema.org/InStock",
              seller: { "@type": "TravelAgency", name: site.name },
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: p.rating,
              reviewCount: p.reviews.length,
              bestRating: 5,
            },
            review: p.reviews.map((r) => ({
              "@type": "Review",
              author: { "@type": "Person", name: r.name },
              datePublished: r.date,
              reviewBody: r.text,
              reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-page pt-40 pb-20 text-center">
      <h1 className="text-4xl font-light">We couldn't find that experience</h1>
      <p className="mt-3 text-muted-foreground">It may have been renamed or retired.</p>
      <Link to="/tours" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
        Browse all experiences
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-page pt-40 pb-20 text-center">
      <h1 className="text-3xl font-light">This page didn't load</h1>
      <Link to="/tours" className="mt-6 inline-flex rounded-full border px-5 py-2.5 text-sm font-semibold">Back to experiences</Link>
    </div>
  ),
  component: TourPage,
});

function TourPage() {
  const { product } = Route.useLoaderData();
  const travel = Route.useSearch();
  return <TourDetail key={`${product.slug}-${travel.date ?? ""}-${travel.guests ?? ""}`} product={product} travel={travel} />;
}

function TourDetail({ product, travel }: { product: Product; travel: TravelSearch }) {
  const requestedDate = travel.date ? parseISO(travel.date) : undefined;
  const [booking, setBooking] = useState<BookingState>({
    date: requestedDate && isDepartureDay(requestedDate, new Date(), product.departureWeekdays) ? requestedDate : undefined,
    guests: Math.min(travel.guests ?? 2, product.maxGuests),
    units: product.priceUnit === "night" ? 2 : 1,
  });
  const { format } = useCurrency();
  const destination = getDestination(product.destinationId);
  const related = products.filter((p) => p.slug !== product.slug && (p.destinationId === product.destinationId || p.category === product.category)).slice(0, 3);

  const facts = [
    { icon: Clock, label: product.durationLabel },
    { icon: Users, label: `Up to ${product.maxGuests} guests` },
    { icon: MapPin, label: product.location },
  ];

  return (
    <div className="pt-24 pb-24 md:pt-28">
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link to="/tours" search={{ category: product.category }} className="hover:text-primary">{categoryLabels[product.category]}</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">{product.title}</li>
          </ol>
        </nav>

        <Gallery product={product} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0">
            <header>
              <p className="eyebrow text-primary">{categoryLabels[product.category]}</p>
              <h1 className="mt-3 text-4xl leading-tight font-light text-balance md:text-5xl">{product.title}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <RatingBadge rating={product.rating} count={product.reviews.length} className="text-foreground" />
                {facts.map((f) => (
                  <span key={f.label} className="inline-flex items-center gap-1.5"><f.icon className="h-4 w-4" aria-hidden />{f.label}</span>
                ))}
              </div>
            </header>

            <Section id="overview" title="Overview">
              {product.description.map((para) => (
                <p key={para.slice(0, 20)} className="mb-4 text-lg leading-relaxed text-muted-foreground">{para}</p>
              ))}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-xl bg-secondary/60 p-4 text-sm font-medium">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />{h}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="itinerary" title="Itinerary">
              <ol className="relative space-y-8 border-l-2 border-dashed border-primary/30 pl-8">
                {product.itinerary.map((step) => (
                  <li key={step.label + step.title} className="relative">
                    <span className="absolute top-1 -left-[41px] h-4 w-4 rounded-full border-4 border-background bg-primary" aria-hidden />
                    <p className="eyebrow text-primary">{step.label}</p>
                    <h3 className="mt-1 text-xl font-medium">{step.title}</h3>
                    <p className="mt-2 text-muted-foreground">{step.description}</p>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="inclusions" title="What's included">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border bg-card p-6">
                  <h3 className="mb-4 text-lg font-medium">Included</h3>
                  <ul className="space-y-3 text-sm">
                    {product.inclusions.map((i) => (
                      <li key={i} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-forest" aria-hidden />{i}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border bg-card p-6">
                  <h3 className="mb-4 text-lg font-medium">Not included</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {product.exclusions.map((i) => (
                      <li key={i} className="flex gap-3"><X className="h-4 w-4 shrink-0 text-destructive" aria-hidden />{i}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section id="availability" title="Availability">
              <p className="mb-4 text-muted-foreground">{departureLabel(product.departureWeekdays)}. Pick a date to add it to your request.</p>
              <div className="max-w-full overflow-x-auto rounded-2xl border bg-card p-2">
                <ClientOnly fallback={<div className="h-[330px] w-[290px] animate-pulse rounded-xl bg-muted md:w-[560px]" />}>
                  <AvailabilityCalendar product={product} selected={booking.date} onSelect={(date) => setBooking({ ...booking, date })} />
                </ClientOnly>
              </div>
            </Section>

            <Section id="location" title="Where it is">
              <div className="grid items-center gap-6 rounded-2xl border bg-card p-6 sm:grid-cols-[220px_1fr]">
                <KenyaMap
                  pins={[{ id: product.slug, name: destination?.name ?? product.location, lat: product.lat, lng: product.lng, region: destination?.region ?? "savannah" }]}
                  activeId={product.slug}
                  label={`Map showing ${product.location} in Kenya`}
                  className="mx-auto max-w-[220px]"
                />
                <div>
                  <h3 className="text-2xl font-medium">{product.location}</h3>
                  {destination && <p className="mt-2 text-muted-foreground">{destination.blurb}</p>}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${product.lat},${product.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    Open in Google Maps <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Section>

            <Section id="reviews" title="Guest reviews">
              <div className="mb-6 flex items-center gap-4">
                <span className="font-display text-5xl font-light">{product.rating.toFixed(1)}</span>
                <div>
                  <Stars value={product.rating} />
                  <p className="text-sm text-muted-foreground">{product.reviews.length} sample {product.reviews.length === 1 ? "review" : "reviews"}</p>
                </div>
              </div>
              <ul className="space-y-4">
                {product.reviews.map((r) => (
                  <li key={r.name + r.date} className="rounded-2xl border bg-card p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-accent-foreground" aria-hidden>{r.name[0]}</span>
                        <div>
                          <p className="font-semibold">{r.name}</p>
                          <p className="text-xs text-muted-foreground">{r.country} · {new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
                        </div>
                      </div>
                      <Stars value={r.rating} />
                    </div>
                    <p className="mt-4 leading-relaxed">{r.text}</p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <aside id="book" aria-label="Book this experience" className="scroll-mt-24">
            <div className="lg:sticky lg:top-28">
              <BookingPanel product={product} state={booking} onChange={setBooking} />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="mb-8 text-3xl font-light md:text-4xl">You might also like</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}><ProductCard product={p} className="h-full" /></Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-muted-foreground">From</p>
            <p className="font-semibold">{format(product.priceKES)} <span className="text-xs font-normal text-muted-foreground">{unitLabel[product.priceUnit]}</span></p>
          </div>
          <a href="#book" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">Book now</a>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t pt-10 mt-10" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="mb-6 text-3xl font-light">{title}</h2>
      {children}
    </section>
  );
}

function AvailabilityCalendar({ product, selected, onSelect }: { product: Product; selected?: Date | undefined; onSelect: (d?: Date) => void }) {
  const today = new Date();
  return (
    <Calendar
      mode="single"
      numberOfMonths={1}
      selected={selected}
      onSelect={(d) => onSelect(d ?? undefined)}
      disabled={(d) => !isDepartureDay(d, today, product.departureWeekdays)}
      startMonth={today}
      className="rounded-xl bg-card"
    />
  );
}
