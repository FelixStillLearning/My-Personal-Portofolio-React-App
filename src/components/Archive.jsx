import { useRef, useState } from "react";
import { ArrowUpRight, Expand, Github, X } from "lucide-react";
import { archiveProjects } from "../data/constants";

export default function Archive() {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(archiveProjects[0]);

  function inspectProject(item) {
    setSelected(item);
    const panel = dialogRef.current;
    if (panel && !panel.open) panel.showModal();
  }

  return (
    <section
      id="archive"
      className="scene sym-section scene-dark"
      data-scene=""
      data-chapter="08 / Archive"
      aria-labelledby="archive-heading"
    >
      <div className="shell">
        <div className="sym-section-rail">
          <span className="sym-coord">08 / Earlier Academic Builds</span>
          <span className="sym-rail-mono">2025</span>
        </div>

        <div className="sym-grid sym-project-head">
          <div className="sym-project-id-col">
            <h2 id="archive-heading" className="sym-project-title">
              <span className="title-mask">
                <span data-wipe="">ARCHIVE</span>
              </span>
            </h2>
          </div>

          <div className="sym-project-summary-col" data-fade="">
            <p className="sym-project-body">
              Foundational Python desktop projects exploring classical computer vision and
              Indonesian information retrieval.
            </p>
          </div>
        </div>

        {/* Symmetrical 2-Equal-Column Archive Card Grid */}
        <div className="sym-archive-grid">
          {archiveProjects.map((item, idx) => (
            <article key={item.id} className="sym-archive-card" data-fade="">
              <div className="sym-archive-card-head">
                <span className="sym-pipeline-num">0{idx + 1}</span>
                <span className="sym-rail-mono">{item.date}</span>
              </div>

              <button
                type="button"
                className="sym-archive-stage"
                data-cursor="Inspect"
                onClick={() => inspectProject(item)}
                aria-label={`Preview ${item.title} — ${item.subtitle}`}
              >
                <img
                  src={item.image}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="sym-archive-body">
                <h3 className="sym-archive-title">{item.title}</h3>
                <p className="sym-archive-subtitle">{item.subtitle}</p>
                <p className="sym-archive-summary">{item.summary}</p>
                <p className="sym-project-stack">{item.stack.join(" / ")}</p>

                <div className="sym-btn-row sym-btn-row-compact sym-archive-actions">
                  <button
                    type="button"
                    className="sym-btn sym-btn-primary sym-btn-sm"
                    onClick={() => inspectProject(item)}
                    aria-haspopup="dialog"
                  >
                    <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                    Preview
                  </button>
                  <a
                    className="sym-btn sym-btn-secondary sym-btn-sm"
                    href={item.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                    GitHub <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="case-dialog archive-dialog"
        aria-labelledby="archive-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="case-dialog-shell">
          <div className="case-dialog-topbar">
            <span className="case-dialog-coord">Archive / {selected.date}</span>
            <form method="dialog">
              <button type="submit" className="dialog-close" aria-label="Close archive preview">
                <X size={18} strokeWidth={1.75} />
              </button>
            </form>
          </div>
          <div className="case-dialog-body">
            <img
              src={selected.image}
              width={selected.width}
              height={selected.height}
              alt={selected.alt}
              className="dialog-image"
            />
            <h3 id="archive-dialog-title" className="dialog-title">
              {selected.title}
            </h3>
            <p className="dialog-role">{selected.subtitle}</p>
            <p className="archive-dialog-summary">{selected.summary}</p>
            <ul className="tech-tags dialog-tags">
              {selected.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <a
              className="sym-btn sym-btn-primary sym-btn-sm dialog-source-link"
              href={selected.source}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} strokeWidth={1.75} aria-hidden="true" />
              Open on GitHub <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
