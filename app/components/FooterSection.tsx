"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "./Icons";

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Why our brand", href: "#about" },
  { label: "Collections", href: "#collection" },
  { label: "Contact us", href: "#contact" },
];

const ABOUT = [
  { label: "Our company", href: "#about" },
  { label: "Our mission", href: "#about" },
  { label: "Blog", href: "#top" },
];

export function FooterSection() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSent(true);
    form.reset();
  };

  return (
    <footer className="velora-footer-bg w-full text-white">
      <div className="mx-auto flex min-h-[560px] w-full max-w-[1810px] flex-col px-[4.2%] pt-14 sm:aspect-[1344/788] sm:min-h-0 sm:pt-[4%]">
        <div className="grid flex-1 grid-cols-1 gap-12 sm:grid-cols-[1fr_44%] sm:gap-[8%]">
          {/* Left: statement + wordmark */}
          <div className="flex flex-col justify-between gap-12">
            <div>
              <h2 className="max-w-[16em] text-[clamp(24px,2.9vw,54px)] font-normal leading-[1.15] tracking-[-0.02em]">
                Accompany Your Days By Expressing Your Style With Fashion
              </h2>
              <p className="mt-4 text-[clamp(13px,1.05vw,19px)] text-[#d8d4cf]/85">
                Explore our selection of high quality fashion pieces Company
              </p>
            </div>
            <p
              aria-hidden="true"
              className="select-none text-[clamp(64px,12.3vw,230px)] font-medium leading-[0.8] tracking-[-0.04em] text-white"
            >
              ORIVEL
            </p>
          </div>

          {/* Right: link groups */}
          <div className="flex flex-col gap-10 text-[clamp(14px,1.15vw,21px)] sm:gap-[7%]">
            <div className="grid grid-cols-[34%_1fr] gap-4 sm:grid-cols-[30%_1fr]">
              <h3 className="font-medium">Company</h3>
              <div>
                <p className="max-w-[16em] font-medium leading-[1.25]">
                  Stay updated with the latest news and offers!
                </p>
                <form
                  noValidate
                  onSubmit={onSubmit}
                  className="mt-6 flex items-center gap-3 border-b border-white/35 pb-3 sm:mt-[9%]"
                >
                  <label className="min-w-0 flex-1">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={sent ? "Thanks for subscribing!" : "Send email to us"}
                      className="w-full bg-transparent text-[#d8d4cf] outline-none placeholder:text-[#d8d4cf]/85"
                    />
                  </label>
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="velora-press grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0b0d0a] hover:bg-[#ffd9b8] sm:h-11 sm:w-11"
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>

            <div className="grid grid-cols-[34%_1fr] gap-4 sm:grid-cols-[30%_1fr]">
              <h3 className="font-medium">Navigations</h3>
              <ul className="flex flex-col gap-3 text-[#d8d4cf]">
                {NAV.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="velora-nav-link">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-[34%_1fr] gap-4 sm:grid-cols-[30%_1fr]">
              <h3 className="font-medium">About us</h3>
              <ul className="flex flex-col gap-3 text-[#d8d4cf]">
                {ABOUT.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="velora-nav-link">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/20 py-6 text-[clamp(12px,0.95vw,17px)] text-[#d8d4cf] sm:mt-[3%] sm:flex-row sm:items-center sm:justify-between">
          <p>©2025 All Rights Reserved</p>
          <a href="mailto:hello@orivel.example" className="velora-nav-link self-start sm:self-auto">
            hello@orivel.example
          </a>
        </div>
      </div>
    </footer>
  );
}
