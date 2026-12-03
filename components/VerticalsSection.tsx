import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_VERTICALS } from "@/lib/data";

export function VerticalsSection() {
  const anchorIds = [
    "expertise-facades",
    "expertise-precast",
    "expertise-engineering",
  ];

  return (
    <section
      id="expertise"
      className="border-b border-[#E2E6EA] bg-[#F5F7F9] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
            WHAT WE DO
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#41464D]">
            Integrated Solutions. Complete Expertise.
          </h2>
          <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-[#777F87] sm:text-[1.0625rem]">
            GEOTRIX operates across three specialized facade verticals,
            combining engineering precision and partner capabilities to deliver
            complex building envelopes at scale.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {BUSINESS_VERTICALS.map((vertical, idx) => (
            <article
              key={vertical.index}
              id={anchorIds[idx]}
              className="flex flex-col border border-[#E5E9ED] bg-white"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#E5E9ED] bg-[#F5F7F9]">
                <Image
                  src={vertical.image}
                  alt={vertical.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
                    {vertical.index} / {vertical.title}
                  </p>
                  <p className="mt-4 text-base leading-[1.65] text-[#777F87]">
                    {vertical.summary}
                  </p>

                  {vertical.capabilities && (
                    <ul className="mt-6 space-y-2 border-t border-[#E5E9ED] pt-5 text-sm text-[#41464D]">
                      {vertical.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-2.5">
                          <span className="h-1 w-1 shrink-0 bg-[#386A9B]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 border-t border-[#E5E9ED] pt-5">
                  <Link
                    href={vertical.href}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#41464D] transition-colors duration-200 hover:text-[#386A9B]"
                  >
                    <span>{vertical.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
