import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MANUFACTURING_CAPABILITIES } from "@/lib/data";

export function ManufacturingSection() {
  return (
    <section
      id="manufacturing"
      className="border-b border-[#E2E6EA] bg-[#F5F7F9] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left: Hosur Manufacturing Facility */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E5E9ED] bg-white">
            <Image
              src="/images/facility-hosur.jpg"
              alt="Aerial view of Geotrix Hosur Manufacturing Facility"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: Infrastructure & Capabilities Matrix */}
        <div className="lg:col-span-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
            OUR INFRASTRUCTURE
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#41464D]">
            Precision Manufacturing. Reliable Execution.
          </h2>
          <p className="mt-5 max-w-[62ch] text-base leading-[1.65] text-[#777F87] sm:text-[1.0625rem]">
            Located on a 2-acre leased plot in Hosur, Tamil Nadu, GEOTRIX&apos;s
            dedicated manufacturing campus integrates Unit-1 machining, Unit-2
            panel assembly, material storage and mock-up zones, steel
            fabrication, and quality control under disciplined operational
            workflows.
          </p>

          <div className="mt-8 border-t border-[#E2E6EA] pt-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#41464D]">
              Facility Capabilities
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {MANUFACTURING_CAPABILITIES.map((capability) => (
                <li
                  key={capability}
                  className="flex items-center gap-3 border-b border-[#E5E9ED] pb-2.5 text-sm text-[#41464D]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#386A9B]" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#41464D] transition-colors duration-200 hover:text-[#386A9B]"
            >
              <span>Explore Manufacturing</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
