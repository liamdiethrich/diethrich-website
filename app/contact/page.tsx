import { Container } from "@/components/Container";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { pageMetadata, siteConfig } from "@/content/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact composer Liam Diethrich about your project.",
  siteConfig.contactUrl
);

export default function ContactPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="pb-12 pt-4 md:pb-16 md:pt-6">
        <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
          <div className="border border-black/[0.10] bg-[#f8f3ea] shadow-[0_18px_40px_rgba(23,18,16,0.05)]">
            <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-[minmax(18rem,0.42fr)_minmax(0,1fr)] lg:gap-x-14 lg:p-10 xl:gap-x-16 xl:p-12">
              <div className="space-y-4">
                <h1 className="font-display text-[2.55rem] leading-[0.95] md:text-[3.35rem] lg:text-[3.85rem]">
                  Composition inquiries
                </h1>
                <a
                  href={siteConfig.contact.email.href}
                  className="inline-flex min-h-11 items-center break-all text-[1.15rem] text-ink/[0.78] underline decoration-ink/[0.40] underline-offset-4 hover:decoration-ink"
                >
                  {siteConfig.contact.email.value}
                </a>
                <p className="max-w-[24rem] text-[1.12rem] leading-relaxed text-ink/[0.76]">
                  Tell me about your project and share any target dates you have in mind.
                </p>
              </div>

              <div className="lg:border-l lg:border-black/[0.10] lg:pl-10 xl:pl-12">
                <ContactInquiryForm emailAddress={siteConfig.contact.email.value} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
