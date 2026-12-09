import { Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import type { Product } from "@/data/types";
import { categoryLabels } from "@/data/products";
import { Price } from "./Price";
import { RatingBadge } from "./Rating";
import { cn } from "@/lib/utils";
import type { TravelSearch } from "@/lib/travel-search";

export function ProductCard({ product, className, priority = false, travel = {} }: { product: Product; className?: string; priority?: boolean; travel?: TravelSearch }) {
  return (
    <Link
      to="/tours/$slug"
      params={{ slug: product.slug }}
      search={travel}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 card-overlay opacity-60" />
        <span className="glass-media absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium text-on-media">
          {categoryLabels[product.category]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {product.location}
          </span>
          <RatingBadge rating={product.rating} count={product.reviews.length} className="text-xs text-foreground" />
        </div>
        <h3 className="text-xl leading-snug font-medium group-hover:text-primary">{product.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.summary}</p>
        <div className="mt-auto flex items-end justify-between border-t pt-4">
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {product.durationLabel}
          </span>
          <Price amountKES={product.priceKES} unit={product.priceUnit} className="text-right text-base text-foreground" />
        </div>
      </div>
    </Link>
  );
}
