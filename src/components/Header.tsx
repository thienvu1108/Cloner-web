"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/cms";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  Wordmark,
} from "@/components/icons";

export function Header({ site }: { site: SiteContent }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const wordmark = site.brand.wordmark || site.brand.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-300",
        scrolled ? "shadow-[0_2px_12px_rgba(0,0,0,0.10)]" : "shadow-none"
      )}
    >
      {/* Utility bar */}
      <div className="hidden bg-ink text-white lg:block">
        <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-end gap-6 px-6 text-[13px]">
          {site.topBar.map((item) => (
            <a key={item.label} href={item.href} className="hover:text-white/80">
              {item.label}
            </a>
          ))}
          <a
            href={site.phone.tel}
            className="flex items-center gap-1.5 font-semibold text-white"
          >
            <PhoneIcon width={15} height={15} />
            {site.phone.display}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:h-20">
        <Link href="/" aria-label={`${site.brand.name} home`} className="flex items-center">
          <Wordmark
            text={wordmark}
            italic={site.brand.italic}
            className="text-[28px] lg:text-[34px]"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {site.primaryNav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-1 text-[15px] font-medium text-ink transition-colors hover:text-brand"
            >
              {item.label}
              <ChevronDownIcon width={15} height={15} className="text-neutral-400" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-4">
          <button
            aria-label="Search"
            className="hidden text-ink transition-colors hover:text-brand lg:block"
          >
            <SearchIcon width={22} height={22} />
          </button>
          <a
            href={site.primaryCta.href}
            className="hidden rounded-full bg-brand px-6 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-dark lg:inline-block"
          >
            {site.primaryCta.label}
          </a>
          <a
            href={site.phone.tel}
            aria-label={`Call ${site.phone.display}`}
            className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white lg:hidden"
          >
            <PhoneIcon width={16} height={16} />
            Call
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="text-ink lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Wordmark text={wordmark} italic={site.brand.italic} className="text-[28px]" />
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </button>
          </div>
          <nav className="flex flex-col divide-y divide-border px-4">
            {site.primaryNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center justify-between py-4 text-lg font-medium text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ChevronDownIcon className="-rotate-90 text-neutral-400" />
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 p-4">
            <a
              href={site.primaryCta.href}
              className="rounded-full bg-brand py-3 text-center font-semibold text-white"
            >
              {site.primaryCta.label}
            </a>
            <a
              href={site.phone.tel}
              className="flex items-center justify-center gap-2 rounded-full border border-ink py-3 text-center font-semibold text-ink"
            >
              <PhoneIcon width={18} height={18} />
              {site.phone.display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
