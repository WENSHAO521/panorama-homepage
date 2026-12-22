/**
 * Line drawings for the imprint sites, generated at build time so every page
 * carries its own picture. One subject per imprint: ridges, cells, plants,
 * architecture, sound. `seed` (1-5) picks the composition.
 * Returned markup is drawn on an 800x600 field in `currentColor`.
 */
import type { ImprintSlug } from '@/i18n/imprints';

const W = 800;
const H = 600;
const f = (n: number) => n.toFixed(1);

function random(seed: number) {
  let a = seed * 7919 + 17;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const path = (points: [number, number][], opacity: number, width = 1.2, close = false) =>
  `<path d="M${points.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}${close ? 'Z' : ''}" stroke-opacity="${opacity.toFixed(2)}" stroke-width="${width}"/>`;

/** Ridge lines (odd seeds) or a contour map (even seeds). */
function ridges(seed: number) {
  let out = '';
  if (seed % 2 === 0) {
    const cx = 430 + seed * 12;
    const cy = 290;
    for (let ring = 1; ring < 24; ring += 1) {
      const pts: [number, number][] = [];
      for (let i = 0; i < 120; i += 1) {
        const a = (i / 120) * Math.PI * 2;
        const wobble = 1 + 0.2 * Math.sin(a * 2 + seed) + 0.1 * Math.sin(a * 3 - seed + ring * 0.09) + 0.05 * Math.sin(a * 7 + ring * 0.14);
        pts.push([cx + Math.cos(a) * ring * 22 * wobble * 1.3, cy + Math.sin(a) * ring * 19 * wobble]);
      }
      out += path(pts, ring % 5 === 0 ? 0.85 : 0.4, ring % 5 === 0 ? 1.6 : 1, true);
    }
    return out;
  }
  for (let row = 0; row < 38; row += 1) {
    const base = 210 + row * 11;
    const pts: [number, number][] = [];
    for (let x = -10; x <= W + 10; x += 8) {
      const peak = Math.exp(-(((x - 250 - seed * 70) / 130) ** 2)) * 190 + Math.exp(-(((x - 610 + seed * 30) / 90) ** 2)) * 120;
      const fade = Math.exp(-(((row - 15) / 13) ** 2));
      const grain = Math.sin(x * 0.045 + row * 0.7 + seed) * 6 + Math.sin(x * 0.11 - row * 1.3) * 3.5;
      pts.push([x, base - peak * fade - grain * (0.35 + fade)]);
    }
    out += path(pts, 0.25 + 0.55 * Math.exp(-(((row - 15) / 12) ** 2)));
  }
  return out;
}

/** Cells joined into a network; the hub moves with the seed. */
function cells(seed: number) {
  const rnd = random(seed);
  const nodes: { x: number; y: number; r: number }[] = [];
  const hub = { x: [0, 420, 560, 300, 480, 390][seed] ?? 420, y: [0, 300, 250, 330, 350, 260][seed] ?? 300, r: 62 };
  nodes.push(hub);
  for (let tries = 0; nodes.length < 34 && tries < 3000; tries += 1) {
    const n = { x: 30 + rnd() * (W - 60), y: 30 + rnd() * (H - 60), r: 5 + rnd() ** 3 * 30 };
    if (nodes.every((o) => Math.hypot(o.x - n.x, o.y - n.y) > o.r + n.r + 34)) nodes.push(n);
  }
  let out = '';
  nodes.forEach((n, i) => {
    [...nodes.keys()].filter((j) => j !== i).sort((a, b) => Math.hypot(nodes[a].x - n.x, nodes[a].y - n.y) - Math.hypot(nodes[b].x - n.x, nodes[b].y - n.y)).slice(0, i === 0 ? 9 : 2).forEach((j) => {
      const m = nodes[j];
      const d = Math.hypot(m.x - n.x, m.y - n.y);
      const ux = (m.x - n.x) / d;
      const uy = (m.y - n.y) / d;
      const bend = (rnd() - 0.5) * 40;
      const x1 = n.x + ux * n.r; const y1 = n.y + uy * n.r; const x2 = m.x - ux * m.r; const y2 = m.y - uy * m.r;
      out += `<path d="M${f(x1)} ${f(y1)}Q${f((x1 + x2) / 2 - uy * bend)} ${f((y1 + y2) / 2 + ux * bend)} ${f(x2)} ${f(y2)}" stroke-opacity="0.45"/>`;
    });
    out += `<circle cx="${f(n.x)}" cy="${f(n.y)}" r="${f(n.r)}" stroke-opacity="0.9" stroke-width="1.4"/>`;
    if (n.r > 14) out += `<circle cx="${f(n.x + n.r * 0.12)}" cy="${f(n.y - n.r * 0.1)}" r="${f(n.r * 0.55)}" stroke-opacity="0.5"/><circle cx="${f(n.x + n.r * 0.12)}" cy="${f(n.y - n.r * 0.1)}" r="${f(n.r * 0.2)}" fill="currentColor" stroke="none"/>`;
  });
  for (let i = 0; i < 48; i += 1) {
    const a = (i / 48) * Math.PI * 2;
    const len = 74 + (i % 3) * 14;
    out += `<path d="M${f(hub.x + Math.cos(a) * 68)} ${f(hub.y + Math.sin(a) * 68)}L${f(hub.x + Math.cos(a) * len)} ${f(hub.y + Math.sin(a) * len)}" stroke-opacity="0.6"/>`;
  }
  return out;
}

/** A veined leaf (odd seeds) or a seed head in Fibonacci order (even seeds). */
function plants(seed: number) {
  let out = '';
  if (seed % 2 === 0) {
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 1; i < 520; i += 1) {
      const r = 12.4 * Math.sqrt(i);
      const a = i * golden + seed;
      const size = 1.1 + (i / 520) * 5;
      out += `<circle cx="${f(410 + Math.cos(a) * r)}" cy="${f(300 + Math.sin(a) * r)}" r="${f(size)}" ${i % 13 === 0 ? 'fill="currentColor" stroke="none"' : 'stroke-opacity="0.7"'}/>`;
    }
    return out;
  }
  const leaf = (x: number, y: number, angle: number, len: number, spread: number) => {
    let d = '';
    const at = (t: number, side: number): [number, number] => {
      const w = Math.sin(Math.PI * t ** 0.82) * spread * side;
      return [x + Math.cos(angle) * len * t - Math.sin(angle) * w, y + Math.sin(angle) * len * t + Math.cos(angle) * w];
    };
    for (const side of [-1, 1]) {
      d += path(Array.from({ length: 41 }, (_, i) => at(i / 40, side)), 0.95, 1.6);
      for (let v = 1; v < 17; v += 1) {
        const t = v / 18;
        const end = Math.min(1, t + 0.13);
        const tip = at(end, side * 0.94);
        const root = at(t, 0);
        d += `<path d="M${f(root[0])} ${f(root[1])}Q${f((root[0] * 0.35 + tip[0] * 0.65))} ${f((root[1] * 0.65 + tip[1] * 0.35))} ${f(tip[0])} ${f(tip[1])}" stroke-opacity="0.55"/>`;
      }
    }
    return d + path([at(0, 0), at(1, 0)], 0.9, 1.6);
  };
  const k = (seed - 1) / 2;
  out += path([[60 + k * 40, 620], [170 + k * 30, 470], [300, 330], [430 - k * 20, 210], [520, 90]], 0.9, 2);
  out += leaf(170 + k * 30, 470, -0.15 - k * 0.12, 360, 74);
  out += leaf(300, 330, -2.35, 250, 58);
  out += leaf(430 - k * 20, 210, 0.2 + k * 0.15, 330, 66);
  out += leaf(520, 90, -1.0, 150, 34);
  out += leaf(240, 395, 2.6, 190, 46);
  return out;
}

