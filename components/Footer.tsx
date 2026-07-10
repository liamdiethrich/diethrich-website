import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-footer text-ivory">
      <Container className="max-w-none px-4 py-12 sm:px-5 md:px-[44px] md:py-14 xl:px-[60px]">
        <div className="grid gap-10 border-t border-white/[0.10] pt-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <p className="font-heading text-[1.02rem] uppercase tracking-[0.26em] text-ivory md:text-[1.12rem]">
              {siteConfig.siteName}
            </p>
            <p className="mt-4 max-w-[27rem] font-display text-[1.8rem] leading-[1.08] text-ivory/[0.86] md:text-[2.15rem]">
              Music for film, games, and the concert stage.
            </p>
            <Link
              href={siteConfig.contactUrl}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-accent/[0.70] px-5 font-heading text-[0.94rem] uppercase tracking-[0.18em] text-accent transition hover:bg-accent hover:text-black"
            >
              Start a conversation
            </Link>
          </div>

          <div className="lg:col-span-2 lg:col-start-8">
            <p className="font-heading text-[0.86rem] uppercase tracking-[0.2em] text-ivory/[0.38]">Explore</p>
            <nav className="mt-4 grid gap-3">
              {siteConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ivory/[0.68] transition hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={siteConfig.contactUrl}
                className="font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ivory/[0.68] transition hover:text-accent"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="font-heading text-[0.86rem] uppercase tracking-[0.2em] text-ivory/[0.38]">Connect</p>
            <a
              href={siteConfig.contact.email.href}
              className="mt-4 block break-all text-[1.02rem] leading-relaxed text-ivory/[0.72] transition hover:text-accent sm:break-normal"
            >
              {siteConfig.contact.email.value}
            </a>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {siteConfig.socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-heading text-[0.92rem] uppercase tracking-[0.16em] text-ivory/[0.52] transition hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={siteConfig.contact.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="font-heading text-[0.92rem] uppercase tracking-[0.16em] text-ivory/[0.52] transition hover:text-accent"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.08] pt-5 text-[0.86rem] uppercase tracking-[0.15em] text-ivory/[0.34] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Liam Diethrich</span>
          <span>Composer · Violinist</span>
        </div>
      </Container>
    </footer>
  );
}
