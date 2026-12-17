"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0D0D12]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[84px] w-full max-w-[1400px] items-center justify-between px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="The Write Content home">
          <Image
            src="/sites/digiket/twc/logo-white.png"
            alt="The Write Content"
            width={72}
            height={72}
            priority
            className="h-[46px] w-auto"
          />
          <span className="hidden font-[family-name:var(--font-poppins)] text-[15px] font-semibold tracking-[0.01em] text-white sm:block">
            The Write Content
          </span>
        </Link>

        <nav className="group/nav hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`group relative font-[family-name:var(--font-poppins)] text-[14px] font-medium transition-colors hover:text-white ${active ? "text-white" : "text-white/72"}`}
              >
                <span className="relative inline-block px-1 py-1">
                  <span className="relative z-10">{link.label}</span>
                  <svg
                    className={`pointer-events-none absolute -bottom-1 left-0 h-[10px] w-full transition-opacity duration-300 ${
                      active ? "opacity-100 group-hover/nav:opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    viewBox="0 0 140 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8C18 5 34 4 52 5C74 6 96 8 118 5C124 4 131 4 138 6"
                      stroke="#9FB0FF"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      className={`nav-circle-stroke ${active ? "nav-circle-stroke-active" : ""}`}
                    />
                  </svg>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="hidden font-[family-name:var(--font-poppins)] text-[12px] uppercase tracking-[0.18em] text-white/35 xl:block">Growth Marketing Partner</span>
          <Link
            href="/contact"
            className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#0727A3] px-7 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(7,39,163,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#10269D]"
          >
            Book a Free Strategy Call
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="14" viewBox="0 0 22 16" fill="none" aria-hidden="true">
            <path d="M1 1H21M1 8H21M1 15H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0D0D12]/96 px-6 py-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-[family-name:var(--font-poppins)] text-[16px] font-medium ${active ? "text-white" : "text-white/85"}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 inline-flex h-[52px] items-center justify-center rounded-full bg-[#0727A3] px-8 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Book a Free Strategy Call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
