"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownIcon,
  CloseIcon,
  InstagramIcon,
  MenuIcon,
  XIcon,
  YouTubeIcon,
} from "./Icons";

const MOBILE_LINKS = [
  { label: "Home", href: "#top" },
  { label: "New Arrivals", href: "#collection" },
  { label: "Clothing", href: "#collection" },
  { label: "Brands", href: "#about" },
  { label: "Services", href: "#about" },
];

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const scrollToCollection = () => {
    const el = document.getElementById("collection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      aria-label="ORIVEL Hero"
      className="velora-hero-bg relative w-full min-h-[100svh] sm:aspect-[16/10] sm:max-h-[1150px] overflow-hidden text-white"
    >
      {/* Centered container keeping gradient full-bleed while aligning content edges */}
      <div className="relative mx-auto h-full min-h-[100svh] sm:min-h-0 w-full max-w-[1810px]">
        {/* Header */}
        <header className="absolute inset-x-0 top-0 z-40 px-[4.2%] pt-5 sm:pt-[3%]">
          <nav
            aria-label="Primary"
            className="flex items-start justify-between text-[clamp(14px,1.15vw,22px)] leading-[1.5]"
          >
            {/* Mobile header (<640px) */}
            <div className="flex w-full items-center justify-between sm:hidden">
              <a
                href="#top"
                className="text-[20px] font-bold tracking-[-0.01em] text-white"
              >
                ORIVEL
              </a>
              <div className="flex items-center gap-4">
                <a
                  href="#collection"
                  className="text-[14px] font-normal text-white"
                >
                  Cart (2)
                </a>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMenuOpen(true)}
                  className="velora-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm"
                >
                  <MenuIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Desktop & Tablet header (>=640px) */}
            <div className="hidden w-full items-start sm:grid sm:grid-cols-[1fr_auto_1fr] lg:grid-cols-[26%_1fr_14%_14%]">
              {/* Left vertical nav */}
              <ul className="flex flex-col items-start gap-0.5 font-normal">
                <li>
                  <a href="#top" className="velora-nav-link">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#collection" className="velora-nav-link">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="#collection" className="velora-nav-link">
                    Clothing
                  </a>
                </li>
              </ul>

              {/* Center wordmark */}
              <div className="flex justify-center lg:pr-[6%]">
                <a
                  href="#top"
                  className="text-[clamp(20px,1.8vw,34px)] font-bold leading-none tracking-[-0.01em] text-white"
                >
                  ORIVEL
                </a>
              </div>

              {/* Tablet right column (Services + Cart/Brands wrapped) */}
              <div className="flex flex-wrap items-start justify-end gap-x-6 gap-y-1 text-right lg:hidden">
                <a href="#about" className="velora-nav-link">
                  Services
                </a>
                <div className="flex flex-col items-end gap-0.5">
                  <a href="#collection" className="velora-nav-link">
                    Cart (2)
                  </a>
                  <a href="#about" className="velora-nav-link">
                    Brands
                  </a>
                </div>
              </div>

              {/* Desktop right-center: Services */}
              <div className="hidden lg:flex lg:justify-start">
                <a href="#about" className="velora-nav-link">
                  Services
                </a>
              </div>

              {/* Desktop far-right: Cart (2) over Brands */}
              <ul className="hidden flex-col items-end gap-0.5 text-right lg:flex">
                <li>
                  <a href="#collection" className="velora-nav-link">
                    Cart (2)
                  </a>
                </li>
                <li>
                  <a href="#about" className="velora-nav-link">
                    Brands
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </header>

        {/* Mobile full-screen menu overlay */}
        {menuOpen && (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0b0d0a]/98 px-[6%] py-6 text-white backdrop-blur-md sm:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-bold tracking-[-0.01em]">
                ORIVEL
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="velora-press inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <ul className="flex flex-col gap-6 text-[36px] font-normal leading-none tracking-[-0.02em]">
              {MOBILE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="inline-block transition-opacity duration-200 hover:opacity-70"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#d8d4cf]">New Collection 2025</p>
          </div>
        )}

        {/* Model portrait */}
        <div className="anim-hero-model pointer-events-none absolute left-1/2 top-[10%] z-10 w-[125%] max-w-[1180px] -translate-x-1/2 sm:top-[7%] sm:w-[64%] lg:top-[6%] lg:w-[58%]">
          <Image
            src="/images/model-sunglasses.jpg"
            alt="Model wearing sculptural sunglasses and a dark leather jacket against an orange-red gradient"
            width={1804}
            height={1443}
            priority
            sizes="(max-width: 639px) 125vw, (max-width: 1023px) 64vw, 58vw"
            className="velora-hero-model-mask h-auto w-full object-cover object-top"
          />
        </div>

        {/* Soft amber glow rising over bottom edge & leather jacket */}
        <div
          aria-hidden="true"
          className="velora-hero-bottom-glow pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[32%]"
        />

        {/* Vertical social pill */}
        <aside
          aria-label="Social media"
          className="absolute left-[4.2%] top-[34%] z-30 hidden flex-col items-center gap-2 rounded-full bg-white/[0.18] px-1.5 py-2 backdrop-blur-md sm:flex"
        >
          <a
            href="#top"
            aria-label="Instagram"
            className="velora-social-item velora-press flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-white transition-colors duration-200 lg:h-9 lg:w-9"
          >
            <InstagramIcon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
          </a>
          <a
            href="#top"
            aria-label="YouTube"
            className="velora-social-item velora-press flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors duration-200 lg:h-9 lg:w-9"
          >
            <YouTubeIcon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" />
          </a>
          <a
            href="#top"
            aria-label="X"
            className="velora-social-item velora-press flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors duration-200 lg:h-9 lg:w-9"
          >
            <XIcon className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
          </a>
        </aside>

        {/* Right stat */}
        <div className="anim-hero-delayed absolute right-[6%] top-[44%] z-30 hidden sm:left-[74%] sm:right-auto sm:top-[45%] sm:block">
          <p className="text-[clamp(32px,3vw,58px)] font-light leading-none tracking-[-0.02em]">
            320k
          </p>
          <p className="mt-1 text-[clamp(12px,1.05vw,20px)] font-normal text-white/95">
            Influenced people
          </p>
        </div>

        {/* Desktop & Tablet Headline + intro copy */}
        <div className="relative z-20 flex min-h-[100svh] flex-col justify-end px-[4.2%] pb-8 pt-24 sm:static sm:min-h-0 sm:p-0">
          <h1 className="text-[11vw] font-normal leading-[1.0] tracking-[-0.02em] sm:absolute sm:z-20 sm:left-[4.2%] sm:top-[58%] sm:text-[clamp(40px,5.7vw,108px)] lg:top-[59%]">
            <span className="anim-hero-line-1 block">Where Fashion</span>
            <span className="anim-hero-line-2 block">Meets Expression.</span>
          </h1>

          {/* Desktop/Tablet thin line + 3-line paragraph */}
          <div className="anim-hero-delayed hidden sm:absolute sm:z-20 sm:left-[4.2%] sm:top-[82%] sm:flex sm:w-[44%] sm:items-start sm:gap-[8%] lg:top-[82.5%] lg:w-[42%]">
            <span
              aria-hidden="true"
              className="mt-[0.7em] block h-px w-[22%] shrink-0 bg-white/85"
            />
            <p className="text-[clamp(12px,1.05vw,19px)] font-normal leading-[1.45] text-white/95">
              Explore a collection designed to blend modern
              <br className="hidden lg:block" /> trends with timeless comfort
              <br className="hidden lg:block" /> crafted for the confident
            </p>
          </div>

          {/* Mobile intro + stat + New Collection */}
          <div className="anim-hero-delayed mt-5 flex flex-col gap-5 sm:hidden">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-2.5 block h-px w-10 shrink-0 bg-white/85"
              />
              <p className="max-w-[260px] text-[13px] font-normal leading-[1.45] text-white/95">
                Explore a collection designed to blend modern trends with
                timeless comfort crafted for the confident
              </p>
            </div>
            <div className="flex items-end justify-between border-t border-white/25 pt-4">
              <div>
                <p className="text-[32px] font-light leading-none tracking-[-0.02em]">
                  320k
                </p>
                <p className="mt-1 text-[12px] text-white/90">
                  Influenced people
                </p>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-right text-[13px] leading-[1.3]">
                  New Collection
                  <br />
                  2025
                </p>
                <button
                  type="button"
                  aria-label="Scroll to collection"
                  onClick={scrollToCollection}
                  className="velora-press velora-down-btn flex h-12 w-9 items-center justify-center rounded-full border border-white text-white"
                >
                  <ArrowDownIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop/Tablet bottom-right New Collection + Arrow pill button */}
        <div className="anim-hero-delayed hidden sm:absolute sm:left-[79%] sm:top-[70%] sm:z-30 sm:flex sm:flex-col sm:items-start sm:gap-3 lg:top-[71%]">
          <p className="text-[clamp(14px,1.25vw,24px)] font-normal leading-[1.3]">
            New Collection
            <br />
            2025
          </p>
          <button
            type="button"
            aria-label="Scroll to collection"
            onClick={scrollToCollection}
            className="velora-press velora-down-btn mt-1 flex h-[clamp(52px,5.2vw,96px)] w-[clamp(38px,3.6vw,68px)] items-center justify-center rounded-full border border-white text-white"
          >
            <ArrowDownIcon className="h-[clamp(18px,1.6vw,28px)] w-[clamp(18px,1.6vw,28px)]" />
          </button>
        </div>
      </div>
    </section>
  );
}
