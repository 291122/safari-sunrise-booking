import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-2.5 focus-visible:outline-none", className)} aria-label="Lejiona Tours And Travels — home">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <circle cx="20" cy="20" r="19" className="fill-primary" />
        <circle cx="20" cy="17" r="6" className="fill-gold" />
        <path d="M3 27 L12 19 L17 23 L25 13 L37 27 Z" className="fill-forest" />
        <path d="M2 28 Q11 25 20 28 T38 28 L38 31 Q29 34 20 31 T2 31 Z" className="fill-ocean" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-semibold tracking-tight">Lejiona</span>
        <span className="block text-[0.62rem] font-semibold tracking-[0.2em] uppercase opacity-75">Tours &amp; Travels</span>
      </span>
    </Link>
  );
}
