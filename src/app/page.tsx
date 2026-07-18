import { Header } from "@/components/Header";
import { Banner } from "@/components/Banner";
import { Hero } from "@/components/Hero";
import { SkinProgram } from "@/components/SkinProgram";
import { Promotions } from "@/components/Promotions";
import { BeautyTips } from "@/components/BeautyTips";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <Hero />
        <SkinProgram />
        <Promotions />
        <BeautyTips />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
