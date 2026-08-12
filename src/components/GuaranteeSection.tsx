import Image from "next/image";
import type { HomeContent } from "@/types/cms";

export function GuaranteeSection({ content }: { content: HomeContent["guarantee"] }) {
  return (
    <section className="bg-grey-section">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:gap-14 lg:py-20">
        <div className="shrink-0">
          <Image
            src={content.image}
            alt={content.imageAlt}
            width={220}
            height={220}
            className="h-40 w-40 object-contain lg:h-52 lg:w-52"
          />
        </div>
        <div className="text-center lg:text-left">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="headline-display mt-2 text-3xl text-ink sm:text-4xl lg:text-[40px]">
            {content.heading}
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded bg-brand lg:mx-0" />
          <p className="mt-5 text-[17px] leading-relaxed text-neutral-700">
            {content.bodyBefore}{" "}
            <span className="font-semibold text-ink">{content.highlight}</span>
            {content.bodyAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
