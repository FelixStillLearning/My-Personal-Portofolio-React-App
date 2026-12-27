import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Github,
  Lock,
  X,
} from "lucide-react";
import { github, projects } from "../data/constants";

const panganReelSteps = [
  { num: "01", label: "Overview" },
  { num: "02", label: "Price Trends" },
  { num: "03", label: "Farmer View" },
  { num: "04", label: "Portal" },
  { num: "05", label: "Architecture" },
  { num: "06", label: "Repos" },
];

const panganScreenCaptions = [
  "Historical commodity price chart and three-month forecast powered by the Go Gin gateway and FastAPI AI forecast service.",
  "Daily commodity guidance for farmers combining recent market history with automated price trend forecasts.",
  "Role-scoped marketplace entry portal serving public listings, farmers, buyers, and platform administrators.",
];

const panganArchitecture = [
  {
    num: "01",
    title: "Go Gateway (Gin + GORM)",
    detail:
      "Multi-role HTTP handlers covering public, auth, farmer, buyer, admin, notification, upload, and payment routes with JWT v5 and security middleware.",
  },
  {
    num: "02",
    title: "Payments & Cloud Storage",
    detail:
      "Midtrans Go SDK payment flows backed by MySQL persistence alongside Azure Blob Storage and Cloudinary media upload integration.",
  },
  {
    num: "03",
    title: "FastAPI Price Forecast Service",
    detail:
      "Dedicated Python/FastAPI service (be-panganlink-ai-service) computing historical trends and three-month forecasts for rice, red chili, and shallots.",
  },
  {
    num: "04",
    title: "Automated AWS ECS CI/CD",
    detail:
      "GitHub Actions workflows building production Docker images to Amazon ECR and deploying to AWS ECS Fargate behind ALB, VPC, and CloudWatch.",
  },
];

const panganRepos = [
  {
    name: "be-panganlink-data-handler",
    stack: "Go / Gin / GORM / MySQL / Midtrans",
    summary: "Core order, payment, auth, and storage gateway with Makefile lint/test targets and Docker Compose.",
    url: `${github}/be-panganlink-data-handler`,
  },
  {
    name: "be-panganlink-ai-service",
    stack: "Python / FastAPI / scikit-learn / Prophet",
    summary: "Commodity price forecasting REST service serving trained Huber Regression and Prophet experiments.",
    url: `${github}/be-panganlink-ai-service`,
  },
  {
    name: "fe-panganlink-app",
    stack: "React / Marketplace UI",
    summary: "Web client connecting farmers, buyers, and administrators to live pricing and order flows.",
    url: `${github}/fe-panganlink-app`,
  },
];

