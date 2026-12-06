import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { dataMosh } from "@/content/filmMusic";
import { layeredIntensityDemoTrack } from "@/content/gameMusic";
import { siteConfig } from "@/content/site";
import { fractured, tranquility } from "@/content/work";

type SelectedWork = {
  title: string;
  credit: string;
  href: string;
  image?: string;
};

const selectedWorks: SelectedWork[] = [
  {
    title: fractured.title,
    credit: "Opening excerpt from a work premiered by the Juilliard Orchestra.",
    href: `${siteConfig.workUrl}#${fractured.id}`
  },
  {
    title: tranquility.title,
    credit: tranquility.credit,
    href: `${siteConfig.workUrl}#${tranquility.id}`
  },
  {
    title: "Scored to Picture",
    credit: "Watch video clips I’ve scored.",
    href: `${siteConfig.workUrl}#film-work`,
    image: dataMosh.posterImage
  },
  {
    title: layeredIntensityDemoTrack.title,
    credit: "An adaptive game cue. Crossfade between three synchronized layers.",
    href: `${siteConfig.workUrl}#game-music`,
    image: layeredIntensityDemoTrack.posterImage
  }
];

export default function HomePage() {
  return (
    <div className="bg-canvas text-ink">
      <section id="home-hero" className="relative -mt-[76px] overflow-hidden bg-ink md:-mt-[92px]">
        <Image
          src="/images/home/liam-conducting-enhanced.jpg"
          alt="Liam Diethrich conducting an orchestra in the studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[28%_24%] md:object-[30%_22%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,8,8,0.60)_0%,rgba(9,8,8,0.12)_30%,rgba(9,8,8,0.54)_60%,rgba(9,8,8,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(8,7,7,0.36)_0%,rgba(8,7,7,0.16)_28%,rgba(8,7,7,0.32)_42%,rgba(8,7,7,0.84)_67%,rgba(8,7,7,0.95)_100%)]" />

        <Container className="relative flex min-h-[min(74svh,42rem)] max-w-none items-end px-4 pb-8 pt-52 sm:px-5 md:min-h-[min(76svh,46rem)] md:px-[44px] md:pb-12 md:pt-32 xl:px-[60px]">
          <div className="w-full max-w-[30rem] space-y-3 text-ivory md:ml-auto md:w-[48%] md:max-w-[36rem] md:space-y-4">
            <h1 className="font-heading text-[clamp(2.7rem,7vw,5.15rem)] uppercase leading-[0.91] tracking-[0.1em]">
              Liam Diethrich
            </h1>
            <p className="font-display text-[1.75rem] leading-none md:text-[2.6rem]">Composer &amp; violinist</p>
            <p className="max-w-[29rem] text-[1.12rem] leading-[1.45] text-ivory/[0.84] md:text-[1.2rem]">
              Music for live performance, installations, and moving image.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={siteConfig.workUrl}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-accent/[0.80] bg-accent px-5 text-center font-heading text-[0.98rem] uppercase tracking-[0.15em] text-ink shadow-[0_16px_30px_rgba(0,0,0,0.16)] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-7"
              >
                Explore Work
              </Link>
              <Link
                href={siteConfig.contactUrl}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.30] bg-white/[0.02] px-5 text-center font-heading text-[0.98rem] uppercase tracking-[0.15em] text-ivory transition hover:border-white/[0.60] hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:px-7"
              >
                Contact
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="selected-work" className="border-t border-black/[0.08] bg-paper pb-12 pt-7 md:pb-16 md:pt-9">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <h2 id="selected-work" className="mb-5 font-display text-[2.65rem] leading-none md:mb-6 md:text-[3.5rem]">
            Selected Work
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {selectedWorks.map((item) => (
              <article key={item.href}>
                <a
                  href={item.href}
                  className="group flex h-full min-h-[6rem] overflow-hidden border border-black/[0.13] bg-white/[0.30] transition hover:border-ink/[0.38] hover:bg-white/[0.53] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {item.image ? (
                    <div className="relative order-2 w-[30%] shrink-0 overflow-hidden bg-ink sm:w-[34%]">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 639px) 30vw, 17vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : null}
                  <div className="flex min-w-0 flex-1 flex-col justify-center p-4 md:p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.65rem] leading-none md:text-[1.95rem]">{item.title}</h3>
                      <span aria-hidden="true" className="text-ink/[0.66]">↗</span>
                    </div>
                    <p className="mt-2 text-[1.03rem] leading-snug text-ink/[0.76]">{item.credit}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
