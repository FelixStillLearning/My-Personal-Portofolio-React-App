import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "../data/constants";

export default function OpenSource() {
  return (
    <section
      id="open-source"
      className="scene scene-dark scene-oss"
      data-scene=""
      data-chapter="06 / Open Source"
      aria-labelledby="oss-heading"
    >
      <div className="shell">
        <div className="oss-top-band" data-fade="">
          <div>
            <p className="scene-coord">06 / Public Engineering</p>
            <h2 id="oss-heading" className="scene-mega-title">
              <span className="title-mask">
                <span data-wipe="">OPEN SOURCE</span>
              </span>
            </h2>
          </div>
          <p className="scene-body oss-intro">
            Pull requests across Go networking, media streaming, and Linux desktop tooling. Pull request states reflect live GitHub status.
          </p>
        </div>

        <div className="oss-monolith-list">
          {contributions.map(({ repo, language, status, badge, date, pulls, meta, summary }, idx) => {
            const isMerged = status === "Merged";
            return (
              <article key={repo} className="oss-monolith-row" data-fade="">
                <div className="oss-row-index">0{idx + 1}</div>

                <div className="oss-row-main">
                  <div className="oss-entry-top">
                    <div>
                      <h3 className="oss-repo">
                        <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer">
                          {repo}
                        </a>
                      </h3>
                      <p className="oss-meta">
                        {language} — {meta}
                      </p>
                    </div>

                    <div className="oss-status-group">
                      <span className="oss-badge" data-status={status.toLowerCase()}>
                        {isMerged ? (
                          <GitMerge size={14} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <GitPullRequest size={14} strokeWidth={1.75} aria-hidden="true" />
                        )}
                        {badge}
                      </span>
                      <span className="oss-date">{date}</span>
                    </div>
                  </div>

                  <p className="oss-summary">{summary}</p>

                  <div className="oss-pulls">
                    {pulls.map((number) => (
                      <a
                        key={number}
                        href={`https://github.com/${repo}/pull/${number}`}
                        target="_blank"
                        rel="noreferrer"
                        className="pr-link"
                      >
                        PR #{number}
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
