import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Github, Lock, X } from "lucide-react";
import { github, projects } from "../data/constants";

export default function Projects() {
  const dialogRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dialogScreen, setDialogScreen] = useState(0);

  const [pangan, shield, health, geomorph, jejak] = projects;
  const activeProject = projects[selectedIndex];
  const activeMedia = activeProject.screens[dialogScreen] || activeProject.screens[0];

  function openCase(projectIdx, screenIdx = 0) {
    const wrapped = (projectIdx + projects.length) % projects.length;
    setSelectedIndex(wrapped);
    setDialogScreen(screenIdx);
    const panel = dialogRef.current;
    if (panel && !panel.open) panel.showModal();
    if (panel) panel.scrollTop = 0;
  }

  return (
    <div id="projects" className="projects-reel">
      {/* =========================================================
          SCENE 01 — PANGANLINK: 720p-Locked Pinned Horizontal Filmstrip
          ========================================================= */}
      <section
        id={pangan.id}
        className="scene scene-dark scene-pangan"
        data-scene=""
        data-chapter="01 / PanganLink"
        aria-labelledby="pangan-heading"
      >
        <div className="pangan-viewport">
          <div className="pangan-hud shell">
            <span className="scene-coord">01 / Selected Systems — Horizontal Reel</span>
            <div className="pangan-hud-right">
              <span className="pangan-counter">
                <span className="pangan-counter-live">01</span> / 0{pangan.screens.length}
              </span>
              <span className="pangan-progress-track" aria-hidden="true">
                <span className="pangan-progress-fill" />
              </span>
            </div>
          </div>

          <div className="pangan-stage-middle">
            <div className="pangan-track">
              <div className="pangan-intro-panel">
                <p className="scene-meta-line">
                  <span>{pangan.index}</span>
                  <span>{pangan.date}</span>
                  <span>{pangan.role}</span>
                </p>
                <h2 id="pangan-heading" className="scene-mega-title">
                  <span className="title-mask">
                    <span data-wipe="">{pangan.title}</span>
                  </span>
                </h2>
                <p className="scene-subtitle">{pangan.subtitle}</p>
                <p className="scene-body">{pangan.summary}</p>
                <p className="scene-stack-mono">{pangan.coreStack.join(" / ")}</p>

                <div className="scene-actions">
                  <button
                    type="button"
                    className="btn-inline btn-inline-primary"
                    onClick={() => openCase(0, 0)}
                    aria-haspopup="dialog"
                  >
                    Case study <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <a className="btn-inline" href={pangan.source} target="_blank" rel="noreferrer">
                    <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                    Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
                <p className="pangan-scroll-cue" aria-hidden="true">
                  Scroll to pan across 3 live screens →
                </p>
              </div>

              <div className="pangan-slides-group">
                {pangan.screens.map((screen, idx) => (
                  <figure key={screen.src} className="pangan-slide">
                    <button
                      type="button"
                      className="pangan-plate-btn"
                      data-tone={screen.tone}
                      data-cursor="Inspect"
                      onClick={() => openCase(0, idx)}
                      aria-label={`0${idx + 1} ${screen.label} — Inspect PanganLink`}
                    >
                      <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt={screen.alt}
                        loading="lazy"
                        decoding="async"
                        className="pangan-plate-img"
                      />
                      <span className="plate-corner-tag" aria-hidden="true">
                        <Expand size={13} strokeWidth={1.75} /> 0{idx + 1} {screen.label}
                      </span>
                    </button>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SCENE 02 — SHIELD: Sculptural Studio Console + Unclipped Giant Title
          ========================================================= */}
      <section
        id={shield.id}
        className="scene scene-obsidian scene-shield"
        data-scene=""
        data-chapter="02 / SHIELD"
        aria-labelledby="shield-heading"
      >
        <div className="shell shield-top-band">
          <div className="shield-title-row">
            <span className="scene-coord">02 / IoT Security Ecosystem</span>
            <span className="shield-date-tag">{shield.date}</span>
          </div>
          <div className="shield-title-bleed" aria-hidden="true">
            <span className="shield-giant-title">SHIELD</span>
          </div>
        </div>

        <div className="shell shield-body">
          <div className="shield-stage-perspective">
            <div className="shield-monolith-frame">
              <div className="shield-console-bar" aria-hidden="true">
                <span className="shield-console-id">SHIELD // SYSTEM COMPOSITE</span>
                <span className="shield-console-pipe">
                  ESP32 → MQTT → Go GORM Core → Flask / OpenCV
                </span>
              </div>

              <button
                type="button"
                className="shield-cinema-stage"
                data-cursor="Inspect"
                onClick={() => openCase(1, 0)}
                aria-label="Full architecture — Inspect SHIELD IoT Security Ecosystem"
              >
                <img
                  src={shield.screens[0].src}
                  width={shield.screens[0].width}
                  height={shield.screens[0].height}
                  alt={shield.screens[0].alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="plate-corner-tag" aria-hidden="true">
                  <Expand size={13} strokeWidth={1.75} /> Full architecture
                </span>
              </button>
            </div>
          </div>

          <div className="shield-editorial-grid" data-fade="">
            <div className="shield-meta-col">
              <h2 id="shield-heading" className="scene-section-name">
                {shield.title}
              </h2>
              <p className="scene-subtitle">{shield.subtitle}</p>
              <p className="scene-role">{shield.role}</p>
            </div>

            <div className="shield-spacer" aria-hidden="true" />

            <div className="shield-copy-col">
              <p className="scene-body">{shield.summary}</p>
              <p className="scene-stack-mono">{shield.coreStack.join(" / ")}</p>
              <div className="scene-actions">
                <button
                  type="button"
                  className="btn-inline btn-inline-primary"
                  onClick={() => openCase(1, 0)}
                  aria-haspopup="dialog"
                >
                  Case study <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <a className="btn-inline" href={shield.source} target="_blank" rel="noreferrer">
                  <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                  Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SCENE 03 — HEALTH NAVIGATOR PRO: Sticky Monograph + Dual Plates
          ========================================================= */}
      <section
        id={health.id}
        className="scene scene-dark scene-health"
        data-scene=""
        data-chapter="03 / Health Navigator"
        aria-labelledby="health-heading"
      >
        <div className="shell health-grid">
          <div className="health-sticky-col" data-fade="">
            <p className="scene-meta-line">
              <span>{health.index}</span>
              <span>{health.date}</span>
            </p>
            <h2 id="health-heading" className="scene-mega-title health-title">
              <span className="title-mask">
                <span data-wipe="">HEALTH</span>
              </span>
              <span className="title-mask">
                <span data-wipe="">NAVIGATOR</span>
              </span>
              <span className="title-mask">
                <span data-wipe="" className="title-ink-white">
                  PRO
                </span>
              </span>
            </h2>
            <p className="scene-subtitle">{health.subtitle}</p>
            <p className="scene-role">{health.role}</p>
            <p className="scene-body">{health.summary}</p>

            <dl className="health-numerals" aria-label="Verified system coverage">
              <div>
                <dt>Symptoms</dt>
                <dd>131</dd>
              </div>
              <div>
                <dt>Diseases</dt>
                <dd>41</dd>
              </div>
              <div>
                <dt>Clinics</dt>
                <dd>49</dd>
              </div>
            </dl>

            <p className="scene-stack-mono">{health.coreStack.join(" / ")}</p>

            <div className="scene-actions">
              <button
                type="button"
                className="btn-inline btn-inline-primary"
                onClick={() => openCase(2, 0)}
                aria-haspopup="dialog"
              >
                Case study <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <span className="source-private-label">No public repository</span>
            </div>
          </div>

          <div className="health-plates-col">
            {health.screens.map((screen, idx) => (
              <figure key={screen.src} className="health-plate-frame">
                <button
                  type="button"
                  className="health-plate-btn"
                  data-tone={screen.tone}
                  data-cursor="Inspect"
                  onClick={() => openCase(2, idx)}
                  aria-label={`Plate 0${idx + 1} ${screen.label} — Inspect Health Navigator Pro`}
                >
                  <img
                    src={screen.src}
                    width={screen.width}
                    height={screen.height}
                    alt={screen.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption className="plate-caption">
                  <span>Plate 0{idx + 1}</span>
                  <span>{screen.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          ACT II — SEAMLESS ALABASTER CURTAIN WIPE (GEOMORPH + JEJAKBALITA)
          ========================================================= */}
      <div className="curtain-backdrop curtain-backdrop-dark">
        <div className="curtain-surface curtain-paper" data-curtain="">
          {/* SCENE 04 — GEOMORPH: Alabaster Asymmetric Cutout */}
          <section
            id={geomorph.id}
            className="scene scene-paper scene-geomorph"
            data-scene=""
            data-chapter="04 / GEOMORPH"
            aria-labelledby="geomorph-heading"
          >
            <div className="shell">
              <div className="paper-act-rail">
                <span>Act II — Adaptive AI &amp; Civic Health</span>
                <span>Alabaster Wing</span>
              </div>

              <div className="geo-composition">
                <div className="geo-float-title">
                  <p className="scene-meta-line">
                    <span>{geomorph.index}</span>
                    <span>{geomorph.date}</span>
                  </p>
                  <h2 id="geomorph-heading" className="geo-display-word">
                    <span className="title-mask">
                      <span data-wipe="">{geomorph.title}</span>
                    </span>
                  </h2>
                </div>

                <div className="geo-showcase-frame">
                  <button
                    type="button"
                    className="geo-plate-btn"
                    data-cursor="Inspect"
                    onClick={() => openCase(3, 0)}
                    aria-label="Adaptive workspace — Inspect GEOMORPH Adaptive AI Learning Platform"
                  >
                    <img
                      src={geomorph.screens[0].src}
                      width={geomorph.screens[0].width}
                      height={geomorph.screens[0].height}
                      alt={geomorph.screens[0].alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="plate-corner-tag" aria-hidden="true">
                      <Expand size={13} strokeWidth={1.75} /> Adaptive workspace
                    </span>
                  </button>
                </div>

                <div className="geo-copy-block" data-fade="">
                  <p className="scene-subtitle">{geomorph.subtitle}</p>
                  <p className="scene-role">{geomorph.role}</p>
                  <p className="scene-body">{geomorph.summary}</p>
                  <p className="scene-stack-mono">{geomorph.coreStack.join(" / ")}</p>
                  <div className="scene-actions">
                    <button
                      type="button"
                      className="btn-inline btn-inline-primary"
                      onClick={() => openCase(3, 0)}
                      aria-haspopup="dialog"
                    >
                      Case study <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <a className="btn-inline" href={geomorph.source} target="_blank" rel="noreferrer">
                      <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                      Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 05 — JEJAKBALITA: Staggered 4-Plate Exhibition Wall */}
          <section
            id={jejak.id}
            className="scene scene-paper scene-jejak"
            data-scene=""
            data-chapter="05 / JejakBalita"
            aria-labelledby="jejak-heading"
          >
            <div className="shell">
              <div className="jb-header" data-fade="">
                <div>
                  <p className="scene-meta-line">
                    <span>{jejak.index}</span>
                    <span>{jejak.date}</span>
                  </p>
                  <h2 id="jejak-heading" className="scene-mega-title">
                    <span className="title-mask">
                      <span data-wipe="">{jejak.title}</span>
                    </span>
                  </h2>
                  <p className="scene-subtitle">{jejak.subtitle}</p>
                  <p className="scene-role">{jejak.role}</p>
                </div>

                <div className="jb-header-copy">
                  <p className="jb-private-banner">
                    <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
                    {jejak.privateRepoNote}
                  </p>
                  <p className="scene-body">{jejak.summary}</p>
                  <p className="jb-scope-stat">{jejak.keyFact}</p>
                  <div className="scene-actions">
                    <button
                      type="button"
                      className="btn-inline btn-inline-primary"
                      onClick={() => openCase(4, 0)}
                      aria-haspopup="dialog"
                    >
                      Case study &amp; QA scope{" "}
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <a className="btn-inline" href={github} target="_blank" rel="noreferrer">
                      <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                      All public repos{" "}
                      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="jb-exhibition-wall">
                <div className="jb-col jb-col-left">
                  {[0, 2].map((screenIdx) => {
                    const screen = jejak.screens[screenIdx];
                    return (
                      <figure key={screen.src} className="jb-plate">
                        <button
                          type="button"
                          className="jb-plate-btn"
                          data-cursor="Inspect"
                          onClick={() => openCase(4, screenIdx)}
                          aria-label={`0${screenIdx + 1} ${screen.label} — Inspect JejakBalita`}
                        >
                          <img
                            src={screen.src}
                            width={screen.width}
                            height={screen.height}
                            alt={screen.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                        <figcaption className="plate-caption">
                          <span>0{screenIdx + 1}</span>
                          <span>{screen.label}</span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>

                <div className="jb-col jb-col-right">
                  {[1, 3].map((screenIdx) => {
                    const screen = jejak.screens[screenIdx];
                    return (
                      <figure key={screen.src} className="jb-plate">
                        <button
                          type="button"
                          className="jb-plate-btn"
                          data-cursor="Inspect"
                          onClick={() => openCase(4, screenIdx)}
                          aria-label={`0${screenIdx + 1} ${screen.label} — Inspect JejakBalita`}
                        >
                          <img
                            src={screen.src}
                            width={screen.width}
                            height={screen.height}
                            alt={screen.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                        <figcaption className="plate-caption">
                          <span>0{screenIdx + 1}</span>
                          <span>{screen.label}</span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =========================================================
          SHARED CASE-STUDY DIALOG
          ========================================================= */}
      <dialog
        ref={dialogRef}
        className="case-dialog"
        aria-labelledby="case-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="case-dialog-shell">
          <div className="case-dialog-topbar">
            <span className="case-dialog-coord">
              {activeProject.index} / {activeProject.date}
            </span>
            <form method="dialog">
              <button type="submit" className="dialog-close" aria-label="Close case study">
                <X size={18} strokeWidth={1.75} />
              </button>
            </form>
          </div>

          <div className="case-dialog-body" aria-live="polite">
            <div className="dialog-media">
              <img
                src={activeMedia.src}
                width={activeMedia.width}
                height={activeMedia.height}
                alt={activeMedia.alt}
                className="dialog-image"
                data-tone={activeMedia.tone || "dark"}
              />
              {activeProject.screens.length > 1 && (
                <div className="dialog-thumbs" role="tablist" aria-label={`${activeProject.title} views`}>
                  {activeProject.screens.map((screen, idx) => (
                    <button
                      key={screen.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === dialogScreen}
                      className={idx === dialogScreen ? "dialog-thumb is-active" : "dialog-thumb"}
                      onClick={() => setDialogScreen(idx)}
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <h3 id="case-dialog-title" className="dialog-title">
              {activeProject.title}
            </h3>
            <p className="dialog-role">
              {activeProject.role} — {activeProject.subtitle}
            </p>

            {activeProject.privateRepoNote && (
              <p className="jb-private-banner dialog-scope-note">
                <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
                {activeProject.privateRepoNote}
              </p>
            )}

            <ol className="project-flow dialog-flow" aria-label="Architecture pipeline">
              {activeProject.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="dialog-paragraphs">
              {activeProject.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="tech-tags dialog-tags">
              {activeProject.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>

            {activeProject.source && (
              <a
                className="btn-inline btn-inline-primary dialog-source-link"
                href={activeProject.source}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                View {activeProject.sourceLabel || "repository"} on GitHub
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="dialog-pager">
            <button type="button" onClick={() => openCase(selectedIndex - 1, 0)}>
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" /> Previous
            </button>
            <span className="dialog-counter">
              {selectedIndex + 1} / {projects.length}
            </span>
            <button type="button" onClick={() => openCase(selectedIndex + 1, 0)}>
              Next <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
