import type { PestControlContent } from "@/types/cms";

export function PcIntro({ content }: { content: PestControlContent["intro"] }) {
  return (
    <section className="bg-grey-section">
      <div className="mx-auto max-w-[900px] px-4 py-14 text-center sm:px-6 lg:py-20">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 className="headline-display mx-auto mt-3 max-w-3xl text-3xl leading-[1.03] text-ink sm:text-4xl lg:text-[46px]">
          {content.heading}
        </h2>
        <h3 className="mt-8 text-xl font-semibold text-ink">{content.subheading}</h3>
        <p className="mx-auto mt-3 max-w-2xl text-[17px] leading-relaxed text-neutral-700">
          {content.body}
        </p>
      </div>
    </section>
  );
}
