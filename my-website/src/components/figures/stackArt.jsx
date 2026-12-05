// The drawing behind the sovereignty stack. Every layer is drawn as what it
// is, and every gap shows what flows up from the layer below into the next:
//
//   Minerals    ore and crystals in the ground  → refined into the tools
//   Chip tools  lithography machines            → light exposing the wafer
//   Chips       a wafer of dies                 → packaged chips rising
//   Energy      a plant and its rings           → power arcing to the racks
//   Compute     rows of racks                   → fibre up into the cloud
//   Cloud       a mesh of regions               → links carrying it to data
//   Data        a matrix of records             → converging to train a model
//   Models      a network and its weights       → served to the apps
//   Applications interface cards, one lifting off
//
// Shapes carry short class names that figures.css styles per state:
// f = filled solid, d = dot, l = line, hot = a point of light, beam = light.

// Isometric geometry, in viewBox units.
export const A = 112; // half width of a plane
const B = A / 2; // half height
const T = 4; // plane thickness
export const GAP = 72; // distance between layers
const PAD_TOP = 42; // room for the card floating over the top layer
const PAD = 14;
export const COUNT = 9;
const LAST = COUNT - 1;
export const W = 2 * A + 2 * PAD;
export const H = PAD_TOP + LAST * GAP + 2 * B + T + PAD;
const CX = W / 2;
export const RATIO = W / H; // width over height, so CSS can size the stack to fit a screen
export const BASE = PAD / H; // the share of the height below the bottom plane
export const centerY = (i) => PAD_TOP + B + (LAST - i) * GAP;

// A point on a plane: u runs back-left to front-right, v back-right to
// front-left, both from -1 to 1; h lifts it off the plane.
const iso = (cy, u, v, h = 0) => [CX + ((u - v) * A) / 2, cy + ((u + v) * B) / 2 - h];
const pts = (...list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const R2 = Math.SQRT2;

// The same small random sprinkle on every render.
function seeded(seed) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Planes ──────────────────────────────────────────────────────────────
export const planeTop = (cy) => pts(iso(cy, -1, -1), iso(cy, 1, -1), iso(cy, 1, 1), iso(cy, -1, 1));
export const planeRim = (cy) => pts(iso(cy, -1, 1), iso(cy, 1, 1), iso(cy, 1, -1));
export const planeLeft = (cy) =>
  pts(iso(cy, -1, 1), iso(cy, 1, 1), iso(cy, 1, 1, -T), iso(cy, -1, 1, -T));
export const planeRight = (cy) =>
  pts(iso(cy, 1, 1), iso(cy, 1, -1), iso(cy, 1, -1, -T), iso(cy, 1, 1, -T));

// ── Shared pieces ───────────────────────────────────────────────────────
// A box standing on a plane, footprint (u, v) to (u + du, v + dv), from z to z + h.
function Box({ cy, u, v, du, dv, h, z = 0, className = '' }) {
  const at = (a, b, lift) => iso(cy, a, b, z + lift);
  return (
    <g className={className}>
      <polygon className="f side-l" points={pts(at(u, v + dv, 0), at(u + du, v + dv, 0), at(u + du, v + dv, h), at(u, v + dv, h))} />
      <polygon className="f side-r" points={pts(at(u + du, v + dv, 0), at(u + du, v, 0), at(u + du, v, h), at(u + du, v + dv, h))} />
      <polygon className="f" points={pts(at(u, v, h), at(u + du, v, h), at(u + du, v + dv, h), at(u, v + dv, h))} />
    </g>
  );
}

// A circle lying on a plane (an ellipse on screen).
const ring = (cy, r, h = 0) => {
  const [x, y] = iso(cy, 0, 0, h);
  return { cx: x, cy: y, rx: (r * A) / R2, ry: (r * B) / R2 };
};

// A path, drawn as a line plus (optionally) spheres of light climbing it.
// Every flow runs from the layer below to the layer above.
function Flow({ d, pulse, k = 0 }) {
  return (
    <>
      <path className="l" d={d} />
      {pulse && <path className="pulse" d={d} pathLength="100" style={{ '--k': k }} />}
    </>
  );
}

const curve = ([x1, y1], [x2, y2], bend = 0) => {
  const mx = (x1 + x2) / 2 + bend;
  const my = (y1 + y2) / 2;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
const straight = ([x1, y1], [x2, y2]) => `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`;

// ── Positions shared by a layer and the links that reach it ─────────────
const CRYSTALS = [[-0.5, -0.35, 24], [0.38, -0.5, 17], [0.12, 0.42, 28], [-0.25, 0.12, 15], [0.6, 0.18, 20]];
const MACHINES = [-0.74, -0.18, 0.38].map((u) => ({ u, v: -0.38, du: 0.36, dv: 0.6, h: 20 }));
const machineTop = (m) => [m.u + m.du / 2, m.v + m.dv / 2];
const PACKAGES = [[-0.45, -0.2, 22], [0.25, -0.5, 38], [0.4, 0.3, 56], [-0.2, 0.4, 30], [0.0, -0.05, 66], [-0.6, 0.35, 48]];
const RACKS = [-0.45, 0.15].flatMap((v) => [-0.8, -0.38, 0.04, 0.46].map((u) => ({ u, v, du: 0.3, dv: 0.32, h: 16 })));
const rackTop = (r) => [r.u + r.du / 2, r.v + r.dv / 2];
const NODES = [[-0.62, -0.62], [0.02, -0.72], [0.62, -0.5], [-0.72, 0.02], [-0.1, -0.12], [0.55, 0.06], [-0.5, 0.62], [0.12, 0.52], [0.7, 0.66]];
const EDGES = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 6], [4, 7], [5, 7], [5, 8], [6, 7], [7, 8]];
const NET = [
  [-0.6, -0.2, 0.2, 0.6].map((u) => [u, -0.62]),
  [-0.72, -0.36, 0, 0.36, 0.72].map((u) => [u, 0]),
  [-0.4, 0, 0.4].map((u) => [u, 0.62]),
];
const ORB = 14; // how high the model's orb floats
const CARDS = [
  [-0.82, -0.78, 0.62, 0.46],
  [0.08, -0.66, 0.64, 0.36],
  [-0.62, 0.1, 0.46, 0.56],
];
const FLOAT = [0.12, 0.08, 0.6, 0.44, 30]; // u, v, du, dv, height

