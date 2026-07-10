import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FilmGridItem } from "@/components/FilmGridItem";
import { AudioTrackCard } from "@/components/AudioTrackCard";
import { SecondaryPageMasthead } from "@/components/SecondaryPageMasthead";
import { filmMusicAudioTracks, filmMusicItems } from "@/content/filmMusic";
import { LayeredIntensityPlayer } from "@/components/LayeredIntensityPlayer";
import { PosterAudioCard } from "@/components/PosterAudioCard";
import { layeredIntensityDemoTrack, smokeBreakMenuTrack } from "@/content/gameMusic";

export const metadata: Metadata = {
  title: "Music",
  description: "Selected film, game, and concert music by composer and violinist Liam Diethrich."
};

export default function FilmMusicPage() {
  return (
    <div className="bg-paper text-ink">
      <SecondaryPageMasthead
        eyebrow="Portfolio"
        title="Music for story, motion & performance"
        body="Selected work across film, games, and the concert stage—from live orchestral recording to adaptive, interactive systems."
        supportingLine="Film scoring · Game music · Concert work"
        aside={
          <nav aria-label="Music sections" className="space-y-3">
            <p className="font-heading text-[0.92rem] uppercase tracking-[0.2em] text-ink/[0.42]">Explore</p>
            {[
              ["Film Music", "#film-work"],
              ["Game Music", "#game-music"],
              ["Additional Music", "#audio-tracks"]
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between border-b border-black/[0.10] pb-2 font-heading text-[1rem] uppercase tracking-[0.16em] text-ink/[0.72] transition hover:border-accent hover:text-accent"
              >
                {label}
                <span aria-hidden="true">↘</span>
              </Link>
            ))}
          </nav>
        }
      />

      <section id="film-work" className="scroll-mt-[76px] bg-paper py-[4.25rem] md:scroll-mt-[92px] md:py-20 lg:py-24">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="mb-9 grid gap-5 border-t border-black/[0.10] pt-6 md:mb-12 md:grid-cols-[minmax(0,1fr)_minmax(18rem,31rem)] md:items-end md:pt-7">
            <div>
              <p className="font-heading text-[0.96rem] uppercase tracking-[0.2em] text-accent">Selected scores</p>
              <h2 className="mt-3 font-display text-[2.65rem] leading-[0.95] text-ink md:text-[3.5rem]">Film music</h2>
            </div>
            <p className="max-w-[31rem] text-[1.08rem] leading-[1.68] text-ink/[0.66] md:justify-self-end md:text-[1.16rem]">
              Complete scenes and original visual collaborations, with recording context and project notes kept close to the work.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-11 md:grid-cols-2 2xl:grid-cols-3">
            {filmMusicItems.map((item, index) => (
              <FilmGridItem key={item.slug} item={item} priority={index < 2} />
            ))}
          </div>
        </Container>
      </section>

      <section
        id="game-music"
        className="relative scroll-mt-[76px] overflow-hidden border-y border-white/[0.06] bg-[linear-gradient(180deg,#171311_0%,#14110f_100%)] py-[4.25rem] text-ivory md:scroll-mt-[92px] md:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute right-[-5rem] top-1/2 hidden h-[24rem] w-[24rem] -translate-y-1/2 opacity-[0.065] lg:block">
          <Image
            src="/images/brand/liam-diethrich-logo-transparent.png"
            alt=""
            fill
            sizes="24rem"
            className="object-contain brightness-0 invert"
          />
        </div>

        <Container className="relative max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="grid gap-5 border-t border-white/[0.10] pt-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,31rem)] md:items-end md:pt-7">
            <div>
              <p className="font-heading text-[0.96rem] uppercase tracking-[0.2em] text-accent">Interactive scoring</p>
              <h2 className="mt-3 font-display text-[2.65rem] leading-[0.95] text-ivory md:text-[3.5rem]">Game music</h2>
            </div>
            <p className="max-w-[31rem] text-[1.08rem] leading-[1.68] text-ivory/[0.62] md:justify-self-end md:text-[1.16rem]">
              Hear one combat cue move between three synchronized intensity layers, then explore a contrasting menu theme.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:mt-12 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
            <LayeredIntensityPlayer track={layeredIntensityDemoTrack} />

            <div className="xl:pt-[3.35rem]">
              <PosterAudioCard track={smokeBreakMenuTrack} priority />
            </div>
          </div>
        </Container>
      </section>

      <section
        id="audio-tracks"
        className="scroll-mt-[76px] bg-[linear-gradient(180deg,#e6ddd1_0%,#ddd5ca_100%)] py-[4.25rem] md:scroll-mt-[92px] md:py-20 lg:py-24"
      >
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="grid gap-5 border-t border-black/[0.10] pt-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,31rem)] md:items-end md:pt-7">
            <div>
              <p className="font-heading text-[0.96rem] uppercase tracking-[0.2em] text-accent">Listen</p>
              <h2 className="mt-3 font-display text-[2.65rem] leading-[0.95] text-ink md:text-[3.5rem]">Additional music</h2>
            </div>
            <p className="max-w-[31rem] text-[1.08rem] leading-[1.68] text-ink/[0.66] md:justify-self-end md:text-[1.16rem]">
              Short-form cues spanning intimate, dramatic, and cinematic writing. Use the play control on any card to listen.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:mt-12 md:gap-5 lg:grid-cols-2">
            {filmMusicAudioTracks.map((track, index) => (
              <AudioTrackCard key={track.slug} track={track} index={index} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
