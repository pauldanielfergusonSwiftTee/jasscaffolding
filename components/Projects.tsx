const projects = [
  {
    title: "Commercial Scaffolding",
    location: "North West",
    image: "/images/project-commercial.png",
    text: "Large-scale access solutions for commercial sites, refurbishments and construction projects.",
  },
  {
    title: "Domestic Scaffolding",
    location: "Southport & Merseyside",
    image: "/images/project-domestic.png",
    text: "Safe, practical scaffolding for homes, extensions, roof work and property improvements.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0F1113] px-5 py-20 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#5B9F2A]">
              Featured Projects
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
              Real scaffold work. Real results.
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]"
            >
              <div
                className="h-80 bg-cover bg-center transition duration-700 group-hover:scale-105 md:h-[420px]"
                style={{ backgroundImage: `url('${project.image}')` }}
              />

              <div className="p-7">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-[#5B9F2A]">
                  {project.location}
                </p>
                <h3 className="mt-3 text-3xl font-black">{project.title}</h3>
                <p className="mt-4 leading-7 text-zinc-300">{project.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}