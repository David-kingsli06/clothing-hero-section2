"use client";

import Image from "next/image";
import { useInView } from "./useInView";

export function LookbookSection() {
  const { ref, isVisible } = useInView<HTMLElement>(0.15);

  return (
    <section
      id="lookbook"
      ref={ref}
      aria-label="Lookbook"
      className="relative w-full overflow-hidden bg-[#0b0d0a] text-white"
    >
      {/* =================================================================
          DESKTOP & TABLET COMPOSITION (>=640px)
          Aspect ratio matches reference-upright.jpg (1810:1725)
          ================================================================= */}
      <div className="relative mx-auto hidden w-full max-w-[1810px] aspect-[1810/1725] sm:block">
        {/* Top black band: 0% to 34% */}
        <div className="relative h-[34%] w-full bg-[#0b0d0a]">
          {/* Vertical label: x=4.8%, y=8.4%-26.4% of total => top 24.7%, h 52.9% of top band */}
          <div
            aria-hidden="true"
            className="velora-vertical-label absolute left-[4.8%] top-[24.7%] flex h-[52.9%] items-center gap-4 text-[clamp(10px,0.9vw,16px)] font-light uppercase tracking-[0.08em] text-[#8a8782]"
          >
            <span>COLLECTION</span>
            <span className="h-12 w-px bg-[#8a8782]/70 lg:h-20" />
            <span>01</span>
          </div>

          {/* Three short dashes: x=26%-32%, y=26.4% of total => top 77.6% of top band */}
          <div
            aria-hidden="true"
            className="absolute left-[26%] top-[77.6%] flex w-[6%] items-center gap-[12%]"
          >
            <span className="block h-[2px] flex-1 bg-white" />
            <span className="block h-[2px] flex-1 bg-[#6b6b6b]" />
            <span className="block h-[2px] flex-1 bg-[#6b6b6b]" />
          </div>

          {/* Fabric swatch: x=53%-100%, height 14% of total => 41.2% of top band */}
          <div className="pointer-events-none absolute right-0 top-0 h-[41.2%] w-[47%]">
            <Image
              src="/images/fabric-knit.png"
              alt="Close-up texture of orange knitwear fabric"
              width={1614}
              height={463}
              sizes="47vw"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Editorial statement: x=60%-95%, y=20%-26.5% of total => top 58.8% of top band */}
          <p className="absolute left-[60%] right-[5%] top-[58.8%] text-[clamp(12px,1.28vw,23px)] font-light leading-[1.68] text-[#d8d4cf]">
            To redefine everyday style with effortless versatile and expressive
            fashion. We create wearable art that empowers you to step out boldly
            and confidently every day, everywhere.
          </p>
        </div>

        {/* Orange panel: 34% to 92% (height 58% of total) */}
        <div className="velora-lookbook-bg relative h-[58%] w-full overflow-hidden">
          {/* Center model profile: x=51%, hair top y=37% => ~5.2% into panel */}
          <div
            className="pointer-events-none absolute bottom-0 left-[51%] z-10 w-[52%] -translate-x-1/2"
            style={{ top: "2%" }}
          >
            <Image
              src="/images/model-profile.jpg"
              alt="Editorial side profile portrait of a model lit in warm orange tones"
              width={1386}
              height={1453}
              sizes="52vw"
              className="velora-profile-mask h-full w-full object-cover object-top"
            />
          </div>

          {/* Teal card (already tilted in PNG): x=4%-30%, y=42.6%-68% => top 14.8%, h 43.8% of panel */}
          <div
            className={`anim-lookbook-card ${
              isVisible ? "is-visible" : ""
            } pointer-events-none absolute left-[4%] top-[14.8%] z-20 h-[43.8%] w-[26%]`}
          >
            <Image
              src="/images/card-teal-portrait.png"
              alt="Tilted lookbook portrait with teal and warm red lighting"
              width={921}
              height={864}
              sizes="26vw"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Red-hat card (already tilted in PNG): x=72%-96%, y=58.5%-86% => top 42.2%, h 47.4% of panel */}
          <div
            className={`anim-lookbook-card anim-lookbook-card-delay ${
              isVisible ? "is-visible" : ""
            } pointer-events-none absolute left-[72%] top-[42.2%] z-20 h-[47.4%] w-[24%]`}
          >
            <Image
              src="/images/card-red-hat.png"
              alt="Tilted lookbook portrait featuring a red hat with light trails"
              width={836}
              height={655}
              sizes="24vw"
              className="h-full w-full object-contain"
            />
          </div>

          {/* SEASON 2025: above teal card in z-order, left x=4.2%, y=38.5% => top 7.8% of panel */}
          <p className="absolute left-[4.2%] top-[7.8%] z-30 text-[clamp(28px,5.6vw,100px)] font-normal leading-[0.98] tracking-[-0.02em] text-white">
            SEASON
            <br />
            2025
          </p>

          {/* LOOKBOOK massive wordmark flush on bottom edge (y=92%) */}
          <h2
            aria-label="Lookbook"
            className={`anim-lookbook-word ${
              isVisible ? "is-visible" : ""
            } pointer-events-none absolute inset-x-0 bottom-0 z-40 flex select-none items-end justify-between whitespace-nowrap px-[0.2%] font-medium leading-[0.76] tracking-[-0.03em] text-white`}
            style={{ fontSize: "clamp(78px, 18.2vw, 330px)" }}
          >
            <span aria-hidden="true">LOOK</span>
            <span aria-hidden="true" className="inline-flex">
              B<span className="velora-outline-o">O</span>O
              <span className="ml-[0.01em]">K</span>
            </span>
          </h2>
        </div>

        {/* Bottom black band: 92% to 100% */}
        <div className="h-[8%] w-full bg-[#0b0d0a]" aria-hidden="true" />
      </div>

      {/* =================================================================
          MOBILE STACKED LAYOUT (<640px)
          Order: orange panel first -> black text section -> fabric swatch
          ================================================================= */}
      <div className="block sm:hidden">
        {/* Orange panel */}
        <div className="velora-lookbook-bg relative w-full overflow-hidden pt-10">
          <p className="relative z-30 px-[4.2%] text-[38px] font-normal leading-[0.96] tracking-[-0.02em] text-white">
            SEASON
            <br />
            2025
          </p>

          <div className="relative mt-[-12%] h-[360px] w-full">
            <Image
              src="/images/model-profile.jpg"
              alt="Editorial side profile portrait of a model lit in warm orange tones"
              width={1386}
              height={1453}
              sizes="100vw"
              className="velora-profile-mask mx-auto h-full w-[92%] object-cover object-top"
            />

            {/* Teal card ~38% width */}
            <div className="pointer-events-none absolute left-[2%] top-[8%] z-20 w-[38%]">
              <Image
                src="/images/card-teal-portrait.png"
                alt="Tilted lookbook portrait with teal and warm red lighting"
                width={921}
                height={864}
                sizes="38vw"
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Red-hat card ~38% width */}
            <div className="pointer-events-none absolute bottom-[8%] right-[2%] z-20 w-[38%]">
              <Image
                src="/images/card-red-hat.png"
                alt="Tilted lookbook portrait featuring a red hat with light trails"
                width={836}
                height={655}
                sizes="38vw"
                className="h-auto w-full object-contain"
              />
            </div>

            {/* LOOKBOOK full width */}
            <h2
              aria-label="Lookbook"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex select-none items-end justify-between whitespace-nowrap px-[1%] text-[17.5vw] font-medium leading-[0.78] tracking-[-0.03em] text-white"
            >
              <span aria-hidden="true">LOOK</span>
              <span aria-hidden="true">
                B<span className="velora-outline-o">O</span>OK
              </span>
            </h2>
          </div>
        </div>

        {/* Black text section */}
        <div className="bg-[#0b0d0a] px-[4.2%] py-10">
          <div className="mb-4 flex items-center gap-3 text-[11px] font-light uppercase tracking-[0.08em] text-[#8a8782]">
            <span>COLLECTION</span>
            <span className="h-px w-8 bg-[#8a8782]/70" />
            <span>01</span>
          </div>
          <p className="text-[15px] font-light leading-[1.68] text-[#d8d4cf]">
            To redefine everyday style with effortless versatile and expressive
            fashion. We create wearable art that empowers you to step out boldly
            and confidently every day, everywhere.
          </p>
          <div className="mt-6 flex w-16 items-center gap-2" aria-hidden="true">
            <span className="block h-[2px] flex-1 bg-white" />
            <span className="block h-[2px] flex-1 bg-[#6b6b6b]" />
            <span className="block h-[2px] flex-1 bg-[#6b6b6b]" />
          </div>
        </div>

        {/* Fabric swatch */}
        <div className="w-full bg-[#0b0d0a] pb-6">
          <Image
            src="/images/fabric-knit.png"
            alt="Close-up texture of orange knitwear fabric"
            width={1614}
            height={463}
            sizes="100vw"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
