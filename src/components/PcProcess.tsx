import type { PestControlContent } from "@/types/cms";

export function PcProcess({ content }: { content: PestControlContent["process"] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-12 text-center">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="headline-display mt-3 text-3xl text-ink sm:text-4xl lg:text-[46px]">
            {content.heading}
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {content.steps.map((step) => (
            <div key={step.title} className="border-t-2 border-brand pt-5">
              <span className="headline-display block text-5xl text-brand/25">
                {step.num}
              </span>
              <h3 className="headline-display mt-2 text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
