"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Commercial",
    subtitle: "Scaffolding for active sites, refurbishments and commercial projects.",
    image: "/images/project-commercial.png",
  },
  {
    title: "Domestic",
    subtitle: "Safe access for roofing, extensions, repairs and home improvements.",
    image: "/images/project-domestic.png",
  },
  {
    title: "Industrial",
    subtitle: "Robust scaffold solutions for demanding sites and complex access.",
    image: "/images/workman-scaffold.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#0F1113] px-5 py-14 text-white md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-[#5B9F2A]">
          Services
        </p>

        <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
          Safe access solutions for every type of project.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03]"
            >
              <div
                className="h-52 bg-cover bg-center transition duration-700 group-hover:scale-105 md:h-72"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              <div className="p-6 md:p-7">
                <h3 className="text-3xl font-black tracking-tight md:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-300">
                  {service.subtitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}