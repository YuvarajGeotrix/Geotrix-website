import {
  Compass,
  Factory,
  PackageCheck,
  Ruler,
  Wrench,
} from "lucide-react";
import { PROCESS_STEPS, type ProcessStep } from "@/lib/data";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const props = { className: "h-4 w-4 text-[#386A9B]", strokeWidth: 1.5 };
  switch (name) {
    case "compass":
      return <Compass {...props} />;
    case "drafting":
      return <Ruler {...props} />;
    case "package":
      return <PackageCheck {...props} />;
    case "factory":
      return <Factory {...props} />;
    case "wrench":
      return <Wrench {...props} />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#E2E6EA] bg-[#F5F7F9] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
            OUR PROCESS
          </p>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#41464D]">
            From Concept to Completion.
          </h2>
        </div>

        {/* Desktop 5-Step Horizontal Architectural Rail */}
        <div className="relative mt-16 hidden lg:block">
          <div
            className="absolute left-0 right-0 top-6 h-px bg-[#E2E6EA]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-5 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="relative pt-0">
                <div className="relative z-10 flex h-12 w-fit items-center gap-3 border border-[#E5E9ED] bg-white px-3.5">
                  <span className="tabular-nums text-xs font-semibold tracking-[0.12em] text-[#386A9B]">
                    {item.step}
                  </span>
                  <span className="h-3.5 w-px bg-[#E2E6EA]" />
                  <StepIcon name={item.iconName} />
                </div>

                <h3 className="mt-7 text-base font-semibold leading-snug text-[#41464D]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#777F87]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Stepper */}
        <div className="relative mt-12 space-y-8 border-l border-[#E2E6EA] pl-7 lg:hidden">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="relative">
              <div className="absolute -left-[35px] top-0.5 flex h-4 w-4 items-center justify-center border border-[#386A9B] bg-white">
                <span className="h-1.5 w-1.5 bg-[#386A9B]" />
              </div>
              <div className="flex items-center gap-2.5">
                <span className="tabular-nums text-xs font-semibold tracking-[0.12em] text-[#386A9B]">
                  {item.step}
                </span>
                <StepIcon name={item.iconName} />
              </div>
              <h3 className="mt-2 text-base font-semibold text-[#41464D]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.65] text-[#777F87]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
