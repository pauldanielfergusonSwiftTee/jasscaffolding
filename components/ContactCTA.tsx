export default function ContactCTA() {
  return (
    <section id="contact" className="bg-[#0F1113] px-5 py-20 text-white lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#5B9F2A] p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-white/80">
              Free No-Obligation Quote
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
              Need scaffolding for your next project?
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
              Speak to JAS Scaffolding today for advice, availability and a
              free estimate.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-black/20 p-6">
            <a href="tel:01704507272" className="block text-3xl font-black">
              01704 507272
            </a>
            <a href="tel:07949731674" className="mt-3 block text-2xl font-bold">
              07949 731674
            </a>
            <a
              href="mailto:info@jasscaffolding.co.uk"
              className="mt-4 block break-all text-lg font-bold"
            >
              info@jasscaffolding.co.uk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}