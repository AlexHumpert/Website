import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../tactile/pointer';
import { INDUSTRY, SOURCES } from '../../data/stackIndustry';
import { ART, GAP, H, LINKS, RATIO, W, centerY, planeLeft, planeRight, planeRim, planeTop } from './stackArt';

// The AI stack as a country sees it, minerals in the ground to apps on top.
// Each layer is either owned at home, shared, or rented from abroad, and the
// toggle switches between the two ends of the range.
const LAYERS = [
  { name: 'Minerals', minimal: ['rented', 'Bought on the world market'], maximal: 'Mined, refined and stockpiled at home' },
  { name: 'Chip tools', minimal: ['rented', 'Foreign lithography and design software'], maximal: 'Domestic lithography and design software' },
  { name: 'Chips', minimal: ['rented', 'Imported, under others’ export rules'], maximal: 'Designed and made in domestic fabs' },
  { name: 'Energy', minimal: ['shared', 'The existing grid, often on imported fuel'], maximal: 'Dedicated generation sized for AI' },
  { name: 'Compute', minimal: ['rented', 'Rented from foreign hyperscalers'], maximal: 'National clusters on home soil' },
  { name: 'Cloud', minimal: ['rented', 'A foreign cloud with a local region'], maximal: 'A domestic cloud under domestic law' },
  { name: 'Data', minimal: ['owned', 'Kept under local law'], maximal: 'Held and curated on home infrastructure' },
  { name: 'Models', minimal: ['shared', 'Foreign APIs, fine-tuned open weights'], maximal: 'Frontier models trained at home' },
  { name: 'Applications', minimal: ['owned', 'Local apps built on foreign models'], maximal: 'Built end to end on the national stack' },
];

const MODES = {
  minimal: { label: 'Minimal', headline: 'Owns the rules. Rents the machinery.' },
  maximal: { label: 'Maximal', headline: 'Owns every layer, from the ground up.' },
};

const STATE_LABEL = { owned: 'Owned at home', shared: 'Shared', rented: 'Rented from abroad' };

const VIEWS = { sovereignty: 'Sovereignty', industry: 'Industry' };

const LAST = LAYERS.length - 1;
const SOURCE_NUMBER = new Map(SOURCES.map((source, n) => [source.id, n + 1]));
// Shares as people read them: whole numbers, one decimal below 10%.
const pct = (share) => `${share >= 10 ? Math.round(share) : Math.round(share * 10) / 10}%`;
const restOf = (entry) => Math.max(0, Math.round((100 - entry.players.reduce((sum, player) => sum + player.share, 0)) * 10) / 10);

const DOMINATED = INDUSTRY.filter((entry) => entry.players[0].share > 50).length;

const stateOf = (layer, mode) => (mode === 'maximal' ? 'owned' : layer.minimal[0]);
const textOf = (layer, mode) => (mode === 'maximal' ? layer.maximal : layer.minimal[1]);

