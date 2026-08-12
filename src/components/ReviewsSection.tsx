"use client";

import { useRef } from "react";
import type { HomeContent } from "@/types/cms";
import { ChevronRightIcon, GoogleIcon, StarIcon } from "@/components/icons";

export function ReviewsSection({ content }: { content: HomeContent["reviews"] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * (track.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-14 lg:py-24">
        {/* Left heading */}
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="headline-display mt-2 text-3xl leading-[1.05] text-ink sm:text-4xl lg:text-[40px]">
            {content.heading}
          </h2>
          <a
            href={content.cta.href}
            className="mt-6 inline-block rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            {content.cta.label}
          </a>
          <div className="mt-8 hidden gap-3 lg:flex">
            <button
              aria-label="Previous review"
              onClick={() => scrollBy(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ChevronRightIcon className="rotate-180" />
            </button>
            <button
              aria-label="Next review"
              onClick={() => scrollBy(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        {/* Review cards */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {content.items.map((review) => (
            <figure
              key={`${review.name}-${review.location}`}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-border bg-white p-6 shadow-sm sm:w-[340px]"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-brand">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} width={18} height={18} />
                  ))}
                </div>
                <GoogleIcon width={22} height={22} />
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-neutral-700">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-semibold text-ink">{review.name}</p>
                <p className="text-xs text-neutral-500">{review.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
