import Archive from "./components/Archive";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import OpenSource from "./components/OpenSource";
import Projects from "./components/Projects";
import { useScrollMotion } from "./hooks/useScrollMotion";

export default function App() {
  useScrollMotion();

  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <OpenSource />
        <Experience />
        <Archive />
      </main>
      <Contact />
    </>
  );
}