/** Arcades (odd seeds) or a stepped assembly chamber seen from above (even). */
function halls(seed: number) {
  let out = '';
  if (seed % 2 === 0) {
    const cy = 560;
    for (let row = 0; row < 15; row += 1) {
      const r = 90 + row * 30;
      out += `<path d="M${400 - r} ${cy}A${r} ${r} 0 0 1 ${400 + r} ${cy}" stroke-opacity="${row % 4 === 0 ? 0.95 : 0.4}" stroke-width="${row % 4 === 0 ? 1.8 : 1}"/>`;
      if (row % 4 !== 3) {
        const seats = 9 + row * 3;
        for (let i = 1; i < seats; i += 1) {
          const a = Math.PI * (i / seats);
          out += `<circle cx="${f(400 - Math.cos(a) * (r + 15))}" cy="${f(cy - Math.sin(a) * (r + 15))}" r="3.4" ${(i * 7 + row * seed) % 11 === 0 ? 'fill="currentColor" stroke="none"' : 'stroke-opacity="0.65"'}/>`;
        }
      }
    }
    return out + `<path d="M-20 ${cy}H820" stroke-width="1.8"/><path d="M360 ${cy}V${cy - 44}H440V${cy}" stroke-width="1.8"/>`;
  }
  const bays = [0, 5, 0, 7, 0, 4][seed] ?? 5;
  const tiers = seed === 3 ? 3 : 2;
  const bay = 760 / bays;
  const tierHeight = 500 / tiers;
  for (let tier = 0; tier < tiers; tier += 1) {
    const floor = 560 - tier * tierHeight;
    out += `<path d="M10 ${f(floor)}H790M10 ${f(floor - 8)}H790" stroke-opacity="0.9" stroke-width="1.5"/>`;
    for (let i = 0; i < bays; i += 1) {
      const x = 20 + i * bay;
      for (let depth = 0; depth < 6; depth += 1) {
        const inset = 14 + depth * 7;
        const left = x + inset;
        const right = x + bay - inset;
        const r = (right - left) / 2;
        const spring = Math.min(floor - 10, floor - tierHeight + 26 + r + depth * 7);
        out += `<path d="M${f(left)} ${f(floor - 8)}V${f(spring)}A${f(r)} ${f(r)} 0 0 1 ${f(right)} ${f(spring)}V${f(floor - 8)}" stroke-opacity="${(0.9 - depth * 0.13).toFixed(2)}"/>`;
      }
    }
  }
  return out + '<path d="M10 52H790" stroke-width="1.5"/>';
}

