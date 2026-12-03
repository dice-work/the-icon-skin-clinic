import { Header } from "@/components/Header";
import { Banner } from "@/components/Banner";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Treatments } from "@/components/Treatments";
import { Promotions } from "@/components/Promotions";
import { Reviews } from "@/components/Reviews";
import { Journal } from "@/components/Journal";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <Hero />
        <Marquee />
        <Treatments />
        <Promotions />
        <Reviews />
        <Journal />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
