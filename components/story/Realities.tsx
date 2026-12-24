const realities = [
  { assumed: "The power stays on.", here: "It goes, often without warning.", so: "Each step is saved on the device as it is made. Work carries on from a battery." },
  { assumed: "The internet is always there.", here: "It drops, and it costs money.", so: "Our systems work without it, then send only what changed." },
  { assumed: "Everyone pays by card.", here: "People pay with Mobile Money and cash.", so: "Both are built in from the first day, in shillings and dollars." },
  { assumed: "Everyone has a new phone.", here: "Phones are old, full and shared.", so: "We build for the phone people already have." },
  { assumed: "Your data can live anywhere.", here: "It should answer to you.", so: "You decide where it is kept and who can see it. It stays yours." },
];

/** Why the company exists: what imported software assumed, and what is true here. */
export default function Realities() {
  return (
    <section aria-labelledby="why" className="py-20 sm:py-32">
      <div className="wrap">
        <h2 id="why" className="h-page max-w-[17ch]">Most software was made for somewhere else</h2>
        <p className="lead mt-6">It arrives here with somebody else’s assumptions inside it. Then the lights go out, and a business stops. Ecadel exists because Africa needs systems that begin with how things really are.</p>
        <ul className="mt-16 sm:mt-20">
          {realities.map((r) => (
            <li key={r.assumed} className="reality grid gap-x-10 gap-y-3 border-t border-white/15 py-8 sm:py-10 lg:grid-cols-[1fr_1.5fr_1.25fr] lg:items-baseline">
              <p className="text-xl text-platinum"><span className="sr-only">It assumed: </span><s className="decoration-[rgb(var(--c-alert)/0.6)] decoration-[1.5px]">{r.assumed}</s></p>
              <p className="font-display text-2xl font-semibold leading-tight tracking-tight text-softwhite sm:text-[2rem]"><span className="sr-only">Here: </span>{r.here}</p>
              <p className="max-w-[44ch] leading-relaxed text-platinum"><span className="sr-only">So: </span>{r.so}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
