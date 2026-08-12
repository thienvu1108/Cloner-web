import type { SiteContent } from "@/types/cms";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  PhoneIcon,
  PinterestIcon,
  TiktokIcon,
  Wordmark,
  YoutubeIcon,
} from "@/components/icons";

const SOCIAL_ICONS: Record<
  string,
  React.ComponentType<{ width?: number; height?: number }>
> = {
  TikTok: TiktokIcon,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Youtube: YoutubeIcon,
  Pinterest: PinterestIcon,
  LinkedIn: LinkedinIcon,
};

export function Footer({ site }: { site: SiteContent }) {
  const { footer } = site;

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-16">
        {/* Top: brand + nav columns */}
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <div>
            <Wordmark
              text={site.brand.wordmark || site.brand.name}
              italic={site.brand.italic}
              className="text-[36px]"
            />
            <p className="headline-display mt-4 text-xl text-white">{footer.tagline}</p>
            <a
              href={site.phone.tel}
              className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-white/80"
            >
              <PhoneIcon width={18} height={18} />
              {site.phone.display}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Social */}
        {footer.social.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/15 pt-8">
            {footer.social.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  {Icon ? <Icon width={20} height={20} /> : social.label.slice(0, 1)}
                </a>
              );
            })}
          </div>
        )}

        {/* Bottom: utility + copyright */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.utility.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
