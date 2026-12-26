import Image from "next/image";

const left = ["/assets/house/home-night.webp", "/assets/projects/fleetshq-dashboard.webp", "/assets/work/reberon-hotel/hotel-dusk.webp", "/assets/projects/kazios-home.webp"];
const right = ["/assets/house/till.webp", "/assets/work/sites/neptune-guards.webp", "/assets/house/team.webp", "/assets/work/sites/einstein-rising-canada.webp"];

/** Real work, gliding by behind the first words. Decoration: every picture is explained further down. */
export default function Gallery() {
  return (
    <div aria-hidden="true" className="gallery">
      {[left, right].map((column, c) => (
        <ul key={c}>
          {[...column, ...column].map((src, i) => (
            <li key={i}><Image src={src} alt="" fill sizes="(min-width: 1024px) 400px, 50vw" priority={i === 0} className="object-cover object-left-top" /></li>
          ))}
        </ul>
      ))}
    </div>
  );
}
