import { promotions } from "@/lib/content";
import { Figure } from "./Figure";
import { Reveal } from "./Reveal";

export function Promotions() {
  return (
    <section id="promotions" aria-labelledby="promotions-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="container-x">
        <Reveal className="ring-lux flex flex-col gap-4 overflow-hidden rounded-3xl px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between md:px-9">
          <div className="glass-dark absolute inset-0 -z-10 rounded-3xl" />
          <div>
            <p className="text-xs font-medium tracking-[0.28em] text-champagne">SPECIAL OFFERS</p>
            <h2 id="promotions-heading" className="mt-1 text-2xl font-semibold md:text-3xl">
              {promotions.heading}
            </h2>
            <p className="mt-1 text-sm text-white/80">{promotions.subheading}</p>
          </div>
          <a
            href={promotions.cta.href}
            className="btn-lux inline-flex w-fit items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-brand transition-transform hover:-translate-y-0.5"
          >
            {promotions.cta.label}
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {promotions.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <a
                href={card.href}
                className="group ring-lux flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_-26px_rgba(3,1,144,0.4)] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Figure
                    src={card.image}
                    alt={`${card.title} ${card.note}`}
                    label={card.title}
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                  {card.price ? (
                    <span className="absolute bottom-3 right-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
                      {card.price}
                    </span>
                  ) : null}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-brand">{card.title}</h3>
                  <p className="mt-1 text-xs text-ink/70">{card.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
