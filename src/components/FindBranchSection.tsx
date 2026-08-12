"use client";

import { useState } from "react";
import type { HomeContent, SiteContent } from "@/types/cms";
import { MapPinIcon } from "@/components/icons";

export function FindBranchSection({
  content,
  phone,
}: {
  content: HomeContent["findBranch"];
  phone: SiteContent["phone"];
}) {
  const [zip, setZip] = useState("");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1000px] px-4 py-14 text-center sm:px-6 lg:py-20">
        <h2 className="headline-display text-3xl text-ink sm:text-4xl lg:text-[44px]">
          {content.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-neutral-600">
          {content.textBeforePhone}{" "}
          <a href={phone.tel} className="font-semibold text-brand hover:underline">
            {phone.display}
          </a>{" "}
          {content.textAfterPhone}
        </p>
        <form
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-1 items-center gap-2 rounded-full border border-input px-5 py-3">
            <MapPinIcon width={18} height={18} className="text-neutral-400" />
            <input
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              inputMode="numeric"
              placeholder={content.placeholder}
              className="w-full bg-transparent text-sm tracking-wide text-ink placeholder:text-neutral-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            {content.buttonLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
