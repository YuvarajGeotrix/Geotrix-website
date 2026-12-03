import { KEY_METRICS, VALUE_PILLARS } from "@/lib/data";

export function MetricsSection() {
  return (
    <section className="border-y border-[#E5E9ED] bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Architectural Split Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
              PROVEN TRACK RECORD
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#41464D]">
              Experience That Builds Confidence.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[46ch] text-sm leading-[1.7] text-[#777F87] sm:text-base">
              Over a decade of facade engineering, manufacturing discipline, and
              large-scale building envelope delivery across India and Southeast
              Asia.
            </p>
          </div>
        </div>

        {/* Unified 4-Column Structural Matrix */}
        <div className="mt-14 grid grid-cols-1 border border-[#E5E9ED] sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric, idx) => {
            const pillar = VALUE_PILLARS[idx];
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={metric.label}
                className={`group relative flex flex-col justify-between bg-white p-8 transition-colors duration-200 hover:bg-[#F5F7F9]/60 lg:p-9 ${
                  idx !== 0 ? "border-t border-[#E5E9ED] sm:border-t-0" : ""
                } ${
                  idx % 2 !== 0 ? "sm:border-l sm:border-[#E5E9ED]" : ""
                } ${
                  idx >= 2 ? "sm:border-t sm:border-[#E5E9ED] lg:border-t-0" : ""
                } ${idx !== 0 ? "lg:border-l lg:border-[#E5E9ED]" : ""}`}
              >
                {/* Top hover precision rule */}
                <span
                  className="absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-[#386A9B] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />

                {/* Top KPI Block */}
                <div>
                  <span className="tabular-nums text-[11px] font-medium tracking-[0.14em] text-[#777F87]">
                    {indexLabel}
                  </span>

                  <div className="mt-5 flex items-baseline gap-2 whitespace-nowrap">
                    <span className="font-display tabular-nums text-[clamp(2.5rem,3.6vw,3.5rem)] font-light leading-none tracking-[-0.03em] text-[#41464D]">
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span className="text-sm font-normal tracking-[0.02em] text-[#777F87]">
                        {metric.unit}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm font-medium text-[#41464D]">
                    {metric.label}
                  </p>
                </div>

                {/* Bottom Paired Pillar */}
                {pillar && (
                  <div className="mt-8 border-t border-[#E5E9ED] pt-6">
                    <h3 className="text-sm font-semibold tracking-[-0.01em] text-[#41464D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#777F87] sm:text-[13px]">
                      {pillar.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
