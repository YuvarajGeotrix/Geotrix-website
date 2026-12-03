import Image from "next/image";
import Link from "next/link";
import { CORPORATE_CONTACT, EXPERTISE_DROPDOWN } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#2B2F34] text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <div className="inline-block bg-white px-4 py-2.5">
              <Image
                src="/images/geotrix-logo.png"
                alt="GEOTRIX — Scaling Heights | HRS Aluglaze"
                width={200}
                height={35}
                className="h-7 w-auto object-contain"
              />
            </div>
            <p className="mt-6 max-w-xs text-sm font-medium leading-relaxed text-white">
              Engineering Facades. Elevating Architecture.
            </p>
            <p className="mt-2 text-xs text-[#A0A8B0]">
              {CORPORATE_CONTACT.company} ({CORPORATE_CONTACT.family})
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A0A8B0]">
              <li>
                <Link href="#top" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#expertise"
                  className="transition-colors hover:text-white"
                >
                  Expertise
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="transition-colors hover:text-white"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#manufacturing"
                  className="transition-colors hover:text-white"
                >
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Expertise */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Expertise
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A0A8B0]">
              {EXPERTISE_DROPDOWN.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#A0A8B0]">
              <div>
                <p className="font-semibold text-white">
                  {CORPORATE_CONTACT.headOffice.label}
                </p>
                <p className="mt-1">{CORPORATE_CONTACT.headOffice.address}</p>
                <p className="mt-1 tabular-nums text-white">
                  <a
                    href="tel:+917926306595"
                    className="transition-colors hover:text-[#7fb1e0]"
                  >
                    {CORPORATE_CONTACT.headOffice.phone}
                  </a>
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">
                  {CORPORATE_CONTACT.facility.label}
                </p>
                <p className="mt-1">{CORPORATE_CONTACT.facility.address}</p>
                <p className="mt-1 tabular-nums text-white">
                  <a
                    href="tel:+914344248700"
                    className="transition-colors hover:text-[#7fb1e0]"
                  >
                    {CORPORATE_CONTACT.facility.phone}
                  </a>
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">
                  {CORPORATE_CONTACT.singapore.name}
                </p>
                <p className="mt-1">{CORPORATE_CONTACT.singapore.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-[#A0A8B0] sm:flex-row sm:items-center lg:px-12">
          <p>
            © 2026 {CORPORATE_CONTACT.company}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#top" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#contact" className="transition-colors hover:text-white">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
