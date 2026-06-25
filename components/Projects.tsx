"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Commercial Scaffold Projects",
    location: "North West",
    image: "/images/project-commercial.png",
    text: "Large-scale access solutions for commercial sites, refurbishments and construction projects.",
  },
  {
    title: "Domestic Scaffold Projects",
    location: "Southport & Merseyside",
    image: "/images/project-domestic.png",
    text: "Safe, practical scaffolding for homes, roof work, extensions and property improvements.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-black px-5 py-14 text-white md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#5B9F2A]">
            Featured Projects
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
            Real scaffold work. Real results.
          </h2>
        </div>

        <div className="grid gap-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="group grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0F1113] md:grid-cols-2"
            >
              <div
                className={`min-h-[280px] bg-cover bg-center transition duration-700 group-hover:scale-105 md:min-h-[430px] ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
                style={{ backgroundImage: `url('${project.image}')` }}
              />

              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="text-sm font-black uppercase tracking-[0.28em] text-[#5B9F2A]">
                  {project.location}
                </p>
                <h3 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-5 max-w-xl leading-8 text-zinc-300">
                  {project.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}