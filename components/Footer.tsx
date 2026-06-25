import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black px-5 pb-24 pt-10 text-white sm:pb-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
        <Image
          src="/images/jas-logo.png"
          alt="JAS Scaffolding"
          width={150}
          height={70}
          className="h-auto w-32"
        />

        <div className="text-sm text-zinc-400 md:text-right">
          <p>© {new Date().getFullYear()} JAS Scaffolding. All rights reserved.</p>
          <p className="mt-1">Commercial • Industrial • Domestic Scaffolding</p>
        </div>
      </div>
    </footer>
  );
}