import { useEffect, useRef, useState } from "react";
import { useLiteMode } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Full-bleed looping background video with a still poster.
 * Falls back to a slow Ken Burns still for reduced motion or slow / data-saver connections.
 */
export function HeroMedia({
  poster,
  video,
  alt,
  className,
}: {
  poster: string;
  video?: { mp4: string; webm?: string };
  alt: string;
  className?: string;
}) {
  const lite = useLiteMode();
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => setReady(false));
  }, [lite]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <img
        src={poster}
        alt={alt}
        fetchPriority="high"
        className={cn("h-full w-full object-cover", (lite || !video) && "ken-burns")}
      />
      {video && !lite && (
        <video
          ref={ref}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          onPlaying={() => setReady(true)}
          aria-hidden
        >
          {video.webm && <source src={video.webm} type="video/webm" />}
          <source src={video.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
