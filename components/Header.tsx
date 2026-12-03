"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { EXPERTISE_DROPDOWN, NAV_LINKS } from "@/lib/data";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setExpertiseOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-20 w-full border-b border-[#E2E6EA] transition-colors duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <Link
            href="#top"
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="Geotrix Home"
          >
            <Image
              src="/images/geotrix-logo.png"
              alt="GEOTRIX — Scaling Heights | HRS Aluglaze"
              width={240}
              height={42}
              priority
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-9"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) =>
              "hasDropdown" in item && item.hasDropdown ? (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setExpertiseOpen(true)}
                  onMouseLeave={() => setExpertiseOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setExpertiseOpen((prev) => !prev)}
                    aria-expanded={expertiseOpen}
                    className="flex items-center gap-1.5 py-2 text-sm font-medium text-[#41464D] transition-colors duration-200 hover:text-[#386A9B]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        expertiseOpen ? "rotate-180 text-[#386A9B]" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {expertiseOpen && (
                    <div className="absolute left-0 top-full w-64 pt-1">
                      <div className="border border-[#E5E9ED] bg-white py-2">
                        {EXPERTISE_DROPDOWN.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setExpertiseOpen(false)}
                            className="block px-5 py-2.5 text-sm font-normal text-[#41464D] transition-colors duration-150 hover:bg-[#F5F7F9] hover:text-[#386A9B]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="py-2 text-sm font-medium text-[#41464D] transition-colors duration-200 hover:text-[#386A9B]"
                >
                  {item.label}
                </Link>
              )
            )}

            <Link
              href="#contact"
              className="ml-2 inline-flex items-center justify-center rounded-[2px] bg-[#386A9B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2d5780]"
            >
              Enquire Now
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E9ED] text-[#41464D] transition-colors duration-200 hover:border-[#386A9B] hover:text-[#386A9B] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-[#41464D]/40 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`fixed right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-[#E5E9ED] bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-[#E2E6EA] px-6">
            <Image
              src="/images/geotrix-logo.png"
              alt="GEOTRIX"
              width={180}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E9ED] text-[#41464D]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.label} className="border-b border-[#E5E9ED] py-3">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-[#41464D] hover:text-[#386A9B]"
                  >
                    {item.label}
                  </Link>
                  {"hasDropdown" in item && item.hasDropdown && (
                    <ul className="mt-2 space-y-2 border-l border-[#E5E9ED] pl-4">
                      {EXPERTISE_DROPDOWN.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm text-[#777F87] hover:text-[#386A9B]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-[2px] bg-[#386A9B] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2d5780]"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
