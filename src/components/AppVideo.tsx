import type { AppProject } from '@/lib/portfolio';

type Video = NonNullable<AppProject['video']>;

/**
 * A short vertical demo video for an app on /websites. Nothing downloads until the visitor
 * presses play (preload="none"); only the small poster loads with the page. The file is served
 * from our own domain, so the CSP's default-src 'self' already covers it.
 */
export function AppVideoPlayer({ name, video, className }: { name: string; video: Video; className: string }) {
  return (
    <video
      controls
      preload="none"
      poster={video.poster}
      width={720}
      height={1280}
      aria-label={`${name} demo video, ${video.seconds} seconds`}
      className={className}
    >
      <source src={video.src} type="video/mp4" />
    </video>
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
