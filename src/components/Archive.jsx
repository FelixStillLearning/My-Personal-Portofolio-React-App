import { useRef, useState } from "react";
import { ArrowUpRight, Expand, Github, X } from "lucide-react";
import { archiveProjects } from "../data/constants";

export default function Archive() {
  const dialogRef = useRef(null);
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(archiveProjects[0]);
  const previewItem = archiveProjects[hovered] || archiveProjects[0];

  function inspectProject(item) {
    setSelected(item);
    const panel = dialogRef.current;
    if (panel && !panel.open) panel.showModal();
  }

  return (
    <section
      id="archive"
      className="scene scene-dark scene-archive"
      data-scene=""
      data-chapter="08 / Archive"
      aria-labelledby="archive-heading"
    >
      <div className="shell">
        <div className="archive-top" data-fade="">
          <div>
            <p className="scene-coord">08 / Earlier Academic Builds</p>
            <h2 id="archive-heading" className="archive-heading">
              <span className="title-mask">
                <span data-wipe="">ARCHIVE</span>
              </span>
            </h2>
          </div>
          <p className="scene-body">
            Foundational Python desktop projects exploring classical computer vision and Indonesian information retrieval.
          </p>
        </div>

        <div className="archive-cinema-split">
          <div className="archive-index-list">
            {archiveProjects.map((item, idx) => (
              <article
                key={item.id}
                className={hovered === idx ? "archive-poster-row is-active" : "archive-poster-row"}
                onMouseEnter={() => setHovered(idx)}
                onFocus={() => setHovered(idx)}
              >
                <button
                  type="button"
                  className="archive-mobile-thumb"
                  onClick={() => inspectProject(item)}
                  aria-label={`Preview ${item.title}`}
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

                <div className="archive-row-body">
                  <div className="archive-row-head">
                    <span className="archive-row-num">0{idx + 1}</span>
                    <h3>{item.title}</h3>
                    <span className="archive-row-year">{item.date}</span>
                  </div>
                  <p className="archive-subtitle">{item.subtitle}</p>
                  <p className="archive-row-stack">{item.stack.join(" / ")}</p>

                  <div className="archive-row-actions">
                    <button
                      type="button"
                      className="btn-inline"
                      onClick={() => inspectProject(item)}
                      aria-haspopup="dialog"
                    >
                      <Expand size={14} strokeWidth={1.75} aria-hidden="true" />
                      Preview
                    </button>
                    <a className="btn-inline" href={item.source} target="_blank" rel="noreferrer">
                      <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                      GitHub <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <figure className="archive-curtain-stage">
            <button
              type="button"
              className="archive-stage-btn"
              data-cursor="Inspect"
              onClick={() => inspectProject(previewItem)}
              aria-label={`Inspect ${previewItem.title} — ${previewItem.subtitle}`}
            >
              <img
                key={previewItem.image}
                src={previewItem.image}
                width={previewItem.width}
                height={previewItem.height}
                alt={previewItem.alt}
                loading="lazy"
                decoding="async"
                className="archive-stage-img"
              />
            </button>
            <figcaption className="plate-caption">
              <span>{previewItem.title}</span>
              <span>{previewItem.subtitle}</span>
            </figcaption>
          </figure>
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
              className="btn-inline btn-inline-primary dialog-source-link"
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
