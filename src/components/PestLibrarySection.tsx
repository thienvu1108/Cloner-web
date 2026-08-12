import Image from "next/image";
import type { HomeContent } from "@/types/cms";

export function PestLibrarySection({
  content,
}: {
  content: HomeContent["pestLibrary"];
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={content.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <div className="mx-auto max-w-[820px] px-4 py-24 text-center sm:px-6 lg:py-32">
        <p className="eyebrow text-white">{content.eyebrow}</p>
        <h2 className="headline-display mt-3 text-4xl text-white sm:text-5xl lg:text-[56px]">
          {content.heading}
        </h2>
        <a
          href={content.cta.href}
          className="mt-8 inline-block rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          {content.cta.label}
        </a>
      </div>
    </section>
  );
}
