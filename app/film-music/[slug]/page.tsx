import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ScreenClipAudio } from "@/components/AudioSample";
import { PosterVideoCard } from "@/components/PosterVideoCard";
import { filmMusicItems } from "@/content/filmMusic";
import { pageMetadata, siteConfig } from "@/content/site";

type FilmDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return filmMusicItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: FilmDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = filmMusicItems.find((entry) => entry.slug === slug);

  if (!item) {
    return {};
  }

  return pageMetadata(item.title, item.description, `/film-music/${item.slug}`);
}

export default async function FilmDetailPage({ params }: FilmDetailPageProps) {
  const { slug } = await params;
  const item = filmMusicItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const itemIndex = filmMusicItems.findIndex((entry) => entry.slug === item.slug);
  const previousItem = filmMusicItems[(itemIndex - 1 + filmMusicItems.length) % filmMusicItems.length];
  const nextItem = filmMusicItems[(itemIndex + 1) % filmMusicItems.length];

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-black/[0.08] bg-[linear-gradient(135deg,#f0e8dc_0%,#e3d9cc_100%)] py-10 md:py-12 lg:py-14">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <a
            href={`${siteConfig.workUrl}#film-work`}
            className="inline-flex items-center gap-2 font-heading text-[0.92rem] uppercase tracking-[0.18em] text-ink/[0.52] transition hover:text-accent"
          >
            <span aria-hidden="true">←</span> Back to Screen
          </a>
          <div className="mt-6 grid gap-6 border-t border-black/[0.10] pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,31rem)] lg:items-end lg:gap-x-16">
            <div className="space-y-3">
              <p className="font-heading text-[0.94rem] uppercase tracking-[0.2em] text-accent md:text-[0.98rem]">
                {item.sourceTitle ?? "Original Work"}
              </p>
              <h1 className="max-w-[52rem] font-display text-[2.65rem] leading-[0.94] text-ink sm:text-[3.15rem] md:text-[4rem] lg:text-[4.6rem]">
                {item.title}
              </h1>
            </div>
            <p className="max-w-[31rem] text-[1.12rem] leading-[1.7] text-ink/[0.68] md:text-[1.18rem] lg:justify-self-end">
              {item.description}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[linear-gradient(180deg,#ded5c8_0%,#e8e0d5_100%)] py-8 md:py-12 lg:py-14">
        <Container className="max-w-[1240px] px-4 sm:px-5 md:px-10">
          {item.videoUrl ? (
            <PosterVideoCard
              src={item.videoUrl}
              poster={item.posterImage}
              title={item.title}
              objectFitClassName="object-contain"
              posterFitClassName="object-cover"
              priority
            />
          ) : item.embedUrl ? (
            <div className="aspect-video overflow-hidden border border-black/[0.10] bg-black shadow-[0_24px_48px_rgba(23,18,16,0.12)]">
              <iframe
                title={item.title}
                src={item.embedUrl}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
          {item.audioUrl ? <ScreenClipAudio src={item.audioUrl} title={item.title} /> : null}
        </Container>
      </section>

      <section className="bg-paper py-[4.25rem] md:py-20">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="grid gap-10 border-t border-black/[0.10] pt-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-x-16 md:pt-7 xl:gap-x-24">
            <div>
              <p className="font-heading text-[0.94rem] uppercase tracking-[0.2em] text-accent">Project credit</p>
              <p className="mt-4 max-w-[28rem] font-display text-[1.8rem] leading-[1.12] text-ink md:text-[2.2rem]">
                {item.credit}
              </p>
            </div>
            <div>
              <p className="font-heading text-[0.94rem] uppercase tracking-[0.2em] text-ink/[0.44]">Related screen work</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[{ label: "Previous", work: previousItem }, { label: "Next", work: nextItem }].map(({ label, work }) => (
                  <Link
                    key={`${label}-${work.slug}`}
                    href={`/film-music/${work.slug}`}
                    className="group border border-black/[0.10] bg-white/[0.40] p-5 transition hover:border-accent/[0.50] hover:bg-white/[0.65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="font-heading text-[0.88rem] uppercase tracking-[0.18em] text-ink/[0.42]">{label}</span>
                    <span className="mt-3 block font-display text-[1.55rem] leading-[1.05] text-ink transition group-hover:text-accent">
                      {work.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
