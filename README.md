# dipu-bd.github.io

Personal portfolio of **Sudipto Chandra**, Senior Software Engineer. Live at https://dipu-bd.github.io/

Plain static HTML/CSS/JS, no build step. GitHub Pages serves the repository root.

```
index.html        single-page portfolio (all content lives here)
assets/style.css  styles, light + dark theme
assets/main.js    theme toggle, scroll reveal
favicon.svg, 404.html, robots.txt, sitemap.xml
```

## Editing

- Content: edit `index.html` directly. Each section is commented (`<!-- HERO -->`, `<!-- SELECTED WORK -->`, ...).
- Photo: add `assets/photo.jpg` and replace the `SC` text in the `.avatar` div with `<img src="assets/photo.jpg" alt="Sudipto Chandra">`.
- Resume download: replace `assets/Sudipto-Chandra-Resume.pdf` (public copy, phone number removed).
- Book a call: set `BOOKING_URL` at the top of `assets/main.js` to your Calendly link; the button appears automatically.

## Preview locally

```
python3 -m http.server 8000
```
