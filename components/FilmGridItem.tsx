import Link from "next/link";
import type { FilmMusicItem } from "@/content/filmMusic";
import { ScreenClipAudio } from "./AudioSample";
import { PosterVideoCard } from "./PosterVideoCard";

export function FilmGridItem({ item }: { item: FilmMusicItem }) {
  return (
    <article className="space-y-4 md:space-y-5">
      {item.videoUrl ? (
        <PosterVideoCard src={item.videoUrl} poster={item.posterImage} title={item.title} objectFitClassName="object-contain" />
      ) : item.embedUrl ? (
        <div className="aspect-video overflow-hidden border border-black/[0.10] bg-black shadow-[0_24px_48px_rgba(23,18,16,0.1)]">
          <iframe
            title={item.title}
            src={item.embedUrl}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}

      <div className="space-y-2 border-b border-black/[0.10] pb-4">
        <h3 className="font-display text-[1.95rem] leading-none md:text-[2.4rem]">
          <Link
            href={`/film-music/${item.slug}`}
            className="underline decoration-ink/[0.25] decoration-1 underline-offset-4 transition hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {item.title}
          </Link>
        </h3>
        {item.sourceTitle ? (
          <p className="font-heading text-[0.98rem] uppercase tracking-[0.13em] text-ink/[0.72]">{item.sourceTitle}</p>
        ) : null}
        <p className="text-[1.1rem] leading-snug text-ink/[0.76]">{item.description}</p>
        {item.credit ? <p className="text-[1.03rem] leading-snug text-ink/[0.72]">{item.credit}</p> : null}
        {item.audioUrl ? <ScreenClipAudio src={item.audioUrl} title={item.title} /> : null}
      </div>
    </article>
  );
}
