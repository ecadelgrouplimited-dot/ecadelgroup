const leaders = [
  { name: "Wilson Ecaat", title: "Founder, lead developer and AI architect", bio: "Designed and built the group’s platforms, from the first sketch to the running product. Leads architecture, engineering and product design, and works directly with every client." },
  { name: "Catherine Ademun", title: "Co-founder", bio: "Co-founded the company with a mandate wider than its products. Shapes how Ecadel works with partners, and with the communities its systems are built to serve." },
  { name: "Emuron Ricardo Osujal", title: "Chief Marketing Officer", bio: "Leads brand, marketing and market research, with five years of experience. Makes complex products clear to the businesses, institutions and investors who need them." },
];

export default function Leadership() {
  return (
    <section aria-labelledby="people" className="bg-graphite py-20 sm:py-28">
      <div className="wrap">
        <h2 id="people" className="h-section">The people behind the systems</h2>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {leaders.map((l) => (
            <li key={l.name} className="tile">
              <span aria-hidden="true" className="door mb-5 !h-14 !w-12">{l.name[0]}</span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-softwhite">{l.name}</h3>
              <p className="mt-1 text-emerald-glow">{l.title}</p>
              <p className="mt-4 text-lg leading-relaxed text-platinum">{l.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
