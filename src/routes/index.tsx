import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BedDouble, Car, Compass, Mountain, Quote, Sun, UserRound, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/site/HeroMedia";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { KenyaMap, regionText } from "@/components/site/KenyaMap";
import { Stars } from "@/components/site/Rating";
import { WhatsAppIcon } from "@/components/site/WhatsAppButton";
import { media } from "@/data/media";
import { products, categoryLabels, categoryOrder } from "@/data/products";
import { destinations } from "@/data/destinations";
import type { Category } from "@/data/types";
import { site, whatsappLink } from "@/config/site";

const title = "Lejiona Tours And Travels — Kenya safaris, beaches & mountain treks";
const description =
  "Book Maasai Mara safaris, Diani beach stays, Mount Kenya treks, airport transfers and private guides with a Nairobi-based local team. Prices in KES, USD or EUR.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: site.name,
          description: site.description,
          telephone: site.phoneDisplay,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressCountry: "KE",
          },
          areaServed: "Kenya",
          priceRange: "KES 3,500 – KES 215,000",
        }),
      },
    ],
  }),
  component: HomePage,
});

const categoryIcons: Record<Category, typeof Compass> = {
  safari: Compass,
  "day-trip": Sun,
  accommodation: BedDouble,
  transfer: Car,
  guide: UserRound,
};

const avgRating = products.reduce((s, p) => s + p.rating, 0) / products.length;

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Featured />
      <Landscapes />
      <MapSection />
      <Categories />
      <Testimonials />
      <PlanCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[115svh] overflow-hidden bg-black">
      <HeroMedia
        poster={media.heroPoster}
        video={media.heroVideo}
        alt="Hot air balloons over the Kenyan savannah with antelope grazing below"
        className="-z-20"
      />
    </section>
  );
}