function UnifiedProjectScene({
  project,
  projectIndex,
  chapterLabel,
  surfaceClass,
  metrics,
  frameMeta,
  onOpenCase,
}) {
  const [activeScreen, setActiveScreen] = useState(0);
  const currentScreen = project.screens[activeScreen] || project.screens[0];
  const isPaper = surfaceClass.includes("scene-paper");

  return (
    <section
      id={project.id}
      className={`scene sym-section ${surfaceClass}`}
      data-scene=""
      data-chapter={chapterLabel}
      aria-labelledby={`${project.id}-heading`}
    >
      <div className="shell">
        <div className="sym-section-rail">
          <span className="sym-coord">{project.index} / Selected System</span>
          <span className="sym-rail-mono">{project.date}</span>
        </div>

        <div className="sym-grid sym-project-head">
          <div className="sym-project-id-col">
            <h2 id={`${project.id}-heading`} className="sym-project-title">
              <span className="title-mask">
                <span data-wipe="">{project.title}</span>
              </span>
            </h2>
            <p className="sym-project-subtitle">{project.subtitle}</p>
            <p className="sym-project-role">{project.role}</p>
          </div>

          <div className="sym-project-summary-col" data-fade="">
            <p className="sym-project-body">{project.summary}</p>
            {project.privateRepoNote && (
              <p className="sym-private-note">
                <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
                {project.privateRepoNote}
              </p>
            )}
            <p className="sym-project-stack">{project.coreStack.join(" / ")}</p>

            <div className="sym-btn-row sym-btn-row-compact">
              <button
                type="button"
                className={
                  isPaper
                    ? "sym-btn sym-btn-paper-primary sym-btn-sm"
                    : "sym-btn sym-btn-primary sym-btn-sm"
                }
                onClick={() => onOpenCase(projectIndex, activeScreen)}
                aria-haspopup="dialog"
              >
                Case study <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>

              {project.source ? (
                <a
                  className={
                    isPaper
                      ? "sym-btn sym-btn-paper-secondary sym-btn-sm"
                      : "sym-btn sym-btn-secondary sym-btn-sm"
                  }
                  href={project.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                  Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <span className="sym-source-status">
                  {project.privateRepoNote ? "Private team repo" : "No public repository"}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Uniform Centered Studio Frame (identical across all projects) */}
        <div className="sym-project-frame">
          <div className="sym-frame-bar">
            <span className="sym-frame-label">
              {project.title.toUpperCase()} // {currentScreen.label.toUpperCase()}
            </span>

            {project.screens.length > 1 ? (
              <div
                className="sym-frame-tabs"
                role="tablist"
                aria-label={`${project.title} screens`}
              >
                {project.screens.map((screen, idx) => (
                  <button
                    key={screen.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeScreen}
                    className={idx === activeScreen ? "sym-frame-tab is-active" : "sym-frame-tab"}
                    onClick={() => setActiveScreen(idx)}
                  >
                    0{idx + 1} {screen.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="sym-frame-meta">{frameMeta}</span>
            )}
          </div>

          <button
            type="button"
            className="sym-studio-stage sym-stage-btn"
            data-cursor="Inspect"
            onClick={() => onOpenCase(projectIndex, activeScreen)}
            aria-label={`${currentScreen.label} — Inspect ${project.title}`}
          >
            <img
              key={currentScreen.src}
              src={currentScreen.src}
              width={currentScreen.width}
              height={currentScreen.height}
              alt={currentScreen.alt}
              loading="lazy"
              decoding="async"
              className="sym-stage-img"
            />
          </button>
        </div>

        {/* Optional Verified 3-Column Metrics Bar (e.g. Health Navigator Pro, JejakBalita) */}
        {metrics && (
          <dl className="sym-metrics-row" aria-label={`${project.title} verified metrics`}>
            {metrics.map(({ label, value }) => (
              <div key={label} className="sym-metric-cell">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Symmetrical 4-Equal-Column Architecture Pipeline Row */}
        <ol className="sym-pipeline-grid" aria-label={`${project.title} architecture pipeline`}>
          {project.flow.map((step, idx) => (
            <li key={step} className="sym-pipeline-card">
              <span className="sym-pipeline-num">0{idx + 1}</span>
              <span className="sym-pipeline-step">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Projects() {
  const dialogRef = useRef(null);
  const mobileReelRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dialogScreen, setDialogScreen] = useState(0);
  const [mobilePanelIdx, setMobilePanelIdx] = useState(0);

  const [pangan, shield, health, geomorph, jejak] = projects;
  const activeProject = projects[selectedIndex];
  const activeMedia = activeProject.screens[dialogScreen] || activeProject.screens[0];

  useEffect(() => {
    const track = mobileReelRef.current;
    if (!track) return undefined;
    const onScroll = () => {
      if (window.innerWidth >= 960) return;
      const slideWidth = track.firstElementChild?.getBoundingClientRect().width || track.clientWidth;
      if (!slideWidth) return;
      const idx = Math.max(
        0,
        Math.min(panganReelSteps.length - 1, Math.round(track.scrollLeft / (slideWidth + 16))),
      );
      setMobilePanelIdx(idx);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  function openCase(projectIdx, screenIdx = 0) {
    const wrapped = (projectIdx + projects.length) % projects.length;
    setSelectedIndex(wrapped);
    setDialogScreen(screenIdx);
    const panel = dialogRef.current;
    if (panel && !panel.open) panel.showModal();
    if (panel) panel.scrollTop = 0;
  }

  function scrollMobileToPanel(idx) {
    const track = mobileReelRef.current;
    if (!track || window.innerWidth >= 960) return;
    const target = track.children[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  }

  return (
    <div id="projects" className="projects-reel">
      {/* ============================================================
          SCENE 01 — PANGANLINK: 6-PANEL UNIFORM SYMMETRICAL HORIZONTAL REEL
          ============================================================ */}
      <section
        id={pangan.id}
        className="scene scene-obsidian sym-reel-scene"
        data-scene=""
        data-chapter="01 / PanganLink"
        aria-labelledby="pangan-heading"
      >
        <div className="pangan-reel-viewport">
          <div className="shell sym-reel-hud">
            <span className="sym-coord">01 / PanganLink — Horizontal Reel</span>

            <ol className="sym-reel-steps" aria-label="PanganLink reel panels">
              {panganReelSteps.map((step, idx) => (
                <li
                  key={step.num}
                  data-reel-step={idx}
                  className={idx === mobilePanelIdx ? "sym-step is-active" : "sym-step"}
                >
                  <button
                    type="button"
                    className="sym-step-btn"
                    onClick={() => scrollMobileToPanel(idx)}
                  >
                    <span className="sym-step-num">{step.num}</span>
                    <span className="sym-step-label">{step.label}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="sym-reel-progress-wrap">
              <span className="sym-reel-counter">
                <strong className="pangan-counter-live">0{mobilePanelIdx + 1}</strong> / 06
              </span>
              <span className="sym-progress-track" aria-hidden="true">
                <span
                  className="sym-progress-fill pangan-progress-fill"
                  style={{ transform: `scaleX(${((mobilePanelIdx + 1) / 6).toFixed(3)})` }}
                />
              </span>
            </div>
          </div>

          <div className="pangan-track-clip">
            <div ref={mobileReelRef} className="pangan-track">
              {/* PANEL 01 — SYMMETRICAL OVERVIEW */}
              <div className="pangan-slide">
                <article className="sym-reel-panel">
                  <div className="sym-panel-header">
                    <div className="sym-panel-title-group">
                      <span className="sym-panel-index">PANEL 01 / OVERVIEW · {pangan.date}</span>
                      <h2 id="pangan-heading" className="sym-panel-title">
                        {pangan.title} — {pangan.subtitle}
                      </h2>
                    </div>
                    <span className="sym-panel-stack">{pangan.role}</span>
                  </div>

                  <div className="sym-panel-overview-body">
                    <div className="sym-grid sym-panel-split">
                      <div className="sym-panel-left">
                        <p className="sym-panel-kicker">{pangan.subtitle}</p>
                        <h3 className="sym-panel-display">{pangan.title}</h3>
                        <p className="sym-project-body">{pangan.summary}</p>
                        <p className="sym-project-stack">{pangan.coreStack.join(" / ")}</p>
                      </div>

                      <div className="sym-panel-right">
                        <ol className="sym-panel-flow-grid" aria-label="PanganLink pipeline">
                          {pangan.flow.map((step, idx) => (
                            <li key={step} className="sym-panel-flow-card">
                              <span className="sym-pipeline-num">0{idx + 1}</span>
                              <span className="sym-pipeline-step">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="sym-panel-footer">
                    <p className="sym-panel-caption">
                      Scroll horizontally through 6 uniform panels: Overview, 3 live interfaces,
                      verified architecture, and source repositories.
                    </p>
                    <div className="sym-btn-row sym-btn-row-compact">
                      <button
                        type="button"
                        className="sym-btn sym-btn-primary sym-btn-sm"
                        onClick={() => openCase(0, 0)}
                        aria-haspopup="dialog"
                      >
                        <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                        Case study
                      </button>
                      <a
                        className="sym-btn sym-btn-secondary sym-btn-sm"
                        href={pangan.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                        Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* PANELS 02, 03, 04 — LIVE INTERFACES */}
              {pangan.screens.map((screen, idx) => (
                <div key={screen.src} className="pangan-slide">
                  <article className="sym-reel-panel">
                    <div className="sym-panel-header">
                      <div className="sym-panel-title-group">
                        <span className="sym-panel-index">
                          PANEL 0{idx + 2} / LIVE INTERFACE
                        </span>
                        <h3 className="sym-panel-title">
                          {pangan.title} — {screen.label}
                        </h3>
                      </div>
                      <span className="sym-panel-stack">{pangan.coreStack.join(" / ")}</span>
                    </div>

                    <button
                      type="button"
                      className="sym-studio-stage sym-stage-btn"
                      data-cursor="Inspect"
                      onClick={() => openCase(0, idx)}
                      aria-label={`${screen.label} — Inspect PanganLink`}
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
                    </button>

                    <div className="sym-panel-footer">
                      <p className="sym-panel-caption">{panganScreenCaptions[idx]}</p>
                      <div className="sym-btn-row sym-btn-row-compact">
                        <button
                          type="button"
                          className="sym-btn sym-btn-primary sym-btn-sm"
                          onClick={() => openCase(0, idx)}
                          aria-haspopup="dialog"
                        >
                          <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                          Case study
                        </button>
                        <a
                          className="sym-btn sym-btn-secondary sym-btn-sm"
                          href={pangan.source}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                          Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              ))}

              {/* PANEL 05 — VERIFIED ARCHITECTURE & CI/CD */}
              <div className="pangan-slide">
                <article className="sym-reel-panel">
                  <div className="sym-panel-header">
                    <div className="sym-panel-title-group">
                      <span className="sym-panel-index">PANEL 05 / SYSTEMS &amp; DELIVERY</span>
                      <h3 className="sym-panel-title">PanganLink — Architecture &amp; CI/CD</h3>
                    </div>
                    <span className="sym-panel-stack">Microservices / AWS ECS Fargate</span>
                  </div>

                  <div className="sym-panel-arch-body">
                    <div className="sym-arch-grid">
                      {panganArchitecture.map((item) => (
                        <div key={item.num} className="sym-arch-card">
                          <span className="sym-pipeline-num">{item.num}</span>
                          <h4 className="sym-arch-title">{item.title}</h4>
                          <p className="sym-arch-detail">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="sym-panel-footer">
                    <p className="sym-panel-caption">
                      Verified backend boundaries and deployment pipeline documented across the CV
                      and public service repositories.
                    </p>
                    <div className="sym-btn-row sym-btn-row-compact">
                      <button
                        type="button"
                        className="sym-btn sym-btn-primary sym-btn-sm"
                        onClick={() => openCase(0, 0)}
                        aria-haspopup="dialog"
                      >
                        <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                        Case study
                      </button>
                      <a
                        className="sym-btn sym-btn-secondary sym-btn-sm"
                        href={pangan.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                        Source <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* PANEL 06 — REPOSITORIES & NEXT SCENE */}
              <div className="pangan-slide">
                <article className="sym-reel-panel">
                  <div className="sym-panel-header">
                    <div className="sym-panel-title-group">
                      <span className="sym-panel-index">PANEL 06 / PUBLIC REPOSITORIES</span>
                      <h3 className="sym-panel-title">PanganLink — Service Codebases</h3>
                    </div>
                    <span className="sym-panel-stack">3 Public Repositories</span>
                  </div>

                  <div className="sym-panel-repos-body">
                    <div className="sym-repo-grid">
                      {panganRepos.map((repo, idx) => (
                        <a
                          key={repo.name}
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="sym-repo-card"
                        >
                          <div className="sym-repo-top">
                            <span className="sym-pipeline-num">0{idx + 1}</span>
                            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                          </div>
                          <h4 className="sym-repo-name">{repo.name}</h4>
                          <p className="sym-repo-stack">{repo.stack}</p>
                          <p className="sym-repo-summary">{repo.summary}</p>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="sym-panel-footer">
                    <p className="sym-panel-caption">
                      End of PanganLink reel. Continue scrolling down to inspect SHIELD and the
                      remaining flagship systems.
                    </p>
                    <div className="sym-btn-row sym-btn-row-compact">
                      <button
                        type="button"
                        className="sym-btn sym-btn-primary sym-btn-sm"
                        onClick={() => openCase(0, 0)}
                        aria-haspopup="dialog"
                      >
                        <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                        Case study
                      </button>
                      <a className="sym-btn sym-btn-secondary sym-btn-sm" href="#shield">
                        Next: SHIELD <ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <p className="shell sym-mobile-swipe-hint" aria-hidden="true">
            Swipe horizontally to view all 6 panels →
          </p>
        </div>
      </section>

      {/* ============================================================
          SCENES 02–05 — IDENTICAL SYMMETRICAL 12-COLUMN PROJECT TEMPLATE
          ============================================================ */}
      <UnifiedProjectScene
        project={shield}
        projectIndex={1}
        chapterLabel="02 / SHIELD"
        surfaceClass="scene-dark"
        frameMeta="ESP32 → MQTT → Go Core → Flask / OpenCV"
        onOpenCase={openCase}
      />

      <UnifiedProjectScene
        project={health}
        projectIndex={2}
        chapterLabel="03 / Health Navigator"
        surfaceClass="scene-obsidian"
        metrics={[
          { label: "Knowledge Base Symptoms", value: "131" },
          { label: "Rule-Evaluated Diseases", value: "41" },
          { label: "Indexed Nearby Clinics", value: "49" },
        ]}
        onOpenCase={openCase}
      />

      <UnifiedProjectScene
        project={geomorph}
        projectIndex={3}
        chapterLabel="04 / GEOMORPH"
        surfaceClass="scene-paper"
        frameMeta="ONNX Emotion → Mamdani Fuzzy → FastAPI → Next.js"
        onOpenCase={openCase}
      />

      <UnifiedProjectScene
        project={jejak}
        projectIndex={4}
        chapterLabel="05 / JejakBalita"
        surfaceClass="scene-paper scene-paper-alt"
        metrics={[
          { label: "Merged Pull Requests", value: "55 PRs" },
          { label: "Verified Role Scope", value: "Frontend & QA" },
          { label: "Backend Schema Edits", value: "None (0)" },
        ]}
        onOpenCase={openCase}
      />

      {/* ============================================================
          SHARED CASE-STUDY DIALOG
          ============================================================ */}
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
                <div
                  className="dialog-thumbs"
                  role="tablist"
                  aria-label={`${activeProject.title} views`}
                >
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
              <p className="sym-private-note dialog-scope-note">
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
                className="sym-btn sym-btn-primary sym-btn-sm dialog-source-link"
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
