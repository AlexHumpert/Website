# Personal Portfolio Website — CLAUDE.md

## Project Overview

Personal portfolio site for Alexander Humpert. A landing page that previews Writing, Work, Projects and Community, each with its own dedicated page, plus a Library page. Editorial voice, not political. Built with React + Vite.

`PRODUCT.md` describes who the site is for and its principles. `DESIGN.md` describes the design system (the night-sky theme, tokens, type, motion and the tactile layer). Read both before any UI work.

## Tech Stack

- **Framework:** React 19 + React Router v6
- **Build:** Vite
- **Styling:** hand-written CSS in `src/styles/` built on design tokens (`tokens.css`, OKLCH). Tailwind v4 is installed through PostCSS, but only its utilities layer is loaded and the components use named classes, not utility classes.
- **Icons:** lucide-react
- **Typography:** Hedvig Letters Serif (headings) + Onest (body), both from Google Fonts
- **Interaction:** a vanilla tactile layer in `src/tactile/` (synthesized sound, cursor halo, pointer effects). No animation or audio libraries.
- **Deploy:** TBD

## Site Structure

### `/` — Homepage
Single scrolling landing page with:
- Hero section (sky, headline, lede, the lens that switches day and night, and a strip with the latest note, current role and last library entry)
- Preview section: Writing
- Preview section: Work
- Preview section: Side Projects
- Preview section: Community
- A closing Substack subscribe prompt

### Site-wide
- **Nav** (`Nav.jsx`): links come from `src/data/nav.js`. Holds the "Jump to" button, the sound toggle and the day/night toggle. On phones the links live in a menu sheet.
- **Command palette** (`CommandPalette.jsx`): Cmd/Ctrl+K. Jumps to pages, essays and projects.
- **Footer** (`Footer.jsx`): nav links, Substack, Copenhagen time.
- **Timeline layout** (`Timeline.jsx`): `TimelinePage` and `TimelineGroup` are shared by Writing, Work, Projects, Community and Library.

### `/writing` — Writing
A timeline (same layout as `/library`) of essays from The Ansible (ahumpert.substack.com). Posts are read natively at `/writing/[slug]`.

**Data:** `npm run sync` pulls the Substack RSS feed into `src/data/writing.json` (metadata) and `src/data/posts/<slug>.html` (cleaned body — Substack's subscribe widgets and image buttons are stripped). It also runs before every build (`--soft`, so a failed fetch keeps the saved posts). Posts are merged by slug and never deleted, since the feed only holds the latest ~20.

**Interaction:** share buttons share this site's URL. Like / Comment / Restack hand off to the post on Substack (they need a Substack login, and Substack has no API for them). Subscribe uses Substack's embed iframe.

**SEO:** Substack is the canonical copy — post pages set `<link rel="canonical">` to the Substack URL. `scripts/prerender-writing.mjs` runs after `vite build` and writes `dist/writing/<slug>/index.html` with each post's title/description/image so link previews work without JavaScript.

X and LinkedIn posts may be added to this page later.

### `/work` — Work Portfolio
A timeline of roles grouped into eras, with case studies in a drawer under each role. Data lives in `src/data/work.js` (`ERAS`); the homepage preview and hero read `src/data/roles.js`. `/work/[slug]` is routed but still a "coming soon" stub; the plan is one page per case study (consultant-style write-up + product screenshots/demos, platform/company-agnostic).

### `/projects` — Side Projects
Personal and entrepreneurial side projects on one timeline page. Data lives in `src/data/projects.js`. Each project has an anchor (`/projects#<slug>`), which the command palette links to; there are no per-project pages yet.

### `/community` — Community
A timeline of community events. Data lives in `src/data/community.js` (`EVENTS`). The homepage preview keeps its own short list in `sections/CommunitySection.jsx`.

### `/library` — Watching & reading log
A timeline (grouped by month, newest first, infinite scroll) of YouTube videos, articles and books Alexander has watched or read. Data lives in `src/data/library.json`.

**Workflow:** when Alexander pastes a YouTube or article link (optionally with a short take), run `npm run add -- "<url>" "<optional note>"` from `my-website/`. It fetches title/source/thumbnail (YouTube oEmbed or Open Graph tags), stamps today's date, and prepends the entry. For a finished book, run `npm run add -- --book "<title>" "<author>" "<optional note>"` — it links to a Goodreads search and shows a typographic cover (add an `image` field for a real cover). Entries with `"sample": true` are demo content shown only in dev — delete them once real entries exist.

## Design Direction

- **Voice:** Editorial, curious, personal — not political
- **Feel:** Clean, sharp, typographic, high taste — inspired by impeccable + Emil Kowalski design philosophy
- **Theme:** the site is a sky. Night is the default (deep blue-black ground, parchment text), with a day theme. The choice is stored in `localStorage` under `sky`
- **Color:** gold is the only accent. Sky colours are for the hero and glows; pastels are for timeline structure only
- **Typography:** Hedvig Letters Serif for headings, Onest for body ("the serif speaks, the sans explains")
- **Tactile:** every link and button makes a sound, a halo follows the cursor, and elements opt in to pointer effects with `data-spot`, `data-magnetic`, `data-tilt`, `data-tick`, `data-preview` and `data-sound`. New effects must fit this one system
- **Animations:** Quick, purposeful, nothing gratuitous. Every animation needs a reduced-motion alternative, and keyboard-initiated actions do not animate

Full detail is in `DESIGN.md`.

## Content Policy

All content is placeholder text during initial build. Real content will be added per section:
- Writing: synced from Substack (see `/writing` above)
- Work: Anonymized case studies with placeholder copy and screenshots
- Side Projects: Placeholder copy and links

## What Was Here Before

The old site had:
- A centered hero with "A democracy, if we can keep it" headline
- Three nav links: Essays, Products, Interviews
- 5 essays stored as full JSX components (to be replaced by Substack links in /writing)
- Products and Interviews pages (stub/empty)

These have been replaced. `/writing` is live, so the leftovers are no longer routed and can be deleted: `src/components/essays/`, `Essays.jsx`, `Products.jsx`, `Interviews.jsx` and `HeroSection.jsx`.

## Development Notes

- Style with named classes in `src/styles/` and the tokens in `tokens.css`. No inline styles except CSS custom properties (for example `--tone`), and no raw colours or z-index numbers
- Use lowercase routes
- Links and buttons get press and release sounds automatically from `src/tactile/Tactile.jsx`; do not add click sounds by hand. Use `data-sound="own"` when a component plays its own sound, `data-sound="none"` for silence
- `npm run build` runs the Substack sync first. To check a build without syncing, run `npx vite build --outDir <some temp dir>`
- `npm run lint` reports a large number of `react/prop-types` errors; the project does not use prop-types
- `design/moodboard/` holds the reference images for the visual direction and is not tracked in git
