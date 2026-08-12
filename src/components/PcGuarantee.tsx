import Image from "next/image";
import type { PestControlContent } from "@/types/cms";
import { ArrowRightIcon } from "@/components/icons";

export function PcGuarantee({
  content,
}: {
  content: PestControlContent["guarantee"];
}) {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        {/* Copy + stats */}
        <div>
          <p className="eyebrow text-white/90">{content.eyebrow}</p>
          <h2 className="headline-display mt-2 text-3xl leading-[1.05] text-white sm:text-4xl lg:text-[42px]">
            {content.headline}
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/90">
            {content.description}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/25 pt-8">
            {content.stats.map((stat) => (
              <div key={stat.label}>
                <p className="headline-display text-4xl text-white lg:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-white/80 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href={content.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand transition-colors hover:bg-white/90"
          >
            {content.cta.label}
            <ArrowRightIcon width={17} height={17} />
          </a>
        </div>

        {/* Image */}
        <div className="order-first overflow-hidden rounded-2xl lg:order-last">
          <Image
            src={content.image}
            alt={content.headline}
            width={900}
            height={600}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