// ── Layer art ───────────────────────────────────────────────────────────
function Minerals({ cy }) {
  const rand = seeded(7);
  const ore = [];
  for (let u = -0.86; u <= 0.87; u += 0.143) {
    for (let v = -0.86; v <= 0.87; v += 0.143) {
      if (rand() < 0.28) continue;
      const [x, y] = iso(cy, u + (rand() - 0.5) * 0.1, v + (rand() - 0.5) * 0.1);
      const hot = rand() > 0.86;
      ore.push(<circle key={`${u}${v}`} className={hot ? 'd hot blink' : 'd'} style={hot ? { '--k': ore.length % 6 } : undefined} cx={x} cy={y} r={hot ? 1.5 : 0.6 + rand()} />);
    }
  }
  return (
    <>
      {ore}
      {CRYSTALS.map(([u, v, h]) => {
        const [x, y] = iso(cy, u, v);
        const w = 5 + h / 8;
        return (
          <g key={u}>
            <polygon className="f side-l" points={pts([x, y], [x - w, y - h * 0.45], [x, y - h])} />
            <polygon className="f" points={pts([x, y], [x + w, y - h * 0.45], [x, y - h])} />
          </g>
        );
      })}
    </>
  );
}

function ChipTools({ cy }) {
  return (
    <>
      <path className="l" d={`M${pts(iso(cy, -0.9, 0.5))} L${pts(iso(cy, 0.9, 0.5))}`} />
      <path className="l" d={`M${pts(iso(cy, -0.9, 0.62))} L${pts(iso(cy, 0.9, 0.62))}`} />
      {MACHINES.map((m) => {
        const [x, y] = iso(cy, ...machineTop(m), m.h);
        return (
          <g key={m.u}>
            <Box cy={cy} {...m} />
            <ellipse className="d hot" cx={x} cy={y} rx="4" ry="2" />
          </g>
        );
      })}
    </>
  );
}

function Chips({ cy }) {
  const dies = [];
  for (let u = -0.66; u <= 0.67; u += 0.22) {
    for (let v = -0.66; v <= 0.67; v += 0.22) {
      if (Math.hypot(u, v) > 0.66) continue;
      const s = 0.085;
      dies.push(<polygon key={`${u}${v}`} className="f die" points={pts(iso(cy, u - s, v - s), iso(cy, u + s, v - s), iso(cy, u + s, v + s), iso(cy, u - s, v + s))} />);
    }
  }
  const [nx, ny] = iso(cy, 0.57, 0.57);
  return (
    <>
      <ellipse className="f wafer" {...ring(cy, 0.86)} />
      {dies}
      <circle className="d hot" cx={nx} cy={ny} r="1.6" />
    </>
  );
}

