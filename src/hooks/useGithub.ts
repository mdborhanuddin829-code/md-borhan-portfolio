import { useCallback, useEffect, useState } from 'react';

export interface GhUser {
  login: string;
  html_url: string;
  public_repos: number;
}
export interface GhRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string | null;
}
export interface GhEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: { size?: number; commits?: unknown[]; ref_type?: string; action?: string };
}
export interface GhData {
  user: GhUser;
  repos: GhRepo[];
  events: GhEvent[];
  fetchedAt: number;
}

export type GhState =
  | { status: 'loading' }
  | { status: 'ready'; data: GhData; cached: boolean }
  | { status: 'error'; reason: 'rate' | 'notfound' | 'network' };

const TTL_MS = 60 * 60 * 1000; // cache for one hour
const key = (u: string) => `gh-cache-v1:${u}`;

function readCache(user: string): GhData | null {
  try {
    const raw = localStorage.getItem(key(user));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GhData;
    return Date.now() - parsed.fetchedAt < TTL_MS ? parsed : null;
  } catch {
    return null;
  }
}
function writeCache(user: string, data: GhData) {
  try {
    localStorage.setItem(key(user), JSON.stringify(data));
  } catch {
    /* storage unavailable: skip caching */
  }
}

class GhError extends Error {
  constructor(public reason: 'rate' | 'notfound' | 'network') {
    super(reason);
  }
}

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  } catch {
    throw new GhError('network');
  }
  if (res.status === 404) throw new GhError('notfound');
  if (res.status === 403 || res.status === 429) throw new GhError('rate');
  if (!res.ok) throw new GhError('network');
  return (await res.json()) as T;
}

/**
 * Reads public GitHub data straight from GitHub's public REST API.
 * No token is used or needed, so nothing secret exists in the browser.
 * Results are cached locally for an hour to stay well inside GitHub's unauthenticated rate limit.
 */
export function useGithub(user: string) {
  const [state, setState] = useState<GhState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = attempt === 0 ? readCache(user) : null;
    if (cached) {
      setState({ status: 'ready', data: cached, cached: true });
      return;
    }
    const ctrl = new AbortController();
    setState({ status: 'loading' });
    (async () => {
      try {
        const base = `https://api.github.com/users/${encodeURIComponent(user)}`;
        const [u, repos] = await Promise.all([
          getJson<GhUser>(base, ctrl.signal),
          getJson<GhRepo[]>(`${base}/repos?per_page=100&sort=pushed`, ctrl.signal),
        ]);
        // Recent activity is a bonus: if it fails, the rest of the section still works.
        const events = await getJson<GhEvent[]>(`${base}/events/public?per_page=100`, ctrl.signal).catch(() => [] as GhEvent[]);
        const data: GhData = { user: u, repos, events, fetchedAt: Date.now() };
        writeCache(user, data);
        setState({ status: 'ready', data, cached: false });
      } catch (e) {
        if (ctrl.signal.aborted) return;
        setState({ status: 'error', reason: e instanceof GhError ? e.reason : 'network' });
      }
    })();
    return () => ctrl.abort();
  }, [user, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
