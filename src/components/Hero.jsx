import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/constants";

export default function Hero() {
  return (
    <section
      id="top"
      className="cinema-hero"
      data-scene=""
      data-chapter="00 / Prologue"
      aria-labelledby="hero-heading"
    >
      <div className="shell cinema-hero-shell">
        <div className="hero-top-meta">
          <span className="rail-strong">{profile.role}</span>
          <span className="rail-meta">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </span>
          <span className="hero-top-year">Portfolio 2026</span>
        </div>

        <div className="hero-stage">
          <h1 id="hero-heading" className="hero-layered-heading">
            <span className="hero-depth-back">
              <span className="title-mask">
                <span className="hero-line hero-line-1">FELIX ANGGA</span>
              </span>
            </span>
            <span className="hero-depth-front">
              <span className="title-mask">
                <span className="hero-line hero-line-2">RESKY.</span>
              </span>
            </span>
          </h1>

          <figure className="hero-depth-portrait">
            <img
              src={profile.portrait}
              width="848"
              height="674"
              alt="Monochrome portrait of Felix Angga Resky"
              fetchPriority="high"
              decoding="async"
              className="hero-portrait-img"
            />
            <span className="hero-portrait-vignette" aria-hidden="true" />
            <span className="portrait-rule" aria-hidden="true" />
          </figure>
        </div>

        <div className="hero-depth-meta">
          <div className="hero-narrative">
            <p className="hero-bio">{profile.bio}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#panganlink">
                Begin reel <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                className="btn btn-secondary"
                href={profile.cvPath}
                download="Felix-Angga-Resky-CV.pdf"
              >
                Download CV <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-spec-col">
            <dl className="fact-ledger">
              {profile.facts.map(({ label, value }) => (
                <div key={label} className="fact-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                GitHub <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} strokeWidth={1.75} aria-hidden="true" />
                LinkedIn <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`}>
                {profile.email} <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
