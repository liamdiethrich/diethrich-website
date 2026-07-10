import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SecondaryPageMasthead } from "@/components/SecondaryPageMasthead";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About composer and violinist Liam Diethrich, trained at Juilliard and USC Screen Scoring."
};

export default function AboutPage() {
  return (
    <div className="bg-paper text-ink">
      <SecondaryPageMasthead
        eyebrow="Profile"
        title="Composer, violinist & musical storyteller"
        body="Liam Diethrich writes for film, games, and the concert stage, pairing orchestral craft with a performer’s sensitivity to timing, color, and dramatic shape."
        supportingLine="The Juilliard School · USC Screen Scoring"
        aside={
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-1">
            <div>
              <p className="font-heading text-[0.88rem] uppercase tracking-[0.18em] text-ink/[0.42]">Practice</p>
              <p className="mt-2 font-display text-[1.5rem] leading-[1.05] text-ink">Film, games & concert music</p>
            </div>
            <div className="border-l border-black/[0.10] pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5">
              <p className="font-heading text-[0.88rem] uppercase tracking-[0.18em] text-ink/[0.42]">Perspective</p>
              <p className="mt-2 font-display text-[1.5rem] leading-[1.05] text-ink">Composer & violinist</p>
            </div>
          </div>
        }
      />

      <section className="bg-paper py-[4.25rem] md:py-20 lg:py-24">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="grid gap-10 border-t border-black/[0.10] pt-7 lg:grid-cols-[minmax(20rem,0.72fr)_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:gap-x-24">
            <div className="relative max-w-[31rem] overflow-hidden border border-black/[0.10] bg-black shadow-[0_24px_52px_rgba(23,18,16,0.1)]">
              <Image
                src="/images/about/liam-conducting-portrait-enhanced.jpg"
                alt="Portrait of Liam Diethrich conducting"
                width={900}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 32rem"
                className="aspect-[4/5] h-auto w-full object-cover object-center"
              />
            </div>

            <div className="space-y-8 lg:pt-2">
              <div className="space-y-4">
                <p className="font-heading text-[0.94rem] uppercase tracking-[0.2em] text-accent">Approach</p>
                <h2 className="max-w-[42rem] font-display text-[2.55rem] leading-[0.98] text-ink md:text-[3.35rem]">
                  Music that clarifies what a story is asking us to feel.
                </h2>
              </div>

              <div className="grid gap-5 text-[1.14rem] leading-[1.76] text-ink/[0.72] md:text-[1.2rem] xl:grid-cols-2 xl:gap-8">
                <p>
                  Liam’s work moves between screen, interactive, and concert settings. Training as both a composer and
                  violinist gives him a practical feel for phrasing, ensemble color, and the energy of live performance.
                </p>
                <p>
                  Each project begins with dramatic purpose: where the music should lead, where it should leave room,
                  and how its pacing can sharpen the audience’s emotional experience. His work has included
                  collaborations with Grammy-winning ensembles.
                </p>
              </div>

              <dl className="grid gap-px overflow-hidden border border-black/[0.10] bg-black/[0.10] sm:grid-cols-3">
                {[
                  ["Training", "Juilliard · USC"],
                  ["Disciplines", "Screen · Games · Concert"],
                  ["Instrument", "Violin"]
                ].map(([term, detail]) => (
                  <div key={term} className="bg-[#f4ede3] p-4 md:p-5">
                    <dt className="font-heading text-[0.86rem] uppercase tracking-[0.18em] text-ink/[0.42]">{term}</dt>
                    <dd className="mt-2 font-display text-[1.35rem] leading-[1.05] text-ink">{detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-3 border-t border-black/[0.10] pt-5 sm:flex-row">
                <Link
                  href={siteConfig.contactUrl}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink bg-ink px-6 font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Start a conversation
                </Link>
                <Link
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/[0.10] bg-white/[0.45] px-6 font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  View resume
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
