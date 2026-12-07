import { Container } from "@/components/Container";
import { FilmGridItem } from "@/components/FilmGridItem";
import { AudioSample } from "@/components/AudioSample";
import { AudioTrackCard } from "@/components/AudioTrackCard";
import { SecondaryPageMasthead } from "@/components/SecondaryPageMasthead";
import { LayeredIntensityPlayer } from "@/components/LayeredIntensityPlayer";
import { PosterAudioCard } from "@/components/PosterAudioCard";
import { filmMusicAudioTracks, filmMusicItems } from "@/content/filmMusic";
import { layeredIntensityDemoTrack, smokeBreakMenuTrack } from "@/content/gameMusic";
import { pageMetadata, siteConfig } from "@/content/site";
import { fractured, serenity, workSections } from "@/content/work";

export const metadata = pageMetadata(
  "Work",
  "Selected concert pieces, installations, screen scores, and game music by composer Liam Diethrich.",
  siteConfig.workUrl
);

const pageGutters = "max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]";
const anchorOffset = "scroll-mt-[76px] md:scroll-mt-[92px]";
const sectionHeading = "border-t border-black/[0.13] pt-4 font-display text-[2.65rem] leading-none md:pt-5 md:text-[3.5rem]";
const programLink =
  "inline-flex min-h-11 items-center gap-2 font-heading text-[1.02rem] uppercase tracking-[0.14em] underline decoration-ink/[0.35] underline-offset-4 transition hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default function WorkPage() {
  return (
    <div className="bg-paper text-ink">
      <SecondaryPageMasthead
        title="Work"
        aside={
          <nav aria-label="Work sections" className="flex flex-wrap gap-x-5 gap-y-1">
            {workSections.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className="inline-flex min-h-10 items-center gap-2 font-heading text-[1rem] uppercase tracking-[0.13em] text-ink/[0.82] underline decoration-ink/[0.25] underline-offset-4 transition hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {label}
                <span aria-hidden="true">↘</span>
              </a>
            ))}
          </nav>
        }
      />

      <Container className={`${pageGutters} grid gap-x-8 gap-y-8 py-8 md:grid-cols-2 md:py-12`}>
        {[
          { label: "Concert", id: "concert", project: fractured },
          { label: "Installations", id: "installations", project: serenity }
        ].map(({ label, id, project }) => (
          <section key={id} id={id} aria-labelledby={`${id}-heading`} className={`${anchorOffset} flex flex-col`}>
            <h2 id={`${id}-heading`} className={sectionHeading}>{label}</h2>
            <article id={project.id} className={`${anchorOffset} mt-4 flex flex-1 flex-col border border-black/[0.13] bg-white/[0.32] p-4 md:p-6`}>
              {project.legacyIds?.map((id) => (
                <span key={id} id={id} className={`block ${anchorOffset}`} aria-hidden="true" />
              ))}
              <h3 className="font-display text-[1.9rem] leading-none md:text-[2.4rem]">
                {project.title}
              </h3>
              <p className="mt-2 text-[1.12rem] leading-snug text-ink/[0.76]">{project.credit}</p>
              {project.audioUrl ? (
                <div className="mt-4 space-y-2">
                  {project.audioLabel ? (
                    <p className="font-heading text-[0.94rem] uppercase tracking-[0.13em] text-ink/[0.72]">
                      {project.audioLabel}
                    </p>
                  ) : null}
                  <AudioSample src={project.audioUrl} label={[project.title, project.audioLabel].filter(Boolean).join(" ")} />
                </div>
              ) : null}
              {project.programUrl ? (
                <a href={project.programUrl} className={`mt-2 self-start ${programLink}`}>
                  View Juilliard program <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </article>
          </section>
        ))}
      </Container>

      <section id="film-work" aria-labelledby="screen-heading" className={`${anchorOffset} pb-12 md:pb-16`}>
        <Container className={pageGutters}>
          <h2 id="screen-heading" className={sectionHeading}>Screen</h2>
          <div className="mt-5 grid gap-x-8 gap-y-8 md:mt-7 md:grid-cols-2">
            {filmMusicItems.map((item) => (
              <FilmGridItem key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section
        id="game-music"
        aria-labelledby="game-heading"
        className={`${anchorOffset} border-y border-white/[0.06] bg-[linear-gradient(180deg,#171311_0%,#14110f_100%)] py-8 text-ivory md:py-12`}
      >
        <Container className={pageGutters}>
          <h2 id="game-heading" className={`${sectionHeading} border-t-white/[0.15]`}>Game Music</h2>
          <div className="mt-5 grid gap-6 md:mt-7 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
            <LayeredIntensityPlayer track={layeredIntensityDemoTrack} />
            <PosterAudioCard track={smokeBreakMenuTrack} />
          </div>
        </Container>
      </section>

      <section
        id="audio-tracks"
        aria-labelledby="more-music-heading"
        className={`${anchorOffset} bg-[linear-gradient(180deg,#e6ddd1_0%,#ddd5ca_100%)] py-8 md:py-12`}
      >
        <Container className={pageGutters}>
          <h2 id="more-music-heading" className={sectionHeading}>More Music</h2>
          <div className="mt-5 grid gap-3 md:mt-7 lg:grid-cols-2">
            {filmMusicAudioTracks.map((track) => (
              <AudioTrackCard key={track.slug} track={track} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
