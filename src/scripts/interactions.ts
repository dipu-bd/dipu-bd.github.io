/* Live open-source stats. The static numbers stay if a request fails. */
const fmt = (n: number) => n.toLocaleString('en-US');

const ghTargets = document.querySelectorAll<HTMLElement>('[data-gh-stars]');
const repos = [...new Set([...ghTargets].map((el) => el.dataset.ghStars!))];
repos.forEach((repo) => {
  fetch(`https://api.github.com/repos/${repo}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || typeof d.stargazers_count !== 'number') return;
      document.querySelectorAll<HTMLElement>(`[data-gh-stars="${repo}"]`).forEach((el) => {
        el.textContent = fmt(d.stargazers_count);
      });
    })
    .catch(() => {});
});

document.querySelectorAll<HTMLElement>('[data-pub-likes]').forEach((el) => {
  fetch(`https://pub.dev/api/packages/${el.dataset.pubLikes}/score`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && typeof d.likeCount === 'number') el.textContent = fmt(d.likeCount);
    })
    .catch(() => {});
});

/* pub.dev 30-day downloads: <b data-pub-downloads="hashlib">66.1K</b>; [data-pub-total] shows the sum */
const compact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 })}K` : String(n);
const dlEls = [...document.querySelectorAll<HTMLElement>('[data-pub-downloads]')];
const pkgs = [...new Set(dlEls.map((el) => el.dataset.pubDownloads!))];
Promise.all(
  pkgs.map((pkg) =>
    fetch(`https://pub.dev/api/packages/${pkg}/score`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (d && typeof d.downloadCount30Days === 'number' ? ([pkg, d.downloadCount30Days] as const) : null))
      .catch(() => null),
  ),
).then((results) => {
  const got = new Map(results.filter((r): r is readonly [string, number] => r !== null));
  dlEls.forEach((el) => {
    const n = got.get(el.dataset.pubDownloads!);
    if (n !== undefined) el.textContent = compact(n);
  });
  if (got.size === pkgs.length && pkgs.length > 0) {
    const total = [...got.values()].reduce((a, b) => a + b, 0);
    document.querySelectorAll<HTMLElement>('[data-pub-total]').forEach((el) => (el.textContent = compact(total)));
  }
});

/* Career filter bar: frosted full-width strip only while stuck under the header */
const careerHead = document.querySelector<HTMLElement>('.career-head');
if (careerHead) {
  let ticking = false;
  const update = () => {
    ticking = false;
    /* getBoundingClientRect is in viewport pixels; scale `top` by the page zoom used on wide screens */
    const zoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
    const top = (parseFloat(getComputedStyle(careerHead).top) || 0) * zoom;
    careerHead.classList.toggle('stuck', careerHead.getBoundingClientRect().top <= top + 0.5);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* Theme toggle: follows the OS until clicked, then remembers the choice */
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
if (themeBtn) {
  const root = document.documentElement;
  const osLight = matchMedia('(prefers-color-scheme: light)');
  const current = () => (root.dataset.theme ?? (osLight.matches ? 'light' : 'dark')) as 'light' | 'dark';
  const label = () => {
    const next = current() === 'light' ? 'dark' : 'light';
    themeBtn.setAttribute('aria-label', `Switch to ${next} theme`);
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.content = current() === 'light' ? '#f5f6f9' : '#0b0c10';
    });
  };
  themeBtn.addEventListener('click', () => {
    const next = current() === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    label();
  });
  osLight.addEventListener('change', label);
  label();
}
