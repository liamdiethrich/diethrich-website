import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SecondaryPageMasthead } from "@/components/SecondaryPageMasthead";
import { pageMetadata, siteConfig } from "@/content/site";
import { emergingFromTheCave, fractured } from "@/content/work";

export const metadata = pageMetadata(
  "About",
  "Liam Diethrich is a composer and violinist with degrees from The Juilliard School and USC.",
  "/about"
);

export default function AboutPage() {
  return (
    <div className="bg-paper text-ink">
      <SecondaryPageMasthead title="About" />

      <section className="py-8 md:py-12">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="grid gap-8 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1fr)] sm:items-start lg:gap-x-14">
            <div className="relative max-w-[30rem] overflow-hidden border border-black/[0.10] bg-black shadow-[0_24px_52px_rgba(23,18,16,0.1)]">
              <Image
                src="/images/about/liam-conducting-portrait-enhanced.jpg"
                alt="Portrait of Liam Diethrich conducting"
                width={900}
                height={1200}
                sizes="(max-width: 639px) 100vw, 40vw"
                className="aspect-[4/5] h-auto w-full object-cover object-center"
              />
            </div>

            <div className="max-w-[45rem] space-y-6">
              <div className="space-y-4 text-[1.15rem] leading-[1.62] text-ink/[0.80] md:text-[1.24rem]">
                <p>
                  Liam Diethrich is a composer and violinist. He holds a B.M. in Music Composition from The Juilliard
                  School and an M.M. in Screen Scoring from the University of Southern California.
                </p>
                <p>
                  The Juilliard Orchestra premiered <Link href={`${siteConfig.workUrl}#${fractured.id}`} className="italic underline underline-offset-4">Fractured</Link>,
                  and Amani Winds has performed his music. His composition{" "}
                  <Link href={`${siteConfig.workUrl}#${emergingFromTheCave.id}`} className="italic underline underline-offset-4">Emerging From the Cave</Link>{" "}
                  was presented in 360-degree ambisonic sound at Juilliard.
                </p>
              </div>

              <div className="flex items-center gap-4 border-y border-black/[0.13] py-4">
                <Image
                  src="/images/awards/the-american-prize-emblem.png"
                  alt=""
                  width={576}
                  height={557}
                  sizes="72px"
                  className="h-auto w-[72px] shrink-0"
                />
                <div>
                  <h2 className="font-display text-[1.85rem] leading-none md:text-[2.1rem]">The American Prize</h2>
                  <p className="mt-1 text-[1.08rem] text-ink/[0.74]">2021 winner in chamber music composition.</p>
                </div>
              </div>

              <Link
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/[0.25] bg-white/[0.45] px-6 font-heading text-[0.98rem] uppercase tracking-[0.18em] transition hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                View résumé
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
