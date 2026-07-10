import { ReactNode } from "react";
import { Container } from "./Container";

type SecondaryPageMastheadProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  supportingLine?: string;
  aside?: ReactNode;
  className?: string;
};

export function SecondaryPageMasthead({
  eyebrow,
  title,
  body,
  supportingLine,
  aside,
  className = ""
}: SecondaryPageMastheadProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-black/[0.08] bg-[linear-gradient(135deg,#f2ebdf_0%,#e8dfd3_58%,#ddd3c5_100%)] py-10 md:py-12 lg:py-14 ${className}`}
    >
      <div className="pointer-events-none absolute -right-28 -top-40 h-[28rem] w-[28rem] rounded-full border border-black/[0.035]" />
      <div className="pointer-events-none absolute -right-10 -top-24 h-[18rem] w-[18rem] rounded-full border border-black/[0.04]" />
      <Container className="max-w-none px-4 sm:px-5 md:px-[44px] xl:px-[60px]">
        <div className="relative border-t border-black/[0.10] pt-6 md:pt-7">
          <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)] lg:items-end lg:gap-x-16 xl:gap-x-20">
            <div className="max-w-[52rem] space-y-4 md:space-y-5">
              {eyebrow ? (
                <p className="font-heading text-[0.98rem] uppercase tracking-[0.2em] text-accent md:text-[1.02rem]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="max-w-[50rem] font-display text-[2.7rem] leading-[0.94] text-ink sm:text-[3.15rem] md:text-[4rem] lg:text-[4.55rem]">
                {title}
              </h1>
              {body ? (
                <p className="max-w-[42rem] text-[1.15rem] leading-[1.7] text-ink/[0.72] md:text-[1.24rem]">{body}</p>
              ) : null}
              {supportingLine ? (
                <p className="max-w-[36rem] border-t border-black/[0.10] pt-4 font-heading text-[0.94rem] uppercase tracking-[0.18em] text-ink/[0.52] md:text-[0.98rem]">
                  {supportingLine}
                </p>
              ) : null}
            </div>

            {aside ? (
              <div className="space-y-5 border-t border-black/[0.10] pt-5 lg:justify-self-end lg:w-full lg:max-w-[22rem] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {aside}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
