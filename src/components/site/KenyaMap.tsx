import { KENYA_PATH, projectToMap } from "@/data/kenya-map";
import type { Region } from "@/data/types";
import { cn } from "@/lib/utils";

export interface MapPin {
  id: string;
  name: string;
  lat: number;
  lng: number;
  region: Region;
}

const regionFill: Record<Region, string> = {
  savannah: "fill-gold",
  coast: "fill-ocean",
  mountains: "fill-forest",
  city: "fill-primary",
};

export const regionText: Record<Region, string> = {
  savannah: "text-gold",
  coast: "text-ocean",
  mountains: "text-forest",
  city: "text-primary",
};

export function KenyaMap({
  pins,
  activeId,
  onSelect,
  className,
  label = "Map of Kenya",
}: {
  pins: MapPin[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  label?: string;
}) {
  return (
    <svg viewBox="-10 -30 420 520" className={cn("h-auto w-full", className)} role="group" aria-label={label}>
      <defs>
        <pattern id="map-dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" className="fill-foreground/15" />
        </pattern>
      </defs>
      <path d={KENYA_PATH} className="fill-secondary stroke-border" strokeWidth={2} strokeLinejoin="round" />
      <path d={KENYA_PATH} fill="url(#map-dots)" />
      {/* Indian Ocean hint */}
      <text x="360" y="420" className="fill-ocean/70 font-display text-[13px] italic" textAnchor="middle">
        Indian Ocean
      </text>
      {pins.map((pin) => {
        const { x, y } = projectToMap(pin.lat, pin.lng);
        const active = pin.id === activeId;
        const interactive = !!onSelect;
        const body = (
          <>
            <circle cx={x} cy={y} r={12} className={cn(regionFill[pin.region], "animate-pin-pulse opacity-60")} style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }} />
            <circle
              cx={x}
              cy={y}
              r={active ? 9 : 7}
              className={cn(regionFill[pin.region], "stroke-background transition-all")}
              strokeWidth={3}
            />
            <text
              x={x}
              y={y - 16}
              textAnchor="middle"
              className={cn("pointer-events-none fill-foreground text-[13px] font-semibold", !active && interactive && "opacity-75")}
              style={{ paintOrder: "stroke", stroke: "var(--background)", strokeWidth: 4 }}
            >
              {pin.name}
            </text>
          </>
        );
        if (!interactive) return <g key={pin.id}>{body}</g>;
        return (
          <g
            key={pin.id}
            role="button"
            tabIndex={0}
            aria-label={`Show ${pin.name}`}
            aria-pressed={active}
            onClick={() => onSelect(pin.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(pin.id);
              }
            }}
            className="cursor-pointer outline-none focus-visible:[&>circle:nth-child(2)]:stroke-ring"
          >
            <circle cx={x} cy={y} r={22} fill="transparent" />
            {body}
          </g>
        );
      })}
    </svg>
  );
}
