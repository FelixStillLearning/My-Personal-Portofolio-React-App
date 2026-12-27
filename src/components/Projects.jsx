import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Github, Lock, X } from "lucide-react";
import { github, projects } from "../data/constants";

function ProjectSpread({ project, index, onOpenCase }) {
  const [activeScreen, setActiveScreen] = useState(0);
  const currentScreen = project.screens[activeScreen] || project.screens[0];
  const isReversed = index % 2 === 1;
  const hasMultipleScreens = project.screens.length > 1;

  return (
    <article
      id={project.id}
      className={isReversed ? "project-spread is-reversed" : "project-spread"}
      data-reveal=""
    >
      <div className="project-visual-col">
        <div className="screen-stage" data-tone={currentScreen.tone || "dark"}>
          <button
            type="button"
            className="screen-preview-btn"
            data-tone={currentScreen.tone || "dark"}
            onClick={() => onOpenCase(index, activeScreen)}
            aria-label={`Inspect ${project.title} — ${currentScreen.label}`}
          >
            <img
              key={currentScreen.src}
              src={currentScreen.src}
              width={currentScreen.width}
              height={currentScreen.height}
              alt={currentScreen.alt}
              loading="lazy"
              decoding="async"
              className="screen-image"
            />
            <span className="screen-expand-hint" aria-hidden="true">
              <Expand size={15} strokeWidth={1.75} /> Full view
            </span>
          </button>
        </div>

        {hasMultipleScreens && (
          <div className="screen-switcher" role="tablist" aria-label={`${project.title} screenshots`}>
            {project.screens.map((screen, screenIdx) => (
              <button
                key={screen.src}
                type="button"
                role="tab"
                aria-selected={screenIdx === activeScreen}
                className={screenIdx === activeScreen ? "screen-tab is-active" : "screen-tab"}
                onClick={() => setActiveScreen(screenIdx)}
              >
                <span className="screen-tab-num">0{screenIdx + 1}</span>
                <span>{screen.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="project-copy-col">
        <div className="project-meta-row">
          <span className="project-index">{project.index}</span>
          <span className="project-date">{project.date}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-role">{project.role}</p>

        {project.privateRepoNote && (
          <p className="project-scope-note">
            <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
            {project.privateRepoNote}
          </p>
        )}

        <p className="project-summary">{project.summary}</p>

        {project.highlights && (
          <ul className="project-highlights" aria-label="Verified scope facts">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <ol className="project-flow" aria-label={`${project.title} system flow`}>
          {project.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <ul className="tech-tags" aria-label={`${project.title} technologies`}>
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>

        <div className="project-actions">
          <button
            type="button"
            className="btn-inline btn-inline-primary"
            onClick={() => onOpenCase(index, activeScreen)}
            aria-haspopup="dialog"
          >
            Read case study <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>

          {project.source ? (
            <a
              className="btn-inline"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} strokeWidth={1.75} aria-hidden="true" />
              View source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : (
            <span className="source-private-label">
              {project.privateRepoNote ? "Private team repository" : "No public repository"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const dialogRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dialogScreen, setDialogScreen] = useState(0);

  const darkProjects = projects
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.theme === "dark");
  const lightProjects = projects
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.theme === "light");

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
    <section id="projects" aria-labelledby="projects-heading">
      <div className="band band-dark">
        <div className="shell">
          <div className="section-header" data-reveal="">
            <div>
              <p className="section-coord">01 / Selected Systems</p>
              <h2 id="projects-heading" className="section-title">
                FEATURED WORK
              </h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Backend services, real-time IoT pipelines, AI integration workflows, and production frontend quality engineering.
              </p>
              <a className="text-action" href={github} target="_blank" rel="noreferrer">
                <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                All repositories <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="spreads-stack">
            {darkProjects.map(({ item, idx }) => (
              <ProjectSpread
                key={item.id}
                project={item}
                index={idx}
                onOpenCase={openCase}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="band band-paper">
        <div className="shell">
          <div className="editorial-rail paper-chapter-rail" data-reveal="">
            <span>Selected Systems — Continued</span>
            <span>Adaptive AI &amp; Civic Health</span>
          </div>

          <div className="spreads-stack">
            {lightProjects.map(({ item, idx }) => (
              <ProjectSpread
                key={item.id}
                project={item}
                index={idx}
                onOpenCase={openCase}
              />
            ))}
          </div>
        </div>
      </div>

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
              <p className="project-scope-note dialog-scope-note">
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
    </section>
  );
}
