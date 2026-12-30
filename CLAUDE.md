# virtual-resume

Interactive college application portfolio for Pablo Echavarria Builes, applying
Fall 2027, intended major Mechanical Engineering. First-generation Colombian.

Despite the repo name, this is **not** a job resume — it was pivoted to a college
application portfolio. Don't reintroduce job-resume framing.

## Purpose

The Common App allows 150 characters per activity description. This site holds the
150-character version *and* the full story behind it, so a link in an application
goes somewhere worth reading.

## Architecture

- All content lives in `src/portfolioData.js`. Content edits should never require
  touching a component.
- One scrolling page: sticky `Nav` → `Hero` → numbered `Section`s
  (Engineering, Leadership, Community, Education, Additional activities,
  Timeline) → `Footer`. Section order and intros are in `App.jsx`.
- **Engineering** renders `projects` (VEX launcher, Mars rover, Lelantos), each
  pointing at a Common App activity by `activityId` and reusing its `media`.
  Every other activity renders as an `Entry` in the section named by its
  `section` field, in `commonAppOrder`.
- Each activity carries Common App fields (`type`, `position` 50ch,
  `organization` 100ch, `description` 150ch, `grades`, `timing`,
  `hoursPerWeek`, `weeksPerYear`, `continueInCollege`) plus website-only
  fields (`title`, `subtitle`, `role`, `when`, `detail`, `highlights`,
  `media`, `links`).
- `?form` (`src/viewMode.js`) adds a "Common App entries" section with
  `CommonAppFields.jsx` counters and copy buttons, missing-field warnings, and
  each project's `todo` list. The plain URL is what colleges see.
- One shared `<dialog>` lightbox (`Lightbox.jsx` + `lightboxContext.js`)
  serves every gallery; `MediaGallery.jsx` documents the media item format.
- **The published HTML is prerendered.** `npm run build` runs the client build,
  an SSR build of `src/entry-server.jsx`, then `scripts/prerender.mjs`, which
  writes the rendered page into `dist/index.html`. `main.jsx` hydrates that
  markup (or renders fresh for `?form` and the dev server). So components must
  not read `window`/`document` during render — only in effects.

## Things that will bite you

- **`base: '/virtual-resume/'`** is set in `vite.config.js` for GitHub Pages. Vite
  rewrites absolute asset paths in `index.html` but *not* in JS strings, so any
  `public/` asset referenced from JS must go through `src/assetUrl.js`. A bare
  `/photo.jpg` silently 404s only once deployed.
- **Collapsed content stays mounted, hidden with the `hidden` attribute**, not
  unmounted: entry stories, project details and extra gallery tiles. The print
  stylesheet reveals `.expandable[hidden]` and `.gallery-item[hidden]`, so the
  printed page is complete. Conditional rendering would silently break printing.
  `index.css` forces `[hidden] { display: none !important }` because class
  rules like `.prose { display: flex }` would otherwise beat the attribute.
- oxlint's `react(only-export-components)` rule flags component files that
  export anything else — that is why the lightbox context lives in its own
  `.js` file.
- Semantic `--danger*` tokens are separate from `--accent` on purpose; warnings
  should not read as branding.
- The résumé PDF (`public/Pablo-Echavarria-Builes-Resume.pdf`) is printed from
  `resume/resume.html` with headless Chrome — the command is in that file. Edit
  both the résumé and `portfolioData.js` together so they never disagree.
- **The portfolio PDF is what colleges actually receive.** Their upload boxes
  take only PDFs, so the designed 6-page portfolio
  (`public/Pablo-Echavarria-Builes-Portfolio.pdf`) matters more than the site.
  `resume/portfolio.mjs` builds it from `portfolioData.js` (gitignored output
  `resume/portfolio.html`); the print steps are at the bottom of that file.
  Run `resume/shrink-media.ps1` first: full-size photos push the PDF past the
  5 MB upload limit. Pages are fixed letter-size boxes, so after any content
  edit check that nothing runs into a page footer. Videos can't play in a PDF;
  their stills link to the matching section of the site.

## Status

`src/portfolioData.js` holds Pablo's **real** activities. As of 2026-11-28 the
Common App fields for eight of them match his submitted-draft application text
(the 2026–27 form wording, e.g. "Athletics (JV or varsity)"). Class president
and wakesurfing were removed at his request (2026-11-30). Write-ups (`detail`, `highlights`)
must never contradict the 150-character descriptions.

## Commands

```bash
npm run dev      # http://localhost:5173/virtual-resume/
npm run build
npm run lint     # oxlint, must stay clean
```

Live at https://echa920.github.io/virtual-resume/ — every push to `main` redeploys via `.github/workflows/deploy.yml`.
