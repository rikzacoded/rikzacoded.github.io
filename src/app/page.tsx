import Starfield from "@/components/Starfield";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import { Education, Experience } from "@/components/Journey";
import Contact from "@/components/Contact";
import { site } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-white/[0.06] py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
      </footer>
    </>
  );
}
