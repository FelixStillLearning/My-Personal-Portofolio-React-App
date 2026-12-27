import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "../data/constants";

export default function OpenSource() {
  return (
    <section
      id="open-source"
      className="scene sym-section scene-dark"
      data-scene=""
      data-chapter="06 / Open Source"
      aria-labelledby="oss-heading"
    >
      <div className="shell">
        <div className="sym-section-rail">
          <span className="sym-coord">06 / Public Engineering Contributions</span>
          <span className="sym-rail-mono">Live GitHub Status</span>
        </div>

        <div className="sym-grid sym-project-head">
          <div className="sym-project-id-col">
            <h2 id="oss-heading" className="sym-project-title">
              <span className="title-mask">
                <span data-wipe="">OPEN SOURCE</span>
              </span>
            </h2>
            <p className="sym-project-subtitle">Upstream Pull Requests</p>
            <p className="sym-project-role">Go Networking, Media Streaming &amp; Linux Desktop</p>
          </div>

          <div className="sym-project-summary-col" data-fade="">
            <p className="sym-project-body">
              Upstream pull requests across Go networking, media streaming, and Linux desktop
              tooling. Pull request statuses reflect live GitHub state.
            </p>
            <div className="sym-oss-stats" aria-label="Verified pull request totals">
              <div className="sym-oss-stat-box">
                <span className="sym-oss-stat-num">05</span>
                <span className="sym-oss-stat-label">Merged PRs</span>
              </div>
              <div className="sym-oss-stat-box">
                <span className="sym-oss-stat-num sym-oss-stat-amber">02</span>
                <span className="sym-oss-stat-label">Open Go PRs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Symmetrical 3-Equal-Column Card Grid with aligned bottom baselines */}
        <div className="sym-oss-grid">
          {contributions.map((item, idx) => (
            <article key={item.repo} className="sym-oss-card" data-fade="">
              <div className="sym-oss-card-top">
                <span className="sym-pipeline-num">
                  0{idx + 1} / {item.language}
                </span>
                <span
                  className="oss-badge"
                  data-status={item.status === "Merged" ? "merged" : "open"}
                >
                  {item.status === "Merged" ? (
                    <GitMerge size={13} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <GitPullRequest size={13} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  {item.badge}
                </span>
              </div>

              <h3 className="sym-oss-repo">
                <a href={`https://github.com/${item.repo}`} target="_blank" rel="noreferrer">
                  {item.repo}
                </a>
              </h3>
              <p className="sym-oss-meta">
                {item.meta} · {item.date}
              </p>
              <p className="sym-oss-summary">{item.summary}</p>

              <div className="sym-oss-pulls">
                {item.pulls.map((number) => (
                  <a
                    key={number}
                    href={`https://github.com/${item.repo}/pull/${number}`}
                    target="_blank"
                    rel="noreferrer"
                    className="pr-link"
                  >
                    PR #{number}
                    <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
