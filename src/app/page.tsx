import Nav            from "@/components/Nav";
import Hero           from "@/components/Hero";
import Stats          from "@/components/Stats";
import Services       from "@/components/Services";
import About          from "@/components/About";
import Gallery        from "@/components/Gallery";
import Testimonials   from "@/components/Testimonials";
import Faq            from "@/components/Faq";
import Contact        from "@/components/Contact";
import Footer         from "@/components/Footer";
import MobileCta      from "@/components/MobileCta";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Nav />
      <MobileCta />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
