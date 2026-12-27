import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import { contributions } from "../data/constants";

export default function OpenSource() {
  return (
    <section id="open-source" className="band band-dark" aria-labelledby="oss-heading">
      <div className="shell">
        <div className="split-chapter">
          <div className="split-sticky" data-reveal="">
            <p className="section-coord">02 / Public Engineering</p>
            <h2 id="oss-heading" className="section-title">
              <span className="title-mask">
                <span className="title-wipe">OPEN</span>
              </span>
              <span className="title-mask">
                <span className="title-wipe">SOURCE</span>
              </span>
            </h2>
            <p className="section-lead">
              Pull requests across Go networking, media streaming, and Linux desktop tooling. Pull request statuses are verified directly against GitHub.
            </p>
          </div>

          <div className="oss-ledger">
            {contributions.map(({ repo, language, status, badge, date, pulls, meta, summary }) => {
              const isMerged = status === "Merged";
              return (
                <article key={repo} className="oss-entry" data-reveal="">
                  <div className="oss-entry-top">
                    <div className="oss-repo-group">
                      <h3 className="oss-repo">
                        <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer">
                          {repo}
                        </a>
                      </h3>
                      <span className="oss-lang">{language}</span>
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

                  <p className="oss-meta">{meta}</p>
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
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
