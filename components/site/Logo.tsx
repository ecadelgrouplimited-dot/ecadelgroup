import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Ecadel Group, home">
      <Image src="/assets/brand/ecadel-mark.png" alt="" width={34} height={39} priority />
      <span translate="no" className="notranslate font-display leading-none" aria-hidden="true">
        <span className="block text-lg font-extrabold tracking-[0.1em] text-softwhite">ECADEL</span>
        <span className="mt-1 block text-[11px] font-medium tracking-[0.08em] text-emerald-glow">Group Limited</span>
      </span>
    </Link>
  );
}
