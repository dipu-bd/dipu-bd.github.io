(function () {
  // Set your Calendly (or other booking) link here to show the "Book a call" buttons.
  var BOOKING_URL = 'https://calendly.com/sudipto-chandra/15min';

  var root = document.documentElement;

  // Theme toggle (remembers choice when storage is available)
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}

  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Booking buttons stay hidden until BOOKING_URL is set
  if (BOOKING_URL) {
    document.querySelectorAll('[data-book-call]').forEach(function (a) {
      a.href = BOOKING_URL; a.hidden = false;
    });
  }

  // Footer year
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // Live open-source stats (static numbers stay if a request fails)
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  document.querySelectorAll('[data-gh-stars]').forEach(function (el) {
    fetch('https://api.github.com/repos/' + el.getAttribute('data-gh-stars'))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && typeof d.stargazers_count === 'number') el.textContent = fmt(d.stargazers_count); })
      .catch(function () {});
  });
  document.querySelectorAll('[data-pub-likes]').forEach(function (el) {
    fetch('https://pub.dev/api/packages/' + el.getAttribute('data-pub-likes') + '/score')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && typeof d.likeCount === 'number') el.textContent = fmt(d.likeCount); })
      .catch(function () {});
  });

  // Reveal-on-scroll for cards
  if ('IntersectionObserver' in window) {
    var els = document.querySelectorAll('.case, .oss-card, .timeline li, .skill-group, .ach-card');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
