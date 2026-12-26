"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Picture } from "@/lib/projects/types";

const control = "flex h-12 w-12 items-center justify-center bg-ink/70 text-snow hover:bg-ink";

/** Full-screen picture viewer. The browser's own dialog keeps focus inside and returns it on close. */
function Viewer({ pictures, start, onClose }: { pictures: Picture[]; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(start);
  const many = pictures.length > 1;
  const move = (by: number) => setI((n) => (n + by + pictures.length) % pictures.length);

  useEffect(() => { ref.current?.showModal(); }, []);

  const p = pictures[i];
  return (
    <dialog
      ref={ref}
      aria-label="Picture viewer"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}
      onKeyDown={(e) => {
        if (many && e.key === "ArrowRight") move(1);
        if (many && e.key === "ArrowLeft") move(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0"
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-3 sm:p-10">
        <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="100vw"
          className="pointer-events-auto max-h-[82dvh] w-auto max-w-full object-contain" />
        <p aria-live="polite" className="text-center text-snow">
          {p.caption}{many && <span className="text-snow/80"> ({i + 1} of {pictures.length})</span>}
        </p>
      </div>
      <button type="button" autoFocus aria-label="Close" onClick={() => ref.current?.close()} className={`${control} absolute right-3 top-3`}><X aria-hidden="true" /></button>
      {many && (
        <>
          <button type="button" aria-label="Previous picture" onClick={() => move(-1)} className={`${control} absolute left-3 top-1/2`}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next picture" onClick={() => move(1)} className={`${control} absolute right-3 top-1/2`}><ChevronRight aria-hidden="true" /></button>
        </>
      )}
    </dialog>
  );
}

/** First picture large, last one wide: eight pictures fill the four-column grid exactly. */
export function Gallery({ pictures }: { pictures: Picture[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {pictures.map((p, i) => {
          const large = i === 0;
          const wide = i === pictures.length - 1 && pictures.length === 8;
          return (
          <li key={p.src} className={large ? "col-span-2 row-span-2" : wide ? "col-span-1 lg:col-span-2" : ""}>
            <button type="button" onClick={() => setOpen(i)} aria-haspopup="dialog" aria-label={`Enlarge: ${p.alt}`}
              className={`group relative block h-full w-full overflow-hidden bg-carbon aspect-[4/3] ${large || wide ? "lg:aspect-auto" : ""}`}>
              <Image src={p.src} alt="" fill sizes={large || wide ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 310px, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              {p.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-3 pb-2.5 pt-10 text-left text-sm text-snow sm:px-4">{p.caption}</span>
              )}
            </button>
          </li>
          );
        })}
      </ul>
      {open !== null && <Viewer pictures={pictures} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}

/** One picture, framed as a phone, a screen or a plain photograph. Opens larger when pressed. */
export function FramedPicture({ picture: p, priority = false, sizes = "(min-width: 1024px) 700px, 100vw" }: { picture: Picture; priority?: boolean; sizes?: string }) {
  const [open, setOpen] = useState(false);
  const phone = p.kind === "phone";
  return (
    <figure className={phone ? "mx-auto w-full max-w-[290px]" : ""}>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Enlarge: ${p.alt}`}
        className={`group relative block w-full overflow-hidden ${phone ? "rounded-[2.2rem] border-[7px] border-ink outline outline-1 outline-white/25" : "rounded-[14px] border border-white/15"}`}>
        <Image src={p.src} alt={p.alt} width={p.width} height={p.height} priority={priority} sizes={phone ? "290px" : sizes} className="h-auto w-full" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center bg-ink/75 text-snow opacity-90 group-hover:opacity-100"><Maximize2 size={16} /></span>
      </button>
      {p.caption && <figcaption className={`mt-3 text-sm text-platinum/85 ${phone ? "text-center" : ""}`}>{p.caption}</figcaption>}
      {open && <Viewer pictures={[p]} start={0} onClose={() => setOpen(false)} />}
    </figure>
  );
}
