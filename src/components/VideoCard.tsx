"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { FieldVideo } from "@/data/media";

/**
 * YouTube videos only load the real player when the visitor presses play,
 * so the page stays fast. Local .mp4 files only download on play too.
 */
export default function VideoCard({ video }: { video: FieldVideo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-video bg-black">
        {video.youtubeId ? (
          playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${video.title}`}>
              <Image
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover opacity-80 transition group-hover:opacity-100"
              />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white transition group-hover:scale-110 group-hover:glow-electric">
                <Play size={26} fill="currentColor" />
              </span>
            </button>
          )
        ) : video.file ? (
          <video controls preload="none" poster={video.poster} className="absolute inset-0 h-full w-full object-contain">
            <source src={video.file} type="video/mp4" />
          </video>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="text-sm font-medium">{video.title}</p>
        <span className="font-mono text-xs text-gold">{video.category}</span>
      </div>
    </div>
  );
}
