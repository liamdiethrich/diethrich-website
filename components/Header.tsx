"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/content/site";
import { Container } from "./Container";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const linkedIn = siteConfig.socialLinks.find((item) => item.label === "LinkedIn");
  const musicSectionLinks = siteConfig.musicSectionLinks;

  useEffect(() => {
    const onScroll = () => {
      const threshold = pathname === "/" ? Math.max(window.innerHeight - 180, 120) : 0;
      setIsScrolled(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const transparentHomeHeader = pathname === "/" && !isScrolled && !mobileMenuOpen;
  const shellClassName = transparentHomeHeader
    ? "border-transparent bg-transparent text-ivory"
    : "border-b border-black/[0.10] bg-paper/[0.92] text-ink shadow-[0_16px_36px_rgba(23,18,16,0.08)] backdrop-blur-xl";
  const linkClassName = transparentHomeHeader
    ? "text-ivory/[0.78] hover:text-ivory"
    : "text-ink/[0.72] hover:text-ink";
  const buttonClassName = transparentHomeHeader
    ? "border-white/[0.18] text-ivory hover:border-accent hover:bg-white/[0.06]"
    : "border-black/[0.10] text-ink hover:border-accent hover:bg-white/[0.45]";
  const socialButtonClassName = transparentHomeHeader
    ? "border-white/[0.18] bg-white/[0.02] text-ivory hover:border-accent hover:bg-white/[0.06]"
    : "border-black/[0.10] bg-white/[0.35] text-ink hover:border-accent hover:bg-white/[0.60]";
  const desktopDropdownShellClassName = transparentHomeHeader
    ? "border-white/[0.12] bg-[rgba(23,18,16,0.92)] text-ivory shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
    : "border-black/[0.10] bg-[#f8f3ea] text-ink shadow-[0_18px_40px_rgba(23,18,16,0.08)]";
  const desktopDropdownLinkClassName = transparentHomeHeader
    ? "text-ivory/[0.74] hover:text-accent"
    : "text-ink/[0.76] hover:text-accent";

  const handleMobileNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === href) {
      event.preventDefault();
      setMobileMenuOpen(false);
      window.location.assign(href);
      return;
    }

    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${shellClassName}`}>
      <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
        <div className="flex min-h-[76px] items-center gap-3 md:min-h-[92px] md:gap-10">
          <Link
            href="/"
            className={`inline-flex items-center font-heading text-[0.96rem] uppercase leading-none tracking-[0.22em] transition-opacity hover:opacity-75 sm:text-[1.06rem] sm:tracking-[0.24em] md:text-[1.42rem] md:tracking-[0.28em] ${
              transparentHomeHeader ? "text-ivory" : "text-ink"
            }`}
          >
            {siteConfig.logoText}
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden items-center gap-7 lg:flex xl:gap-9">
            {siteConfig.navLinks.map((item) => {
              const active = isActivePath(pathname, item.href);
              const showMusicDropdown = item.href === "/film-music" && musicSectionLinks.length > 0;

              if (showMusicDropdown) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      aria-haspopup="menu"
                      className={`relative inline-flex items-center font-heading text-[0.98rem] uppercase tracking-[0.2em] transition ${
                        active ? "text-accent" : linkClassName
                      } after:absolute after:-bottom-2 after:left-0 after:h-px after:transition-all ${
                        active ? "after:w-full after:bg-accent" : "after:w-0 hover:after:w-full hover:after:bg-current"
                      }`}
                    >
                      {item.label}
                    </Link>

                    <div className="pointer-events-none absolute left-0 top-full z-20 w-[15.5rem] pt-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                      <div className={`overflow-hidden border ${desktopDropdownShellClassName}`}>
                        {musicSectionLinks.map((sectionLink) => (
                          <Link
                            key={sectionLink.href}
                            href={sectionLink.href}
                            className={`block px-4 py-3 font-heading text-[0.96rem] uppercase tracking-[0.16em] transition ${desktopDropdownLinkClassName}`}
                          >
                            {sectionLink.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative font-heading text-[0.98rem] uppercase tracking-[0.2em] transition ${
                    active ? "text-accent" : linkClassName
                  } after:absolute after:-bottom-2 after:left-0 after:h-px after:transition-all ${
                    active ? "after:w-full after:bg-accent" : "after:w-0 hover:after:w-full hover:after:bg-current"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href={siteConfig.contactUrl}
            className={`hidden min-h-11 items-center justify-center rounded-full border bg-white/[0.02] px-5 font-heading text-[0.98rem] uppercase tracking-[0.18em] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex ${buttonClassName}`}
          >
            Contact
          </Link>

          {linkedIn ? (
            <a
              href={linkedIn.href}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Liam Diethrich on LinkedIn"
              className={`hidden h-11 w-11 items-center justify-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex ${socialButtonClassName}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-[1.2rem] w-[1.2rem] fill-current"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.06H5.67V18.33H8.34V10.06ZM7 5.8A1.56 1.56 0 1 0 7 8.92A1.56 1.56 0 1 0 7 5.8ZM18.33 13.25C18.33 10.73 16.98 9.56 15.18 9.56C13.73 9.56 13.08 10.36 12.71 10.92V10.06H10.04L10.07 18.33H12.74V13.71C12.74 13.46 12.76 13.21 12.84 13.03C13.04 12.53 13.49 12.01 14.25 12.01C15.25 12.01 15.66 12.77 15.66 13.88V18.33H18.33V13.25Z" />
              </svg>
            </a>
          ) : null}

          <div className="ml-auto flex items-center gap-2 sm:gap-3 lg:hidden">
            {linkedIn ? (
              <a
                href={linkedIn.href}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Liam Diethrich on LinkedIn"
                className={`hidden h-11 w-11 items-center justify-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex ${socialButtonClassName}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-[1.2rem] w-[1.2rem] fill-current"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.06H5.67V18.33H8.34V10.06ZM7 5.8A1.56 1.56 0 1 0 7 8.92A1.56 1.56 0 1 0 7 5.8ZM18.33 13.25C18.33 10.73 16.98 9.56 15.18 9.56C13.73 9.56 13.08 10.36 12.71 10.92V10.06H10.04L10.07 18.33H12.74V13.71C12.74 13.46 12.76 13.21 12.84 13.03C13.04 12.53 13.49 12.01 14.25 12.01C15.25 12.01 15.66 12.77 15.66 13.88V18.33H18.33V13.25Z" />
                </svg>
              </a>
            ) : null}

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((current) => !current)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${buttonClassName}`}
            >
              <span className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 block h-px w-full bg-current transition ${
                    mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-px w-full bg-current transition ${
                    mobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] block h-px w-full bg-current transition ${
                    mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </Container>

      {mobileMenuOpen ? (
        <div className="border-t border-black/[0.10] bg-paper text-ink shadow-[0_22px_40px_rgba(23,18,16,0.08)] lg:hidden">
          <Container className="max-w-none px-4 sm:px-5">
            <div className="flex min-h-[calc(100svh-76px)] flex-col justify-between py-6">
              <nav aria-label="Mobile primary" className="flex flex-col border-t border-black/[0.10]">
                {siteConfig.navLinks.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  const showMusicDropdown = item.href === "/film-music" && musicSectionLinks.length > 0;

                  if (showMusicDropdown) {
                    return (
                      <div key={item.href} className="border-b border-black/[0.10] py-5">
                        <Link
                          href={item.href}
                          onClick={(event) => handleMobileNavClick(event, item.href)}
                          aria-current={active ? "page" : undefined}
                          className={`block font-heading text-[1.14rem] uppercase tracking-[0.18em] transition ${
                            active ? "text-accent" : "text-ink/[0.82]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <div className="mt-4 flex flex-col gap-3 pl-4">
                          {musicSectionLinks.map((sectionLink) => (
                            <Link
                              key={sectionLink.href}
                              href={sectionLink.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="font-heading text-[0.98rem] uppercase tracking-[0.16em] text-ink/[0.66] transition hover:text-accent"
                            >
                              {sectionLink.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(event) => handleMobileNavClick(event, item.href)}
                      aria-current={active ? "page" : undefined}
                      className={`border-b border-black/[0.10] py-5 font-heading text-[1.14rem] uppercase tracking-[0.18em] transition ${
                        active ? "text-accent" : "text-ink/[0.82]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pb-4">
                <Link
                  href={siteConfig.contactUrl}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/[0.12] bg-white/[0.50] px-6 font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Contact
                </Link>
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
