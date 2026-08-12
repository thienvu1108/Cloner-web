import type { HomeContent } from "@/types/cms";

export function ServicesIntro({ content }: { content: HomeContent["servicesIntro"] }) {
  return (
    <section className="bg-khaki">
      <div className="mx-auto max-w-[820px] px-4 pt-16 pb-6 text-center sm:px-6 lg:pt-24">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 className="headline-display mx-auto mt-3 max-w-2xl text-3xl leading-[1.02] text-ink sm:text-4xl lg:text-[46px]">
          {content.heading}
        </h2>
        <p className="mt-4 text-xl font-medium text-ink">{content.subheading}</p>
        <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-neutral-700">
          {content.body}
        </p>
      </div>
    </section>
  );
}
