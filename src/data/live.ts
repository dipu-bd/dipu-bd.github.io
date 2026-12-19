/**
 * Build-time refresh of the public stats (GitHub stars, pub.dev downloads and likes).
 * The deploy workflow rebuilds daily, so the numbers in the HTML stay current even
 * without JavaScript. Any request that fails keeps the value written in the content files.
 */
const token = process.env.GITHUB_TOKEN;

const getJson = async (url: string, headers: Record<string, string> = {}) => {
  try {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(10_000) });
    if (!r.ok) console.warn(`[live stats] HTTP ${r.status} for ${url}, keeping the saved value`);
    return r.ok ? await r.json() : null;
  } catch (e) {
    console.warn(`[live stats] ${url} failed (${e}), keeping the saved value`);
    return null;
  }
};

const ghCache = new Map<string, Promise<number | undefined>>();
/** Live stargazer count for `owner/repo`, or `fallback` */
export async function liveStars(repo: string | undefined, fallback?: number) {
  if (!repo) return fallback;
  if (!ghCache.has(repo)) {
    const url = `https://api.github.com/repos/${repo}`;
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    const authed = token ? { ...headers, Authorization: `Bearer ${token}` } : headers;
    ghCache.set(
      repo,
      /* Retry without the token if it is rejected; public repos need none */
      getJson(url, authed)
        .then((d) => d ?? (token ? getJson(url, headers) : null))
        .then((d) => (typeof d?.stargazers_count === 'number' ? d.stargazers_count : undefined)),
    );
  }
  return (await ghCache.get(repo)) ?? fallback;
}

type PubScore = { downloadCount30Days?: number; likeCount?: number };
const pubCache = new Map<string, Promise<PubScore | null>>();
const pubScore = (pkg: string) => {
  if (!pubCache.has(pkg)) pubCache.set(pkg, getJson(`https://pub.dev/api/packages/${pkg}/score`));
  return pubCache.get(pkg)!;
};

/** Live pub.dev downloads over the last 30 days, or `fallback` */
export async function liveDownloads(pkg: string | undefined, fallback?: number) {
  if (!pkg) return fallback;
  const d = await pubScore(pkg);
  return typeof d?.downloadCount30Days === 'number' ? d.downloadCount30Days : fallback;
}

/** Live pub.dev likes, or `fallback` */
export async function liveLikes(pkg: string | undefined, fallback?: number) {
  if (!pkg) return fallback;
  const d = await pubScore(pkg);
  return typeof d?.likeCount === 'number' ? d.likeCount : fallback;
}
