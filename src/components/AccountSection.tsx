import type { HomeContent } from "@/types/cms";
import { ChevronRightIcon } from "@/components/icons";

export function AccountSection({ content }: { content: HomeContent["account"] }) {
  return (
    <section className="bg-grey-section">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        {/* Left column */}
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="headline-display mt-2 text-3xl text-ink sm:text-4xl lg:text-[40px]">
            {content.heading}
          </h2>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={content.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              {content.primaryCta.label}
            </a>
            <a
              href={content.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-ink px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              {content.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right column */}
        <div>
          <p className="text-[17px] leading-relaxed text-neutral-700">{content.body}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {content.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-[15px] text-ink">
                <ChevronRightIcon
                  width={16}
                  height={16}
                  className="shrink-0 text-brand"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
