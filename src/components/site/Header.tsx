import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { cn } from "@/lib/utils";
import type { Category } from "@/data/types";

const nav: { label: string; category?: Category }[] = [
  { label: "Safaris", category: "safari" },
  { label: "Day trips", category: "day-trip" },
  { label: "Stays", category: "accommodation" },
  { label: "Transfers", category: "transfer" },
  { label: "Guides", category: "guide" },
];

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overMedia = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const transparent = overMedia && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        transparent
          ? "bg-transparent text-on-media"
          : "border-b bg-background/85 text-foreground shadow-soft backdrop-blur-xl",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link
            to="/tours"
            className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-foreground/10"
            activeOptions={{ exact: true, includeSearch: false }}
          >
            Explore all
          </Link>
          {nav.map((item) => (
            <Link
              key={item.label}
              to="/tours"
              search={{ category: item.category }}
              className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-foreground/10"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-foreground/10">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <CurrencySwitcher className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-foreground/10 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6">
              <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col gap-1 text-lg">
                <Link to="/" className="rounded-lg px-3 py-2.5 hover:bg-muted">Home</Link>
                <Link to="/tours" className="rounded-lg px-3 py-2.5 hover:bg-muted">Explore all</Link>
                {nav.map((item) => (
                  <Link key={item.label} to="/tours" search={{ category: item.category }} className="rounded-lg px-3 py-2.5 hover:bg-muted">
                    {item.label}
                  </Link>
                ))}
                <Link to="/contact" className="rounded-lg px-3 py-2.5 hover:bg-muted">Contact</Link>
              </nav>
              <div className="mt-auto flex flex-col gap-2">
                <span className="text-sm text-muted-foreground">Show prices in</span>
                <CurrencySwitcher className="self-start text-foreground" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
