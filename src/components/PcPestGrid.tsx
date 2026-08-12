import Image from "next/image";
import type { PestCard } from "@/types/cms";
import { ArrowRightIcon } from "@/components/icons";

export function PcPestGrid({ pests }: { pests: PestCard[] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {pests.map((pest) => (
            <a
              key={pest.label}
              href={pest.href}
              className="group flex items-center gap-4 rounded-xl border border-border bg-white p-4 transition-all hover:border-brand hover:shadow-md"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand">
                <Image
                  src={pest.icon}
                  alt={pest.label}
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
              </span>
              <span className="flex-1 text-[15px] font-semibold text-ink">
                {pest.label}
              </span>
              <ArrowRightIcon
                width={18}
                height={18}
                className="shrink-0 text-neutral-300 transition-colors group-hover:text-brand"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
