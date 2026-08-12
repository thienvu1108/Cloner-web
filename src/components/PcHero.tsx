import Image from "next/image";
import Link from "next/link";
import type { PestControlContent } from "@/types/cms";

export function PcHero({ content }: { content: PestControlContent["hero"] }) {
  return (
    <section className="relative isolate flex min-h-[360px] items-center justify-center overflow-hidden bg-ink lg:min-h-[460px]">
      <Image
        src={content.backgroundImage}
        alt={content.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-black/45" />
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <nav className="mb-4 text-sm text-white/80">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white">{content.breadcrumbLabel}</span>
        </nav>
        <h1 className="headline-display text-5xl text-white sm:text-6xl lg:text-[76px]">
          {content.heading}
        </h1>
      </div>
    </section>
  );
}
