"use client";

import Image from "next/image";
import type { CSSProperties, ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { FilmMusicAudioTrack } from "@/content/filmMusic";

type AudioTrackCardProps = {
  track: FilmMusicAudioTrack;
};

function formatClockTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }

  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  const remainingSeconds = wholeSeconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function AudioTrackCard({ track }: AudioTrackCardProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const progressPercent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      return;
    }

    if (duration > 0 && audio.currentTime >= duration) {
      audio.currentTime = 0;
      setCurrentTime(0);
    }

    audio.play().catch(() => {
      setIsPlaying(false);
    });
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <article className="group w-full overflow-hidden border border-black/[0.10] bg-[#181413] text-ivory shadow-[0_20px_42px_rgba(23,18,16,0.12)]">
      <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] sm:grid-cols-[6.25rem_minmax(0,1fr)]">
        <div className="relative overflow-hidden bg-[#111010]">
          {track.imageUrl ? (
            <Image
              src={track.imageUrl}
              alt=""
              fill
              sizes="(max-width: 639px) 60px, 100px"
              className="object-cover transition duration-500 group-hover:scale-[1.01]"
            />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,12,0.04)_0%,rgba(10,10,12,0.42)_100%)]" />
        </div>

        <div className="min-w-0 p-3 md:p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-1.5">
              <h3 className="font-display text-[1.62rem] leading-[0.96] text-ivory md:text-[1.98rem]">
                {track.title}
              </h3>
              {track.musical ? (
                <p className="text-[0.98rem] leading-snug text-ivory/[0.78]">
                  Song from <em>{track.musical}</em>, a musical in development
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
              data-no-card-toggle
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/[0.60] text-accent transition hover:bg-accent hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {isPlaying ? (
                <span className="flex items-center gap-[4px]">
                  <span className="h-4 w-[4px] bg-current" />
                  <span className="h-4 w-[4px] bg-current" />
                </span>
              ) : (
                <span className="ml-[2px] inline-block h-0 w-0 border-y-[6px] border-y-transparent border-l-[9px] border-l-current" />
              )}
            </button>
          </div>

          <div className="mt-2 border-t border-white/[0.10] pt-2">
            <div className="flex items-center justify-between gap-3 text-[0.92rem] uppercase tracking-[0.10em] text-ivory/[0.65]">
              <div className="font-heading">{isPlaying ? "Playing" : "Ready"}</div>
              <div>
                {formatClockTime(currentTime)} / {formatClockTime(duration)}
              </div>
            </div>
            <div className="-mx-1 px-1 pb-1">
              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 1}
                step={0.01}
                value={Math.min(currentTime, duration > 0 ? duration : 1)}
                onChange={handleSeek}
                disabled={duration <= 0}
                aria-label={`Playback position for ${track.title}`}
                className="music-range-dark music-range-progress w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                style={{ "--range-progress": `${progressPercent}%` } as CSSProperties}
              />
            </div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={track.audioUrl}
        preload="metadata"
        className="sr-only"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
          setCurrentTime(event.currentTarget.currentTime);
        }}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onEnded={(event) => {
          setIsPlaying(false);
          setCurrentTime(event.currentTarget.duration);
        }}
      />
    </article>
  );
}
