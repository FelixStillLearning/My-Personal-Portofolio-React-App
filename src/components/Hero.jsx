import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/constants";

export default function Hero() {
  return (
    <section id="top" className="hero-band" aria-labelledby="hero-heading">
      <div className="shell hero-inner">
        <div className="editorial-rail hero-rail-top">
          <span className="rail-strong">{profile.role}</span>
          <span className="rail-meta">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Project portfolio &amp; engineering ledger</p>
            <h1 id="hero-heading" className="hero-title">
              <span className="hero-title-line">FELIX ANGGA</span>
              <span className="hero-title-line hero-title-accent">RESKY.</span>
            </h1>
            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore projects <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href={profile.cvPath} download="Felix-Angga-Resky-CV.pdf">
                Download CV <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                GitHub <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                LinkedIn <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`}>
                {profile.email} <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-aside">
            <figure className="portrait-frame">
              <img
                src={profile.portrait}
                width="848"
                height="674"
                alt="Monochrome portrait of Felix Angga Resky"
                fetchPriority="high"
                decoding="async"
              />
              <span className="portrait-rule" aria-hidden="true" />
            </figure>

            <dl className="fact-ledger">
              {profile.facts.map(({ label, value }) => (
                <div key={label} className="fact-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="editorial-rail hero-rail-bottom">
          <span>{profile.availability}</span>
          <a href="#projects" className="rail-jump">
            01 Selected systems <ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
