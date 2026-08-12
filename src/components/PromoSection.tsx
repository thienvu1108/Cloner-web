import Image from "next/image";
import type { HomeContent } from "@/types/cms";

export function PromoSection({ content }: { content: HomeContent["promo"] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="relative overflow-visible rounded-2xl bg-khaki">
          <div className="grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-2 lg:gap-10 lg:p-14">
            {/* Copy */}
            <div className="order-2 lg:order-1">
              <h2 className="headline-display text-3xl leading-[1.02] text-ink sm:text-4xl lg:text-[42px]">
                {content.heading}
              </h2>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-neutral-700">
                {content.bodyBefore}{" "}
                <span className="font-semibold text-ink">{content.code}</span>
                {content.bodyAfter}
              </p>
              <a
                href={content.cta.href}
                className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                {content.cta.label}
              </a>
            </div>

            {/* Feature image with breakout badge */}
            <div className="relative order-1 lg:order-2">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={content.image}
                  alt={content.imageAlt}
                  width={636}
                  height={424}
                  className="h-auto w-full object-cover"
                />
              </div>
              {content.badgeImage && (
                <Image
                  src={content.badgeImage}
                  alt={content.badgeAlt}
                  width={160}
                  height={160}
                  className="absolute -top-8 -right-4 h-24 w-24 rotate-12 drop-shadow-lg sm:h-32 sm:w-32 lg:-top-10 lg:-right-8"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
