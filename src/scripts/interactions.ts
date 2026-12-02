const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* Cursor spotlight on cards */
document.addEventListener(
  'pointermove',
  (e) => {
    const el = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  },
  { passive: true },
);

/* Magnetic buttons */
if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

/* Count-up numbers: <span data-count="2000000" data-suffix="+">2M+</span> keeps its text if JS is off */
const fmtCompact = (n: number, decimals: number) =>
  n.toLocaleString('en-US', { maximumFractionDigits: decimals, minimumFractionDigits: decimals });

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const final = el.textContent;
  if (reduceMotion) return;
  const start = performance.now();
  const dur = 1600;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = prefix + fmtCompact(target * eased, decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          countUp(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => io.observe(c));
}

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
