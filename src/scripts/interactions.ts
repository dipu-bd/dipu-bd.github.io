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
