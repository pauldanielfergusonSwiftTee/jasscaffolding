const stats = [
  { value: "35+", label: "Years Experience" },
  { value: "1990", label: "Established" },
  { value: "UK", label: "Wide Coverage" },
  { value: "3", label: "Commercial • Industrial • Domestic" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#07110b] px-5 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-emerald-400/20 bg-white/[0.03] p-6"
          >
            <p className="text-4xl font-black text-emerald-400 md:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-bold uppercase tracking-wide text-zinc-300">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}