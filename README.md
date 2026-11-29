# Lalit Dev Jakher — Portfolio

Personal site of Lalit Dev Jakher, Avaloq & core banking engineer based in Bengaluru.

A single-page static site in plain HTML, CSS and JavaScript. It has no build step and no dependencies.

## Features

- Responsive layout from 320px phones up to wide desktops
- Light and dark themes (follows the system setting; the toggle is remembered)
- Sticky header with scroll-aware active section, mobile menu, reveal-on-scroll (respects reduced motion)
- Contact form that opens the visitor's email app with the message pre-filled (no backend needed)
- SEO / social preview meta tags, favicon from the "L" shield logo

## Structure

```
index.html            page content
assets/css/style.css  styles (colour tokens at the top)
assets/js/script.js   theme, nav, scroll-spy, contact form
assets/img/           optimised images (EXIF/GPS stripped)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Works as-is on GitHub Pages (Settings → Pages → deploy from the branch root), Netlify or Vercel.

## License

MIT
