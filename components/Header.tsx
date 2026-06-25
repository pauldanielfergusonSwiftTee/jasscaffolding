"use client";

import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0F1113]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="/" className="flex items-center">
            <Image
              src="/images/jas-logo.png"
              alt="JAS Scaffolding"
              width={180}
              height={80}
              priority
              className="h-auto w-36 md:w-44"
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
            className="hidden rounded-full bg-[#5B9F2A] px-6 py-3 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#6CBF33] sm:inline-flex"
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
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-2xl"
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 pb-5 text-4xl font-black"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:01704507272"
            className="mt-12 flex w-full justify-center rounded-full bg-[#5B9F2A] px-6 py-4 text-sm font-black uppercase tracking-wide text-white"
          >
            Call JAS Now
          </a>
        </div>
      )}
    </>
  );
}