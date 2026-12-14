"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "./Icons";

type Status = "idle" | "error" | "sent";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus("error");
      form.reportValidity();
      return;
    }
    // Static site: no backend, so we only confirm and reset the form.
    setStatus("sent");
    form.reset();
  };

  const field =
    "w-full border-0 border-b border-[#d4d4d4] bg-transparent pb-3 pt-2 text-[clamp(14px,1.15vw,20px)] text-[#0b0d0a] outline-none transition-colors duration-200 placeholder:text-[#6b6b6b] focus:border-[#0b0d0a]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-white text-[#0b0d0a]"
    >
      <div className="mx-auto w-full max-w-[1810px] px-[4.2%] py-[10%] sm:py-[5.5%]">
        <h2
          id="contact-heading"
          className="text-[clamp(44px,6.4vw,120px)] font-normal leading-[1] tracking-[-0.035em]"
        >
          Get In Touch
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-[6%] sm:grid-cols-[1fr_38%] sm:items-start sm:gap-[5%] lg:grid-cols-[1fr_40%]">
          {/* Form */}
          <div className="order-2 sm:order-1">
            <h3 className="text-[clamp(22px,2.6vw,46px)] font-medium leading-[1.1] tracking-[-0.02em]">
              Have a Quick Questions?
            </h3>
            <p className="mt-3 text-[clamp(13px,1.05vw,18px)] text-[#3d3d3d]">
              Drop message &amp; we&apos;ll come back to you asap
            </p>

            <form
              noValidate
              onSubmit={onSubmit}
              className="mt-8 flex flex-col gap-6 sm:mt-[6%]"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-[4%]">
                <label className="block">
                  <span className="sr-only">Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Name"
                    className={field}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Email"
                    className={field}
                  />
                </label>
              </div>

              <label className="block">
                <span className="sr-only">Message</span>
                <textarea
                  name="message"
                  required
                  rows={2}
                  placeholder="Write your message"
                  className={`${field} resize-none`}
                />
              </label>

              <label className="mt-2 flex cursor-pointer items-center gap-3 text-[clamp(13px,1.05vw,18px)]">
                <input
                  name="consent"
                  type="checkbox"
                  required
                  className="h-[18px] w-[18px] shrink-0 cursor-pointer rounded-[4px] border border-[#0b0d0a] accent-[#0b0d0a]"
                />
                <span>I agree on processing of my personal data</span>
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="velora-press inline-flex items-center gap-2 rounded-full bg-[#0b0d0a] px-6 py-3.5 text-[clamp(14px,1.1vw,19px)] font-medium text-white hover:bg-[#2a2c28]"
                >
                  Send Message
                  <ArrowUpRightIcon className="h-4 w-4" />
                </button>
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-[14px] ${
                    status === "error" ? "text-[#b3170d]" : "text-[#3d3d3d]"
                  }`}
                >
                  {status === "sent" && "Thanks! We'll be in touch soon."}
                  {status === "error" &&
                    "Please fill in every field and accept the checkbox."}
                </p>
              </div>
            </form>
          </div>

          {/* Portrait */}
          <div className="order-1 sm:order-2">
            <Image
              src="/images/contact-portrait.png"
              alt="Fashion portrait of a model in a dark hat and top against an orange backdrop"
              width={848}
              height={870}
              sizes="(max-width: 639px) 92vw, 38vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
