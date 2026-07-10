import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { siteConfig } from "@/content/site";

const briefDetails = ["Project format and current stage", "Scope and expected deliverables", "Schedule or target dates", "Creative references, if useful"] as const;

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Liam Diethrich about film, game, concert, and creative music projects."
};

export default function ContactPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="bg-paper pb-12 pt-0 md:pb-14 lg:pb-16">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="pt-4 md:pt-5">
            <div className="border border-black/[0.10] bg-[#f8f3ea] shadow-[0_18px_40px_rgba(23,18,16,0.05)]">
              <div className="grid gap-10 p-5 md:p-8 lg:grid-cols-[minmax(18rem,0.42fr)_minmax(0,1fr)] lg:gap-x-14 lg:p-10 xl:gap-x-16 xl:p-12">
                <div className="space-y-7 lg:pt-2">
                  <section className="space-y-3">
                    <p className="font-heading text-[0.94rem] uppercase tracking-[0.2em] text-accent">Contact</p>
                    <h1 className="font-display text-[2.55rem] leading-[0.95] text-ink md:text-[3.35rem] lg:text-[3.85rem]">
                      Tell me about the work.
                    </h1>
                    <p className="max-w-[36rem] text-[1.16rem] leading-[1.74] text-ink/[0.76] md:text-[1.22rem]">
                      For film, game, and concert projects, send a concise brief using the form—or write directly by email.
                    </p>
                  </section>

                  <section className="space-y-4 border-t border-black/[0.10] pt-7">
                    <p className="font-heading text-[0.98rem] uppercase tracking-[0.2em] text-accent md:text-[1.02rem]">
                      A useful first brief
                    </p>
                    <div className="grid gap-3 text-[1.06rem] leading-[1.45] text-ink/[0.68] md:text-[1.12rem]">
                      {briefDetails.map((item, index) => (
                        <p key={item} className="flex gap-3">
                          <span className="font-heading text-[0.9rem] tracking-[0.16em] text-accent">{String(index + 1).padStart(2, "0")}</span>
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-3 border-t border-black/[0.10] pt-6">
                    <p className="max-w-[23rem] text-[1.12rem] leading-[1.74] text-ink/[0.62] md:text-[1.18rem]">
                      A clear sense of the story, experience, or performance is more valuable than a finished specification.
                    </p>
                    <a
                      href={siteConfig.contact.email.href}
                      className="break-all font-heading text-[0.98rem] uppercase tracking-[0.18em] text-ink/[0.72] transition hover:text-accent sm:break-normal"
                    >
                      {siteConfig.contact.email.value}
                    </a>
                  </section>
                </div>

                <div className="lg:border-l lg:border-black/[0.10] lg:pl-10 xl:pl-12">
                  <ContactInquiryForm emailAddress={siteConfig.contact.email.value} />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
