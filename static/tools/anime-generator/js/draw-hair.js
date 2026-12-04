/* Hair: back mass, tails/buns, side locks, cap, bangs, highlights. MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { CX, E, f, pt } = A;

  A.HAIRSTYLES = {
    long: { name: 'Long Straight', back: 'long', locks: ['long', 'long', 'chin'], bangs: ['wispy', 'wispy', 'side', 'curtain', 'blunt'] },
    hime: { name: 'Hime Cut', back: 'long', locks: ['hime'], bangs: ['blunt'] },
    wavy: { name: 'Wavy Long', back: 'wavy', locks: ['wavy'], bangs: ['wispy', 'side', 'curtain'] },
    bob: { name: 'Bob Cut', back: 'bob', locks: ['chin'], bangs: ['wispy', 'blunt', 'side'] },
    short: { name: 'Pixie Short', back: 'short', locks: ['short'], bangs: ['wispy', 'side'] },
    twin: { name: 'Twin Tails', back: 'twin', locks: ['chin', 'short'], bangs: ['wispy', 'blunt', 'side'] },
    pony: { name: 'High Ponytail', back: 'pony', locks: ['short', 'chin'], bangs: ['wispy', 'side', 'curtain'] },
    buns: { name: 'Twin Buns', back: 'buns', locks: ['short', 'chin'], bangs: ['wispy', 'blunt'] },
  };
  A.BANGS = { wispy: 'Wispy', blunt: 'Blunt', side: 'Side-swept', curtain: 'Curtain' };

  const CAP = `M${CX - 106} 232 C${CX - 118} 158 ${CX - 88} 76 ${CX} 76 C${CX + 88} 76 ${CX + 118} 158 ${CX + 106} 232 C${CX + 96} 178 ${CX + 56} 122 ${CX} 118 C${CX - 56} 122 ${CX - 96} 178 ${CX - 106} 232 Z`;
  const CAP_OUTER = `M${CX - 106} 226 C${CX - 118} 156 ${CX - 88} 76 ${CX} 76 C${CX + 88} 76 ${CX + 118} 156 ${CX + 106} 226`;

  // max tip y for a bang at x: never cross the eyes
  const lim = (x) => { const a = Math.abs(x - CX); return a < 14 ? 226 : a <= 91 ? 215 : 330; };

  function bangC(mode, crown, tx, ty, part, hook) {
    const dx = tx - CX, sg = Math.sign(dx) || 1, ad = Math.abs(dx);
    if (mode === 'curtain') {
      return [[crown[0] + dx * 0.06, crown[1] + 3], [CX + dx * 0.5, 94 + ad * 0.06], [CX + dx * 1.04 - sg * hook, 116 + (ty - 116) * 0.42], [tx, ty]];
    }
    if (mode === 'side') {
      const s = Math.sign(part) || 1;
      return [[crown[0] + dx * 0.06, crown[1] + 2], [CX + dx * 0.55 + part * 0.5, 92 + ad * 0.06], [tx + s * 22 + dx * 0.14, 128 + (ty - 128) * 0.4], [tx, ty]];
    }
    return [[crown[0] + dx * 0.12, crown[1] + ad * 0.03], [CX + dx * 0.62 + part * 0.3, 92 + ad * 0.1], [CX + dx * 1.12 + hook, 130 + (ty - 130) * 0.35], [tx, ty]];
  }

  A.hairGeometry = function (H) {
    const j = new A.RNG('strands:' + H.jitter);
    const g = { cap: CAP, back: [], tails: [], buns: [], locks: [], bangsBack: [], bangsFront: [], accents: [], ahoge: null, tie: null };
    const part = H.part;
    const crown = [CX + part, 86];
    const J = (v) => j.range(-v, v);

    // ---------------- bangs
    let tips = [];
    let opt = { root: 0.35, tp: 1.8 };
    if (H.bangs === 'wispy') {
      tips = [[-101, 262, 30], [-82, 215, 32], [-60, 208, 36], [-36, 212, 36], [-13, 205, 32], [11, 212, 34], [35, 206, 36], [59, 212, 34], [82, 214, 32], [101, 262, 30]];
    } else if (H.bangs === 'blunt') {
      for (let i = 0; i <= 12; i++) { const dx = -96 + i * 16; tips.push([dx, 209 + Math.abs(dx) * 0.02, 27]); }
      tips.unshift([-104, 236, 26]); tips.push([104, 236, 26]);
      opt = { root: 0.4, tp: 5 };
    } else if (H.bangs === 'side') {
      const s = Math.sign(part) || 1;
      const base = [[96, 252, 28], [74, 192, 30], [52, 178, 34], [30, 184, 38], [6, 194, 40], [-20, 204, 40], [-46, 211, 38], [-70, 214, 34], [-100, 256, 30]];
      tips = base.map(([dx, ty, w]) => [dx * s, ty, w]);
    } else if (H.bangs === 'curtain') {
      const half = [[-100, 256, 28], [-92, 232, 30], [-70, 196, 34], [-46, 172, 32], [-22, 154, 25], [-7, 138, 16]];
      tips = half.concat(half.slice().reverse().map(([dx, ty, w]) => [-dx, ty, w]));
    }
    const mode = H.bangs;
    const strands = tips.map(([dx, ty, w]) => {
      const tx = CX + dx + J(2);
      const y = Math.min(ty + J(3), lim(tx));
      return { tx, ty: y, w: w + J(3) };
    });
    // back layer (shaded) fills gaps between front strands
    for (let i = 0; i < strands.length - 1; i++) {
      const a = strands[i], b = strands[i + 1];
      const tx = (a.tx + b.tx) / 2, ty = Math.min(Math.max(a.ty, b.ty) - 4, lim(tx));
      const c = bangC(mode, crown, tx, ty, part, mode === 'curtain' ? 8 : 4);
      g.bangsBack.push({ c, d: A.strandD(c, (a.w + b.w) * 0.45, opt) });
    }
    strands.forEach((s, i) => {
      const hook = mode === 'curtain' ? 8 + J(3) : J(6);
      const c = bangC(mode, crown, s.tx, s.ty, part, hook);
      g.bangsFront.push({ c, d: A.strandD(c, s.w, opt) });
    });
    // thin accent strands on top
    for (let k = 0; k < 2; k++) {
      const i = 2 + Math.floor(j.next() * (strands.length - 4));
      const s = strands[i];
      const tx = s.tx + J(5), ty = Math.min(s.ty + 3, lim(tx));
      const c = bangC(mode, crown, tx, ty, part, J(8));
      g.accents.push({ c, d: A.strandD(c, 13, { root: 0.3, tp: 1.6 }) });
    }

    // ---------------- side locks
    for (const s of [-1, 1]) {
      const X = (u) => CX + s * u;
      const L = [];
      switch (H.locks) {
        case 'long':
          L.push([[[X(91), 144], [X(122), 230], [X(118), 330], [X(130), 420]], 26, { root: 0.35 }]);
          L.push([[[X(86), 134], [X(116), 205], [X(98), 320], [X(110), 470]], 38, { root: 0.45 }]);
          L.push([[[X(88), 152], [X(106), 220], [X(96), 290], [X(104), 360]], 17, { root: 0.4 }]);
          break;
        case 'chin':
          L.push([[[X(91), 144], [X(120), 210], [X(116), 280], [X(114), 310]], 25, { root: 0.35 }]);
          L.push([[[X(86), 134], [X(114), 200], [X(102), 270], [X(95), 326]], 36, { root: 0.45 }]);
          break;
        case 'short':
          L.push([[[X(88), 150], [X(95), 192], [X(93), 230], [X(87), 262]], 15, { root: 0.4 }]);
          break;
        case 'hime':
          L.push([[[X(91), 138], [X(111), 200], [X(112), 270], [X(112), 320]], 26, { root: 0.4, tp: 6 }]);
          L.push([[[X(86), 134], [X(103), 200], [X(100), 270], [X(99), 320]], 35, { root: 0.45, tp: 6 }]);
          break;
        case 'wavy':
          L.push([[[X(91), 144], [X(134), 250], [X(98), 330], [X(130), 410]], 25, { root: 0.35 }]);
          L.push([[[X(86), 134], [X(122), 220], [X(86), 330], [X(118), 455]], 36, { root: 0.45 }]);
          break;
      }
      for (const [c, w, o] of L) g.locks.push({ c, d: A.strandD(c, w + J(2), Object.assign({ root: 0.7, tp: 1.8 }, o || {})) });
    }

    // ---------------- back hair: one clean silhouette + flow lines
    const add = (arr, c, w, o) => arr.push({ c, d: A.strandD(c, w, o) });
    const mass = (right, tips) => {
      const left = right.map(A.mx).reverse();
      const ltips = tips.map(A.mx).reverse();
      return `M${pt(right[0])}` + A.smoothThrough(right) + tips.map((p) => ` L${pt(p)}`).join('') +
        ltips.map((p) => ` L${pt(p)}`).join('') + ` L${pt(left[0])}` + A.smoothThrough(left) + 'Z';
    };
    const flow = (arr) => { for (const s of [-1, 1]) for (const c of arr) g.backLines.push(c.map(([x, y]) => [CX + s * x, y])); };
    g.backLines = [];
    switch (H.back) {
      case 'long':
        g.backMass = mass([[CX, 92], [CX + 76, 106], [CX + 116, 172], [CX + 138, 252], [CX + 160, 332], [CX + 184, 412], [CX + 204, 482], [CX + 212, 530]],
          [[CX + 188, 508], [CX + 176, 534], [CX, 534]]);
        flow([[[104, 165], [128, 230], [150, 335], [180, 470]], [[96, 215], [118, 285], [140, 385], [160, 500]]]);
        break;
      case 'wavy':
        g.backMass = mass([[CX, 92], [CX + 76, 106], [CX + 118, 172], [CX + 146, 242], [CX + 138, 302], [CX + 172, 372], [CX + 166, 432], [CX + 204, 492], [CX + 212, 530]],
          [[CX + 184, 506], [CX + 174, 534], [CX, 534]]);
        flow([[[108, 165], [146, 245], [128, 335], [174, 450]], [[98, 220], [128, 290], [118, 380], [158, 500]]]);
        break;
      case 'bob':
        g.backMass = mass([[CX, 92], [CX + 76, 106], [CX + 118, 174], [CX + 134, 252], [CX + 130, 312], [CX + 112, 346]],
          [[CX + 98, 336], [CX + 84, 346], [CX + 68, 334], [CX, 330]]);
        flow([[[104, 165], [126, 215], [132, 280], [114, 336]]]);
        break;
      default: // short, twin, pony, buns
        g.backMass = mass([[CX, 92], [CX + 74, 106], [CX + 112, 172], [CX + 118, 240], [CX + 106, 294]],
          [[CX + 94, 288], [CX + 82, 300], [CX + 66, 290], [CX, 290]]);
        flow([[[98, 165], [114, 205], [116, 250], [104, 288]]]);
    }
    if (H.back === 'twin') {
      for (const s of [-1, 1]) {
        const T0 = [CX + s * 106, 140];
        add(g.tails, [T0, [CX + s * 150, 175], [CX + s * 170, 340], [CX + s * 138, 462]], 54, { root: 0.5 });
        add(g.tails, [T0, [CX + s * 196, 128], [CX + s * 232, 290], [CX + s * 212, 428]], 50, { root: 0.5 });
        add(g.tails, [T0, [CX + s * 180, 150], [CX + s * 208, 330], [CX + s * 164, 505]], 86, { root: 0.45, tp: 1.5 });
      }
    }
    if (H.back === 'pony') {
      const s = H.ponySide, R = [CX + s * 66, 96];
      add(g.tails, [R, [CX + s * 150, 110], [CX + s * 172, 300], [CX + s * 142, 422]], 52, { root: 0.5 });
      add(g.tails, [R, [CX + s * 190, 80], [CX + s * 236, 240], [CX + s * 216, 382]], 46, { root: 0.5 });
      const main = [R, [CX + s * 176, 88], [CX + s * 206, 280], [CX + s * 166, 472]];
      add(g.tails, main, 88, { root: 0.5, tp: 1.5 });
      g.tie = A.bez(main, 0.13);
    }
    if (H.back === 'buns') {
      for (const s of [-1, 1]) g.buns.push([CX + s * 80, 84, 36]);
    }

    if (H.ahoge) {
      const x = CX + part;
      g.ahoge = A.strandD([[x - 2, 84], [x + 4, 48], [x + 34, 36], [x + 30, 62]], 10, { root: 1, tp: 1.4 });
    }
    return g;
  };

  const lineAttrs = (pal, w) => ({ stroke: pal.hair.line, 'stroke-width': w || 1.7, 'stroke-linejoin': 'round' });
  function texture(pal, c, op) {
    const sub = A.bezSub(c, 0.12, 0.8);
    return E('path', { d: A.curveD(sub), fill: 'none', stroke: pal.hair.line, 'stroke-width': 1.2, opacity: op || 0.3, 'stroke-linecap': 'round' });
  }
  function shine(pal, c, w, t0, t1) {
    return E('path', { d: A.strandD(A.bezSub(c, t0, t1), w, { root: 0.2, tp: 1.6, n: 8 }), fill: pal.hair.light, opacity: 0.75 });
  }

  A.drawHairBack = function (ctx, g, T, pal) {
    let s = E('path', Object.assign({ d: g.backMass, fill: pal.hair.backFill }, lineAttrs(pal, 2)));
    for (const c of g.backLines) s += texture(pal, c, 0.3);
    for (const t of g.tails) {
      s += E('path', Object.assign({ d: t.d, fill: pal.hair.fill }, lineAttrs(pal)));
    }
    for (const t of g.tails) { s += texture(pal, t.c, 0.35); s += shine(pal, t.c, 5, 0.18, 0.42); }
    if (g.tie && T.outfit.hairAcc !== 'ribbon') s += A.drawScrunchie(pal, g.tie[0], g.tie[1], T.hair.ponySide * 70);
    for (const [x, y, r] of g.buns) {
      s += E('circle', Object.assign({ cx: x, cy: y, r, fill: pal.hair.fill }, lineAttrs(pal)));
      s += E('path', { d: `M${f(x - r * 0.7)} ${f(y + r * 0.1)} C${f(x - r * 0.6)} ${f(y - r * 0.8)} ${f(x + r * 0.6)} ${f(y - r * 0.85)} ${f(x + r * 0.75)} ${f(y - r * 0.05)}`, fill: 'none', stroke: pal.hair.line, 'stroke-width': 1.3, opacity: 0.45 });
      s += E('path', { d: `M${f(x - r * 0.35)} ${f(y + r * 0.45)} C${f(x - r * 0.2)} ${f(y - r * 0.2)} ${f(x + r * 0.5)} ${f(y - r * 0.3)} ${f(x + r * 0.55)} ${f(y + r * 0.35)}`, fill: 'none', stroke: pal.hair.line, 'stroke-width': 1.2, opacity: 0.35 });
      s += E('path', { d: `M${f(x - r * 0.55)} ${f(y - r * 0.45)} Q${f(x)} ${f(y - r * 0.9)} ${f(x + r * 0.45)} ${f(y - r * 0.55)}`, fill: 'none', stroke: pal.hair.light, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.6 });
    }
    return s;
  };

  A.drawLocks = function (ctx, g, T, pal) {
    let s = '';
    for (const l of g.locks) s += E('path', Object.assign({ d: l.d, fill: pal.hair.fill }, lineAttrs(pal)));
    for (const l of g.locks) s += shine(pal, l.c, 4, 0.2, 0.45);
    return s;
  };

  A.drawHairFront = function (ctx, g, T, pal) {
    let s = '';
    for (const b of g.bangsBack) s += E('path', Object.assign({ d: b.d, fill: pal.hair.backFill }, lineAttrs(pal, 1.4)));
    s += E('path', { d: g.cap, fill: pal.hair.fill });
    // draw front bang strokes underneath unified fill so tips keep crisp outlines without sawtooth overlap lines
    for (const b of g.bangsFront) s += E('path', { d: b.d, fill: 'none', stroke: pal.hair.line, 'stroke-width': 3.0, 'stroke-linejoin': 'round' });
    for (const b of g.bangsFront) s += E('path', { d: b.d, fill: pal.hair.fill });
    // softly blend converging strand outlines right at the crown whorl (stays above y=136 so forehead stays untouched)
    const mid = ctx.id('m');
    ctx.def(`<mask id="${mid}"><rect x="${CX - 110}" y="74" width="220" height="62" fill="${A.rad(ctx, [[0, '#fff'], [0.52, '#fff'], [1, '#000']], CX + T.hair.part, 88, 52)}"/></mask>`);
    s += E('path', { d: g.cap, fill: pal.hair.fill, mask: `url(#${mid})` });
    // subtle strand separation lines between bang locks
    for (let i = 1; i < g.bangsFront.length - 1; i++) {
      const sub = A.bezSub(g.bangsFront[i].c, 0.46, 0.86);
      s += E('path', { d: A.curveD(sub), fill: 'none', stroke: pal.hair.line, 'stroke-width': 1.15, opacity: 0.4, 'stroke-linecap': 'round' });
    }
    s += E('path', { d: CAP_OUTER, fill: 'none', stroke: pal.hair.line, 'stroke-width': 2, 'stroke-linecap': 'round' });
    for (const b of g.accents) s += E('path', Object.assign({ d: b.d, fill: pal.hair.fill }, lineAttrs(pal, 1.2)));
    s += E('path', { d: g.cap, fill: pal.hair.fill, mask: `url(#${mid})` });
    s += E('path', { d: CAP_OUTER, fill: 'none', stroke: pal.hair.line, 'stroke-width': 2, 'stroke-linecap': 'round' });
    // angel-ring highlight clipped to the hair
    const clipInner = [g.cap].concat(g.bangsFront.map((b) => b.d), g.accents.map((b) => b.d)).map((d) => `<path d="${d}"/>`).join('');
    const cl = A.clip(ctx, clipInner);
    const yAt = (x) => 132 + 20 * (1 - Math.pow((x - CX) / 112, 2));
    let band = `M${CX - 112} ${f(yAt(CX - 112))}`;
    for (let x = CX - 112; x <= CX + 112; x += 14) band += ` L${x} ${f(yAt(x) - 2)}`;
    for (let i = 0, x = CX + 112; x >= CX - 112; x -= 9, i++) band += ` L${x} ${f(yAt(x) + 12 + (i % 2 ? 9 : 0))}`;
    band += 'Z';
    s += `<g clip-path="${cl}">` + E('path', { d: band, fill: pal.hair.light, opacity: 0.7, 'stroke-linejoin': 'round' }) + '</g>';
    // shine streaks on some bangs
    g.bangsFront.forEach((b, i) => { if (i % 3 === 1) s += shine(pal, b.c, 3.5, 0.52, 0.78); });
    if (g.ahoge) s += E('path', Object.assign({ d: g.ahoge, fill: pal.hair.fill }, lineAttrs(pal, 1.6)));
    return s;
  };

  /** Paths used to cast the hair shadow onto the face. */
  A.hairShadowPaths = function (g) {
    return [g.cap].concat(g.bangsBack.map((b) => b.d), g.bangsFront.map((b) => b.d), g.locks.map((b) => b.d)).map((d) => `<path d="${d}"/>`).join('');
  };
})();
