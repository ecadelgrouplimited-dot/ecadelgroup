"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/events";

/** A film with one large button. Nothing is downloaded until somebody presses it. */
export default function Film({ src, poster, captions, label }: { src: string; poster: string; captions: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const play = () => { setStarted(true); void video.current?.play(); track("film", label); };
  return (
    <div className="relative overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_80px_rgb(0_0_0/0.4)]">
      <video ref={video} controls={started} playsInline preload="none" poster={poster} aria-label={label} className="block aspect-video w-full">
        <source src={src} type="video/mp4" />
        <track kind="captions" src={captions} srcLang="en" label="English" />
      </video>
      {!started && (
        <button type="button" onClick={play} aria-label={`Play: ${label}`} className="group absolute inset-0 grid place-items-center">
          <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-[#F2B544] text-[#10302B] shadow-[0_0_0_14px_rgb(242_181_68/0.22)] transition-transform group-hover:scale-105 sm:h-[104px] sm:w-[104px]"><Play aria-hidden="true" fill="currentColor" className="ml-1 h-8 w-8 sm:h-11 sm:w-11" /></span>
        </button>
      )}
    </div>
  );
}
