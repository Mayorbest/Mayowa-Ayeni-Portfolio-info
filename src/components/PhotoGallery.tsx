"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import clsx from "clsx";

export type GalleryItem = {
  src: string;
  caption: string;
  category?: string;
  location?: string;
  date?: string;
};

/**
 * Photo grid with optional category filter and a full-screen viewer.
 * Viewer: click a photo, then use arrows / keyboard ← → / Esc.
 */
export default function PhotoGallery({
  items,
  filters,
  aspect = "aspect-[4/3]",
}: {
  items: GalleryItem[];
  filters?: string[];
  aspect?: string;
}) {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);

  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active !== null ? shown[active] : null;

  return (
    <div>
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", ...filters].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={clsx(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                filter === f ? "border-primary bg-primary text-white" : "border-line text-muted hover:border-electric hover:text-electric"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setActive(i)}
            className="group overflow-hidden rounded-2xl border border-line bg-surface text-left transition hover:border-electric/60 hover:glow-electric"
          >
            <div className={clsx("relative overflow-hidden", aspect)}>
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              {item.category && (
                <span className="absolute left-3 top-3 rounded-full bg-page/80 px-3 py-1 font-mono text-xs text-gold backdrop-blur">
                  {item.category}
                </span>
              )}
            </div>
            <div className="p-4">
              <p className="text-sm font-medium">{item.caption}</p>
              {(item.location || item.date) && (
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  <MapPin size={12} />
                  {[item.location, item.date].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Full-screen viewer */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between p-4 text-white">
            <p className="font-mono text-sm text-white/70">
              {(active ?? 0) + 1} / {shown.length}
            </p>
            <button type="button" onClick={close} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
              <X size={22} />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.caption} fill sizes="100vw" className="object-contain" />
            {shown.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25">
                  <ChevronLeft size={24} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25">
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
          <p className="p-5 text-center text-sm text-white/90" onClick={(e) => e.stopPropagation()}>
            {current.caption}
          </p>
        </div>
      )}
    </div>
  );
}
