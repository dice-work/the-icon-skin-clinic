import { locales, type Locale } from "@/lib/content";
import { Header } from "./Header";
import { Banner } from "./Banner";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Treatments } from "./Treatments";
import { Promotions } from "./Promotions";
import { Reviews } from "./Reviews";
import { Journal } from "./Journal";
import { Visit } from "./Visit";
import { Footer } from "./Footer";

/** The landing page; the Thai and English routes both render this with their language. */
export function Home({ lang }: { lang: Locale }) {
  const c = locales[lang];
  return (
    <>
      <Header c={c} />
      <main>
        <Banner c={c} />
        <Hero c={c} />
        <Marquee c={c} />
        <Treatments c={c} />
        <Promotions c={c} />
        <Reviews c={c} />
        <Journal c={c} />
        <Visit c={c} lang={lang} />
      </main>
      <Footer c={c} />
    </>
  );
}
