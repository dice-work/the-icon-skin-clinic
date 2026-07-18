import { skinProgram } from "@/lib/content";
import { Figure } from "./Figure";
import { Reveal } from "./Reveal";

export function SkinProgram() {
  return (
    <section id="program" aria-labelledby="program-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="container-x">
        {/* Header band */}
        <Reveal className="relative overflow-hidden rounded-[2rem] px-6 py-10 text-center md:py-14">
          <div className="glass-dark absolute inset-0 -z-10 rounded-[2rem]" />
          <span aria-hidden className="animate-[float_10s_ease-in-out_infinite] absolute -right-6 top-6 size-24 rounded-full bg-accent/30 blur-2xl" />
          <p className="text-xs font-medium tracking-[0.3em] text-champagne">SIGNATURE TREATMENTS</p>
          <h2 id="program-heading" className="mt-2 text-3xl font-semibold tracking-wide text-white md:text-4xl">
            <a href={skinProgram.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-90">
              {skinProgram.heading}
            </a>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/75">
            ดูแลทุกปัญหาผิวและรูปหน้า ด้วยเทคโนโลยีระดับพรีเมียม โดยแพทย์ผู้เชี่ยวชาญ
          </p>
        </Reveal>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skinProgram.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 90}>
              <article className="group ring-lux flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_-24px_rgba(3,1,144,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(3,1,144,0.5)]">
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <Figure
                    src={card.image}
                    alt={card.title}
                    label={card.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-brand">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{card.description}</p>
                  <a
                    href={card.href}
                    className="btn-lux mt-4 inline-flex w-fit items-center gap-1 rounded-full border border-brand/30 bg-white/60 px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-cream"
                  >
                    {card.cta}
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
