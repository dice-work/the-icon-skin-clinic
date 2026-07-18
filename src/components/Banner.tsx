import Image from "next/image";
import { banner } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

/**
 * Real clinic banner, placed at the very top of the page above the hero.
 */
export function Banner() {
  return (
    <section id="home" aria-label="แบนเนอร์คลินิก" className="relative isolate overflow-hidden pb-4 pt-6 md:pb-6 md:pt-8">
      <div className="container-x">
        <h1 className="sr-only">
          {site.name} — คลินิกความงามครบวงจร เซ็นทรัลอุดรธานี {site.tagline}
        </h1>
        <Reveal>
          <div className="ring-lux relative overflow-hidden rounded-3xl shadow-[0_30px_70px_-30px_rgba(3,1,144,0.5)]">
            <Image
              src={banner.image}
              alt={`${site.name} — ${site.tagline}`}
              width={banner.width}
              height={banner.height}
              priority
              sizes="(max-width: 1240px) 100vw, 1240px"
              className="h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
