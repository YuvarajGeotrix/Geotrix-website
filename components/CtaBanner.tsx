import Image from "next/image";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden border-b border-[#2B2F34] bg-[#41464D] py-24 lg:py-32">
      <Image
        src="/images/cta-evening-facade.jpg"
        alt="Evening architectural glass curtain wall facade"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[#41464D]/80"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 text-center lg:px-12">
        <h2 className="mx-auto max-w-3xl text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
          Have a Project in Mind?
        </h2>
        <p className="mx-auto mt-5 max-w-[58ch] text-base leading-[1.65] text-white/85 sm:text-lg">
          Let&apos;s work together to deliver innovative, reliable, and
          technically advanced building envelope solutions.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-[2px] bg-[#386A9B] px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2d5780]"
          >
            Discuss Your Project
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-[2px] border border-white bg-transparent px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#41464D]"
          >
            Contact Geotrix
          </Link>
        </div>
      </div>
    </section>
  );
}