/** Interfering ripples (odd seeds) or a standing wave (even seeds). */
function sound(seed: number) {
  let out = '';
  if (seed % 2 === 0) {
    for (let row = 0; row < 46; row += 1) {
      const pts: [number, number][] = [];
      const phase = row * 0.13;
      for (let x = -10; x <= W + 10; x += 8) {
        const envelope = Math.sin((Math.PI * (x + 10)) / 820) ** 1.6;
        pts.push([x, 300 + Math.sin(x * 0.0135 * (1 + seed * 0.08) + phase) * envelope * (190 - row * 7.6)]);
      }
      out += path(pts, 0.2 + (row % 6 === 0 ? 0.6 : 0.2));
    }
    return out;
  }
  const sources = seed === 1 ? [[270, 330], [560, 250]] : seed === 3 ? [[400, 300]] : [[180, 170], [610, 410]];
  sources.forEach(([x, y], s) => {
    for (let ring = 1; ring < 34; ring += 1) {
      out += `<ellipse cx="${x}" cy="${y}" rx="${f(ring * 15 + ring ** 1.35)}" ry="${f((ring * 15 + ring ** 1.35) * (seed === 3 ? 0.62 : 0.78))}" stroke-opacity="${Math.max(0.12, 0.85 - ring * 0.024).toFixed(2)}" ${ring % 7 === 0 ? 'stroke-width="1.8"' : ''}/>`;
    }
    out += `<circle cx="${x}" cy="${y}" r="${s ? 4 : 6}" fill="currentColor" stroke="none"/>`;
  });
  return out;
}

const drawings: Record<ImprintSlug, (seed: number) => string> = {
  ridgeline: ridges,
  'health-nexus': cells,
  'verdant-science': plants,
  charter: halls,
  threnody: sound,
};

export const imprintArt = (slug: ImprintSlug, seed: number) => drawings[slug](seed);
