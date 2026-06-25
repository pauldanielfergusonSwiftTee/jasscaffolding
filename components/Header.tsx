"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full border-b border-white/10 transition-all duration-300 ${
          scrolled
            ? "bg-[#0F1113]/95 shadow-2xl backdrop-blur-xl"
            : "bg-[#0F1113]/55 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 lg:px-8 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <a href="/" className="flex items-center">
            <Image
              src="/images/jas-logo.png"
              alt="JAS Scaffolding"
              width={190}
              height={85}
              priority
              className={`h-auto transition-all duration-300 ${
                scrolled ? "w-32 md:w-36" : "w-36 md:w-44"
              }`}
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-white transition hover:text-[#5B9F2A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:01704507272"
            className="hidden rounded-full bg-[#5B9F2A] px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-[#5B9F2A]/20 transition hover:-translate-y-0.5 hover:bg-[#6CBF33] sm:inline-flex"
          >
            Call Now
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-2xl text-white lg:hidden"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0F1113] px-6 py-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <Image
              src="/images/jas-logo.png"
              alt="JAS Scaffolding"
              width={170}
              height={80}
              className="h-auto w-36"
            />

            <button
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-3xl"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="mt-14 flex flex-col gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 pb-5 text-4xl font-black tracking-tight"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:01704507272"
            className="mt-10 flex w-full justify-center rounded-full bg-[#5B9F2A] px-6 py-4 text-sm font-black uppercase tracking-wide text-white"
          >
            Call JAS Now
          </a>
        </div>
      )}
    </>
  );
}