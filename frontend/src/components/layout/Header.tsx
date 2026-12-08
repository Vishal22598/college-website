"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Faculty", href: "/faculty" },
  { name: "Admissions", href: "/admissions" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href;
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top contact bar */}
      <div className="hidden bg-slate-900 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919999999999"
              className="flex items-center gap-2 transition hover:text-amber-400"
            >
              <Phone size={15} aria-hidden="true" />
              <span>+91 99999 99999</span>
            </a>

            <a
              href="mailto:info@college.com"
              className="flex items-center gap-2 transition hover:text-amber-400"
            >
              <Mail size={15} aria-hidden="true" />
              <span>info@college.com</span>
            </a>
          </div>

          <span>Admissions Open</span>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex min-h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
              CI
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                College Institute
              </h1>
              <p className="text-xs text-slate-500">
                Excellence in Education
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-5"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap border-b-2 py-2 text-sm font-medium transition ${
                    active
                      ? "border-amber-500 text-amber-600"
                      : "border-transparent text-slate-700 hover:border-amber-500 hover:text-amber-600"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/admissions"
              className="whitespace-nowrap rounded-md bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="rounded-md p-2 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 lg:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={28} aria-hidden="true" />
            ) : (
              <Menu size={28} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-4 py-3"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-md border-l-4 px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "border-amber-500 bg-amber-50 text-amber-700"
                      : "border-transparent text-slate-700 hover:bg-slate-50 hover:text-amber-600"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/admissions"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 rounded-md bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Apply Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
