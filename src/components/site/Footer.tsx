import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { destinations } from "@/data/destinations";
import { categoryLabels, categoryOrder } from "@/data/products";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t bg-card">
      <div className="bg-horizon h-1 w-full" aria-hidden />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{site.tagline}</p>
          <p className="text-xs text-muted-foreground">{site.hours}</p>
        </div>
        <div>
          <h3 className="eyebrow mb-4 text-muted-foreground">Experiences</h3>
          <ul className="space-y-2 text-sm">
            {categoryOrder.map((c) => (
              <li key={c}>
                <Link to="/tours" search={{ category: c }} className="hover:text-primary">
                  {categoryLabels[c]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-4 text-muted-foreground">Destinations</h3>
          <ul className="space-y-2 text-sm">
            {destinations.map((d) => (
              <li key={d.id}>
                <Link to="/tours" search={{ destination: d.id }} className="hover:text-primary">
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-4 text-muted-foreground">Talk to us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 text-primary" aria-hidden /><a href={`tel:+${site.whatsappNumber}`} className="hover:text-primary">{site.phoneDisplay}</a></li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 text-primary" aria-hidden /><a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" aria-hidden />{site.address}</li>
            <li>
              <a href={whatsappLink("Hello Lejiona!")} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                Message us on WhatsApp →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Prices shown in USD and EUR are estimates based on fixed exchange rates. Bookings are charged in KES.</p>
        </div>
      </div>
    </footer>
  );
}
