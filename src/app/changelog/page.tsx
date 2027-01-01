import { pageMetadata } from '@/lib/metadata';
import { ArrowUpRight, GitCommitHorizontal, Radio } from 'lucide-react';
import { REPO, VERSION } from '@/lib/site';
export const metadata = pageMetadata(
  'A little more capable, every release',
  'Follow OwnPilot releases, the current stable version and the official project changelog.',
  '/changelog/',
);
export default function Changelog() {
  return (
    <main id="main" className="container listing-page changelog-page">
      <header className="page-intro">
        <span className="eyebrow">
          <Radio size={13} /> ALWAYS A LITTLE MORE CAPABLE.
        </span>
        <h1>
          The next chapter.
          <br />
          <span className="text-muted">Written in the open.</span>
        </h1>
        <p>
          Real changes. Public source. Follow the product’s progress, straight from the repository.
        </p>
      </header>
      <article className="release-entry">
        <div>
          <span className="release-version">v{VERSION}</span>
          <span className="release-stable">
            <span className="status-dot" />
            LATEST STABLE
          </span>
          <time dateTime="2027-01-01">January 1, 2027</time>
        </div>
        <div>
          <h2>OwnPilot v{VERSION}</h2>
          <p>
            Quick thoughts have a page of their own, where you or the assistant turn them into
            tasks, notes and bookmarks. A coding agent session can change its model between two
            messages, and its access to your tools ends with the session. A channel says which
            settings are missing when it cannot connect.
          </p>
          <p>
            If you come from v0.10.0 or older, read “Before you update” in the notes of v0.10.1
            first. The changelog also lists what is on the main branch and not released yet.
          </p>
          <div className="release-links">
            <a
              className="button button-primary"
              href={`${REPO}/releases/tag/v${VERSION}`}
              target="_blank"
              rel="noreferrer"
            >
              Read official release notes
              <ArrowUpRight size={15} />
            </a>
            <a
              className="text-link"
              href={`${REPO}/blob/main/CHANGELOG.md`}
              target="_blank"
              rel="noreferrer"
            >
              Full changelog
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </article>
      <div className="release-follow">
        <GitCommitHorizontal size={25} />
        <div>
          <h2>Follow what’s taking shape.</h2>
          <p>
            Issues and pull requests show work in progress. Planned work is not a promise of an
            available feature.
          </p>
        </div>
        <a className="text-link" href={`${REPO}/releases`} target="_blank" rel="noreferrer">
          All releases
          <ArrowUpRight size={14} />
        </a>
      </div>
    </main>
  );
}
