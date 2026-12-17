
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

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
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !video) return;

    el.muted = true;
    el.defaultMuted = true;

    const playVideo = async () => {
      try {
        await el.play();
      } catch (error) {
        console.warn("Hero video autoplay failed:", error);
      }
    };

    playVideo();

    return () => {
      el.pause();
    };
  }, [video]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <img
        src={poster}
        alt={alt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {video && (
        <video
          ref={ref}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0"
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
          onError={(e) =>
            console.error("Hero video loading error:", e.currentTarget.error)
          }
          aria-hidden="true"
        >
          {video.webm && <source src={video.webm} type="video/webm" />}
          <source src={video.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
