import { ChevronLeft, ChevronRight, Expand, Play } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { HeroMedia } from "@/components/site/HeroMedia";
import type { Product } from "@/data/types";

export function Gallery({ product }: { product: Product }) {
  const images = product.gallery;
  const first = images[0]!;
  const [index, setIndex] = useState<number | null>(null);
  const [showVideo, setShowVideo] = useState(!!product.video);
  const go = (d: number) => setIndex((i) => (i == null ? 0 : (i + d + images.length) % images.length));

  return (
    <>
      <div className="grid gap-3 md:grid-cols-[2fr_1fr] md:grid-rows-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:row-span-2 md:aspect-auto md:min-h-[460px]">
          {showVideo && product.video ? (
            <HeroMedia poster={first.src} video={product.video} alt={first.alt} />
          ) : (
            <button type="button" onClick={() => setIndex(0)} className="group absolute inset-0" aria-label={`Open photo: ${first.alt}`}>
              <img src={first.src} alt={first.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </button>
          )}
          <div className="absolute bottom-4 left-4 flex gap-2">
            {product.video && (
              <button type="button" onClick={() => setShowVideo((v) => !v)} className="glass-media inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-on-media">
                <Play className="h-3.5 w-3.5" /> {showVideo ? "Show photo" : "Play video"}
              </button>
            )}
            <button type="button" onClick={() => setIndex(0)} className="glass-media inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-on-media">
              <Expand className="h-3.5 w-3.5" /> {images.length} photos
            </button>
          </div>
        </div>
        {images.slice(1, 3).map((img, i) => (
          <button key={img.alt} type="button" onClick={() => setIndex(i + 1)} className="group relative hidden overflow-hidden rounded-3xl md:block" aria-label={`Open photo: ${img.alt}`}>
            <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            {i === 1 && images.length > 3 && (
              <span className="absolute inset-0 flex items-center justify-center bg-foreground/40 font-display text-2xl text-on-media">+{images.length - 3}</span>
            )}
          </button>
        ))}
      </div>

      <Dialog open={index != null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{product.title} photos</DialogTitle>
          {index != null && (
            <figure className="relative">
              <img src={images[index]!.src} alt={images[index]!.alt} className="max-h-[80vh] w-full rounded-2xl object-contain" />
              <figcaption className="mt-3 text-center text-sm text-on-media">
                {images[index]!.alt} · {index + 1} / {images.length}
              </figcaption>
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="glass-media absolute top-1/2 left-3 -translate-y-1/2 rounded-full p-2 text-on-media">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next photo" className="glass-media absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-2 text-on-media">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
