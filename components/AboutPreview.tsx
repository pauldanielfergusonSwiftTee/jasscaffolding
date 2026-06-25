export default function AboutPreview() {
  return (
    <section id="about" className="bg-[#0F1113] px-5 py-20 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div
          className="min-h-[420px] rounded-[2rem] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/jas-truck.png')" }}
        />

        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#5B9F2A]">
            About JAS
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
            Trusted across the North West since 1990.
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-300">
            JAS Scaffolding has built its reputation on reliable service,
            experienced staff and safe scaffold solutions for domestic,
            commercial and industrial projects.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Established 1990",
              "Free quotations",
              "Commercial specialists",
              "Domestic projects",
              "Safety focused",
              "UK-wide coverage",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-bold"
              >
                <span className="mr-2 text-[#5B9F2A]">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}