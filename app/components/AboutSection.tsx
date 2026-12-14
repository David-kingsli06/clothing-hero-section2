import Image from "next/image";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#0b0d0a] text-white"
    >
      <div className="mx-auto grid w-full max-w-[1810px] grid-cols-1 sm:aspect-[1810/760] sm:grid-cols-[53%_47%]">
        {/* Portrait (above text on mobile, right column on desktop/tablet) */}
        <div className="relative order-1 aspect-[1601/1263] w-full sm:order-2 sm:aspect-auto sm:h-full">
          <Image
            src="/images/portrait-orange.jpg"
            alt="Close-up fashion portrait of a model in an orange turtleneck against a warm orange backdrop"
            width={1601}
            height={1263}
            sizes="(max-width: 639px) 100vw, 47vw"
            className="velora-about-portrait-cut h-full w-full object-cover object-center"
          />
        </div>

        {/* Text block (below portrait on mobile, left column on desktop/tablet) */}
        <div className="order-2 flex flex-col justify-start bg-[#0b0d0a] px-[4.2%] py-12 sm:order-1 sm:py-0 sm:pl-[8%] sm:pr-[8%] sm:pt-[12%]">
          <h2
            id="about-heading"
            className="text-[clamp(56px,7.5vw,140px)] font-normal leading-[1] tracking-[-0.03em] text-white"
          >
            2025.
          </h2>
          <p className="mt-8 max-w-[76%] text-[clamp(16px,1.7vw,32px)] font-light leading-[1.6] text-[#d8d4cf] sm:mt-[12%] sm:max-w-[72%]">
            We design contemporary fashion that celebrates individuality. Every
            piece is crafted with care, blending trend forward style with the
            comfort you need for everyday.
          </p>
        </div>
      </div>
    </section>
  );
}
