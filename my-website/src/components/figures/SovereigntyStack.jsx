import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../tactile/pointer';
import { INDUSTRY, SOURCES } from '../../data/stackIndustry';
import { BEATS, COUNTRIES, SPECTRUM, WHAT } from '../../data/stackStory';
import { COUNTRY_NOTES } from '../../data/countryNotes';
import { ART, GAP, H, LINKS, RATIO, W, centerY, planeLeft, planeRight, planeRim, planeTop } from './stackArt';

// The AI stack as a story told on scroll. The beats are read on the left and
// scroll by like ordinary text, each one fading in as it reaches the middle
// of the screen and out as it leaves. The drawing stays on screen on the
// right and changes with the beat in view: the stack starts folded into one
// slab, shows three layers on their own as someone switches each off, opens
// into all nine, names who holds each one, splits into a spectrum, becomes a
// grid of countries, and ends on the country the reader picked.

const NAMES = ['Minerals', 'Chip tools', 'Chips', 'Energy', 'Compute', 'Cloud', 'Data', 'Models', 'Applications'];
const LAST = NAMES.length - 1;

const STATE_LABEL = { owned: 'Owned at home', shared: 'Shared', rented: 'Rented from abroad' };
const SOURCE_NUMBER = new Map(SOURCES.map((source, n) => [source.id, n + 1]));
// Shares as people read them: whole numbers, one decimal below 10%.
const pct = (share) => `${share >= 10 ? Math.round(share) : Math.round(share * 10) / 10}%`;
const restOf = (entry) => Math.max(0, Math.round((100 - entry.players.reduce((sum, player) => sum + player.share, 0)) * 10) / 10);

// Folded, the layers sit this many canvas units apart, so the stack reads as
// one thick slab. Each layer moves towards the middle one by this much.
const FOLD_GAP = 7;
const foldShift = (i) => (centerY(4) - centerY(i)) * (1 - FOLD_GAP / GAP);

const uniform = (state) => NAMES.map(() => state);
const count = (states, wanted) => states.filter((state) => state === wanted).length;

// Counts in a sentence are spelled out, as "nine layers" is everywhere else.
const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
// Countries that take "the" at the start of a sentence.
const ARTICLE = new Set(['United States', 'UAE']);

// The beat's line under its title. The last one speaks about the picked
// country, in the words the lines beside its layers use: a layer it shares
// is one it leans on someone for, a layer it rents is one it has to ask for.
function bodyOf(beat, country) {
  if (beat.id !== 'ask') return beat.body;
  const owned = count(country.states, 'owned');
  const shared = count(country.states, 'shared');
  const rented = count(country.states, 'rented');
  const name = ARTICLE.has(country.name) ? `The ${country.name}` : country.name;
  const rest = rented === 1 ? 'the last one' : `the other ${WORDS[rented]}`;
  return `${name} owns ${WORDS[owned]} of the nine layers. For ${WORDS[shared]}, it leans on someone else. For ${rest}, it has to ask. No country can own all nine, so each has to choose which layers it cannot afford to rent.`;
}

// The three layers someone switched off, and who did it.
const CUTS = new Map(BEATS.filter((entry) => entry.cut).map((entry) => [entry.layer, entry.cut]));

// What the line beside a layer says in each beat.
function lineOf(rows, i, state, country) {
  const leader = INDUSTRY[i].players[0];
  if (rows === 'what') return WHAT[i];
  if (rows === 'cuts') return CUTS.has(i) ? `Switched off by ${CUTS.get(i).toLowerCase()}` : '';
  if (rows === 'ask') {
    const who = country.ask[i];
    if (state === 'rented') return `Has to ask ${who}`;
    if (state === 'shared') return `Leans on ${who}`;
    return STATE_LABEL[state];
  }
  return `${leader.name} ${pct(leader.share)}`;
}

