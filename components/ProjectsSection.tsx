"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  SPOTLIGHT_PROJECT,
  type ProjectTrack,
} from "@/lib/data";

type FilterOption = "All" | ProjectTrack;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Geotrix Executed",
  "Team Track Record",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects =
    activeFilter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.track === activeFilter);

  const showSpotlight =
    activeFilter === "All" || activeFilter === "Geotrix Executed";

  return (
    <section
      id="projects"
      className="border-b border-[#E2E6EA] bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
              OUR WORK
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#41464D]">
              Landmark Projects. Proven Expertise.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by execution record"
            className="inline-flex w-fit border border-[#E5E9ED] bg-[#F5F7F9] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors duration-200 ${
                    isActive
                      ? "bg-[#386A9B] text-white"
                      : "text-[#777F87] hover:text-[#41464D]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Feature Card (Full-Width 12-Col Showcase) */}
        {showSpotlight && (
          <div className="mt-14 grid grid-cols-1 border border-[#E5E9ED] bg-[#F5F7F9] lg:grid-cols-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E5E9ED] lg:col-span-8">
              <Image
                src={SPOTLIGHT_PROJECT.image}
                alt={SPOTLIGHT_PROJECT.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between border-t border-[#E5E9ED] bg-white p-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#386A9B]">
                    SPOTLIGHT PROJECT
                  </span>
                  <span className="border border-[#E5E9ED] bg-[#F5F7F9] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#41464D]">
                    Geotrix Project
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#41464D]">
                  {SPOTLIGHT_PROJECT.name}
                </h3>
                <p className="mt-2 text-sm text-[#777F87]">
                  {SPOTLIGHT_PROJECT.location}
                </p>
              </div>

              <dl className="mt-8 divide-y divide-[#E5E9ED] border-t border-[#E5E9ED]">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#777F87]">
                    Facade Area
                  </dt>
                  <dd className="tabular-nums text-sm font-semibold text-[#41464D]">
                    {SPOTLIGHT_PROJECT.area}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#777F87]">
                    System
                  </dt>
                  <dd className="text-right text-sm font-medium text-[#41464D]">
                    {SPOTLIGHT_PROJECT.system}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#777F87]">
                    Status
                  </dt>
                  <dd className="text-sm font-semibold text-[#386A9B]">
                    {SPOTLIGHT_PROJECT.status}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Secondary 3-Column Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col border border-[#E5E9ED] bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E9ED] bg-[#F5F7F9]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-[#41464D]">
                      {project.name}
                    </h3>
                    {(project.location || project.completion) && (
                      <p className="mt-1 text-sm text-[#777F87]">
                        {[project.location, project.completion]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>

                  <span
                    className={`shrink-0 border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${
                      project.badge === "Geotrix Project"
                        ? "border-[#386A9B]/30 bg-[#F5F7F9] text-[#386A9B]"
                        : "border-[#E5E9ED] bg-[#F5F7F9] text-[#777F87]"
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                {(project.system || project.area) && (
                  <p className="mt-4 border-t border-[#E5E9ED] pt-3 text-xs text-[#777F87]">
                    {[project.area, project.system].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-[2px] border border-[#41464D] px-8 py-3.5 text-sm font-medium text-[#41464D] transition-colors duration-200 hover:bg-[#41464D] hover:text-white"
          >
            Explore Our Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