function Energy({ cy }) {
  const pylons = [[-0.72, -0.72], [0.72, -0.72], [0.72, 0.72], [-0.72, 0.72]];
  return (
    <>
      {[0.32, 0.52, 0.72].map((r, k) => (
        <ellipse key={r} className="l ripple" {...ring(cy, r)} style={{ '--k': k }} />
      ))}
      {pylons.map(([u, v]) => {
        const [x, y] = iso(cy, u, v);
        return (
          <g key={`${u}${v}`}>
            <path className="l" d={`M${x} ${y} V${y - 18} M${x - 5} ${y - 14} H${x + 5} M${x - 3.5} ${y - 9} H${x + 3.5}`} />
            <path className="l faint" d={straight([x, y - 14], iso(cy, 0, 0, 10))} />
          </g>
        );
      })}
      <Box cy={cy} u={-0.12} v={-0.12} du={0.24} dv={0.24} h={14} />
      <Box cy={cy} u={-0.04} v={-0.08} du={0.08} dv={0.08} h={14} z={14} />
      <circle className="d hot" {...{ cx: iso(cy, 0, -0.04, 30)[0], cy: iso(cy, 0, -0.04, 30)[1] }} r="2.4" />
    </>
  );
}

function Compute({ cy }) {
  return RACKS.map((r) => {
    const [x, y] = iso(cy, r.u + r.du, r.v + r.dv * 0.5, 0);
    return (
      <g key={`${r.u}${r.v}`}>
        <Box cy={cy} {...r} />
        {[4, 8, 12].map((h, k) => (
          <circle key={h} className="d hot small blink" style={{ '--k': (r.u * 7 + r.v * 5 + k * 3) % 6 }} cx={x - 4} cy={y - h + 1} r="0.9" />
        ))}
      </g>
    );
  });
}

function Cloud({ cy }) {
  const at = NODES.map(([u, v]) => iso(cy, u, v));
  return (
    <>
      {EDGES.map(([a, b]) => (
        <path key={`${a}-${b}`} className="l" d={straight(at[a], at[b])} />
      ))}
      {at.map(([x, y], k) => (
        <g key={k}>
          <ellipse className="l faint" cx={x} cy={y} rx="7" ry="3.5" />
          <circle className="d hot blink" style={{ '--k': k % 6 }} cx={x} cy={y} r="2.2" />
        </g>
      ))}
    </>
  );
}

function Data({ cy }) {
  const rand = seeded(23);
  const dots = [];
  const step = 1.72 / 13;
  for (let i = 0; i <= 13; i++) {
    for (let j = 0; j <= 13; j++) {
      const [x, y] = iso(cy, -0.86 + i * step, -0.86 + j * step);
      const hot = rand() > 0.9;
      dots.push(<circle key={`${i}-${j}`} className={hot ? 'd hot small blink' : 'd'} cx={x} cy={y} r={hot ? 1.2 : 0.85} style={hot ? { '--k': (i + j) % 6 } : { opacity: 0.35 + rand() * 0.65 }} />);
    }
  }
  return dots;
}

function Models({ cy }) {
  const [ox, oy] = iso(cy, 0, 0, ORB);
  const [bx, by] = iso(cy, 0, 0);
  return (
    <>
      {NET.slice(1).map((row, k) =>
        row.flatMap((a) =>
          NET[k].map((b) => <path key={`${a}${b}`} className="l faint" d={straight(iso(cy, ...a), iso(cy, ...b))} />)
        )
      )}
      {NET.flat().map(([u, v]) => {
        const [x, y] = iso(cy, u, v);
        return <circle key={`${u}${v}`} className="d hot" cx={x} cy={y} r="2" />;
      })}
      <ellipse className="l faint" cx={bx} cy={by} rx="14" ry="7" />
      <circle className="orb-glow breathe" cx={ox} cy={oy} r="15" />
      <circle className="d hot orb" cx={ox} cy={oy} r="6" />
    </>
  );
}

function Applications({ cy }) {
  const card = (u, v, du, dv, h = 0) => pts(iso(cy, u, v, h), iso(cy, u + du, v, h), iso(cy, u + du, v + dv, h), iso(cy, u, v + dv, h));
  const lines = (u, v, du, dv, h = 0) =>
    [0.3, 0.5, 0.7].map((t, k) => (
      <path key={t} className="l" d={straight(iso(cy, u + du * 0.18, v + dv * t, h), iso(cy, u + du * (k === 0 ? 0.8 : 0.55), v + dv * t, h))} />
    ));
  const [fu, fv, fdu, fdv, fh] = FLOAT;
  const [sx, sy] = iso(cy, fu + fdu / 2, fv + fdv / 2);
  return (
    <>
      {CARDS.map(([u, v, du, dv]) => (
        <g key={u}>
          <polygon className="f card" points={card(u, v, du, dv)} />
          {lines(u, v, du, dv)}
        </g>
      ))}
      <polygon className="shadow" points={card(fu, fv, fdu, fdv)} filter="url(#sov-soft)" />
      <path className="l faint" d={`M${sx} ${sy} V${sy - fh}`} />
      <g className="bob" style={{ '--k': 0 }}>
        <polygon className="f card lifted" points={card(fu, fv, fdu, fdv, fh)} />
        {lines(fu, fv, fdu, fdv, fh)}
      </g>
    </>
  );
}

