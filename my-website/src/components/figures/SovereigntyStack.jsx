import { useState } from 'react';
import Stars from '../Stars';
import { prefersReducedMotion } from '../../tactile/pointer';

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

// Isometric geometry, in viewBox units. Each plane is a 2:1 rhombus with a
// thin edge, stacked bottom (minerals) to top (applications).
const A = 150; // half width
const B = 75; // half height
const T = 9; // edge thickness
const GAP = 62; // distance between layers
const PAD = 12;
const W = 2 * A + 2 * PAD;
const H = (LAYERS.length - 1) * GAP + 2 * B + T + 2 * PAD;
const CX = W / 2;
const centerY = (i) => PAD + B + (LAYERS.length - 1 - i) * GAP;

const pts = (list) => list.map(([x, y]) => `${x},${y}`).join(' ');
const top = (cy) => pts([[CX, cy - B], [CX + A, cy], [CX, cy + B], [CX - A, cy]]);
const left = (cy) => pts([[CX - A, cy], [CX, cy + B], [CX, cy + B + T], [CX - A, cy + T]]);
const right = (cy) => pts([[CX, cy + B], [CX + A, cy], [CX + A, cy + T], [CX, cy + B + T]]);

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
    <figure className="sov" data-mode={mode} data-instant={instant || undefined}>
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

        <svg className="sov-stack" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            {/* Light falling on each face from the back corner. */}
            <linearGradient id="sov-sheen" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" className="sov-sheen-hi" />
              <stop offset="0.7" className="sov-sheen-lo" />
            </linearGradient>
          </defs>
          {LAYERS.map((layer, i) => {
            const cy = centerY(i);
            const state = stateOf(layer, mode);
            return (
              <g
                key={layer.name}
                className="sov-plane"
                data-state={state}
                data-active={active === i || undefined}
                style={{
                  '--i': i,
                  '--rise': rising ? i : LAYERS.length - 1 - i,
                  '--warmth': `${Math.round(70 - (i / (LAYERS.length - 1)) * 70)}%`,
                }}
              >
                <g className="sov-lit">
                  <polygon className="sov-side sov-side-l" points={left(cy)} />
                  <polygon className="sov-side sov-side-r" points={right(cy)} />
                  <polygon className="sov-face" points={top(cy)} />
                  <polygon className="sov-sheen" points={top(cy)} />
                </g>
                <polygon className="sov-ghost" points={top(cy)} />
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
