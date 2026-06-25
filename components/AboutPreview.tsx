"use client";

import { motion } from "framer-motion";

export default function AboutPreview() {
  const points = [
    "Established 1990",
    "Free quotations",
    "Commercial specialists",
    "Domestic projects",
    "Safety focused",
    "UK-wide coverage",
  ];

  return (
    <section id="about" className="bg-[#0F1113] px-5 py-14 text-white md:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="min-h-[320px] rounded-[1.75rem] bg-cover bg-center md:min-h-[500px]"
          style={{ backgroundImage: "url('/images/jas-truck.png')" }}
        />

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#5B9F2A]">
            About JAS
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
            Trusted across the North West since 1990.
          </h2>

          <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
            JAS Scaffolding has built its reputation on reliable service,
            experienced staff and safe scaffold solutions for domestic,
            commercial and industrial projects.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm font-bold md:text-base"
              >
                <span className="mr-2 text-[#5B9F2A]">✓</span>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}