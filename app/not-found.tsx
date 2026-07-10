import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100svh-76px)] items-center bg-canvas py-16 md:min-h-[calc(100svh-92px)] md:py-20">
      <Container className="text-center">
        <p className="font-heading text-[0.94rem] uppercase tracking-[0.22em] text-accent">404 · Off score</p>
        <h1 className="mt-4 font-display text-[3rem] leading-[0.95] text-neutral-900 md:text-[4.25rem]">
          This page has gone quiet.
        </h1>
        <p className="mx-auto mt-5 max-w-[34rem] text-[1.14rem] leading-[1.7] text-neutral-700 md:text-[1.2rem]">
          The requested page is not available. Return to the portfolio or continue with selected music.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-accent/[0.80] bg-accent px-8 py-3 font-heading text-[0.98rem] uppercase tracking-[0.14em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_14px_28px_rgba(0,0,0,0.08)] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back home
          </Link>
          <Link
            href="/film-music"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/[0.12] bg-white/[0.45] px-8 py-3 font-heading text-[0.98rem] uppercase tracking-[0.14em] text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Explore music
          </Link>
        </div>
      </Container>
    </div>
  );
}