export default function SovereigntyStack() {
  const [view, setView] = useState('sovereignty');
  const [mode, setMode] = useState('minimal');
  const [active, setActive] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [showSources, setShowSources] = useState(false);
  const [instant, setInstant] = useState(false);

  // The industry view shows the whole stack lit: it is about who makes each
  // layer, not who owns it.
  const shownMode = view === 'industry' ? 'maximal' : mode;
  const owned = LAYERS.filter((layer) => stateOf(layer, shownMode) === 'owned').length;
  const rising = shownMode === 'maximal';
  const focus = pinned ?? active;

  // While the figure fills the screen the nav steps aside, so the stack is
  // the whole view. It counts as arrived once its top passes a line a tenth
  // of the way down the screen, and as gone once its bottom does.
  const figureRef = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.dataset.nav = 'away';
        else delete root.dataset.nav;
      },
      { rootMargin: '-10% 0px -90% 0px' },
    );
    observer.observe(figureRef.current);
    return () => {
      observer.disconnect();
      delete root.dataset.nav;
    };
  }, []);

  useEffect(() => {
    if (pinned === null) return undefined;
    const onKey = (event) => event.key === 'Escape' && setPinned(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pinned]);

  // Keyboard presses (detail 0) switch at once; clicks let the light travel.
  const choose = (next) => (event) => {
    setInstant(event.detail === 0 || prefersReducedMotion());
    setMode(next);
  };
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
  const switchView = (next) => (event) => {
    setInstant(event.detail === 0 || prefersReducedMotion());
    setView(next);
    setPinned(null);
  };

  return (
    <figure
      ref={figureRef}
      className="sov"
      data-mode={shownMode}
      data-view={view}
      data-instant={instant || undefined}
      data-focus={focus !== null || undefined}
    >
      <div className="sov-head">
        <div className="sov-tabs" role="group" aria-label="View">
          {Object.entries(VIEWS).map(([key, label]) => (
            <button key={key} type="button" className="sov-tab" aria-pressed={view === key} onClick={switchView(key)}>
              {label}
            </button>
          ))}
        </div>
        <div className="sov-toggle" role="group" aria-label="Level of sovereignty" hidden={view === 'industry'}>
          {Object.entries(MODES).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              className="sov-toggle-option"
              aria-pressed={mode === key}
              onClick={choose(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="sov-headline" aria-live="polite">
          {view === 'industry' ? 'A handful of players hold each layer.' : MODES[mode].headline}
        </p>
        <p className="sov-count">
          {view === 'industry'
            ? `In ${DOMINATED} of ${LAYERS.length} layers, one company or country has more than half`
            : `${owned} of ${LAYERS.length} layers owned at home`}
        </p>
      </div>

      <div
        className="sov-stage"
        style={{ '--ratio': RATIO }}
        onPointerLeave={() => setActive(null)}
        onClick={(event) => event.target === event.currentTarget && setPinned(null)}
      >
        <svg className="sov-stack" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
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

          {LAYERS.map((layer, i) => {
            const cy = centerY(i);
            const state = stateOf(layer, shownMode);
            const Art = ART[i];
            const Link = LINKS[i];
            const above = LAYERS[i + 1] && stateOf(LAYERS[i + 1], shownMode);
            // What flows to the layer above runs at home only when both ends are.
            const flow = !above
              ? null
              : [state, above].includes('rented')
                ? 'off'
                : state === 'owned' && above === 'owned' ? 'on' : 'dim';
            return (
              <g
                key={layer.name}
                className="sov-layer"
                data-state={state}
                data-active={focus === i || undefined}
                style={{
                  '--i': i,
                  '--rise': rising ? i : LAST - i,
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

        <ol className="sov-rows">
          {LAYERS.map((layer, i) => {
            const state = stateOf(layer, shownMode);
            const industry = INDUSTRY[i];
            const leader = industry.players[0];
            const label =
              view === 'industry'
                ? `${layer.name}: ${leader.name} leads with ${pct(leader.share)} (${industry.metric}). Open for details.`
                : `${layer.name}: ${STATE_LABEL[state]}. ${textOf(layer, mode)}`;
            return (
              <li
                key={layer.name}
                className="sov-row"
                data-state={state}
                data-active={focus === i || undefined}
                style={{ '--y': (centerY(i) / H) * 100, '--h': (GAP / H) * 100 }}
              >
                <button
                  type="button"
                  className="sov-row-hit"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => (view === 'industry' ? setPinned(pinned === i ? null : i) : setActive(i))}
                  aria-label={label}
                  aria-expanded={view === 'industry' ? pinned === i : undefined}
                >
                  <span className="sov-name">{layer.name}</span>
                  {view === 'industry' ? (
                    <span className="sov-share">
                      <span className="sov-share-lead">
                        {leader.name}
                        <span className="sov-share-pct">{pct(leader.share)}</span>
                      </span>
                      <ShareBar entry={industry} />
                    </span>
                  ) : (
                    <span className="sov-text">{textOf(layer, mode)}</span>
                  )}
                </button>
              </li>
            );
          }).reverse()}
        </ol>

        {view === 'industry' && pinned !== null && (
          <IndustryCard
            entry={INDUSTRY[pinned]}
            name={LAYERS[pinned].name}
            onClose={() => setPinned(null)}
            onCite={cite}
            className="sov-card-pop"
            style={{ '--y': (centerY(pinned) / H) * 100 }}
            anchor={pinned >= 6 ? 'top' : pinned >= 3 ? 'middle' : 'bottom'}
          />
        )}
      </div>

      {/* On phones there is no room beside the stack, so the picked layer reads out here. */}
      {view === 'industry' && focus !== null ? (
        <div className="sov-detail">
          <IndustryCard entry={INDUSTRY[focus]} name={LAYERS[focus].name} onCite={cite} />
        </div>
      ) : (
        <p className="sov-detail" aria-hidden="true">
          {focus === null ? (
            'Tap a layer to read it.'
          ) : (
            <>
              <strong>{LAYERS[focus].name}</strong> · {textOf(LAYERS[focus], mode)}
            </>
          )}
        </p>
      )}

      <figcaption className="sov-legend">
        {view === 'industry'
          ? [['lead', 'Largest player'], ['next', 'Next largest'], ['rest', 'Everyone else']].map(([key, label]) => (
              <span key={key} className="sov-key" data-share={key}>
                <i aria-hidden="true" />
                {label}
              </span>
            ))
          : Object.entries(STATE_LABEL).map(([state, label]) => (
              <span key={state} className="sov-key" data-state={state}>
                <i aria-hidden="true" />
                {label}
              </span>
            ))}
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

// One layer's market as a single bar: the leader, the next few, then the rest.
function ShareBar({ entry }) {
  const rest = restOf(entry);
  return (
    <span className="sov-bar" aria-hidden="true">
      {entry.players.map((player, n) => (
        <i key={player.name} data-share={n === 0 ? 'lead' : 'next'} style={{ '--share': player.share, '--n': n }} />
      ))}
      {rest > 0 && <i data-share="rest" style={{ '--share': rest }} />}
    </span>
  );
}

// Everything known about one layer's market: who, how much, where they are
// based, what the share measures, and where the numbers come from.
function IndustryCard({ entry, name, onClose, onCite, className = '', style, anchor }) {
  const rest = restOf(entry);
  return (
    <section className={`sov-card ${className}`} style={style} data-anchor={anchor} aria-label={`${name}: who supplies it`}>
      <header className="sov-card-head">
        <p className="sov-card-layer">{name}</p>
        {onClose && (
          <button type="button" className="sov-card-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
      </header>
      <p className="sov-card-metric">{entry.metric}</p>
      <ul className="sov-card-players">
        {entry.players.map((player, n) => (
          <li key={player.name} data-share={n === 0 ? 'lead' : 'next'}>
            <span className="sov-card-name">
              {player.name}
              {player.hq && <abbr title={player.hqName ?? player.hq}>{player.hq}</abbr>}
            </span>
            <span className="sov-card-bar" style={{ '--share': player.share }} aria-hidden="true" />
            <span className="sov-card-pct">{pct(player.share)}</span>
          </li>
        ))}
        {rest > 0 && (
          <li data-share="rest">
            <span className="sov-card-name">{entry.restLabel ?? 'Everyone else'}</span>
            <span className="sov-card-bar" style={{ '--share': rest }} aria-hidden="true" />
            <span className="sov-card-pct">{pct(rest)}</span>
          </li>
        )}
      </ul>
      <p className="sov-card-note">{entry.note}</p>
      {entry.facts?.length > 0 && (
        <ul className="sov-card-facts">
          {entry.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      )}
      {entry.caveat && <p className="sov-card-caveat">{entry.caveat}</p>}
      <p className="sov-card-sources">
        Sources{' '}
        {entry.sources.map((id) => (
          <a key={id} href={`#sov-source-${id}`} className="sov-cite" onClick={onCite(id)}>
            {SOURCE_NUMBER.get(id)}
          </a>
        ))}
      </p>
    </section>
  );
}
