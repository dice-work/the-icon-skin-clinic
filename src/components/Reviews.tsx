import { reviews } from "@/lib/content";
import { Figure } from "./Figure";
import { Reveal } from "./Reveal";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="container-x">
        <Reveal className="mb-9 text-center">
          <p className="text-xs font-medium tracking-[0.28em] text-brand/60">REAL RESULTS</p>
          <h2 id="reviews-heading" className="mt-1 text-2xl font-semibold text-brand md:text-3xl">
            {reviews.heading}
          </h2>
          <p className="mt-1 text-sm text-ink/70">{reviews.subheading}</p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {reviews.items.map((item, i) => (
            <Reveal key={i} as="li" delay={(i % 4) * 70}>
              <div className="group ring-lux relative aspect-square overflow-hidden rounded-2xl shadow-[0_16px_40px_-24px_rgba(3,1,144,0.5)]">
                <Figure
                  src={item.image}
                  alt={item.alt}
                  label="Before / After"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
