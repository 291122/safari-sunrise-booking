import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { WhatsAppIcon } from "@/components/site/WhatsAppButton";
import { products, getProduct } from "@/data/products";
import { site, whatsappLink } from "@/config/site";

const title = `Contact & plan your trip | ${site.name}`;
const description = `Talk to a Lejiona trip planner in Nairobi by WhatsApp, phone or email. Tell us your dates and budget and we'll design your Kenya itinerary.`;

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { trip?: string | undefined } => {
    const trip = s["trip"];
    return { trip: typeof trip === "string" && getProduct(trip) ? trip : undefined };
  },
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(30).optional(),
  trip: z.string().optional(),
  dates: z.string().trim().max(100).optional(),
  guests: z.coerce.number().int().min(1).max(50),
  message: z.string().trim().min(10, "Tell us a little about your trip (10+ characters)").max(2000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function ContactPage() {
  const { trip } = Route.useSearch();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  function handle(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[issue.path[0] as keyof Errors] ??= issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const v = parsed.data;
    const tripTitle = v.trip ? getProduct(v.trip)?.title : undefined;
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.phone ? `Phone: ${v.phone}` : null,
      tripTitle ? `Interested in: ${tripTitle}` : null,
      v.dates ? `Dates: ${v.dates}` : null,
      `Guests: ${v.guests}`,
      "",
      v.message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    const url =
      via === "whatsapp"
        ? whatsappLink(`Hello Lejiona!\n${body}`)
        : `mailto:${site.email}?subject=${encodeURIComponent(`Trip enquiry from ${v.name}`)}&body=${encodeURIComponent(body)}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self", "noopener");
    setSent(via);
  }

  const contacts = [
    { icon: Phone, label: "Call us", value: site.phoneDisplay, href: `tel:+${site.whatsappNumber}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Office", value: site.address },
    { icon: Clock, label: "Hours", value: site.hours },
  ];

  return (
    <div className="pt-28 md:pt-36">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow text-primary">Talk to a planner</p>
          <h1 className="mt-3 text-4xl font-light md:text-6xl">Let's plan your Kenya</h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Real people in Nairobi, not a call centre. Message us and we'll reply with ideas, prices and availability.
          </p>
          <a
            href={whatsappLink("Hello Lejiona! I'd like help planning a trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground shadow-lift hover:opacity-90"
          >
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {contacts.map((c) => (
              <li key={c.label} className="rounded-2xl border bg-card p-5">
                <c.icon className="h-5 w-5 text-primary" aria-hidden />
                <p className="mt-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="mt-1 block font-medium hover:text-primary">{c.value}</a>
                ) : (
                  <p className="mt-1 font-medium">{c.value}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-10">
          {sent ? (
            <div className="py-12 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-forest" aria-hidden />
              <h2 className="mt-4 text-3xl font-light">Almost there</h2>
              <p className="mt-3 text-muted-foreground">
                {sent === "whatsapp"
                  ? "WhatsApp has opened with your message ready — just press send."
                  : "Your email app has opened with your message ready — just press send."}
              </p>
              <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm font-semibold text-primary hover:underline">
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handle} noValidate className="grid gap-5 sm:grid-cols-2">
              <h2 className="text-2xl font-light sm:col-span-2">Send an enquiry</h2>
              <Field label="Your name" name="name" error={errors.name} autoComplete="name" required />
              <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" required />
              <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
              <Field label="Travel dates" name="dates" placeholder="e.g. 10–17 Aug, flexible" error={errors.dates} />
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Experience</span>
                <select name="trip" defaultValue={trip ?? ""} className="field cursor-pointer">
                  <option value="">Not sure yet</option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.title}</option>
                  ))}
                </select>
              </label>
              <Field label="Guests" name="guests" type="number" defaultValue="2" min={1} max={50} error={errors.guests} />
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">Message <span className="text-destructive">*</span></span>
                <textarea
                  name="message"
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Budget, interests, anyone celebrating…"
                  className="field h-auto py-3"
                />
                {errors.message && <span id="message-error" className="mt-1 block text-xs text-destructive">{errors.message}</span>}
              </label>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <button type="submit" value="whatsapp" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-glow">
                  <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
                </button>
                <button type="submit" value="email" className="inline-flex h-12 flex-1 items-center justify-center rounded-full border text-sm font-semibold hover:bg-muted">
                  Send via email
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  required,
  ...rest
}: { label: string; name: string; error?: string | undefined; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label} {required && <span className="text-destructive">*</span>}
      </span>
      <input
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="field"
        {...rest}
      />
      {error && <span id={`${name}-error`} className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
