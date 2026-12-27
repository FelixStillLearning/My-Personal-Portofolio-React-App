import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../data/constants";

const navItems = [
  { href: "#panganlink", label: "Work" },
  { href: "#open-source", label: "Open Source" },
  { href: "#experience", label: "Experience" },
  { href: "#archive", label: "Archive" },
];

export default function Navbar({ activeChapter = "00 / Prologue" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="shell">
        <nav
          className="nav-bar"
          aria-label="Primary"
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              setOpen(false);
              toggleRef.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setOpen(false);
            }
          }}
        >
          <div className="nav-left">
            <a className="brand-mark" href="#top" onClick={() => setOpen(false)}>
              <span className="brand-glyph" aria-hidden="true">
                <span>F</span>
                <span className="brand-dot">.</span>
              </span>
              <span className="brand-name">{profile.handle}</span>
            </a>
            <span className="nav-chapter-readout" aria-live="polite">
              {activeChapter}
            </span>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="primary-nav-links"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>

          <div id="primary-nav-links" className={open ? "nav-links is-open" : "nav-links"}>
            {navItems.map(({ href, label }) => (
              <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
              Get in touch <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
