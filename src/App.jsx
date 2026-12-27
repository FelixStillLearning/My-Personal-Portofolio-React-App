import { useState } from "react";
import Archive from "./components/Archive";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import OpenSource from "./components/OpenSource";
import PointerReticle from "./components/PointerReticle";
import Projects from "./components/Projects";
import { useCinematicScroll } from "./hooks/useCinematicScroll";

export default function App() {
  const [activeChapter, setActiveChapter] = useState("00 / Prologue");
  useCinematicScroll(setActiveChapter);

  return (
    <>
      <a className="skip-link" href="#panganlink">
        Skip to selected work
      </a>
      <div className="film-grain" aria-hidden="true" />
      <PointerReticle />
      <Navbar activeChapter={activeChapter} />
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
