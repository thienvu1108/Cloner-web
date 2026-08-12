import type { HomeContent, SiteContent } from "@/types/cms";
import { PhoneIcon } from "@/components/icons";

export function PreFooterCTA({
  content,
  phone,
}: {
  content: HomeContent["preFooterCta"];
  phone: SiteContent["phone"];
}) {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:flex-row lg:justify-between lg:gap-10 lg:py-16 lg:text-left">
        <div>
          <p className="eyebrow text-white/90">{content.eyebrow}</p>
          <h2 className="headline-display mt-2 text-3xl text-white sm:text-4xl lg:text-[40px]">
            {content.heading}
          </h2>
          <p className="mt-3 text-lg text-white/90">{content.body}</p>
        </div>
        <a
          href={phone.tel}
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-bold text-brand transition-colors hover:bg-white/90"
        >
          <PhoneIcon width={22} height={22} />
          {phone.display}
        </a>
      </div>
    </section>
  );
}
