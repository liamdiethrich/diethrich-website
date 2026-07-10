import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100svh-76px)] items-center bg-canvas py-16 md:min-h-[calc(100svh-92px)] md:py-20">
      <Container className="text-center">
        <h1 className="font-heading text-[2.45rem] uppercase tracking-[0.18em] text-neutral-900 md:text-[3.25rem] md:tracking-[0.22em]">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-[32rem] text-[1.16rem] leading-[1.7] text-neutral-700 md:text-[1.22rem]">
          The page you requested is not available. Return home or use the navigation to continue listening.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-accent/80 bg-accent px-8 py-3 font-heading text-[0.98rem] uppercase tracking-[0.14em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_14px_28px_rgba(0,0,0,0.08)] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back Home
        </Link>
      </Container>
    </div>
  );
}
