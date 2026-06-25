import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black px-5 py-10 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
        <Image
          src="/images/jas-logo.png"
          alt="JAS Scaffolding"
          width={150}
          height={70}
          className="h-auto w-32"
        />

        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} JAS Scaffolding. All rights reserved.
        </p>
      </div>
    </footer>
  );
}