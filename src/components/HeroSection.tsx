"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { HomeContent, SiteContent } from "@/types/cms";
import { MapPinIcon } from "@/components/icons";

export function HeroSection({
  hero,
  phone,
}: {
  hero: HomeContent["hero"];
  phone: SiteContent["phone"];
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [zip, setZip] = useState("");

  const wordCount = hero.rotatingWords.length;
  const slideCount = hero.slides.length;

  useEffect(() => {
    if (wordCount < 2 && slideCount < 2) return;
    const w = setInterval(() => setWordIndex((i) => (i + 1) % wordCount), 2400);
    const s = setInterval(() => setSlideIndex((i) => (i + 1) % slideCount), 5000);
    return () => {
      clearInterval(w);
      clearInterval(s);
    };
  }, [wordCount, slideCount]);

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Background image carousel */}
      <div className="absolute inset-0 -z-10">
        {hero.slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              "object-cover object-center transition-opacity duration-1000",
              i === slideIndex ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
      </div>

      <div className="mx-auto flex min-h-[560px] max-w-[1280px] flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[640px] lg:py-24">
        <div className="max-w-xl">
          <h1 className="headline-display text-white">
            <span className="block text-[15vw] leading-[0.9] sm:text-[64px] lg:text-[88px]">
              {hero.headingPrefix}
            </span>
            <span
              key={wordIndex}
              className="block text-[15vw] leading-[0.9] text-brand sm:text-[64px] lg:text-[88px]"
              style={{ animation: "brand-fade 0.5s ease both" }}
            >
              {hero.rotatingWords[wordIndex]}
            </span>
          </h1>
          <p className="mt-3 text-lg font-medium text-white/90">{hero.subline}</p>

          {/* Quote card */}
          <div className="mt-8 max-w-md rounded-xl bg-white p-5 shadow-xl">
            <p className="mb-3 text-base font-semibold text-ink">
              {hero.quoteCard.title}
            </p>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex flex-1 items-center gap-2 rounded-full border border-input px-4 py-2.5">
                <MapPinIcon width={18} height={18} className="text-neutral-400" />
                <input
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  inputMode="numeric"
                  placeholder={hero.quoteCard.placeholder}
                  className="w-full bg-transparent text-sm tracking-wide text-ink placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                {hero.quoteCard.buttonLabel}
              </button>
            </form>
            <a
              href={phone.tel}
              className="mt-3 block text-sm font-medium text-ink lg:hidden"
            >
              {hero.quoteCard.callPrefix}{" "}
              <span className="font-semibold text-brand">{phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {hero.slides.map((slide, i) => (
          <button
            key={slide.src}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setSlideIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === slideIndex ? "w-8 bg-white" : "w-4 bg-white/50"
            )}
          />
        ))}
      </div>
    </section>
  );
}
