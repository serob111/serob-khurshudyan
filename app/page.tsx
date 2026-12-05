import Hero from "@/components/Hero";
import Architecture from "@/components/Architecture";
import Stats from "@/components/Stats";
import Cases from "@/components/Cases";
import Mobilio from "@/components/Mobilio";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Architecture />
        <Stats />
        <Cases />
        <Mobilio />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
