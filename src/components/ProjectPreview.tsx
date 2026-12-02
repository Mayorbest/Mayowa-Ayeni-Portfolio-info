"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ExternalLink, LoaderCircle, Monitor, RotateCw, Smartphone, Tablet } from "lucide-react";
import clsx from "clsx";

/**
 * A live website preview inside a browser-style frame.
 * Visitors can switch between desktop, tablet and phone widths.
 * If there is no live URL, the project's cover picture is shown instead.
 */

const devices = [
  { id: "desktop", label: "Desktop", icon: Monitor, width: "100%" },
  { id: "tablet", label: "Tablet", icon: Tablet, width: "768px" },
  { id: "mobile", label: "Phone", icon: Smartphone, width: "390px" },
] as const;

type DeviceId = (typeof devices)[number]["id"];

export default function ProjectPreview({
  url,
  title,
  fallbackImage,
  compact = false,
}: {
  url?: string;
  title: string;
  fallbackImage: string;
  compact?: boolean;
}) {
  const [device, setDevice] = useState<DeviceId>("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  // If the site hasn't loaded after 12 seconds, offer the "open in new tab" option
  useEffect(() => {
    if (!url || loaded) return;
    const timer = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(timer);
  }, [url, loaded, reloadKey]);

  const reload = () => {
    setLoaded(false);
    setSlow(false);
    setReloadKey((k) => k + 1);
  };

  const displayUrl = url ? url.replace(/^https?:\/\//, "") : "preview not deployed yet";
  const frameWidth = devices.find((d) => d.id === device)?.width ?? "100%";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/20">
      {/* Browser top bar */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-3 py-2.5 sm:px-4">
        <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-line bg-page px-3 py-1.5 font-mono text-xs text-muted">
          {displayUrl}
        </div>
        {url && (
          <div className="flex items-center gap-1">
            {!compact &&
              devices.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDevice(d.id)}
                  aria-label={`${d.label} view`}
                  aria-pressed={device === d.id}
                  className={clsx(
                    "hidden h-8 w-8 place-items-center rounded-md transition md:grid",
                    device === d.id ? "bg-primary text-white" : "text-muted hover:text-electric"
                  )}
                >
                  <d.icon size={15} />
                </button>
              ))}
            <button
              type="button"
              onClick={reload}
              aria-label="Reload preview"
              className="grid h-8 w-8 place-items-center rounded-md text-muted transition hover:text-electric"
            >
              <RotateCw size={15} />
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in new tab"
              className="grid h-8 w-8 place-items-center rounded-md text-muted transition hover:text-electric"
            >
              <ExternalLink size={15} />
            </a>
          </div>
        )}
      </div>

      {/* Screen */}
      <div
        className={clsx(
          "relative flex justify-center bg-page",
          compact ? "h-[320px] sm:h-[420px]" : "h-[460px] sm:h-[560px] lg:h-[640px]"
        )}
      >
        {url ? (
          <>
            <iframe
              key={reloadKey}
              src={url}
              title={`${title} live preview`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              className="h-full border-0 bg-white transition-[width] duration-500"
              style={{ width: frameWidth, maxWidth: "100%" }}
            />
            {!loaded && (
              <div className="absolute inset-0 grid place-items-center bg-page/90">
                <div className="flex flex-col items-center gap-3 px-6 text-center">
                  <LoaderCircle className="animate-spin text-electric" size={30} />
                  <p className="text-sm text-muted">Loading live preview…</p>
                  {slow && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                    >
                      Taking long? Open in a new tab <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="relative h-full w-full">
            <Image src={fallbackImage} alt={`${title} screenshot`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
