"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { PestControlContent } from "@/types/cms";
import { ChevronDownIcon } from "@/components/icons";

export function PcFaq({ content }: { content: PestControlContent["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[820px] px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="headline-display mb-10 text-center text-3xl text-white sm:text-4xl lg:text-[44px]">
          {content.heading}
        </h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {content.items.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "shrink-0 text-brand transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line text-[15px] leading-relaxed text-white/75">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
