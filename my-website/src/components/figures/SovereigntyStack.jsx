import { useState } from 'react';
import Stars from '../Stars';
import { prefersReducedMotion } from '../../tactile/pointer';
import { ART, GAP, H, LINKS, W, centerY, planeLeft, planeRight, planeRim, planeTop } from './stackArt';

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

const LAST = LAYERS.length - 1;

const stateOf = (layer, mode) => (mode === 'maximal' ? 'owned' : layer.minimal[0]);
const textOf = (layer, mode) => (mode === 'maximal' ? layer.maximal : layer.minimal[1]);

export default function SovereigntyStack() {
  const [mode, setMode] = useState('minimal');
  const [active, setActive] = useState(null);
  const [instant, setInstant] = useState(false);

  const owned = LAYERS.filter((layer) => stateOf(layer, mode) === 'owned').length;
  const rising = mode === 'maximal';

  const choose = (next) => (event) => {
    // Keyboard presses (detail 0) switch at once; clicks let the light travel.
    setInstant(event.detail === 0 || prefersReducedMotion());
    setMode(next);
  };

  return (
    <figure
      className="sov"
      data-mode={mode}
      data-instant={instant || undefined}
      data-focus={active !== null || undefined}
    >
      <div className="sov-head">
        <div className="sov-toggle" role="group" aria-label="Level of sovereignty">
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
          {MODES[mode].headline}
        </p>
        <p className="sov-count">
          {owned} of {LAYERS.length} layers owned at home
        </p>
      </div>

      <div className="sov-stage" onPointerLeave={() => setActive(null)}>
        <div className="sov-sky" aria-hidden="true">
          <Stars />
        </div>

        <div className="sov-sun" aria-hidden="true" />
        <div className="sov-reflection" aria-hidden="true" />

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
            <filter id="sov-spark" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {LAYERS.map((layer, i) => {
            const cy = centerY(i);
            const state = stateOf(layer, mode);
            const Art = ART[i];
            const Link = LINKS[i];
            const above = LAYERS[i + 1] && stateOf(LAYERS[i + 1], mode);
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
                data-active={active === i || undefined}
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
            const state = stateOf(layer, mode);
            return (
              <li
                key={layer.name}
                className="sov-row"
                data-state={state}
                data-active={active === i || undefined}
                style={{ '--y': (centerY(i) / H) * 100, '--h': (GAP / H) * 100 }}
              >
                <button
                  type="button"
                  className="sov-row-hit"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(i)}
                  aria-label={`${layer.name}: ${STATE_LABEL[state]}. ${textOf(layer, mode)}`}
                >
                  <span className="sov-name">
                    {layer.name}
                  </span>
                  <span className="sov-text">{textOf(layer, mode)}</span>
                </button>
              </li>
            );
          }).reverse()}
        </ol>
      </div>

      {/* On phones there is no room beside the stack, so the picked layer reads out here. */}
      <p className="sov-detail" aria-hidden="true">
        {active === null ? (
          'Tap a layer to read it.'
        ) : (
          <>
            <strong>{LAYERS[active].name}</strong> · {textOf(LAYERS[active], mode)}
          </>
        )}
      </p>

      <figcaption className="sov-legend">
        {Object.entries(STATE_LABEL).map(([state, label]) => (
          <span key={state} className="sov-key" data-state={state}>
            <i aria-hidden="true" />
            {label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
