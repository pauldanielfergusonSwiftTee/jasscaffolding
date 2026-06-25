const services = [
  {
    title: "Commercial Scaffolding",
    text: "Reliable scaffold solutions for commercial buildings, refurbishments, retail units and larger construction projects.",
    image: "/images/project-commercial.png",
  },
  {
    title: "Domestic Scaffolding",
    text: "Safe access for roof repairs, extensions, chimney work, rendering, painting and home improvement projects.",
    image: "/images/project-domestic.png",
  },
  {
    title: "Industrial Scaffolding",
    text: "Robust scaffolding support for demanding sites, complex access requirements and industrial environments.",
    image: "/images/workman-scaffold.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#07110b] px-5 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-emerald-400">
          What We Do
        </p>

        <div className="mt-4 max-w-3xl">
          <h2 className="text-4xl font-black tracking-tight md:text-6xl">
            Scaffolding for every type of project.
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-300">
            From private homes to commercial developments, JAS Scaffolding
            provides safe, practical and reliable access solutions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]"
            >
              <div
                className="h-64 bg-cover bg-center transition duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              <div className="p-7">
                <h3 className="text-2xl font-black">{service.title}</h3>
                <p className="mt-4 leading-7 text-zinc-300">{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}