export const ART = [Minerals, ChipTools, Chips, Energy, Compute, Cloud, Data, Models, Applications];

// ── Links: what flows from layer i (at cy) up into layer i + 1 ──────────
function Refining({ cy, up }) {
  return CRYSTALS.map(([u, v], k) => {
    const m = MACHINES[[0, 2, 1, 0, 2][k]];
    const [mu] = machineTop(m);
    return <Flow key={u} d={curve(iso(cy, u, v), iso(up, mu, m.v + m.dv, 0), (k % 2 ? 1 : -1) * 14)} pulse k={k} />;
  });
}

function Exposure({ cy, up }) {
  return MACHINES.map((m) => {
    const [mu, mv] = machineTop(m);
    const apex = iso(cy, mu, mv, m.h);
    const a = iso(up, mu * 0.8 - 0.16, mv + 0.16);
    const b = iso(up, mu * 0.8 + 0.16, mv - 0.16);
    return (
      <g key={m.u}>
        <polygon className="beam" points={pts(apex, a, b)} />
        <Flow d={straight(apex, iso(up, mu * 0.8, mv))} pulse k={m.u * 3 + 3} />
      </g>
    );
  });
}

function Packaging({ cy, up }) {
  return PACKAGES.map(([u, v, h], k) => {
    const [x, y] = iso(cy, u, v);
    return (
      <g key={`${u}${v}`}>
        <Flow d={`M${x} ${y} V${y - h}`} pulse k={k} />
        <g className="bob" style={{ '--k': k }}>
          <Box cy={cy} u={u - 0.06} v={v - 0.06} du={0.12} dv={0.12} h={7} z={h} className="cube" />
        </g>
      </g>
    );
  }).concat(<Flow key="top" d={straight(iso(cy, 0, 0), iso(up, 0, 0))} pulse k={6} />);
}

function Power({ cy, up }) {
  const starts = [[0.52, 0], [0, 0.52], [-0.52, 0], [0, -0.52]];
  return starts.map(([u, v], k) => {
    const target = rackTop(RACKS[[3, 6, 4, 1][k]]);
    const [x1, y1] = iso(cy, u, v);
    const [x2, y2] = iso(up, ...target, 0);
    const zig = [];
    for (let s = 0; s <= 5; s++) {
      const t = s / 5;
      const off = s === 0 || s === 5 ? 0 : (s % 2 ? 5 : -5);
      zig.push([x1 + (x2 - x1) * t + off, y1 + (y2 - y1) * t]);
    }
    const d = `M${zig.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;
    return <Flow key={k} d={d} pulse k={k} />;
  });
}

function Fibre({ cy, up }) {
  return RACKS.map((r, k) => {
    const [u, v] = rackTop(r);
    return <Flow key={k} d={straight(iso(cy, u, v, r.h), iso(up, u, v))} pulse k={k} />;
  });
}

function Links({ cy, up }) {
  const targets = [[-0.6, -0.5], [0.5, -0.6], [-0.7, 0.3], [0.6, 0.5], [0.0, 0.7], [0.2, -0.2]];
  return [0, 2, 3, 5, 6, 8].map((n, k) => {
    const from = iso(cy, ...NODES[n]);
    const to = iso(up, ...targets[k]);
    return <Flow key={n} d={curve(from, to, (from[0] < CX ? -1 : 1) * 30)} pulse k={k} />;
  });
}

function Training({ cy, up }) {
  const orb = iso(up, 0, 0, ORB);
  const sources = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 0.82 : 0.58;
    sources.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return sources.map(([u, v], k) => <Flow key={k} d={curve(iso(cy, u, v), orb, 0)} pulse={k % 2 === 0} k={k} />);
}

function Serving({ cy, up }) {
  const orb = iso(cy, 0, 0, ORB);
  const [fu, fv, fdu, fdv, fh] = FLOAT;
  const ends = [
    ...CARDS.map(([u, v, du, dv]) => iso(up, u + du / 2, v + dv / 2)),
    iso(up, fu + fdu / 2, fv + fdv / 2, fh),
  ];
  return ends.map((end, k) => <Flow key={k} d={curve(orb, end, 0)} pulse k={k} />);
}

export const LINKS = [Refining, Exposure, Packaging, Power, Fibre, Links, Training, Serving];
