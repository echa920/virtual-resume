# virtual-resume

Pablo Echavarria Builes's college application portfolio, built with React and
Vite: engineering projects first, then leadership, community, education and a
timeline, on one scrolling page. Live at https://echa920.github.io/virtual-resume/.

The point of the site is the gap it fills: the Common App gives you **150
characters** to describe an activity. This holds the 150-character version *and*
the full story behind it, so a link in your application goes somewhere useful.

## Editing your content

Everything lives in [`src/portfolioData.js`](src/portfolioData.js). You should not
need to touch a component.

The content is real. Never add a fact that has not been confirmed.

### Per-activity fields

Fields that map onto the Common App Activities section, with its real limits:

| Field | Common App limit |
| --- | --- |
| `type` | Must be one of `ACTIVITY_TYPES` (the form's dropdown) |
| `position` | 50 characters |
| `organization` | 100 characters |
| `description` | 150 characters |
| `grades` | Any of `9, 10, 11, 12` |
| `timing` | Values from `TIMING` |
| `hoursPerWeek`, `weeksPerYear` | Numbers |
| `continueInCollege` | Boolean |

Website-only fields, with no length limit — this is where the depth goes:

| Field | Renders as |
| --- | --- |
| `detail` | Array of paragraphs, the main narrative |
| `highlights` | Short bulleted outcomes above the narrative |
| `media` | Photos and clips; see the format notes in `src/components/MediaGallery.jsx` |

The site shows a live character count next to each capped field and turns it red
when you're over, so you can write here and paste into the form with confidence.
Each capped field also has a **Copy** button.

Those counters and copy buttons appear only in the working view: add `?form` to
the address. The plain address is the clean version for colleges.

## Adding photos

Put images and clips in [`public/media/`](public/media/) and add them to an
activity's `media` list:

```js
media: [
  { type: 'image', src: 'media/robotics-team.jpg', caption: 'With the team and our robot' },
  { type: 'video', src: 'media/clip.mp4', poster: 'media/clip-poster.jpg', caption: '...' },
],
```

The hero picture is `profile.photo`; swap in a headshot there any time. Paths are
joined against Vite's `BASE_URL` so they resolve both locally and on GitHub Pages.

## Running locally

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Notes

- The design is dark on purpose (navy, one blue accent); print switches to a
  light palette.
- **Printing expands everything**: every collapsed story, project detail and
  photo is revealed, so Ctrl+P produces a complete packet.
- `npm run build` also prerenders the page into `dist/index.html`, so it reads
  fully without JavaScript, for search engines and AI tools fetching the link.
- `vite.config.js` sets `base: '/virtual-resume/'` for GitHub Pages. Change it to
  `'/'` for a custom domain.

## Photos and video

Each activity has a `media` array. Three kinds of item:

```js
media: [
  { type: 'image', src: 'media/robotics-team.jpg', caption: 'With the team and our robot' },
  { type: 'video', src: 'media/clip.mp4', poster: 'media/still.jpg', caption: 'Newscast open' },
  { type: 'embed', src: 'https://www.youtube.com/embed/VIDEO_ID', caption: 'Full episode' },
]
```

Files for `image` and `video` go in [`public/media/`](public/media/). `embed` takes a full YouTube or Vimeo **embed** URL — note `/embed/`,
not the `watch?v=` address from the browser bar.

Everything sits in a grid of same-size tiles; clicking one opens the full photo,
or plays the clip or embed, in a full-screen viewer. Give an embed a `poster`
image, or its tile is a plain play button.

### Keep video out of the repo

Git stores every version of a binary forever, so a committed video bloats the
repo permanently even after deletion. GitHub also rejects files over 100 MB, and
Pages sites are capped at 1 GB with a 100 GB/month bandwidth limit.

- **Long video** — upload to YouTube as *Unlisted* and use `type: 'embed'`.
  Unlisted means link-only, same as this site.
- **Short clip** under ~10 MB — `type: 'video'` in `public/` is fine. Give it a
  `poster` image so the page does not load megabytes before anyone presses play.
- **Photos** — resize to about 1600px on the long edge and save as JPEG. A phone
  photo is often 5 MB and looks identical at 400 KB.
