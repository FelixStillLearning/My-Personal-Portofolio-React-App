import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/constants";

export default function Hero() {
  return (
    <section id="top" className="hero-band" aria-labelledby="hero-heading">
      <div className="shell hero-inner">
        <div className="editorial-rail hero-rail-top hero-stagger-1">
          <span className="rail-strong">{profile.role}</span>
          <span className="rail-meta">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <div className="hero-masthead">
          <h1 id="hero-heading" className="hero-poster-title">
            <span className="title-mask">
              <span className="hero-line hero-line-1">FELIX ANGGA</span>
            </span>
            <span className="title-mask">
              <span className="hero-line hero-line-2 hero-title-accent">RESKY.</span>
            </span>
          </h1>
        </div>

        <div className="hero-split">
          <div className="hero-copy hero-stagger-2">
            <p className="hero-role-lead">
              Backend Engineer building Go, C++17, and Python/FastAPI systems
            </p>
            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-actions hero-stagger-3">
              <a className="btn btn-primary" href="#projects">
                Explore projects <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href={profile.cvPath} download="Felix-Angga-Resky-CV.pdf">
                Download CV <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-links hero-stagger-4">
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

            <dl className="fact-ledger hero-stagger-4">
              {profile.facts.map(({ label, value }) => (
                <div key={label} className="fact-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-portrait-col hero-stagger-3">
            <figure className="portrait-frame" data-parallax="">
              <img
                src={profile.portrait}
                width="848"
                height="674"
                alt="Monochrome portrait of Felix Angga Resky"
                fetchPriority="high"
                decoding="async"
                className="portrait-img parallax-media"
              />
              <span className="portrait-rule" aria-hidden="true" />
            </figure>
          </div>
        </div>

        <div className="editorial-rail hero-rail-bottom hero-stagger-4">
          <span>{profile.availability}</span>
          <a href="#projects" className="rail-jump">
            01 Selected systems <ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
