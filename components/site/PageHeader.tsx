import type { ReactNode } from "react";
import Skyline, { type ScenePlace } from "@/components/story/Skyline";
import { placeReality, type RealityId } from "@/lib/realities";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/** Every inner page opens on the same street, in the reality its subject has to survive. That reality also colours the page. */
export default function PageHeader({ trail, title, intro, place = "shop", reality = placeReality[place], children }: { trail: Crumb[]; title: string; intro: string; place?: ScenePlace; reality?: RealityId; children?: ReactNode }) {
  return (
    <div data-power={reality === "power" ? "off" : "back"} data-reality={reality} className="night nightfall relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10"><Skyline place={place} /></div>
      <div className="wrap pb-[230px] pt-6 lg:flex lg:min-h-[500px] lg:flex-col lg:pb-16">
        <Breadcrumbs trail={trail} />
        <div className="mt-10 lg:my-auto lg:max-w-[620px]">
          <h1 className="h-page max-w-[18ch]">{title}</h1>
          <p className="lead mt-6 !max-w-[46ch] !text-platinum">{intro}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
