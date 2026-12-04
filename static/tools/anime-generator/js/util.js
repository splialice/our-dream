/* Anime Character Generator — core utilities (seeded RNG, colors, path + SVG helpers).
 * MIT License. No external dependencies. */
(function () {
  'use strict';
  const A = (window.ACG = window.ACG || {});
  const CX = 256;
  A.CX = CX;

  // ---------------------------------------------------------------- seeded RNG
  function hashStr(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h1 ^ h2) >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  class RNG {
    constructor(seed) { this.next = mulberry32(hashStr(String(seed))); }
    range(a, b) { return a + (b - a) * this.next(); }
    int(a, b) { return Math.floor(this.range(a, b + 1)); }
    pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
    chance(p) { return this.next() < p; }
    weighted(pairs) {
      const total = pairs.reduce((s, p) => s + p[1], 0);
      let r = this.next() * total;
      for (const [v, w] of pairs) { if ((r -= w) < 0) return v; }
      return pairs[pairs.length - 1][0];
    }
  }
  A.RNG = RNG;
  A.hashStr = hashStr;

  // Seed format: HAIR-FACE-OUTFIT-COLORS, each segment 4 chars (32-char alphabet, no 0/O/1/I).
  const SEED_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const CATS = ['hair', 'face', 'outfit', 'colors'];
  A.SEED_CATS = CATS;
  function segFromNumber(n) {
    let s = '';
    for (let i = 0; i < 4; i++) { s += SEED_CHARS[n & 31]; n >>>= 5; }
    return s;
  }
  A.randomSegment = function () {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return segFromNumber(a[0]);
  };
  A.parseSeed = function (input) {
    const raw = String(input == null ? '' : input).trim();
    const up = raw.toUpperCase().replace(/\s+/g, '');
    const m = /^([A-Z0-9]{4})-([A-Z0-9]{4})-([A-Z0-9]{4})-([A-Z0-9]{4})$/.exec(up);
    let segs;
    if (m && m.slice(1, 5).every((s) => [...s].every((c) => SEED_CHARS.includes(c)))) segs = m.slice(1, 5);
    else segs = CATS.map((c) => segFromNumber(hashStr(raw + '|' + c))); // any free text works as a seed
    return { hair: segs[0], face: segs[1], outfit: segs[2], colors: segs[3], seed: segs.join('-') };
  };

  // ---------------------------------------------------------------- colors
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  A.clamp = clamp;
  A.hsl = (h, s, l) => ({ h: ((h % 360) + 360) % 360, s: clamp(s, 0, 100), l: clamp(l, 0, 100) });
  A.adj = (c, dh, ds, dl) => A.hsl(c.h + (dh || 0), c.s + (ds || 0), c.l + (dl || 0));
  A.hex = function (c) {
    const h = c.h, s = c.s / 100, l = c.l / 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const fn = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return '#' + [0, 8, 4].map((n) => Math.round(fn(n) * 255).toString(16).padStart(2, '0')).join('');
  };

  // ---------------------------------------------------------------- paths
  const f = (n) => Math.round(n * 10) / 10;
  const pt = (p) => f(p[0]) + ' ' + f(p[1]);
  A.f = f;
  A.pt = pt;
  A.mx = (p) => [2 * CX - p[0], p[1]];

  /** Catmull-Rom spline through points, returned as cubic "C" commands (starting at pts[0]). */
  function smoothThrough(pts) {
    let d = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${pt(p2)}`;
    }
    return d;
  }
  A.smoothThrough = smoothThrough;

  function bez(c, t) {
    const u = 1 - t;
    return [
      u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0],
      u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1],
    ];
  }
  function bezD(c, t) {
    const u = 1 - t;
    return [
      3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]),
      3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]),
    ];
  }
  A.bez = bez;
  A.bezD = bezD;
  /** Sub-curve of a cubic between t0 and t1 (de Casteljau). */
  A.bezSub = function (c, t0, t1) {
    const split = (c, t) => {
      const l = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const p01 = l(c[0], c[1]), p12 = l(c[1], c[2]), p23 = l(c[2], c[3]);
      const p012 = l(p01, p12), p123 = l(p12, p23), m = l(p012, p123);
      return [[c[0], p01, p012, m], [m, p123, p23, c[3]]];
    };
    const right = split(c, t0)[1];
    return split(right, (t1 - t0) / (1 - t0))[0];
  };

  /**
   * Tapered hair strand along a cubic centerline.
   * w: max width; o.root: width factor at the root (0..1); o.tp: tip sharpness exponent (higher = blunter).
   */
  A.strandD = function (c, w, o) {
    o = o || {};
    const N = o.n || 14, root = o.root == null ? 1 : o.root, tp = o.tp || 1.8;
    const L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = bez(c, t), d = bezD(c, Math.min(t, 0.995));
      const len = Math.hypot(d[0], d[1]) || 1;
      const nx = -d[1] / len, ny = d[0] / len;
      const rs = Math.min(1, t / 0.3);
      const rf = root + (1 - root) * (rs * rs * (3 - 2 * rs));
      const prof = rf * Math.pow(Math.max(0, 1 - Math.pow(t, tp)), 0.85);
      const hw = (w / 2) * prof;
      L.push([p[0] + nx * hw, p[1] + ny * hw]);
      R.push([p[0] - nx * hw, p[1] - ny * hw]);
    }
    const tip = bez(c, 1);
    L[N] = tip;
    const right = R.slice(0, N).reverse();
    right.unshift(tip);
    return `M${pt(L[0])}` + smoothThrough(L) + smoothThrough(right) + 'Z';
  };
  A.curveD = (c) => `M${pt(c[0])} C${pt(c[1])} ${pt(c[2])} ${pt(c[3])}`;

  // cubic chains: segs = [[c1, c2, p], ...]
  A.segsD = (segs) => segs.map((s) => ` C${pt(s[0])} ${pt(s[1])} ${pt(s[2])}`).join('');
  A.revSegs = function (start, segs) {
    const out = [];
    for (let i = segs.length - 1; i >= 0; i--) {
      const prev = i > 0 ? segs[i - 1][2] : start;
      out.push([segs[i][1], segs[i][0], prev]);
    }
    return { start: segs[segs.length - 1][2], segs: out };
  };
  A.mirSegs = (segs) => segs.map((s) => s.map(A.mx));
  /** Symmetric closed shape: right half chain from a point on the axis to another point on the axis. */
  A.symD = function (start, segs) {
    const r = A.revSegs(start, segs);
    return `M${pt(start)}` + A.segsD(segs) + A.segsD(A.mirSegs(r.segs)) + 'Z';
  };

  // ---------------------------------------------------------------- SVG
  function attrs(o) {
    let s = '';
    for (const k in o) {
      const v = o[k];
      if (v === undefined || v === null || v === false) continue;
      s += ` ${k}="${typeof v === 'number' ? f(v) : v}"`;
    }
    return s;
  }
  A.E = (tag, o, inner) => (inner == null ? `<${tag}${attrs(o || {})}/>` : `<${tag}${attrs(o || {})}>${inner}</${tag}>`);
  A.makeCtx = function (prefix) {
    let n = 0;
    const defs = [];
    return { defs, id: (name) => `${prefix}${name}${n++}`, def: (s) => defs.push(s) };
  };
  function grad(ctx, tag, stops, geo) {
    const id = ctx.id('g');
    const st = stops.map((s) => `<stop offset="${s[0]}" stop-color="${s[1]}"${s[2] != null ? ` stop-opacity="${s[2]}"` : ''}/>`).join('');
    ctx.def(A.E(tag, Object.assign({ id, gradientUnits: 'userSpaceOnUse' }, geo), st));
    return `url(#${id})`;
  }
  A.lin = (ctx, stops, x1, y1, x2, y2) => grad(ctx, 'linearGradient', stops, { x1, y1, x2, y2 });
  A.rad = (ctx, stops, cx, cy, r, extra) => grad(ctx, 'radialGradient', stops, Object.assign({ cx, cy, r }, extra || {}));
  A.clip = function (ctx, inner) {
    const id = ctx.id('c');
    ctx.def(`<clipPath id="${id}">${inner}</clipPath>`);
    return `url(#${id})`;
  };
  /** Shared line-art attributes. */
  A.S = (fill, stroke, w) => ({ fill, stroke, 'stroke-width': w == null ? 2 : w, 'stroke-linejoin': 'round' });
})();
