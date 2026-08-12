"use client";

import Image from "next/image";
import { useRef } from "react";
import type { FeaturedService } from "@/types/cms";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/icons";

export function ServicesCarousel({ services }: { services: FeaturedService[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * (track.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="bg-khaki pb-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service) => (
            <article
              key={service.headline}
              className="group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg sm:w-[420px]"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 85vw, 420px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow text-[13px]">{service.eyebrow}</p>
                <h3 className="headline-display mt-2 text-2xl text-ink lg:text-[26px]">
                  {service.headline}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-neutral-600">
                  {service.description}
                </p>
                <a
                  href={service.cta.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                >
                  {service.cta.label}
                  <ArrowRightIcon width={17} height={17} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Controls */}
        <div className="mt-6 flex justify-center gap-3">
          <button
            aria-label="Previous"
            onClick={() => scrollBy(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ChevronRightIcon className="rotate-180" />
          </button>
          <button
            aria-label="Next"
            onClick={() => scrollBy(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
