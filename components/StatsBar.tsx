const stats = [
  { value: "35+", label: "Years Experience" },
  { value: "1990", label: "Established" },
  { value: "UK Wide", label: "Coverage" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#0F1113] px-5 py-8 text-white md:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl border-y border-white/10 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-5xl font-black tracking-tight text-[#5B9F2A] md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-black uppercase tracking-[0.22em] text-zinc-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}