import { beautyTips } from "@/lib/content";
import { Figure } from "./Figure";
import { ScrollRow } from "./ScrollRow";
import { Reveal } from "./Reveal";
import { ChevronRight } from "./icons";

export function BeautyTips() {
  return (
    <section id="beauty-tips" aria-labelledby="tips-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="container-x">
        <Reveal className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.28em] text-brand/60">KNOWLEDGE</p>
            <h2 id="tips-heading" className="mt-1 text-2xl font-semibold text-brand md:text-3xl">
              {beautyTips.heading}
            </h2>
            <p className="mt-1 text-sm text-ink/70">{beautyTips.subheading}</p>
          </div>
          <a
            href={beautyTips.cta.href}
            className="btn-lux inline-flex shrink-0 items-center gap-1 rounded-full bg-white/70 px-5 py-2.5 text-sm font-medium text-brand shadow-sm ring-1 ring-brand/10 backdrop-blur transition-colors hover:bg-brand hover:text-cream"
          >
            {beautyTips.cta.label}
            <ChevronRight className="size-4" />
          </a>
        </Reveal>

        <Reveal>
          <ScrollRow ariaLabel="บทความ Beauty Tips">
            {beautyTips.cards.map((card) => (
              <article
                key={card.title}
                className="group ring-lux flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_-26px_rgba(3,1,144,0.4)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Figure
                    src={card.image}
                    alt={card.title}
                    label="Beauty Tips"
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 300px"
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-semibold text-ink transition-colors group-hover:text-brand">
                    {card.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/70">
                    {card.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
                    อ่านต่อ <ChevronRight className="size-4" />
                  </span>
                </div>
              </article>
            ))}
          </ScrollRow>
        </Reveal>
      </div>
    </section>
  );
}
