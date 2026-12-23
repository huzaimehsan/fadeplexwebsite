import type { Person, Texture } from "./cuts";
import { GRID } from "./heads";

/** Points along each strand. */
export const POINTS = 24;

export type Growth = {
  /** xyz and shade for every point of every strand, strand by strand */
  points: Float32Array;
  /** how much hair covers each vertex of the head, 0 to 1 */
  cover: Float32Array;
};

type V3 = [number, number, number];
const { nx, ny, nz, lo, hi } = GRID;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const TAU = Math.PI * 2;

function random(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** Distance to the head surface. The field stores one half, mirrored in x. */
function makeDistance(field: Int8Array) {
  const sx = (nx - 1) / (hi[0] - lo[0]), sy = (ny - 1) / (hi[1] - lo[1]), sz = (nz - 1) / (hi[2] - lo[2]);
  const at = (i: number, j: number, k: number) => field[(i * ny + j) * nz + k];
  return (x: number, y: number, z: number) => {
    const fx = clamp((Math.abs(x) - lo[0]) * sx, 0, nx - 1.001), fy = clamp((y - lo[1]) * sy, 0, ny - 1.001), fz = clamp((z - lo[2]) * sz, 0, nz - 1.001);
    const i = fx | 0, j = fy | 0, k = fz | 0, u = fx - i, v = fy - j, w = fz - k;
    const a = mix(mix(at(i, j, k), at(i + 1, j, k), u), mix(at(i, j + 1, k), at(i + 1, j + 1, k), u), v);
    const b = mix(mix(at(i, j, k + 1), at(i + 1, j, k + 1), u), mix(at(i, j + 1, k + 1), at(i + 1, j + 1, k + 1), u), v);
    return mix(a, b, w) / 100;
  };
}

/** Angle around the head: 0 at the forehead, 90 over the ear, 180 at the back. */
const around = (x: number, z: number) => (Math.atan2(Math.abs(x), z + 0.02) * 180) / Math.PI;

/** Lowest point at which hair grows. Men get the square corner of a line up, women a softer edge. */
function hairline(angle: number, person: Person) {
  const stops: [number, number][] = person === "men"
    ? [[0, 0.5], [30, 0.5], [41, 0.47], [46, 0.2], [56, 0.1], [62, -0.02], [68, -0.38], [80, -0.4], [83, -0.02], [104, -0.02], [112, -0.42], [135, -0.74], [180, -0.8]]
    : [[0, 0.52], [18, 0.51], [34, 0.42], [48, 0.2], [60, 0.04], [68, -0.2], [79, -0.24], [83, -0.02], [104, -0.02], [112, -0.42], [135, -0.7], [180, -0.76]];
  for (let i = 1; i < stops.length; i++) {
    if (angle <= stops[i][0]) {
      const [a, y0] = stops[i - 1], [b, y1] = stops[i];
      return mix(y0, y1, (angle - a) / (b - a));
    }
  }
  return stops[stops.length - 1][1];
}

type Root = { p: V3; n: V3; angle: number; rise: number };

/** What a cut does with one strand. */
type Plan = {
  length: number;
  /** direction the comb pulls the root */
  comb: V3;
  /** how far the root stands off the head */
  lift: number;
  /** pull of gravity: 0 holds its shape, 1 hangs */
  hang: number;
  /** hair is cut off below this height */
  cut?: number;
  /** thickness of the whole layer of hair */
  body?: number;
  /** shadow left on the scalp, 0 to 1, when it should not follow the length */
  shadow?: number;
  /** how far hair stays from the middle of the face */
  open?: number;
  /** carried across the top to the other side before it falls */
  over?: boolean;
  /** may cross the face, for a fringe */
  fringe?: boolean;
};

type Shape = (r: Root, t: Texture, rnd: () => number) => Plan;

const side = (x: number, part: number) => (x >= part ? 1 : -1);
const radial = (r: Root): V3 => r.n;

/** Length on the sides, 0 at skin and 1 at full, for each kind of fade. */
function fade(kind: "low" | "mid" | "burst" | "soft", r: Root) {
  const [x, y, z] = r.p;
  const back = Math.max(0, -z - 0.15);
  if (kind === "burst") return smooth(0.36, 0.74, Math.hypot(z + 0.02, (y + 0.2) * 0.95) + (Math.abs(x) < 0.45 && z < 0 ? (0.45 - Math.abs(x)) * 1.6 : 0));
  if (kind === "low") return smooth(-0.34, 0.12, y + back * 0.35);
  if (kind === "soft") return smooth(-0.5, 0.2, y + back * 0.25);
  return smooth(-0.02, 0.48, y + back * 0.12);
}

const curlLength: Record<Texture, number> = { straight: 1, wavy: 0.96, curly: 0.86, coily: 0.74 };
const curlBody: Record<Texture, number> = { straight: 0.1, wavy: 0.16, curly: 0.3, coily: 0.4 };
const curlHang: Record<Texture, number> = { straight: 1, wavy: 0.9, curly: 0.62, coily: 0.4 };

/** Hair that falls from a part to a chosen height. */
function falling(cut: number, part: number, options: { layered?: number; face?: (r: Root) => number | undefined } = {}): Shape {
  return (r, t, rnd) => {
    const s = side(r.p[0], part);
    const front = smooth(70, 20, r.angle);
    const shrink = t === "curly" ? 0.12 : t === "coily" ? 0.22 : 0;
    let end = mix(cut, 0, shrink) + (rnd() - 0.5) * 0.05;
    if (options.layered) end += options.layered * smooth(-0.2, 0.8, r.p[1]) * (0.35 + 0.65 * rnd());
    const near = options.face?.(r);
    if (near !== undefined) end = near + (rnd() - 0.5) * 0.08;
    return { length: 4, comb: [s * 1.1, -0.35, mix(-0.15, -0.55, front)], lift: 0.55, hang: curlHang[t], cut: end, open: near === undefined ? 0.62 : 0.4 + 0.1 * rnd(), body: curlBody[t] };
  };
}

const shapes: Record<Person, Record<string, Shape>> = {
  men: {
    "low-taper": (r, t, rnd) => cropped(r, t, rnd, fade("low", r), 0.26, 0.13),
    "mid-fade": (r, t, rnd) => cropped(r, t, rnd, fade("mid", r), 0.28, 0.2),
    "burst-fade": (r, t, rnd) => cropped(r, t, rnd, fade("burst", r), 0.28, 0.2),
    buzz: (r, _t, rnd) => ({ length: 0.045 * mix(0.6, 1, smooth(0, 0.15, r.rise)) * (0.8 + 0.4 * rnd()), comb: [0, -0.4, 0.3], lift: 1.2, hang: 0 }),
    crop: (r, t, rnd) => {
      const f = fade("mid", r), top = smooth(0.35, 0.65, r.p[1]);
      return { length: mix(0.012, mix(0.09, 0.42, top), f) * (0.65 + 0.5 * rnd()), comb: [r.p[0] * 0.25 + (rnd() - 0.5) * 0.7, -0.15, 1], lift: mix(0.5, 0.42, top), hang: 0.35 * top, body: curlBody[t] * 0.7 + 0.06, fringe: true };
    },
    "taper-afro": (r, _t, rnd) => ({ length: mix(0.012, 0.3, Math.pow(smooth(-0.3, 0.42, r.p[1] + Math.max(0, -r.p[2]) * 0.25), 1.3)) * (0.9 + 0.15 * rnd()), comb: radial(r), lift: 3, hang: 0, body: 1, shadow: smooth(0, 0.7, fade("low", r)) }),
    swept: (r, t, rnd) => ({ length: 4, comb: [r.p[0] * 0.5, 0.1, -1.2], lift: 0.3, hang: curlHang[t] * 0.8, cut: mix(-0.85, -1.2, smooth(-0.2, 0.6, r.p[1])) + (rnd() - 0.5) * 0.16, body: curlBody[t] + 0.03 }),
  },
  women: {
    pixie: (r, t, rnd) => {
      const top = smooth(0.18, 0.6, r.p[1]), low = smooth(-0.75, 0.1, r.p[1]);
      return { length: mix(mix(0.07, 0.17, low), 0.62, top) * curlLength[t] * (0.75 + 0.35 * rnd()), comb: [top * 1 + r.p[0] * 0.3, -0.5 * (1 - top), mix(-0.25, 0.75, top)], lift: 0.5, hang: 0.45, body: curlBody[t] * 0.8 + 0.04, fringe: true };
    },
    tapered: (r, t, rnd) => {
      const f = fade("soft", r), top = smooth(0.05, 0.6, r.p[1]);
      return { length: mix(0.02, mix(0.1, 0.36, top), f) * (0.85 + 0.25 * rnd()), comb: t === "straight" ? [0.8, 0.1, 0.35] : [r.n[0], r.n[1], r.n[2] + 0.25], lift: t === "straight" ? 0.8 : 1.6, hang: 0.12, body: curlBody[t] + 0.12, fringe: true };
    },
    bob: falling(-0.98, 0.22),
    lob: falling(-1.5, 0),
    layers: falling(-2.15, 0.12, { layered: 0.75 }),
    curtain: (r, t, rnd) => {
      if (r.angle < 42 && r.p[2] > 0.3) {
        const s = side(r.p[0], 0), out = Math.abs(r.p[0]);
        return { length: 2, comb: [s * 1.15, -0.1, 0.55], lift: 0.5, hang: 0.5, cut: mix(-0.12, -0.8, smooth(0, 0.42, out)) + (rnd() - 0.5) * 0.12, body: 0.09 + curlBody[t] * 0.4, fringe: true };
      }
      return falling(-1.75, 0)(r, t, rnd);
    },
    fringe: (r, t, rnd) => {
      if (r.angle < 44 && r.p[2] > 0.3) return { length: 2, comb: [r.p[0] * 0.25, -0.2, 1], lift: 0.5, hang: 1, cut: 0.0 + (rnd() - 0.5) * 0.03, body: 0.07 + curlBody[t] * 0.3, fringe: true };
      return falling(-1.6, 0)(r, t, rnd);
    },
    undercut: (r, t, rnd) => {
      const clipped = r.p[0] < -0.3 + 0.25 * smooth(0.3, -0.3, r.p[1]) * smooth(110, 150, r.angle);
      if (clipped) return { length: 0.03, comb: [0, -0.5, 0], lift: 1, hang: 0 };
      return { length: 4, comb: [1.4, 0.1, 0.05 - 0.3 * smooth(60, 20, r.angle)], lift: 0.7, hang: curlHang[t], over: true, cut: -0.82 + 0.35 * smooth(0.2, 0.8, r.p[1]) * rnd(), body: curlBody[t] + 0.05 };
    },
    afro: (r, _t, rnd) => ({ length: mix(0.34, 0.54, smooth(-0.7, 0.35, r.p[1])) * (0.92 + 0.12 * rnd()), comb: radial(r), lift: 3, hang: 0, body: 1 }),
    buzz: (r, _t, rnd) => ({ length: 0.055 * mix(0.55, 1, smooth(0, 0.2, r.rise)) * (0.8 + 0.4 * rnd()), comb: [0, -0.3, 0.3], lift: 1.2, hang: 0 }),
  },
};

/** Short sides that blend into a longer top. */
function cropped(r: Root, t: Texture, rnd: () => number, blend: number, top: number, sides: number): Plan {
  const up = smooth(0.35, 0.75, r.p[1]);
  const long = mix(sides * 0.55, top, up) * (t === "coily" ? 0.85 : 1);
  const loose = t === "curly" || t === "coily";
  return {
    length: rnd() > 0.02 + blend * 1.7 ? 0 : mix(0.01, long, Math.pow(blend, 2.4)) * (0.8 + 0.35 * rnd()),
    comb: loose ? [r.n[0], r.n[1], r.n[2] + 0.1] : [0.4 * up, mix(-1, 0.15, up), mix(-0.3, -1, up)],
    lift: loose ? 1.5 : mix(0.22, 0.3, up),
    hang: loose ? 0 : 0.35,
    body: loose ? 0.4 : 0.09,
    shadow: Math.pow(smooth(0, 0.9, blend), 0.38),
  };
}

const curls: Record<Texture, { width: number; wave: number; clump: number; frizz: number }> = {
  straight: { width: 0, wave: 1, clump: 0.25, frizz: 0.012 },
  wavy: { width: 0.032, wave: 0.42, clump: 0.5, frizz: 0.02 },
  curly: { width: 0.036, wave: 0.2, clump: 0.72, frizz: 0.022 },
  coily: { width: 0.021, wave: 0.105, clump: 0.45, frizz: 0.045 },
};

export type Input = { person: Person; cut: string; texture: Texture; field: Int8Array; position: Float32Array; strands: number };

export function grow({ person, cut, texture, field, position, strands }: Input): Growth {
  const dist = makeDistance(field);
  const grad = (x: number, y: number, z: number, out: V3) => {
    const e = 0.03;
    const gx = dist(x + e, y, z) - dist(x - e, y, z), gy = dist(x, y + e, z) - dist(x, y - e, z), gz = dist(x, y, z + e) - dist(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1;
    out[0] = gx / l; out[1] = gy / l; out[2] = gz / l;
    return out;
  };
  /** Walks in from outside along a direction until it touches the head. */
  const touch = (from: V3, dir: V3): V3 => {
    let t = 0;
    for (let i = 0; i < 40; i++) { const d = dist(from[0] + dir[0] * t, from[1] + dir[1] * t, from[2] + dir[2] * t); if (d < 0.002) break; t += d * 0.8; }
    return [from[0] + dir[0] * t, from[1] + dir[1] * t, from[2] + dir[2] * t];
  };

  const rnd = random(11);
  const points = new Float32Array(strands * POINTS * 4);
  const put = (strand: number, k: number, x: number, y: number, z: number, shade: number) => {
    const o = (strand * POINTS + k) * 4;
    points[o] = x; points[o + 1] = y; points[o + 2] = z; points[o + 3] = shade;
  };

  const root = (rand: () => number): Root => {
    for (;;) {
      const v = rand() * 2 - 1, a = rand() * TAU, s = Math.sqrt(1 - v * v);
      const d: V3 = [s * Math.cos(a), v, s * Math.sin(a)];
      if (d[1] < -0.75) continue;
      const p = touch([d[0] * 2, -0.05 + d[1] * 2, -0.05 + d[2] * 2], [-d[0], -d[1], -d[2]]);
      const angle = around(p[0], p[2]);
      const rise = p[1] - hairline(angle, person) - (person === "women" ? (rand() - 0.5) * 0.07 : (rand() - 0.5) * 0.012);
      if (rise < 0) continue;
      return { p, n: grad(p[0], p[1], p[2], [0, 0, 0]), angle, rise };
    }
  };

  // ---- eyebrows, the same on every cut
  const brows = Math.round(strands * 0.035);
  for (let i = 0; i < brows; i++) {
    const s = i % 2 ? 1 : -1, u = rnd(), v = rnd() - 0.5;
    const thick = (person === "men" ? 0.085 : 0.058) * (1 - u * 0.65);
    const x = 0.115 + u * 0.325, y = 0.0 + 0.055 * Math.sin(Math.min(1, u * 1.25) * Math.PI * 0.62) - 0.03 * u + v * thick;
    const p = touch([s * x, y, 1.6], [0, 0, -1]);
    const n = grad(p[0], p[1], p[2], [0, 0, 0]);
    const L = 0.055 * (0.7 + 0.5 * rnd());
    for (let k = 0; k < POINTS; k++) {
      const t = k / (POINTS - 1);
      put(i, k, p[0] + s * L * t * mix(0.5, 1, u) + n[0] * 0.012 * t, p[1] + L * t * mix(0.75, -0.25, u) + n[1] * 0.012 * t, p[2] + n[2] * (0.012 * t + 0.002) - 0.25 * L * t * u, 0.55);
    }
  }

  if (cut === "box-braids" || cut === "cornrows") braid();
  else loose();

  function trace(r: Root, plan: Plan, layer: number, steps: number, out: Float32Array) {
    const p: V3 = [r.p[0], r.p[1], r.p[2]];
    const g: V3 = [0, 0, 0];
    const c = plan.comb, dn = c[0] * r.n[0] + c[1] * r.n[1] + c[2] * r.n[2];
    const d: V3 = [c[0] - r.n[0] * dn, c[1] - r.n[1] * dn, c[2] - r.n[2] * dn];
    const cl = Math.hypot(...d) || 1;
    for (let i = 0; i < 3; i++) d[i] = d[i] / cl + r.n[i] * plan.lift;
    let l = Math.hypot(...d) || 1;
    d[0] /= l; d[1] /= l; d[2] /= l;
    const ds = Math.min(plan.length, 3.6) / steps;
    const ahead = r.angle < 88 ? 1 : -1;
    const body = plan.body ?? 0.1;
    let n = 0;
    out[0] = p[0]; out[1] = p[1]; out[2] = p[2];
    for (n = 1; n <= steps; n++) {
      const s = n * ds;
      if (plan.over && p[0] < 0.2) d[0] += ds * 7;
      else d[1] -= plan.hang * ds * 5.5;
      const at = dist(p[0], p[1], p[2]);
      if (plan.hang > 0) {
        grad(p[0], p[1], p[2], g);
        // at the shoulders hair falls either in front or behind, never out along the arm
        const low = smooth(-0.95, -1.35, p[1]);
        if (low > 0) {
          g[0] = mix(g[0], 0, low); g[1] *= 1 - 0.7 * low; g[2] = mix(g[2], ahead, low);
          const gl = Math.hypot(g[0], g[1], g[2]) || 1;
          g[0] /= gl; g[1] /= gl; g[2] /= gl;
          const wide = Math.abs(p[0]) - 0.82;
          if (wide > 0) p[0] -= Math.sign(p[0]) * wide * 0.06;
        }
        const room = 0.018 + layer * body * smooth(0, 0.35, s);
        const into = d[0] * g[0] + d[1] * g[1] + d[2] * g[2];
        if (at < room) {
          if (into < 0) { d[0] -= g[0] * into; d[1] -= g[1] * into; d[2] -= g[2] * into; }
          const push = (room - at) * 0.5;
          p[0] += g[0] * push; p[1] += g[1] * push; p[2] += g[2] * push;
        } else if (p[1] > -0.1) { const pull = Math.min(1, (at - room) * 6) * ds * 3; d[0] -= g[0] * pull; d[1] -= g[1] * pull; d[2] -= g[2] * pull; }
        // keep the face clear unless the cut has a fringe
        if (!plan.fringe && p[2] > 0.1 && p[1] < 0.45) {
          const edge = (plan.open ?? 0.62) + 0.06 * layer - smooth(-0.9, -1.4, p[1]) * 0.2;
          const ax = Math.abs(p[0]);
          if (ax < edge) p[0] += Math.sign(p[0] || 1) * (edge - ax) * 0.22;
          p[2] -= Math.max(0, p[2] - 0.42) * 0.12;
        }
      }
      l = Math.hypot(...d) || 1;
      d[0] /= l; d[1] /= l; d[2] /= l;
      p[0] += d[0] * ds; p[1] += d[1] * ds; p[2] += d[2] * ds;
      out[n * 3] = p[0]; out[n * 3 + 1] = p[1]; out[n * 3 + 2] = p[2];
      if (plan.cut !== undefined && p[1] < plan.cut) break;
    }
    return { count: Math.min(n, steps) + 1, length: Math.min(n, steps) * ds };
  }

  function loose() {
    const shape = shapes[person][cut];
    const style = curls[texture];
    const STEPS = 56;
    const a = new Float32Array((STEPS + 1) * 3), b = new Float32Array((STEPS + 1) * 3);
    // locks: strands gather around these as they get longer
    const total = 620;
    const locks = Array.from({ length: total }, () => {
      const r = root(rnd), layer = clamp(0.25 * rnd() + 0.75 * smooth(-0.6, 0.85, r.p[1]), 0, 1);
      const plan = shape(r, texture, rnd);
      const t = trace(r, plan, layer, STEPS, a);
      return { r, layer, phase: rnd() * TAU, turn: rnd() < 0.5 ? 1 : -1, way: Math.sign(plan.comb[0]), path: a.slice(0, t.count * 3), count: t.count, length: t.length };
    });
    for (let i = brows; i < strands; i++) {
      const r = root(rnd);
      let lock = locks[0], best = 9;
      for (const l of locks) {
        const q = (l.r.p[0] - r.p[0]) ** 2 + (l.r.p[1] - r.p[1]) ** 2 + (l.r.p[2] - r.p[2]) ** 2;
        if (q < best) { best = q; lock = l; }
      }
      const own = rnd();
      const layer = clamp(0.25 * own + 0.75 * smooth(-0.6, 0.85, r.p[1]), 0, 1);
      const plan = shape(r, texture, rnd);
      // clipped to skin: tuck the strand out of sight
      if (!plan.length) { for (let k = 0; k < POINTS; k++) put(i, k, r.p[0] * 0.9, r.p[1] * 0.9, r.p[2] * 0.9, 0); continue; }
      const { count, length } = trace(r, plan, layer, STEPS, b);
      const near = Math.abs(lock.length - length) < 0.35 * Math.max(length, 0.2) && lock.way === Math.sign(plan.comb[0]);
      const gather = near ? style.clump * smooth(0.05, 0.4, length) : 0;
      const wide = style.width * smooth(0.02, 0.3, length) * (0.75 + 0.5 * rnd());
      const p1 = rnd() * TAU, p2 = rnd() * TAU, f1 = 3 + rnd() * 5;
      const phase = near ? lock.phase + (rnd() - 0.5) * (texture === "coily" ? 4 : 1.1) : rnd() * TAU;
      const turns = (length / style.wave) * TAU * (near ? lock.turn : 1);
      const turnsHeld = clamp(turns, -POINTS * 1.05, POINTS * 1.05);
      const spread = (0.35 + own) * 0.03;
      for (let k = 0; k < POINTS; k++) {
        const t = k / (POINTS - 1);
        const f = t * (count - 1), j = Math.min(count - 2, f | 0), w = f - j;
        let x = mix(b[j * 3], b[j * 3 + 3], w), y = mix(b[j * 3 + 1], b[j * 3 + 4], w), z = mix(b[j * 3 + 2], b[j * 3 + 5], w);
        const tx = b[j * 3 + 3] - b[j * 3], ty = b[j * 3 + 4] - b[j * 3 + 1], tz = b[j * 3 + 5] - b[j * 3 + 2];
        const lf = t * (lock.count - 1), lj = Math.max(0, Math.min(lock.count - 2, lf | 0)), lw = lf - lj, lp = lock.path;
        const pull = gather * smooth(0.05, 0.75, t);
        x = mix(x, mix(lp[lj * 3], lp[lj * 3 + 3], lw) + Math.cos(p1) * spread, pull);
        y = mix(y, mix(lp[lj * 3 + 1], lp[lj * 3 + 4], lw), pull);
        z = mix(z, mix(lp[lj * 3 + 2], lp[lj * 3 + 5], lw) + Math.sin(p1) * spread, pull);
        // two directions across the strand
        const tl = Math.hypot(tx, ty, tz) || 1;
        let ux = -tz / tl, uy = 0.0001, uz = tx / tl;
        const ul = Math.hypot(ux, uy, uz) || 1;
        ux /= ul; uy /= ul; uz /= ul;
        const vx = (ty * uz - tz * uy) / tl, vy = (tz * ux - tx * uz) / tl, vz = (tx * uy - ty * ux) / tl;
        const grown = smooth(0, 0.25, t);
        const ph = phase + turnsHeld * t;
        const loopy = texture === "wavy" ? 0.35 : 1;
        const cu = (Math.cos(ph) - Math.cos(phase) * (1 - grown)) * wide * grown + Math.sin(p1 + t * f1) * style.frizz * t;
        const cv = Math.sin(ph) * wide * loopy * grown + Math.cos(p2 + t * f1 * 0.8) * style.frizz * t;
        x += ux * cu + vx * cv; y += uy * cu + vy * cv; z += uz * cu + vz * cv;
        const inside = dist(x, y, z);
        if (inside < 0.006) { const g = grad(x, y, z, [0, 0, 0]); x += g[0] * (0.006 - inside); y += g[1] * (0.006 - inside); z += g[2] * (0.006 - inside); }
        const depth = mix(0.32, 1, smooth(0.0, 0.8, own * 0.55 + layer * 0.3 + Math.sin(ph) * 0.15 * smooth(0, 0.03, wide)));
        const buried = mix(1, mix(0.3, 1, smooth(0, 0.7, t)), smooth(0.08, 0.35, length));
        put(i, k, x, y, z, depth * buried);
      }
    }
  }

  function braid() {
    const STEPS = 90;
    const paths: { path: Float32Array; count: number; length: number; radius: number; flat: number }[] = [];
    if (cut === "cornrows") {
      const rows = person === "men" ? 11 : 13;
      const front: V3 = [0, 0.52, 1.0], nape: V3 = [0, person === "men" ? -0.5 : -0.42, -0.72];
      const al = Math.hypot(nape[1] - front[1], nape[2] - front[2]);
      const axis: V3 = [0, (nape[1] - front[1]) / al, (nape[2] - front[2]) / al];
      const up: V3 = [0, -axis[2], axis[1]];
      for (let i = 0; i < rows; i++) {
        const a = mix(-1.85, 1.85, i / (rows - 1)), ca = Math.cos(a), sa = Math.sin(a);
        const pts: number[] = [];
        for (let k = 0; k <= 60; k++) {
          const t = mix(-0.12, 1.02, k / 60);
          const o: V3 = [0, front[1] + axis[1] * al * t, front[2] + axis[2] * al * t];
          const dir: V3 = [sa, up[1] * ca, up[2] * ca];
          const p = touch([o[0] + dir[0] * 2, o[1] + dir[1] * 2, o[2] + dir[2] * 2], [-dir[0], -dir[1], -dir[2]]);
          if (dist(p[0], p[1], p[2]) > 0.03 || p[1] < hairline(around(p[0], p[2]), person) + 0.02) { if (t < 0.55) pts.length = 0; else if (pts.length) break; continue; }
          const g = grad(p[0], p[1], p[2], [0, 0, 0]);
          pts.push(p[0] + g[0] * 0.03, p[1] + g[1] * 0.03, p[2] + g[2] * 0.03);
        }
        // skip rows too short to reach behind the ear
        if (pts.length < 24 || pts[pts.length - 1] > -0.25) continue;
        // carry the row forward until it meets the hairline
        for (let k = 0; k < 24; k++) {
          const s: V3 = [pts[0] * 2 - pts[6], pts[1] * 2 - pts[7], pts[2] * 2 - pts[8]];
          const l = Math.hypot(s[0] - pts[0], s[1] - pts[1], s[2] - pts[2]) || 1;
          const q: V3 = [pts[0] + ((s[0] - pts[0]) / l) * 0.035, pts[1] + ((s[1] - pts[1]) / l) * 0.035, pts[2] + ((s[2] - pts[2]) / l) * 0.035];
          const g = grad(q[0], q[1], q[2], [0, 0, 0]), off = 0.03 - dist(q[0], q[1], q[2]);
          for (let c = 0; c < 3; c++) q[c] += g[c] * off;
          if (q[1] < hairline(around(q[0], q[2]), person) + 0.01) break;
          pts.unshift(...q);
        }
        // loose ends past the neck
        const e = pts.length, p: V3 = [pts[e - 3], pts[e - 2], pts[e - 1]];
        const buf = new Float32Array((STEPS + 1) * 3);
        const tt = trace({ p, n: grad(...p, [0, 0, 0]), angle: 180, rise: 1 }, { length: 2.4, comb: [Math.sign(p[0]) * 0.05, -1, -0.2], lift: 0.12, hang: 1, cut: (person === "men" ? -1.0 : -1.75) - 0.12 * ca, body: 0.05 }, 0.5, STEPS, buf);
        paths.push(finish(Float32Array.from([...pts, ...buf.slice(3, tt.count * 3)]), 0.062, 0.75));
      }
    } else {
      // evenly spread square sections
      const pool = Array.from({ length: 1500 }, () => root(rnd));
      const chosen: Root[] = [pool[0]];
      const gap = pool.map(() => 9);
      while (chosen.length < 118) {
        const c = chosen[chosen.length - 1];
        let far = 0;
        for (let i = 0; i < pool.length; i++) {
          const q = pool[i].p;
          gap[i] = Math.min(gap[i], Math.hypot(q[0] - c.p[0], q[1] - c.p[1], q[2] - c.p[2]));
          if (gap[i] > gap[far]) far = i;
        }
        chosen.push(pool[far]);
      }
      for (const r of chosen) {
        const buf = new Float32Array((STEPS + 1) * 3);
        const s = side(r.p[0], 0.0), front = smooth(70, 20, r.angle);
        const layer = clamp(0.15 * rnd() + 0.85 * smooth(-0.6, 0.85, r.p[1]), 0, 1);
        const t = trace(r, { length: 4, comb: [s * 1.1, -0.35, mix(-0.15, -0.5, front)], lift: 0.6, hang: 1, cut: -1.95 + rnd() * 0.12, body: 0.17 }, layer, STEPS, buf);
        paths.push(finish(buf.slice(0, t.count * 3), 0.031, 1));
      }
    }
    const sum = paths.reduce((v, p) => v + p.length, 0);
    const span = 0.2;
    let done = brows;
    paths.forEach((p, pi) => {
      const share = pi === paths.length - 1 ? strands - done : Math.round(((strands - brows) * p.length) / sum);
      for (let i = 0; i < share && done < strands; i++, done++) {
        const start = (i / share) * p.length - span * 0.5;
        const ply = i % 3, rr = Math.sqrt(rnd()) * 0.62, ra = rnd() * TAU;
        for (let k = 0; k < POINTS; k++) {
          const s = clamp(start + (k / (POINTS - 1)) * span, 0, p.length);
          const f = (s / p.length) * (p.count - 1), j = Math.min(p.count - 2, f | 0), w = f - j, q = p.path;
          const x = mix(q[j * 3], q[j * 3 + 3], w), y = mix(q[j * 3 + 1], q[j * 3 + 4], w), z = mix(q[j * 3 + 2], q[j * 3 + 5], w);
          const tx = q[j * 3 + 3] - q[j * 3], ty = q[j * 3 + 4] - q[j * 3 + 1], tz = q[j * 3 + 5] - q[j * 3 + 2], tl = Math.hypot(tx, ty, tz) || 1;
          // the braid faces away from the head
          const g = y > -1 ? grad(x, y, z, [0, 0, 0]) : ([x, 0, z] as V3);
          const gl = Math.hypot(...g) || 1;
          let sx = (ty * g[2] - tz * g[1]) / tl / gl, sy = (tz * g[0] - tx * g[2]) / tl / gl, sz = (tx * g[1] - ty * g[0]) / tl / gl;
          const sl = Math.hypot(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;
          const R = p.radius * (1 - 0.35 * smooth(p.length * 0.75, p.length, s)) * mix(0.8, 1, smooth(0, 0.12, s));
          const ph = (s / (p.radius * 7.6)) * TAU + (ply * TAU) / 3;
          const across = (Math.sin(ph) * 0.62 + rr * Math.cos(ra) * 0.62) * R;
          const outward = (Math.sin(ph * 2) * 0.4 + rr * Math.sin(ra) * 0.62) * R * p.flat;
          const shade = clamp(0.5 + (outward / R) * 0.62, 0.12, 1);
          put(done, k, x + sx * across + (g[0] / gl) * outward, y + sy * across + (g[1] / gl) * outward, z + sz * across + (g[2] / gl) * outward, shade);
        }
      }
    });
  }

  function finish(path: Float32Array, radius: number, flat: number) {
    // even spacing, so the braid pattern keeps its size
    const n = path.length / 3, len = [0];
    for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(path[i * 3] - path[i * 3 - 3], path[i * 3 + 1] - path[i * 3 - 2], path[i * 3 + 2] - path[i * 3 - 1]));
    const length = len[n - 1], count = Math.max(8, Math.round(length / 0.035)), out = new Float32Array(count * 3);
    for (let i = 0, j = 0; i < count; i++) {
      const s = (i / (count - 1)) * length;
      while (j < n - 2 && len[j + 1] < s) j++;
      const w = clamp((s - len[j]) / (len[j + 1] - len[j] || 1), 0, 1);
      for (let c = 0; c < 3; c++) out[i * 3 + c] = mix(path[j * 3 + c], path[j * 3 + 3 + c], w);
    }
    return { path: out, count, length, radius, flat };
  }

  // ---- shadow of the hair on the scalp
  const cover = new Float32Array(position.length / 3);
  const braided = cut === "box-braids" || cut === "cornrows";
  for (let i = 0; i < cover.length; i++) {
    const p: V3 = [position[i * 3], position[i * 3 + 1], position[i * 3 + 2]];
    const angle = around(p[0], p[2]), rise = p[1] - hairline(angle, person);
    if (rise < -0.04 || p[1] < -0.85 || (Math.abs(p[0]) > 0.72 && p[1] < 0)) continue;
    const edge = smooth(-0.03, person === "men" ? 0.02 : 0.08, rise);
    if (braided) { cover[i] = 0.42 * edge; continue; }
    const plan = shapes[person][cut]({ p, n: grad(...p, [0, 0, 0]), angle, rise }, texture, () => 0.5);
    cover[i] = edge * (plan.shadow ?? smooth(0.006, 0.075, plan.length)) * 0.94;
  }
  return { points, cover };
}
