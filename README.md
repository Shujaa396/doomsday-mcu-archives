# DOOMSDAY — The MCU Archives

An unofficial fan-made Marvel Cinematic Universe reference site built with React and Vite: character dossiers, timelines and watch guides ahead of *Avengers: Doomsday*.

**Live site:** [doomsday-mcu-archives.vercel.app](https://doomsday-mcu-archives.vercel.app)

## What's inside

The site is a single-page app with six views:

| View | What it shows |
| --- | --- |
| **Overview** | Landing view with a multiverse "orbit" of key characters and a release countdown |
| **Characters** | Character dossiers with side, on-screen status, universe, a summary and the films to watch for each character |
| **Watch guide** | A suggested viewing path leading up to *Doomsday* |
| **Timelines** | The archive's timelines |
| **Read the story** | A reading view of the archive |
| **Watch Doomsday** | The official trailer and release information |

## Tech stack

- React 18 and Vite 6
- [`lucide-react`](https://lucide.dev) icons
- Static content in `src/data.js` (characters, watch list, timelines), with no backend
- Hosted on Vercel

## Getting started

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  App.jsx              App shell, tabs and views
  WatchDoomsday.jsx    Trailer and release-info view (styles in WatchDoomsday.css)
  data.js              Characters, watch list and timelines
  main.jsx             Entry point
  styles.css           Global styles
index.html
vercel.json            Rewrites every route to "/" so the single-page app loads on direct links
```

## Deployment

Import the repository into Vercel with the Vite framework preset (build command `npm run build`, output directory `dist`). `vercel.json` already contains the rewrite the single-page app needs.

## Content notes

Character statuses and continuity are labelled as on-screen canon, variant-specific, or unconfirmed where appropriate. This is an unofficial fan project and is not affiliated with Marvel or Disney.

## License

Released under the [MIT License](LICENSE). The license covers this project's code only. Marvel, the MCU and related names, characters and artwork belong to their respective owners; this is an unofficial fan project.
