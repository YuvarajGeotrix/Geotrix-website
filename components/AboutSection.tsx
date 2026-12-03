import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#E2E6EA] bg-white py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* 5 Cols Image */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5E9ED] bg-[#F5F7F9]">
            <Image
              src="/images/about-facade.jpg"
              alt="Illuminated architectural curtain wall facade"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* 7 Cols Content */}
        <div className="lg:col-span-7 lg:pl-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
            WHO WE ARE
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#41464D]">
            Building the Future, One Facade at a Time.
          </h2>

          <div className="mt-7 space-y-5 text-base leading-[1.65] text-[#777F87] sm:text-[1.0625rem]">
            <p className="max-w-[62ch]">
              Formed in May 2011 by industry entrepreneurs each bringing over a
              decade of experience in the building envelope sector, GEOTRIX
              unites engineering, commercial management, manufacturing, project
              execution, and lifecycle maintenance under one roof.
            </p>
            <p className="max-w-[62ch]">
              Backed by international exposure and strategic joint-venture
              strength with HRS Aluglaze Pvt. Ltd., we operate as a one-stop
              service provider delivering building facades, fenestration,
              architectural precast, and facade engineering outsourcing to
              internationally accepted standards.
            </p>
          </div>

          <div className="mt-9">
            <Link
              href="#expertise"
              className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#41464D] transition-colors duration-200 hover:text-[#386A9B]"
            >
              <span>Discover Geotrix</span>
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
