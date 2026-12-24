import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-obsidian flex flex-col items-center justify-center text-center px-6 bg-intelligence-grid">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgb(var(--c-gold) / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <Image
          src="/assets/ecadel_logos_icons/ecadel_logo_dark_512.png"
          alt="ECADEL GROUP"
          width={56}
          height={56}
          className="opacity-40 mb-10 object-contain"
        />

        <div
          className="font-display font-bold text-[10rem] leading-none select-none mb-4"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px rgb(var(--c-gold) / 0.2)",
          }}
        >
          404
        </div>

        <h1 className="font-display font-bold text-2xl text-softwhite mb-4">
          We can’t find that page
        </h1>
        <p className="text-platinum/75 text-sm max-w-xs mb-10 leading-relaxed">
          The link may be old. Our client work and services are a good place to start.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/work" className="btn btn-main">See client work</Link>
          <Link href="/" className="btn btn-line">Go to the home page</Link>
        </div>
      </div>
    </main>
  );
}