// The country the last beat looks at until the reader picks another.
const START = 'Germany';
// The countries' grid: this many to a row, lowest score at the bottom left.
const COLUMNS = 5;
const ROWS = Math.ceil(COUNTRIES.length / COLUMNS);

export default function SovereigntyStack() {
  const [step, setStep] = useState(0);
  const [lit, setLit] = useState(0);
  const [active, setActive] = useState(null);
  const [countryName, setCountryName] = useState(START);
  const [showSources, setShowSources] = useState(false);
  const [keyed, setKeyed] = useState(false);

  const [power, setPower] = useState('on');

  const beat = BEATS[step];
  const country = COUNTRIES.find((entry) => entry.name === countryName);
  const states =
    beat.stage === 'fold'
      ? NAMES.map((_, i) => (beat.scrub === 'light' && i < lit ? 'shared' : 'rented'))
      : beat.stage === 'layer'
        ? uniform(power === 'on' ? 'owned' : 'rented')
        : beat.rows === 'cuts'
          ? NAMES.map((_, i) => (CUTS.has(i) ? 'rented' : 'owned'))
          : beat.stage === 'split'
          ? SPECTRUM[1].states
          : beat.rows === 'ask'
            ? country.states
            : uniform('owned');
  // One layer alone, or the layers nobody cut stepping back.
  const solo = beat.stage === 'layer' ? beat.layer : null;
  const ghost = beat.rows === 'cuts' ? NAMES.map((_, i) => !CUTS.has(i)) : null;

  // Only the "who holds it" beat opens a layer's market. The last layer
  // pointed at stays open, so the pointer can travel to it.
  const interactive = beat.rows === 'who';
  const focus = interactive ? active : null;

  const figureRef = useRef(null);
  const beatsRef = useRef(null);

  // Once the last line of text above the figure slips under the nav, the nav
  // steps aside and the story has the whole screen. It comes back once the
  // figure has scrolled away under it.
  useEffect(() => {
    const root = document.documentElement;
    const figure = figureRef.current;
    // The figure is mounted inside a placeholder in the post, so the text
    // before it is the placeholder's previous sibling.
    const lead = figure.previousElementSibling ?? figure.parentElement?.previousElementSibling;
    let frame = 0;
    const check = () => {
      frame = 0;
      const line = document.querySelector('.site-nav')?.offsetHeight ?? 0;
      const passed = (lead ?? figure).getBoundingClientRect()[lead ? 'bottom' : 'top'] <= line;
      const away = passed && figure.getBoundingClientRect().bottom > line;
      if (away) root.dataset.nav = 'away';
      else delete root.dataset.nav;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      delete root.dataset.nav;
    };
  }, []);

  // Each beat's text scrolls up to the reading line and stops there (it is
  // sticky) for as long as its hold lasts. Its arrival starts the beat's
  // change to the drawing. The one change that follows the scroll is the
  // lights coming on, one layer at a time while its text holds. Each text
  // also fades by its distance from where it stops.
  useEffect(() => {
    const beats = [...beatsRef.current.children];
    const sticky = figureRef.current.querySelector('.sov-sticky');
    const topRow = figureRef.current.querySelector('.sov-row');
    const topCountry = figureRef.current.querySelector('.sov-country[data-top]');
    const narrow = window.matchMedia('(max-width: 900px)');
    const light = BEATS.findIndex((entry) => entry.scrub === 'light');
    let frame = 0;
    const update = () => {
      frame = 0;
      // Keep in step with --line in figures.css.
      const line = window.innerHeight * (narrow.matches ? 0.82 : 0.5);
      const reach = window.innerHeight * (narrow.matches ? 0.3 : 0.45);
      let at = 0;
      let p = 0;
      beats.forEach((beat, n) => {
        const text = beat.firstElementChild;
        const box = text.getBoundingClientRect();
        // Where the text's top stops. On wide screens a beat with a panel
        // under its text lines its title up with the top of the drawing: the
        // gatekeepers with the top layer (Applications), the countries with
        // the top row of the grid. Every other beat centres on the line.
        let stop = line;
        let offset = box.height / 2;
        if (BEATS[n].align === 'top' && !narrow.matches) {
          const title = text.querySelector('.sov-title');
          const half = parseFloat(getComputedStyle(title).lineHeight) / 2;
          const target = BEATS[n].stage === 'world' ? topCountry.getBoundingClientRect().top + half : (() => {
            const row = topRow.getBoundingClientRect();
            return row.top + row.height / 2;
          })();
          stop = target - sticky.getBoundingClientRect().top - title.offsetTop - half;
          offset = 0;
          beat.style.setProperty('--stick', `${stop}px`);
        }
        const top = beat.getBoundingClientRect().top;
        const held = top <= stop;
        beat.toggleAttribute('data-held', held);
        if (held) {
          at = n;
          p = Math.min(1, (stop - top) / beat.lastElementChild.offsetHeight);
        }
        const distance = box.top + offset - stop;
        beat.style.setProperty('--fade', Math.max(0, 1 - Math.abs(distance) / reach).toFixed(3));
      });
      const lights = at < light ? 0 : at > light ? 1 : p;
      setLit(Math.min(NAMES.length, Math.floor((lights / 0.85) * (NAMES.length + 1))));
      setStep(at);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // A beat where someone pulled the switch: the slab comes on as its text
  // arrives, holds for a moment, then cuts out. Before paint, so a slab left
  // dark by the last cut never shows on the way in.
  useLayoutEffect(() => {
    if (!BEATS[step].cut) return undefined;
    setPower('on');
    const timer = setTimeout(() => setPower('off'), 1800);
    return () => clearTimeout(timer);
  }, [step]);

  // A citation opens the source list and brings that source into view.
  const cite = (id) => (event) => {
    event.preventDefault();
    setShowSources(true);
    requestAnimationFrame(() => {
      const item = document.getElementById(`sov-source-${id}`);
      item?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      item?.querySelector('a')?.focus({ preventScroll: true });
    });
  };

  return (
    <figure
      ref={figureRef}
      className="sov"
      data-beat={beat.id}
      data-stage={beat.stage}
      data-power={beat.cut ? power : undefined}
      data-focus={focus !== null || undefined}
    >
      <div className="sov-scroll">
        {/* The beats: read on the left, scrolling by like text. */}
        <ol className="sov-beats" ref={beatsRef}>
          {BEATS.map((entry) => (
            <li key={entry.id} className="sov-beat" data-scrub={entry.scrub} data-align={entry.align}>
              <div className="sov-beat-text">
                {entry.eyebrow && <p className="sov-eyebrow">{entry.eyebrow}</p>}
                <h2 className="sov-title">{entry.title}</h2>
                {entry.points ? (
                  <ul className="sov-points">
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="sov-lede">{bodyOf(entry, country)}</p>
                )}
                {entry.stage === 'world' && (
                  <div className="sov-market-slot">
                    <CountryCard country={country} />
                  </div>
                )}
                {entry.rows === 'who' && (
                  <div className="sov-market-slot">
                    {focus !== null && (
                      <Market
                        entry={INDUSTRY[focus]}
                        name={NAMES[focus]}
                        open
                        instant={keyed}
                        onCite={cite}
                      />
                    )}
                  </div>
                )}
              </div>
              <div className="sov-beat-hold" />
            </li>
          ))}
        </ol>

        {/* The drawing: stays on screen on the right while the beats go by. */}
        <div className="sov-sticky" style={{ '--ratio': RATIO }}>
          <div className="sov-stage">
            {/* The two ends of the spectrum wait behind the main stack. */}
            {SPECTRUM.map(
              (end, n) =>
                n !== 1 && (
                  <Stack key={end.label} className="sov-stack sov-stack-copy" style={{ '--side': n - 1 }} states={end.states} />
                ),
            )}
            <Stack className="sov-stack sov-stack-main" states={states} focus={focus} solo={solo} ghost={ghost} defs />

            {/* The layer on its own: its name above it, and once it has been
                switched off, who did it. */}
            <div className="sov-solo" aria-hidden="true">
              <p key={solo} className="sov-solo-name">{solo !== null && NAMES[solo]}</p>
              <p className="sov-cut" data-shown={(beat.cut && power === 'off') || undefined}>
                {beat.cut && (
                  <>
                    Switched off by <strong>{beat.cut.toLowerCase()}</strong>
                  </>
                )}
              </p>
            </div>

            <ol className="sov-rows" aria-hidden={beat.stage !== 'stack' || undefined}>
              {NAMES.map((name, i) => {
                const state = states[i];
                const industry = INDUSTRY[i];
                return (
                  <li
                    key={name}
                    className="sov-row"
                    data-state={state}
                    data-active={focus === i || undefined}
                    data-ghost={ghost?.[i] || undefined}
                    style={{ '--y': (centerY(i) / H) * 100, '--h': (GAP / H) * 100, '--n': LAST - i }}
                  >
                    <button
                      type="button"
                      className="sov-row-hit"
                      tabIndex={interactive ? 0 : -1}
                      onPointerEnter={() => {
                        setKeyed(false);
                        setActive(i);
                      }}
                      onFocus={(event) => {
                        setKeyed(!event.currentTarget.matches(':hover'));
                        setActive(i);
                      }}
                      aria-label={`${name}: ${lineOf(beat.rows ?? 'what', i, state, country)}`}
                    >
                      <span className="sov-name">{name}</span>
                      <span className="sov-hit" aria-hidden="true" />
                      <span key={beat.rows} className="sov-text" data-rows={beat.rows}>
                        {beat.rows === 'who' ? (
                          <span className="sov-text-line">
                            {industry.players[0].name}
                            <span className="sov-text-pct">{pct(industry.players[0].share)}</span>
                          </span>
                        ) : (
                          <span className="sov-text-line">{lineOf(beat.rows ?? 'what', i, state, country)}</span>
                        )}
                        {beat.rows === 'who' && <ShareBar entry={industry} />}
                      </span>
                    </button>
                  </li>
                );
              }).reverse()}
            </ol>

            {/* The countries: one stack each, lowest score at the bottom
                left, highest at the top right. Pointing at one tells its
                story under the beat's text. */}
            <div className="sov-world" aria-hidden={beat.stage !== 'world' || undefined}>
              <div className="sov-grid" style={{ '--columns': COLUMNS, '--rows': ROWS }}>
                <span className="sov-grid-end" data-end="high">Highest</span>
                {COUNTRIES.map((entry, n) => (
                  <button
                    key={entry.name}
                    type="button"
                    className="sov-country"
                    data-top={n === COLUMNS * (ROWS - 1) || undefined}
                    style={{ '--row': ROWS - Math.floor(n / COLUMNS) + 1, '--col': (n % COLUMNS) + 1, '--n': n }}
                    tabIndex={beat.stage === 'world' ? 0 : -1}
                    aria-pressed={entry.name === countryName}
                    aria-label={`${entry.name}, ${entry.score} of 100`}
                    onPointerEnter={() => setCountryName(entry.name)}
                    onFocus={() => setCountryName(entry.name)}
                    onClick={() => setCountryName(entry.name)}
                  >
                    <Stack className="sov-stack" states={entry.states} />
                    <span className="sov-country-name">{entry.name}</span>
                    <span className="sov-country-score">{entry.score}</span>
                  </button>
                ))}
                <span className="sov-grid-end" data-end="low">Lowest</span>
              </div>
            </div>
          </div>

          <div className="sov-foot" aria-hidden="true">
            <div className="sov-caps">
              {SPECTRUM.map((end, n) => (
                <p key={end.label} className="sov-cap" style={{ '--side': n - 1 }}>
                  <strong>{end.label}</strong>
                  {end.note}
                </p>
              ))}
            </div>
            <div className="sov-axis">
              <span>Low</span>
              <i />
              <span>High</span>
            </div>
            <div className="sov-keys">
              {Object.entries(STATE_LABEL).map(([state, label]) => (
                <span key={state} className="sov-key" data-state={state}>
                  <i />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="sov-legend">
        <span>Scores use public sources as of December 2026. Some were close calls.</span>
        <button
          type="button"
          className="sov-sources-toggle"
          aria-expanded={showSources}
          aria-controls="sov-sources"
          onClick={() => setShowSources((open) => !open)}
        >
          Sources
        </button>
      </figcaption>

      {showSources && (
        <ol className="sov-sources" id="sov-sources">
          {SOURCES.map((source) => (
            <li key={source.id} id={`sov-source-${source.id}`}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title}
              </a>
              <span>
                {' '}
                · {source.publisher}, {source.date}
              </span>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}

// The full drawing: nine layers, each drawn as what it is, joined by what
// flows up between them. Only the first copy on the page carries the defs.
function Stack({ states, focus = null, solo = null, ghost = null, defs = false, className, style }) {
  return (
    <svg className={className} style={style} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      {defs && (
        <defs>
          {/* Light falling on each plane from the back corner. */}
          <linearGradient id="sov-sheen" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" className="sov-sheen-hi" />
            <stop offset="0.75" className="sov-sheen-lo" />
          </linearGradient>
          {/* Light rising from a lithography machine, fading as it climbs. */}
          <linearGradient id="sov-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" className="sov-beam-hi" />
            <stop offset="1" className="sov-beam-lo" />
          </linearGradient>
          <filter id="sov-blur" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="sov-soft" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          {/* In canvas units: a straight vertical line has no width, and a filter
              sized to its own box would clip the glow away. */}
          <filter id="sov-spark" filterUnits="userSpaceOnUse" x="-20" y="-20" width={W + 40} height={H + 40}>
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}

      {NAMES.map((name, i) => {
        const cy = centerY(i);
        const state = states[i];
        const Art = ART[i];
        const Link = LINKS[i];
        const above = states[i + 1];
        // What flows to the layer above runs at home only when both ends are.
        const flow = !above
          ? null
          : [state, above].includes('rented')
            ? 'off'
            : state === 'owned' && above === 'owned' ? 'on' : 'dim';
        return (
          <g
            key={name}
            className="sov-layer"
            data-state={state}
            data-active={focus === i || undefined}
            data-solo={solo === i || undefined}
            data-ghost={ghost?.[i] || undefined}
            style={{
              '--i': i,
              '--rise': i,
              '--order': LAST - i,
              '--dy': foldShift(i),
              '--center': centerY(4) - centerY(i),
              '--warmth': `${Math.round(74 - (i / LAST) * 74)}%`,
            }}
          >
            <g className="sov-body">
              <polygon className="sov-bloom" points={planeTop(cy)} filter="url(#sov-blur)" />
              <polygon className="sov-side sov-side-l" points={planeLeft(cy)} />
              <polygon className="sov-side sov-side-r" points={planeRight(cy)} />
              <polygon className="sov-face" points={planeTop(cy)} />
              <polygon className="sov-sheen" points={planeTop(cy)} />
              <polyline className="sov-rim" points={planeRim(cy)} />
              <g className="sov-art">
                <Art cy={cy} />
              </g>
            </g>
            {Link && (
              <g className="sov-link" data-flow={flow}>
                <Link cy={cy} up={cy - GAP} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// One layer's market as a single bar: the leader, the next few, then the
// rest. The bar has a fixed number of slots, so moving between layers
// reshapes the same segments instead of drawing new ones.
const SLOTS = 6;
function ShareBar({ entry }) {
  const rest = restOf(entry);
  const segments = [
    ...entry.players.map((player, n) => ({ share: player.share, kind: n === 0 ? 'lead' : 'next', n })),
    { share: rest, kind: 'rest', n: 0 },
  ];
  while (segments.length < SLOTS) segments.push({ share: 0, kind: 'rest', n: 0 });
  return (
    <span className="sov-bar" aria-hidden="true">
      {segments.map((segment, slot) => (
        <i key={slot} data-share={segment.kind} style={{ '--share': segment.share, '--n': segment.n }} />
      ))}
    </span>
  );
}

// One country's stack, told in words: its score and headline, then each
// layer from the top, with whether it is owned, shared or rented and who the
// major players there are. No box, like the market beside the gatekeepers.
function CountryCard({ country }) {
  const notes = COUNTRY_NOTES[country.name];
  return (
    <section className="sov-market sov-card" aria-live="polite" aria-label={`${country.name}: its stack`}>
      <div key={country.name} className="sov-market-swap">
        <p className="sov-market-lead">
          <span className="sov-market-name">{country.name}</span>
          <span className="sov-market-pct">
            {country.score}
            <span className="sov-card-of">/100</span>
          </span>
        </p>
        {notes && <p className="sov-card-summary">{notes.summary}</p>}
        <ul className="sov-card-layers">
          {NAMES.map((name, i) => (
            <li key={name} data-state={country.states[i]}>
              <span className="sov-key" data-state={country.states[i]}>
                <i aria-hidden="true" />
                {name}
              </span>
              <span className="sov-card-note">
                <span className="sov-visually-hidden">{STATE_LABEL[country.states[i]]}. </span>
                {notes?.layers[i] ?? country.ask[i]}
              </span>
            </li>
          )).reverse()}
        </ul>
      </div>
    </section>
  );
}

// Who supplies one layer: the leader and its share over one bar of the whole
// market, then everyone after it, what the share measures and the sources.
// No box: it floats on the page beside the stack.
function Market({ entry, name, open, instant, onCite, className = '' }) {
  const [leader, ...others] = entry.players;
  const rest = restOf(entry);
  return (
    <section
      className={`sov-market ${className}`}
      data-open={open || undefined}
      data-instant={instant || undefined}
      aria-label={`${name}: who supplies it`}
    >
      <div key={`${name}-head`} className="sov-market-swap">
        <p className="sov-market-layer">{name}</p>
        <p className="sov-market-metric">{entry.metric}</p>
        <p className="sov-market-lead">
          <span className="sov-market-name">
            {leader.name}
            {leader.hq && <abbr title={leader.hq}>{leader.hq}</abbr>}
          </span>
          <span className="sov-market-pct">{pct(leader.share)}</span>
        </p>
      </div>
      <ShareBar entry={entry} />
      <div key={`${name}-rest`} className="sov-market-swap">
        <ul className="sov-market-list">
          {others.map((player, n) => (
            <li key={player.name} data-share="next" style={{ '--n': n + 1 }}>
              <span className="sov-market-name">
                {player.name}
                {player.hq && <abbr title={player.hq}>{player.hq}</abbr>}
              </span>
              <span className="sov-market-pct">{pct(player.share)}</span>
            </li>
          ))}
          {rest > 0 && (
            <li data-share="rest">
              <span className="sov-market-name">{entry.restLabel ?? 'Everyone else'}</span>
              <span className="sov-market-pct">{pct(rest)}</span>
            </li>
          )}
        </ul>
        {entry.caveat && <p className="sov-market-caveat">{entry.caveat}</p>}
        <p className="sov-market-sources">
          Sources
          {entry.sources.map((id) => (
            <a key={id} href={`#sov-source-${id}`} className="sov-cite" onClick={onCite(id)}>
              {SOURCE_NUMBER.get(id)}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