function AnimatedStatNumber({
  to,
  decimals = 0,
  suffix = "",
  trigger,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  trigger: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (trigger === 0) return;
    let frameId = 0;
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(to * eased);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    setValue(0);
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [to, trigger]);

  return (
    <span className="tabular-nums">
      {value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPlayCount((c) => c + 1);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: site.stats.travellersHosted, suffix: "+", label: "Travellers hosted" },
    { value: products.length, label: "Hand-picked experiences" },
    { value: destinations.length, label: "Destinations across Kenya" },
    { value: avgRating, decimals: 1, suffix: "/5", label: "Average guest rating" },
  ];

  return (
    <section ref={sectionRef} aria-label="Lejiona in numbers" className="border-b bg-white text-slate-950">
      <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center md:text-left">
            <p className="font-display text-4xl font-light text-primary md:text-5xl">
              <AnimatedStatNumber
                to={s.value}
                decimals={s.decimals}
                suffix={s.suffix}
                trigger={playCount}
              />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="bg-sky-50 py-24 text-slate-950">
      <div className="container-page">
        <SectionHeading
          eyebrow="Guest favourites"
          title={<>Trips our guests <em className="text-primary">can't stop</em> talking about</>}
          action={
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:underline md:self-auto"
            >
              See all {products.length} experiences <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landscapes() {
  const items = [
    {
      title: "Savannah",
      icon: Compass,
      text: "Big cats, elephants and the Great Migration.",
      image: media.heroSavannah,
      destination: "maasai-mara",
      tone: "text-gold",
    },
    {
      title: "Coast",
      icon: Waves,
      text: "Coral reefs, Swahili towns and dhow sunsets.",
      image: media.coastDiani,
      destination: "diani",
      tone: "text-ocean",
    },
    {
      title: "Mountains",
      icon: Mountain,
      text: "Glaciers and giant groundsels on Mount Kenya.",
      image: media.mountainKenya,
      destination: "mount-kenya",
      tone: "text-forest",
    },
  ];

  return (
    <section className="bg-white py-24 text-slate-950">
      <div className="container-page">
        <SectionHeading
          eyebrow="Three Kenyas in one trip"
          title="From the plains to the reef to the peaks"
          align="center"
          intro="Most guests combine two or three. We handle the flights, drives and timing in between."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
              <Link
                to="/tours"
                search={{ destination: it.destination }}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl text-on-media shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={it.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="card-overlay absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <it.icon className="h-6 w-6 text-gold" aria-hidden />
                  <h3 className="mt-3 text-4xl font-light">{it.title}</h3>
                  <p className="mt-2 text-sm text-on-media-muted">{it.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  const [activeId, setActiveId] = useState(destinations[0]?.id ?? "");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || destinations.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const idx = destinations.findIndex((d) => d.id === current);
        const nextIdx = idx >= 0 ? (idx + 1) % destinations.length : 0;
        return destinations[nextIdx].id;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = destinations.find((d) => d.id === activeId) ?? destinations[0];

  if (!active) return null;

  const count = products.filter((p) => p.destinationId === active.id).length;

  return (
    <section
      className="bg-sky-50 py-24 text-slate-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Where we go"
          title="Seven destinations. Endless possibilities."
          intro="Seven regions, from the Mara in the west to the Lamu archipelago in the far north-east."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="mx-auto w-full max-w-md [&_text]:!fill-slate-950 [&_text]:!stroke-white [&_text]:![stroke-width:3.5px] [&_text]:![paint-order:stroke] [&_text]:!opacity-100 [&_tspan]:!fill-slate-950">
            <KenyaMap
              pins={destinations}
              activeId={activeId}
              onSelect={setActiveId}
              label="Interactive map of Lejiona destinations in Kenya"
            />
          </Reveal>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border bg-card text-white shadow-soft"
            aria-live="polite"
          >
            <img
              src={active.image}
              alt={`${active.name} landscape`}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />

            <div className="p-7 text-white">
              <p className={`eyebrow ${regionText[active.region]}`}>{active.region}</p>
              <h3 className="mt-2 text-3xl font-medium text-white">{active.name}</h3>
              <p className="mt-3 text-white/80">{active.blurb}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {destinations.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveId(d.id)}
                    aria-pressed={d.id === activeId}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      d.id === activeId
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-white/25 text-white hover:bg-white/10"
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>

              <Link
                to="/tours"
                search={{ destination: active.id }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
              >
                {count > 0
                  ? `See ${count} experience${count > 1 ? "s" : ""}`
                  : "Ask us about it"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="bg-white pb-24 pt-12 text-slate-950">
      <div className="container-page">
        <SectionHeading
          eyebrow="Everything in one place"
          title="Build your whole trip with us"
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {categoryOrder.map((c, i) => {
            const Icon = categoryIcons[c];
            const n = products.filter((p) => p.category === c).length;

            return (
              <Reveal key={c} delay={i * 0.06}>
                <Link
                  to="/tours"
                  search={{ category: c }}
                  className="group flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 text-white transition-all hover:-translate-y-1 hover:border-primary hover:shadow-soft"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-display text-lg leading-tight text-white">{categoryLabels[c]}</span>
                  <span className="mt-auto text-xs text-white/75">
                    {n} option{n === 1 ? "" : "s"}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [carouselRef, carousel] = useEmblaCarousel({ loop: true, align: "start" });

  const reviews = products
    .flatMap((p) => p.reviews.map((r) => ({ ...r, product: p })))
    .filter((r) => r.rating === 5)
    .slice(0, 6);

  return (
    <section className="bg-sky-300 py-24 text-slate-950">
      <div className="container-page">
        <p className="eyebrow text-slate-950">In their words</p>

        <div className="mt-3 flex items-end justify-between gap-4">
          <h2 className="max-w-2xl text-3xl font-light md:text-5xl">
            Stories from the road
          </h2>

          <div className="flex shrink-0 gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous testimonials"
              title="Previous testimonials"
              onClick={() => carousel?.scrollPrev()}
              className="rounded-full border-slate-950/40 bg-transparent text-slate-950 hover:bg-slate-950/10 hover:text-slate-950"
            >
              <ArrowLeft />
            </Button>

            <Button
              variant="outline"
              size="icon"
              aria-label="Next testimonials"
              title="Next testimonials"
              onClick={() => carousel?.scrollNext()}
              className="rounded-full border-slate-950/40 bg-transparent text-slate-950 hover:bg-slate-950/10 hover:text-slate-950"
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="mt-12 overflow-hidden"
          aria-label="Traveller testimonials"
          aria-roledescription="carousel"
        >
          <div className="-ml-6 flex">
            {reviews.map((r, i) => (
              <div
                key={r.name + r.date}
                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                role="group"
                aria-label={`${i + 1} of ${reviews.length}`}
              >
                <figure className="flex h-full flex-col rounded-2xl border border-slate-950/15 bg-white/75 p-7 text-slate-950">
                  <Quote className="h-6 w-6 text-gold" aria-hidden />

                  <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed font-light">
                    “{r.text}”
                  </blockquote>

                  <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-slate-950/15 pt-4 text-sm">
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="opacity-75">{r.country}</span>
                    </span>

                    <span className="text-right">
                      <Stars value={r.rating} />
                      <Link
                        to="/tours/$slug"
                        params={{ slug: r.product.slug }}
                        className="mt-1 block text-xs opacity-75 hover:underline"
                      >
                        {r.product.title}
                      </Link>
                    </span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCta() {
  return (
    <section className="bg-sky-50 px-4 py-24 text-slate-950">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-3xl px-6 py-20 text-center text-on-media md:px-16">
          <HeroMedia
            poster={media.coastDiani}
            video={media.coastVideo}
            alt=""
            className="-z-20"
          />

          <div className="absolute inset-0 -z-10 bg-ocean/60" aria-hidden />

          <p className="eyebrow text-gold">Tailor-made</p>

          <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-light md:text-6xl">
            Not sure where to start?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-on-media-muted">
            Tell us your dates and budget. A Lejiona planner will reply with a day-by-day plan, usually within a few hours.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink("Hi Lejiona, I'd like help planning a custom trip.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground shadow-lift hover:opacity-90"
            >
              <WhatsAppIcon className="h-5 w-5" /> Plan on WhatsApp
            </a>

            <Link
              to="/contact"
              className="glass-media inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold hover:bg-on-media/20"
            >
              Send an enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
