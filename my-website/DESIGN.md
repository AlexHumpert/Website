# Design

The source of truth for every value below is `src/styles/tokens.css`. If this file and the tokens disagree, the tokens win; update this file.

## Theme

The site is a sky. Night is the default: a deep blue-black ground, parchment text, and gold used the way light is used, sparingly and where you look. Day swaps the ground for high, pale daylight. Type, spacing and motion are shared by both.

The direction comes from the moodboard in `design/moodboard/` (dusk horizons) and the lens mark (two circles with a gold overlap).

Visitor context: someone following a link in the evening, on a laptop or a phone, with time to look around. Night suits that and lets the horizon and the gold glow. Day exists for bright rooms and for people who prefer it.

Color strategy: **restrained, with one drenched moment.** Surfaces are tinted neutrals and gold is the only accent. The hero is the exception: a full sky gradient running from night blue down to an amber and ember horizon.

The theme lives on `html[data-theme]` (`night` or `day`), is remembered in `localStorage` under `sky`, and is set by an inline script in `index.html` before first paint. `src/theme.js` owns switching.

## Color

All values are OKLCH.

| Role | Token | Night | Day |
| --- | --- | --- | --- |
| Ground | `--bg` | `oklch(0.155 0.032 268)` | `oklch(0.985 0.004 255)` |
| Raised surface | `--bg-raised` | `oklch(0.195 0.036 268)` | `oklch(1 0 0)` |
| Sunk surface | `--bg-sunk` | `oklch(0.125 0.030 268)` | `oklch(0.962 0.007 255)` |
| Text | `--ink` | `oklch(0.935 0.028 85)` | `oklch(0.230 0.045 268)` |
| Secondary text | `--muted` | `oklch(0.760 0.026 85)` | `oklch(0.420 0.035 268)` |
| Tertiary text | `--faint` | `oklch(0.640 0.030 268)` | `oklch(0.520 0.030 268)` |
| Gold fill | `--gold` | `oklch(0.770 0.118 82)` | same |
| Gold as text | `--gold-ink` | `oklch(0.800 0.115 82)` | `oklch(0.500 0.105 72)` |
| Text on gold | `--on-gold` | `oklch(0.155 0.032 268)` | `oklch(0.230 0.045 268)` |

Hairlines are the ink colour at low alpha: `--line` (13%) and `--line-strong` (30% night, 32% day).

**Gold** is the single accent. It marks the current page, focus, progress (timeline spine, reading bar), the lens overlap and the primary button. Use `--gold-ink` whenever gold is text, because it is darkened on day to keep contrast.

**Sky colours** (`--sky-deep`, `--sky-blue`, `--sky-pale`, `--sky-warm`, `--sky-amber`, `--sky-ember`, `--sky-violet`, `--ground`) are for the hero gradient, the page-top wash on inner pages, and the section glows. They are never used for text or controls.

**Pastels** (`--sage`, `--lapis`, `--apricot`, `--sand`, `--clay`) are for structure only: timeline rings and labels cycle through them via `toneStyle()` in `src/lib/timeline.js`. Text tinted by a tone must use `--tone-ink`, which is deepened on day.

## Typography

Two families. The serif speaks, the sans explains.

- **Hedvig Letters Serif** (`--font-display`): page titles, section headings, entry titles, pull quotes. Weight 400 only.
- **Onest** (`--font-body`, variable 300 to 700): everything else.
- `--font-mono` (system mono): code only (code blocks in essays, version tags on projects).

Fluid scale, defined with `clamp()`:

```css
--text-xs:   clamp(0.75rem,  0.73rem + 0.08vw, 0.8125rem);
--text-sm:   clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem);
--text-base: clamp(1rem,     0.96rem + 0.20vw, 1.125rem);
--text-lg:   clamp(1.2rem,   1.14rem + 0.30vw, 1.375rem);
--text-xl:   clamp(1.44rem,  1.34rem + 0.50vw, 1.75rem);
--text-2xl:  clamp(1.75rem,  1.58rem + 0.85vw, 2.3rem);
--text-3xl:  clamp(2.2rem,   1.90rem + 1.50vw, 3.2rem);
--text-4xl:  clamp(2.8rem,   2.20rem + 3.00vw, 4.75rem);
--text-hero: clamp(3rem,     1.80rem + 6.00vw, 6rem);
```

Rules:

- The hero title tops out at 6rem. Display letter-spacing is never tighter than -0.04em.
- Line length is capped: the essay column is 680px wide, and intros and descriptions sit between 44ch and 62ch.
- Headings use `text-wrap: balance`; long prose uses `text-wrap: pretty`.
- One kicker per page at most (the small label above a page title). Sections on the homepage have no eyebrow.
- No all-caps sentences.

## Layout and spacing

- Container: `--container-max` 1240px, with `--container-pad` fluid side padding.
- Spacing scale: `--space-1` (0.25rem) through `--space-32` (8rem).
- Radii: `--radius-sm` 4px, `--radius` 8px, `--radius-lg` 14px, `--radius-pill`.
- Layers, lowest to highest: `--z-behind`, `--z-content`, `--z-sticky`, `--z-halo`, `--z-nav`, `--z-menu`, `--z-preview`, `--z-palette`, `--z-progress`. Never use raw z-index numbers.

Page shapes:

- **Homepage:** a full-height hero, then one section per area. Each section is a two-column grid (4fr / 8fr) with a sticky serif heading on the left and a list of rows on the right. On narrow screens it stacks.
- **Timeline pages** (Writing, Work, Projects, Community, Library): one continuous spine with grouped entries, built from `TimelinePage` and `TimelineGroup` in `src/components/Timeline.jsx`.
- **Essay pages:** a single reading column.

Lists are rows separated by hairlines, not cards. Sections that hold a glow need `isolation: isolate`, otherwise the glow paints behind the page background.

## Motion

One family of curves. Things arrive on ease-out and travel on in-out.

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);
--ease-expo:   cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
--fast: 140ms;  --base: 220ms;  --slow: 480ms;
```

Rules:

- Animate `transform`, `opacity`, and where it earns it `filter` or `clip-path`. Never layout properties.
- Anything pressable scales to 0.96 on `:active`.
- Hover effects are gated behind `(hover: hover) and (pointer: fine)`.
- Nothing animates when the action came from the keyboard. The command palette opens instantly on Cmd/Ctrl+K and animates only when clicked open.
- Content is visible by default. Entrances enhance; they never gate visibility.
- Every animation has a `prefers-reduced-motion: reduce` alternative, usually instant.
- No bounce, no elastic.

Set pieces: the hero words blur in with a stagger on load; the hero sky and copy parallax on scroll where `animation-timeline: scroll()` is supported; the theme switch opens as a circle from the click point using the View Transitions API.

## The tactile layer

Everything lives in `src/tactile/` and is mounted once by `<Tactile />` in `App.jsx`. It uses document-level event delegation, one shared pointer store and one `requestAnimationFrame` loop. No libraries.

Opt in with attributes rather than per-component code:

| Attribute | Effect |
| --- | --- |
| `data-spot` | A soft light follows the cursor inside the element. |
| `data-magnetic="0.35"` | The element leans toward the cursor (value is strength). |
| `data-tilt` | The element tilts in 3D under the cursor. Used on project screenshots. |
| `data-tick="<step>"` | Plays a soft note on hover. Nav links only. |
| `data-preview="<image url>"` | Shows a floating image card beside the cursor. |
| `data-sound="none"` | No sound at all for this element. |
| `data-sound="own"` | Keeps the press sound, skips the default release so the component can play its own. |

Other pieces:

- **Halo:** a warm glow that trails the cursor and tightens near interactive elements. The native cursor is never replaced.
- **Lens mark** (`LensMark.jsx`): the two circles lean toward the cursor and overlap more as it nears. It appears in the nav, hero and footer. The hero lens toggles the theme.
- **Glow** (`components/Glow.jsx`): a blurred section light in sky colours that drifts away from the cursor.
- **Stars** (`components/Stars.jsx`): a canvas starfield in the hero, hidden on day.

The halo, spotlight, previews, magnetism and tilt are off on touch devices and under reduced motion. On touch, a press gives a short vibration where the device supports it.

### Sound

All sounds are synthesized in `src/tactile/sound.js` with the Web Audio API. There are no audio files.

- Every pitch comes from one D major pentatonic scale, so any two sounds belong together.
- The vocabulary: `press`, `release`, `tick`, `toggle`, `open`, `close`, `navigate`, `success`, `theme`. Add to it rarely.
- Sound is on by default and starts only after the first real pointer or key event. The mute toggle in the nav is remembered in `localStorage` under `sound`.
- Any link or button gets press and release sounds automatically. Do not add click sounds by hand.
- Hover sounds are for the nav links only, and are rate-limited. Never put hover sounds on long lists.
- Sounds stay quiet and short. Repeated presses drift a few cents in pitch so they never sound stamped out.

## Components

- **Navigation:** fixed bar with the lens and name on the left, five links in the middle with a pill that glides under the cursor, and tools on the right (Jump to, sound, theme). The current page is marked with a gold dot. Below 880px the links move into a full-height menu sheet; below 560px the sound and theme toggles move into the sheet too.
- **Command palette** (`CommandPalette.jsx`): Cmd/Ctrl+K or the "Jump to" button. Searches pages, essays and projects, and holds the theme and sound switches.
- **Hero:** sky gradient, stars, grain, the title, the lede, the large lens, and a strip along the horizon with the latest note, what is current, and the last thing watched.
- **Rows** (`Row` in `sections/HomeSection.jsx`): title, description, meta and a drawn arrow. The hovered row lights up and its neighbours dim.
- **Timeline:** the spine fills with gold as you scroll and each entry's ring lights when it is reached. Long pages get jump dots on the right.
- **Essay page:** reading progress bar along the top edge, share actions, Substack subscribe embed, and links to more essays.
- **Buttons:** `.button` is the one primary style (gold fill). `.icon-button` for tools, `.pill` for filters, `.arrow-link` for text links with an arrow.
- **Footer:** lens and name, the nav links plus Substack, and the current time in Copenhagen.

## Anti-patterns

- Gradient text (`background-clip: text`).
- Side-stripe borders as accents on rows, cards or callouts.
- Card grids, drop-shadow stacks, nested cards.
- An eyebrow or a number marker above every section.
- A second accent colour. If something needs emphasis, use gold, weight or size.
- A custom cursor that replaces the native one.
- Hover sounds on lists, or a new sound that is not on the shared scale.
- Raw hex or rgb colours, raw z-index values, or inline styles for anything a token covers.
