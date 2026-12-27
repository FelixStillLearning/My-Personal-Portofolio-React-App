import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "../data/constants";

export default function Hero() {
  return (
    <section
      id="top"
      className="sym-hero"
      data-scene=""
      data-chapter="00 / Prologue"
      aria-labelledby="hero-heading"
    >
      <div className="shell sym-hero-shell">
        <div className="sym-top-rail">
          <span className="sym-rail-strong">{profile.role}</span>
          <span className="sym-rail-center">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </span>
          <span className="sym-rail-mono">Portfolio 2026</span>
        </div>

        <div className="sym-grid sym-hero-stage">
          <div className="sym-hero-copy">
            <h1 id="hero-heading" className="sym-hero-title">
              <span className="title-mask">
                <span className="hero-line hero-line-1 sym-title-white">FELIX ANGGA</span>
              </span>
              <span className="title-mask">
                <span className="hero-line hero-line-2 sym-title-crimson">RESKY.</span>
              </span>
            </h1>
            <div className="sym-accent-rule" aria-hidden="true" />
            <p className="sym-hero-bio">{profile.bio}</p>

            <div className="sym-btn-row">
              <a className="sym-btn sym-btn-primary" href="#panganlink">
                Begin reel <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                className="sym-btn sym-btn-secondary"
                href={profile.cvPath}
                download="Felix-Angga-Resky-CV.pdf"
              >
                Download CV <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="sym-hero-media">
            <figure className="sym-portrait-frame">
              <img
                src={profile.portrait}
                width="848"
                height="674"
                alt="Monochrome portrait of Felix Angga Resky"
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-img"
              />
              <span className="sym-portrait-bar" aria-hidden="true" />
            </figure>
          </div>
        </div>

        <div className="sym-bottom-bar">
          {profile.facts.map(({ label, value }) => (
            <div key={label} className="sym-fact-cell">
              <span className="sym-cell-label">{label}</span>
              <span className="sym-cell-value">{value}</span>
            </div>
          ))}
          <div className="sym-fact-cell sym-fact-links">
            <span className="sym-cell-label">Direct Links</span>
            <div className="sym-inline-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={14} strokeWidth={1.75} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
