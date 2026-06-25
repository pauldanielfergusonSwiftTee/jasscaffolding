export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-65 motion-safe:animate-[slowZoom_18s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: "url('/images/hero-commercial.jpg')" }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1113] via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pt-24 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.35em] text-[#5B9F2A] md:text-sm">
            Established 1990 • Southport • UK Wide
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-tight text-white md:text-8xl">
            Scaffolding built on experience.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-200 md:text-xl">
            Professional commercial, industrial and domestic scaffolding across
            Southport, Merseyside, the North West and throughout the UK.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-[#5B9F2A] px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-xl shadow-[#5B9F2A]/20 transition hover:-translate-y-1 hover:bg-[#6CBF33]"
            >
              Get a Free Quote
            </a>

            <a
              href="#projects"
              className="rounded-full border border-white/30 px-7 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:-translate-y-1 hover:border-[#5B9F2A] hover:text-[#5B9F2A]"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}