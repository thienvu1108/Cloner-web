import Image from "next/image";
import type { PestControlContent } from "@/types/cms";

export function PcWhatToExpect({
  content,
}: {
  content: PestControlContent["whatToExpect"];
}) {
  return (
    <section className="bg-grey-section">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="overflow-hidden rounded-2xl">
          <Image
            src={content.image}
            alt={content.imageAlt}
            width={1000}
            height={667}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="headline-display mt-3 text-3xl leading-[1.05] text-ink sm:text-4xl lg:text-[42px]">
            {content.heading}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-neutral-700">
            {content.body}
          </p>
          <a
            href={content.cta.href}
            className="mt-7 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            {content.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
