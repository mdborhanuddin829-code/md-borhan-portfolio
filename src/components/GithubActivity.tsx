import { useMemo } from 'react';
import { person } from '../content/data';
import { useGithub, type GhEvent, type GhRepo } from '../hooks/useGithub';
import { ArrowUpRight, Github, Star } from './Icons';
import { Reveal } from './Reveal';

const langColors = ['#7FA2FF', '#B69CFF', '#5CC8FF', '#F2B86B', '#EAE7DF', '#8FA1C7'];
const fmtMonth = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' });
const fmtDay = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' });

function describe(e: GhEvent): string {
  const repo = e.repo.name.replace(`${person.githubUser}/`, '');
  const n = e.payload.size ?? e.payload.commits?.length ?? 0;
  switch (e.type) {
    case 'PushEvent':
      return `Pushed ${n > 0 ? `${n} commit${n === 1 ? '' : 's'}` : 'commits'} to ${repo}`;
    case 'CreateEvent':
      return `Created ${e.payload.ref_type ?? 'something'} in ${repo}`;
    case 'WatchEvent':
      return `Starred ${repo}`;
    case 'ForkEvent':
      return `Forked ${repo}`;
    case 'PullRequestEvent':
      return `Pull request ${e.payload.action ?? 'activity'} in ${repo}`;
    case 'IssuesEvent':
      return `Issue ${e.payload.action ?? 'activity'} in ${repo}`;
    default:
      return `${e.type.replace('Event', '')} in ${repo}`;
  }
}

/** Counts public events per day for the last 13 full weeks (the most GitHub keeps is about 90 days). */
function activityGrid(events: GhEvent[]) {
  const counts = new Map<string, number>();
  events.forEach((e) => {
    const k = e.created_at.slice(0, 10);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setDate(end.getDate() + (6 - end.getDay())); // end of this week (Saturday)
  const cells: { date: Date; count: number; future: boolean }[] = [];
  for (let i = 13 * 7 - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    cells.push({ date: d, count: counts.get(key) ?? 0, future: d > today });
  }
  return cells;
}

const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4);

function languageShare(repos: GhRepo[]) {
  const own = repos.filter((r) => !r.fork && r.language);
  const counts = new Map<string, number>();
  own.forEach((r) => counts.set(r.language as string, (counts.get(r.language as string) ?? 0) + 1));
  const total = own.length || 1;
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, n], i) => ({ name, n, pct: Math.round((n / total) * 100), color: langColors[i % langColors.length] }));
}

