export default function ContactCTA() {
  return (
    <section id="contact" className="bg-[#0F1113] px-5 py-14 text-white md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-[#5B9F2A] p-7 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.32em] text-white/80 md:text-sm">
              Free No-Obligation Quote
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
              Need scaffolding for your next project?
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 md:text-lg md:leading-8">
              Speak to JAS Scaffolding today for advice, availability and a
              free estimate.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-black/20 p-6">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-white/70">
              Contact
            </p>

            <a href="tel:01704507272" className="mt-4 block text-4xl font-black tracking-tight">
              01704 507272
            </a>
            <a href="tel:07949731674" className="mt-3 block text-2xl font-bold">
              07949 731674
            </a>
            <a
              href="mailto:info@jasscaffolding.co.uk"
              className="mt-4 block break-all text-base font-bold md:text-lg"
            >
              info@jasscaffolding.co.uk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}