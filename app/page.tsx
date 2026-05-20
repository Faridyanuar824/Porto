import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import Stats        from "@/components/Stats";
import About        from "@/components/About";
import Skills       from "@/components/Skills";
import Projects     from "@/components/Projects";
import Organisation from "@/components/Organisation";
import Contact      from "@/components/Contact";
import Footer       from "@/components/Footer";
import CursorGlow   from "@/components/CursorGlow";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Organisation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
