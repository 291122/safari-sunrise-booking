# Lejiona Tours And Travels

Kenya tourism discovery website: safaris, day trips, accommodation, transfers and private guides.

## Current release: public site

- Homepage with looping videos, poster fallbacks, destination map, counters and testimonial carousel.
- Twelve sample products with destination, date, guest count, price, duration and rating filters and sorting.
- Galleries, itineraries, reviews, departure calendars and booking-request estimates.
- KES / USD / EUR display, light/dark themes, and WhatsApp/email enquiries.
- Unique page metadata, structured tour data and `/sitemap.xml`.

This is **not yet a paid booking platform**. Requests open WhatsApp or an email app; visitors must send the message themselves. No booking is stored and calendars are not live inventory. Accounts, checkout, payments, automatic emails, PDF vouchers and admin are later stages.

## Run locally

Install Node.js 22+ and Bun, then run from the repository root:

```sh
bun install
bun run dev
```

Open the local address printed by Vite. The Lovable preview runs automatically; do not start another server there.

```sh
bun run test --maxWorkers=2
bun run build
bun run preview
```

`preview` checks production output locally; it does not deploy. No secrets or environment variables are required for the public site. See `.env.example`.

## Structure

```text
src/
  assets/             Photos and video asset pointers
  components/site/   Navigation, search, map and product cards
  components/tour/   Gallery and booking-request panel
  components/ui/     Reusable accessible controls
  config/site.ts     Business contacts and brand copy
  data/              Twelve sample products and seven destinations
  lib/               Pricing, filters, search validation and theme
  routes/            Home, tours, details, contact and sitemap
  test/              Routing, currency, pricing and search tests
  styles.css         Design tokens and reduced-motion rules
roadmap.md            Delivery stages
ASSUMPTIONS.md        Sample data and release limitations
```

The supported platform stack is TanStack Start, React 19, TypeScript, Tailwind CSS v4 and Framer Motion; this project does not use Next.js or Prisma.

## Publish

Use **Publish** in Lovable. The intended public origin is `https://safari-sunrise-booking.lovable.app`; update the sitemap origin if the domain changes. Verify direct tour URLs, media and the sitemap on the published address.

Before launch, replace the placeholder contact details in `src/config/site.ts`, approve catalog prices and replace sample reviews/statistics. See `ASSUMPTIONS.md`. Do not advertise live payments or confirmed availability in this release.

## Later stages

Lovable Cloud will provide persistent products, accounts and bookings. M-Pesa needs business Daraja credentials; card payments remain undecided (Stripe or Pesapal). Email delivery, PDF vouchers and admin follow booking storage and payment integration.