export function GithubActivity() {
  const { state, retry } = useGithub(person.githubUser);

  const ready = state.status === 'ready' ? state.data : null;
  const repos = useMemo(
    () =>
      ready
        ? ready.repos
            .filter((r) => !r.fork)
            .sort((a, b) => (b.pushed_at ?? '').localeCompare(a.pushed_at ?? ''))
            .slice(0, 6)
        : [],
    [ready],
  );
  const langs = useMemo(() => (ready ? languageShare(ready.repos) : []), [ready]);
  const grid = useMemo(() => (ready ? activityGrid(ready.events) : []), [ready]);
  const recent = ready ? ready.events.slice(0, 6) : [];
  const total = grid.reduce((s, c) => s + c.count, 0);

  return (
    <section id="github" className="section gh" aria-labelledby="gh-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">06 · GitHub activity</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="gh-title" className="h2">
              Public work, straight from GitHub.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">Live from my public GitHub profile. Team projects that live under other accounts are linked from the project pages instead.</p>
          </Reveal>
        </div>

        {state.status === 'loading' && (
          <div className="gh__grid" aria-busy="true" aria-label="Loading GitHub activity">
            <div className="card glass gh__skeleton" />
            <div className="card glass gh__skeleton" />
          </div>
        )}

        {state.status === 'error' && (
          <div className="card glass gh__fallback" role="status">
            <Github width={28} height={28} />
            <div>
              <h3>GitHub activity isn&apos;t available right now.</h3>
              <p className="dim">
                {state.reason === 'rate'
                  ? 'GitHub is limiting requests from this connection. Please try again in a little while.'
                  : state.reason === 'notfound'
                    ? 'That GitHub profile could not be found.'
                    : 'The connection to GitHub failed.'}{' '}
                Everything else on this site works as normal.
              </p>
            </div>
            <div className="gh__fallback-actions">
              <a className="btn btn--primary btn--sm" href={person.github} target="_blank" rel="noopener noreferrer">
                Open my GitHub profile <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button type="button" className="btn btn--sm" onClick={retry}>
                Try again
              </button>
            </div>
          </div>
        )}

        {ready && (
          <div className="gh__grid">
            <Reveal className="card glass gh__panel">
              <div className="gh__stats">
                <div>
                  <span className="gh__num">{ready.user.public_repos}</span>
                  <span className="mono dim">public repositories</span>
                </div>
                <div>
                  <span className="gh__num">{total}</span>
                  <span className="mono dim">public events, last ~90 days</span>
                </div>
              </div>

              {ready.events.length > 0 ? (
                <figure className="gh__heat">
                  <div className="heat" role="img" aria-label={`Public GitHub events per day over the last 13 weeks, ${total} in total`}>
                    {grid.map((c, i) => (
                      <span key={i} className={`heat__cell l${c.future ? 'x' : level(c.count)}`} title={`${fmtDay.format(c.date)}: ${c.count} event${c.count === 1 ? '' : 's'}`} />
                    ))}
                  </div>
                  <figcaption className="dim">
                    Public events per day. GitHub only shares roughly the last 90 days through its public API, so this is a recent-activity view, not a full contribution graph.
                  </figcaption>
                </figure>
              ) : (
                <p className="dim">No recent public activity to show yet.</p>
              )}

              {langs.length > 0 && (
                <div className="gh__langs">
                  <h3 className="mono card__title">Languages, by number of repositories</h3>
                  <div className="langbar" role="img" aria-label={langs.map((l) => `${l.name} ${l.pct}%`).join(', ')}>
                    {langs.map((l) => (
                      <span key={l.name} style={{ flexGrow: l.n, background: l.color }} />
                    ))}
                  </div>
                  <ul className="langlist">
                    {langs.map((l) => (
                      <li key={l.name}>
                        <span className="pill__dot" style={{ background: l.color }} /> {l.name} <span className="dim">{l.pct}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.08} className="card glass gh__panel">
              <h3 className="mono card__title">Recent public repositories</h3>
              {repos.length === 0 ? (
                <p className="dim">No public repositories to show yet.</p>
              ) : (
                <ul className="repos">
                  {repos.map((r) => (
                    <li key={r.id}>
                      <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="repo">
                        <span className="repo__name">
                          {r.name} <ArrowUpRight width={15} height={15} />
                          <span className="sr-only">(opens in a new tab)</span>
                        </span>
                        <span className="repo__desc dim">{r.description ?? 'No description'}</span>
                        <span className="repo__meta mono dim">
                          {r.language && <span>{r.language}</span>}
                          {r.stargazers_count > 0 && (
                            <span className="repo__star">
                              <Star width={13} height={13} /> {r.stargazers_count}
                            </span>
                          )}
                          {r.pushed_at && <span>Updated {fmtMonth.format(new Date(r.pushed_at))}</span>}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {recent.length > 0 && (
                <>
                  <h3 className="mono card__title gh__recent-title">Latest activity</h3>
                  <ul className="feed">
                    {recent.map((e) => (
                      <li key={e.id}>
                        <span>{describe(e)}</span>
                        <span className="mono dim">{fmtDay.format(new Date(e.created_at))}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <a className="gh__profile" href={person.github} target="_blank" rel="noopener noreferrer">
                View full profile on GitHub <ArrowUpRight /> <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
