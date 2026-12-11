import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Contributions } from "@/components/Contributions";
import { Delivery } from "@/components/Delivery";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Projects } from "@/components/Projects";
import { RevealObserver } from "@/components/RevealObserver";
import { Silk } from "@/components/Silk";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <Intro />
      <Silk />
      <div className="grain" aria-hidden="true" />
      <main>
        <Hero />
        <About />
        <Delivery />
        <Stack />
        <Projects />
        <Contributions />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
