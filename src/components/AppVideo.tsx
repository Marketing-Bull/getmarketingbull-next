'use client';

import { useRef, useState } from 'react';
import type { AppProject } from '@/lib/portfolio';

type Video = NonNullable<AppProject['video']>;

/**
 * A short vertical demo video for an app on /websites. Nothing downloads until the visitor
 * presses play (preload="none"); only the small poster loads with the page. The file is served
 * from our own domain, so the CSP's default-src 'self' already covers it.
 *
 * Before it plays, a large play button and a "Watch demo" badge sit over the poster, because the
 * browser's own small play control read as a still screenshot. Pressing anywhere on the poster
 * starts the video and hands over to the native controls.
 */
export function AppVideoPlayer({ name, video, className }: { name: string; video: Video; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const length = `0:${String(video.seconds).padStart(2, '0')}`;

  function play() {
    setStarted(true);
    void ref.current?.play();
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        controls={started}
        preload="none"
        poster={video.poster}
        width={720}
        height={1280}
        playsInline
        aria-label={`${name} demo video, ${video.seconds} seconds`}
        className="h-full w-full object-cover"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play the ${video.seconds}-second ${name} demo`}
          className="group absolute inset-0 flex items-center justify-center bg-slate-950/30 transition hover:bg-slate-950/15 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-red-500"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-2xl ring-4 ring-white transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 translate-x-[2px] fill-current">
              <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>
          <span className="absolute right-1.5 top-1.5 rounded bg-slate-950/85 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-white">
            {length}
          </span>
          <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-semibold text-white">
            Watch demo
          </span>
        </button>
      )}
    </div>
  );
}

/** What the video shows, in order, as text for visitors who can't watch it and for crawlers. */
export function AppVideoScenes({ name, video, className = '' }: { name: string; video: Video; className?: string }) {
  return (
    <details className={`group ${className}`}>
      <summary className="cursor-pointer list-none text-sm font-semibold text-slate-300 hover:text-white transition">
        <span className="group-open:hidden">What the {video.seconds}-second demo shows ▸</span>
        <span className="hidden group-open:inline">What the {video.seconds}-second demo shows ▾</span>
      </summary>
      <ol className="mt-3 space-y-1.5 list-decimal pl-5 text-sm text-slate-400 leading-relaxed" aria-label={`Scenes in the ${name} demo video`}>
        {video.scenes.map((s) => (
          <li key={s.slice(0, 40)}>{s}</li>
        ))}
      </ol>
    </details>
  );
}
