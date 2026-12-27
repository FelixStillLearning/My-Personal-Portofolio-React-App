# Felix Angga Resky — Backend Engineer

Personal engineering portfolio published at [felixrdev.vercel.app](https://felixrdev.vercel.app/), built with React, Vite, GSAP ScrollTrigger, and Lenis smooth scrolling. Project screenshots, portrait photography, and self-hosted fonts (`Archivo Black` and `Montserrat`) are bundled locally for fast loading and full `prefers-reduced-motion` support.

## Development

Requires Node.js 20+ and npm. The public CV privacy tests use Poppler's `pdftotext` and `pdfinfo`.

```sh
npm ci
npm run dev
npm run check
npm run preview
```

`npm run check` runs the content/privacy test suite and creates the production build in `dist/`.

## Maintaining Content

- Update projects, open-source contributions, experience, and skills in `src/data/constants.js`. Verify live pull request statuses on GitHub before publishing updates.
- Keep `public/felix-angga-resky-cv.pdf` free of phone numbers, private repository URLs, and confidential employer details.
- Keep the 1200 × 630 Open Graph cover in `public/preview.png` aligned with the hero design.
- `Archivo Black` and `Montserrat` are distributed under the SIL Open Font License (`public/fonts/`).
