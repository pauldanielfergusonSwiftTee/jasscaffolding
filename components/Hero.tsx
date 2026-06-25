"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-black md:min-h-screen">
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-65 motion-safe:animate-[slowZoom_18s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: "url('/images/hero-commercial.jpg')" }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1113] via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-center px-5 pt-20 md:min-h-screen lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-4 text-xs font-black uppercase tracking-[0.32em] text-[#5B9F2A] md:text-sm">
            Established 1990 • Southport • UK Wide
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-tight text-white md:text-8xl">
            Scaffolding built on experience.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-200 md:text-xl md:leading-8">
            Professional commercial, industrial and domestic scaffolding across
            Southport, Merseyside, the North West and throughout the UK.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 md:gap-4">
            <a
              href="#contact"
              className="rounded-full bg-[#5B9F2A] px-6 py-4 text-xs font-black uppercase tracking-wide text-white shadow-xl shadow-[#5B9F2A]/20 transition hover:-translate-y-1 hover:bg-[#6CBF33] md:px-7 md:text-sm"
            >
              Get a Free Quote
            </a>

            <a
              href="#projects"
              className="rounded-full border border-white/30 px-6 py-4 text-xs font-black uppercase tracking-wide text-white transition hover:-translate-y-1 hover:border-[#5B9F2A] hover:text-[#5B9F2A] md:px-7 md:text-sm"
            >
              View Projects
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[0.25em] text-white/60 md:block">
        Scroll
        <div className="mx-auto mt-2 h-8 w-px bg-white/30" />
      </div>
    </section>
  );
}