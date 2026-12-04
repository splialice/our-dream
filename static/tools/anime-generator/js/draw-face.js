/* Face, eyes, brows, mouth, ears. MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { CX, E, f, pt } = A;

  A.FACE_SHAPES = {
    oval: { name: 'Soft Oval', W: 92, jawX: 60, jawY: 300, chinY: 330, chinW: 15 },
    heart: { name: 'Heart', W: 95, jawX: 53, jawY: 297, chinY: 333, chinW: 8 },
    round: { name: 'Round', W: 94, jawX: 68, jawY: 305, chinY: 326, chinW: 25 },
    slim: { name: 'Slim V', W: 89, jawX: 50, jawY: 295, chinY: 335, chinW: 7 },
  };

  // w/h: half sizes; tilt: outer-corner lift; lash: lash-line thickness; wing: [length, drop]
  A.EYE_SHAPES = {
    round: { name: 'Round', w: 30, h: 27, tilt: 2, arch: 1.05, iris: 1.0, lash: 5.8, wing: [6, 3], lashes: 2 },
    almond: { name: 'Almond', w: 32, h: 24, tilt: 5, arch: 0.95, iris: 0.98, lash: 5.8, wing: [8, 1], lashes: 2 },
    sharp: { name: 'Tsurime (sharp)', w: 32, h: 22, tilt: 10, arch: 0.86, iris: 0.96, lash: 6.4, wing: [9, -3], lashes: 1 },
    droopy: { name: 'Tareme (gentle)', w: 31, h: 25, tilt: -5, arch: 1.0, iris: 1.0, lash: 5.4, wing: [6, 6], lashes: 2 },
    sparkle: { name: 'Starry Big', w: 32, h: 28, tilt: 3, arch: 1.04, iris: 1.04, lash: 6.2, wing: [8, 2], lashes: 3 },
  };

  // lid: openness; smile: lower-lid lift; look: iris offset; brow: {dy, inner(+ = angry), arch}
  A.EXPRESSIONS = {
    smile: { name: 'Gentle Smile', persona: 'Kind', lid: 1, smile: 3, brow: { dy: 0, inner: 0, arch: 3 }, mouth: 'smile', blush: 0.6 },
    cheer: { name: 'Cheerful', persona: 'Sunny', lid: 1, smile: 5, brow: { dy: -3, inner: -1, arch: 4 }, mouth: 'grin', blush: 0.7 },
    joy: { name: 'Joyful', persona: 'Bubbly', closed: 'both', brow: { dy: -3, inner: -2, arch: 4 }, mouth: 'grin', blush: 0.85 },
    shy: { name: 'Shy', persona: 'Bashful', lid: 0.84, smile: 2, look: [3, 3], brow: { dy: -2, inner: -5, arch: 2 }, mouth: 'wavy', blush: 1, lines: true },
    cool: { name: 'Cool', persona: 'Aloof', lid: 0.68, smile: 1, look: [2, 0], brow: { dy: 2, inner: 1, arch: 1.5 }, mouth: 'flat', blush: 0.15 },
    surprised: { name: 'Surprised', persona: 'Curious', lid: 1.06, iris: 0.8, brow: { dy: -7, inner: -2, arch: 5 }, mouth: 'o', blush: 0.45 },
    tsun: { name: 'Tsundere Pout', persona: 'Tsundere', lid: 0.9, look: [5, 0], brow: { dy: 2, inner: 6, arch: 0.5 }, mouth: 'pout', blush: 0.9, lines: true },
    wink: { name: 'Playful Wink', persona: 'Mischievous', lid: 1, smile: 4, closed: 'one', brow: { dy: -2, inner: -1, arch: 4 }, mouth: 'cat', blush: 0.6 },
    sleepy: { name: 'Sleepy', persona: 'Dreamy', lid: 0.5, smile: 1, brow: { dy: 1, inner: -2, arch: 2 }, mouth: 'small', blush: 0.55 },
    smug: { name: 'Confident', persona: 'Proud', lid: 0.8, smile: 4, brow: { dy: 0, inner: 3, arch: 3 }, mouth: 'smirk', blush: 0.3 },
  };

  A.faceGeo = function (T) {
    const fs = A.FACE_SHAPES[T.face.shape];
    const P = A.EYE_SHAPES[T.face.eye];
    return { fs, P, ex: A.EXPRESSIONS[T.face.expr], eyeY: 252 + (fs.chinY - 330) * 0.25, eyeX: 47, mouthY: fs.chinY - 27 };
  };

  A.faceD = function (fs) {
    const { W, jawX, jawY, chinY, chinW } = fs;
    return A.symD([CX, 96], [
      [[CX + W * 0.86, 96], [CX + W + 2, 128], [CX + W + 2, 182]],
      [[CX + W + 2, 232], [CX + W - 1, 262], [CX + jawX, jawY]],
      [[CX + jawX - 16, jawY + 17], [CX + chinW + 10, chinY - 1], [CX, chinY]],
    ]);
  };

  A.drawEars = function (ctx, pal, T) {
    if (!T.hair.earsVisible) return '';
    const W = A.FACE_SHAPES[T.face.shape].W;
    let s = '';
    for (const sd of [-1, 1]) {
      const x = (u) => f(CX + sd * u);
      const d = `M${x(W - 6)} 234 C${x(W + 11)} 221 ${x(W + 21)} 243 ${x(W + 14)} 262 C${x(W + 10)} 274 ${x(W + 2)} 280 ${x(W - 5)} 277 Z`;
      const inner = `M${x(W + 1)} 241 C${x(W + 10)} 239 ${x(W + 13)} 253 ${x(W + 6)} 265`;
      s += E('path', Object.assign({ d }, A.S(pal.skin.base, pal.skin.line, 1.7)));
      s += E('path', { d: inner, fill: 'none', stroke: pal.skin.shadowDeep, 'stroke-width': 1.7, 'stroke-linecap': 'round' });
      s += E('ellipse', { cx: CX + sd * (W + 7), cy: 256, rx: 3.2, ry: 5, fill: pal.skin.blush, opacity: 0.25 });
    }
    return s;
  };

  function sparkleD(x, y, R, r) {
    return `M${f(x)} ${f(y - R)} Q${f(x + r)} ${f(y - r)} ${f(x + R)} ${f(y)} Q${f(x + r)} ${f(y + r)} ${f(x)} ${f(y + R)} Q${f(x - r)} ${f(y + r)} ${f(x - R)} ${f(y)} Q${f(x - r)} ${f(y - r)} ${f(x)} ${f(y - R)}Z`;
  }
  A.sparkleD = sparkleD;

  function closedEye(pal, side, cx, cy, P) {
    const X = (u) => f(cx + side * u);
    const d = `M${X(-P.w * 0.9)} ${f(cy + 3)} Q${X(0)} ${f(cy - 17)} ${X(P.w * 0.95)} ${f(cy + 1)}`;
    const flick = `M${X(P.w * 0.95)} ${f(cy + 1)} q${f(side * 6)} -2 ${f(side * 9)} -7`;
    return E('path', { d, fill: 'none', stroke: pal.lash, 'stroke-width': 3.8, 'stroke-linecap': 'round' }) +
      E('path', { d: flick, fill: 'none', stroke: pal.lash, 'stroke-width': 2.4, 'stroke-linecap': 'round' });
  }

  function drawEye(ctx, pal, eyeCol, side, cx, cy, P, ex, hl, look) {
    const g = (u, v) => [cx + side * u, cy + v];
    const w = P.w, h = P.h * (ex.lid > 1 ? ex.lid : 1), lid = Math.min(1, ex.lid == null ? 1 : ex.lid), tilt = P.tilt;
    const top = -h * lid * 1.25 * P.arch;
    const smile = ex.smile || 0;
    const I = g(-w, h * 0.16);
    const O = g(w, -tilt * 0.7 + h * 0.02);
    const uc1 = g(-w * 0.62, top + (1 - lid) * h * 0.25);
    const uc2 = g(w * 0.42, top - tilt * 0.55 + (1 - lid) * h * 0.1);
    const lc1 = g(w * 0.72, h * 0.72 - smile * 0.4);
    const lc2 = g(-w * 0.35, h * 1.05 - smile);
    const up = [I, uc1, uc2, O];
    const scleraD = `M${pt(I)} C${pt(uc1)} ${pt(uc2)} ${pt(O)} C${pt(lc1)} ${pt(lc2)} ${pt(I)}Z`;
    const clip = A.clip(ctx, `<path d="${scleraD}"/>`);

    const isz = ex.iris || 1;
    const icx = cx + side * w * 0.05 + look[0], icy = cy + h * 0.13 + look[1];
    const irx = w * 0.6 * P.iris * isz, iry = h * 0.96 * P.iris * isz;
    const irisFill = A.lin(ctx, [[0, eyeCol.dark], [0.42, eyeCol.base], [1, eyeCol.light]], 0, icy - iry, 0, icy + iry);
    const scleraFill = A.lin(ctx, [[0, pal.sclera], [0.5, '#ffffff']], 0, cy - h, 0, cy + h * 0.4);

    let s = E('path', { d: scleraD, fill: scleraFill });
    let inner = '';
    inner += E('ellipse', { cx: icx, cy: icy, rx: irx, ry: iry, fill: irisFill });
    inner += E('ellipse', { cx: icx, cy: icy + iry * 0.52, rx: irx * 0.72, ry: iry * 0.36, fill: eyeCol.glow, opacity: 0.6 });
    inner += E('ellipse', { cx: icx, cy: icy - iry * 0.08, rx: irx * 0.42, ry: iry * 0.5, fill: eyeCol.pupil, opacity: 0.88 });
    // subtle iris streaks
    for (let k = -2; k <= 2; k++) {
      const a = Math.PI / 2 + k * 0.32;
      inner += E('line', {
        x1: icx + Math.cos(a) * irx * 0.45, y1: icy + Math.sin(a) * iry * 0.52,
        x2: icx + Math.cos(a) * irx * 0.86, y2: icy + Math.sin(a) * iry * 0.88,
        stroke: eyeCol.glow, 'stroke-width': 1.1, opacity: 0.45, 'stroke-linecap': 'round',
      });
    }
    inner += E('ellipse', { cx: icx, cy: icy, rx: irx, ry: iry, fill: 'none', stroke: eyeCol.pupil, 'stroke-width': 1.6, opacity: 0.85 });
    // upper-lid shadow over the eye
    const sh = (p, dy) => pt([p[0], p[1] + dy]);
    inner += E('path', {
      d: `M${pt(I)} C${pt(uc1)} ${pt(uc2)} ${pt(O)} L${sh(O, 10)} C${sh(uc2, 15)} ${sh(uc1, 15)} ${sh(I, 4)}Z`,
      fill: pal.eyeShadow, opacity: 0.33,
    });
    // highlights (same light direction for both eyes)
    const hx = icx - irx * 0.36, hy = icy - iry * 0.34;
    if (hl === 'star') inner += E('path', { d: sparkleD(hx, hy, irx * 0.52, irx * 0.12), fill: '#fff' });
    else inner += E('ellipse', { cx: hx, cy: hy, rx: irx * 0.3, ry: iry * 0.24, fill: '#fff', transform: `rotate(-25 ${f(hx)} ${f(hy)})` });
    if (hl === 'double') inner += E('ellipse', { cx: icx + irx * 0.12, cy: icy - iry * 0.5, rx: irx * 0.14, ry: iry * 0.1, fill: '#fff', opacity: 0.95 });
    inner += E('circle', { cx: icx + irx * 0.38, cy: icy + iry * 0.4, r: irx * 0.13, fill: '#fff', opacity: 0.92 });
    if (hl === 'star') {
      inner += E('circle', { cx: icx - irx * 0.25, cy: icy + iry * 0.5, r: 1.3, fill: '#fff', opacity: 0.9 });
      inner += E('circle', { cx: icx + irx * 0.1, cy: icy + iry * 0.62, r: 0.9, fill: '#fff', opacity: 0.9 });
    }
    s += `<g clip-path="${clip}">${inner}</g>`;

    // lash line (tapered, thick at the outer corner, with a wing)
    const N = 12, low = [], upp = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = A.bez(up, t), d = A.bezD(up, Math.min(t, 0.99));
      const len = Math.hypot(d[0], d[1]) || 1;
      const nx = (side * d[1]) / len, ny = (-side * d[0]) / len;
      const th = 1.1 + P.lash * Math.pow(t, 1.3) * (lid < 0.75 ? 0.85 : 1);
      low.push([p[0] - nx * 0.7, p[1] - ny * 0.7]);
      upp.push([p[0] + nx * th, p[1] + ny * th]);
    }
    const Wt = g(w + P.wing[0], -tilt * 0.7 + P.wing[1]);
    const lashD = `M${pt(low[0])}` + A.smoothThrough(low) + ` L${pt(Wt)} L${pt(upp[N])}` + A.smoothThrough(upp.slice().reverse()) + 'Z';
    // crease
    const crease = [];
    for (let i = 3; i <= 11; i++) {
      const t = i / N, p = A.bez(up, t), d = A.bezD(up, t);
      const len = Math.hypot(d[0], d[1]) || 1;
      const nx = (side * d[1]) / len, ny = (-side * d[0]) / len;
      const off = 1.1 + P.lash * Math.pow(t, 1.3) + 5.5;
      crease.push([p[0] + nx * off, p[1] + ny * off]);
    }
    s += E('path', { d: `M${pt(crease[0])}` + A.smoothThrough(crease), fill: 'none', stroke: pal.skin.line, 'stroke-width': 1.3, opacity: 0.5, 'stroke-linecap': 'round' });
    // lower lashes
    const lowC = A.bezSub([O, lc1, lc2, I], 0.1, 0.5);
    s += E('path', { d: A.curveD(lowC), fill: 'none', stroke: pal.lash, 'stroke-width': 1.5, opacity: 0.7, 'stroke-linecap': 'round' });
    s += E('path', { d: lashD, fill: pal.lash });
    // extra lash flicks at the outer corner
    for (let k = 0; k < P.lashes; k++) {
      const t = 0.97 - k * 0.14;
      const b = A.bez(up, t), d = A.bezD(up, t);
      const len = Math.hypot(d[0], d[1]) || 1;
      const tx = d[0] / len, ty = d[1] / len, nx = side * ty, ny = -side * tx;
      const L = 8 - k * 1.5;
      const base = [b[0] + nx * (P.lash * 0.6), b[1] + ny * (P.lash * 0.6)];
      const dir = [nx * 0.75 + tx * 0.65, ny * 0.75 + ty * 0.65];
      const c = [base, [base[0] + dir[0] * L * 0.4, base[1] + dir[1] * L * 0.4], [base[0] + dir[0] * L * 0.8 + tx * 2, base[1] + dir[1] * L * 0.8 + ty * 2], [base[0] + dir[0] * L + tx * 4, base[1] + dir[1] * L + ty * 4]];
      s += E('path', { d: A.strandD(c, 3.2, { root: 1, n: 6 }), fill: pal.lash });
    }
    return `<g class="acg-eye">${s}</g>`;
  }

  A.browsD = function (T) {
    const G = A.faceGeo(T), b = G.ex.brow, P = G.P;
    const by = G.eyeY - P.h - 21;
    const out = [];
    for (const side of [-1, 1]) {
      const inner = [CX + side * 19, by + b.dy + b.inner + 3];
      const outer = [CX + side * 77, by + b.dy + 5 - P.tilt * 0.35];
      const c = [inner, [inner[0] + side * 18, inner[1] - b.arch - 3], [outer[0] - side * 20, outer[1] - b.arch - 4], outer];
      out.push(A.strandD(c, 4.4, { root: 0.8, tp: 1.6, n: 10 }));
    }
    return out;
  };

  function mouth(pal, T, G) {
    const my = G.mouthY, ex = G.ex, line = pal.skin.line;
    const st = { fill: 'none', stroke: line, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    const x = (v) => f(CX + v), y = (v) => f(my + v);
    switch (ex.mouth) {
      case 'smile': return E('path', Object.assign({ d: `M${x(-10)} ${y(-1)} Q${x(0)} ${y(6)} ${x(10)} ${y(-2)}` }, st));
      case 'grin': {
        const d = `M${x(-14)} ${y(-3)} Q${x(0)} ${y(1)} ${x(14)} ${y(-3)} Q${x(11)} ${y(15)} ${x(0)} ${y(16)} Q${x(-11)} ${y(15)} ${x(-14)} ${y(-3)}Z`;
        return E('path', Object.assign({ d }, A.S(pal.mouth, line, 1.8))) +
          E('path', { d: `M${x(-9)} ${y(12)} Q${x(0)} ${y(5)} ${x(9)} ${y(12)} Q${x(0)} ${y(17)} ${x(-9)} ${y(12)}Z`, fill: pal.tongue }) +
          E('path', { d: `M${x(-12)} ${y(-1.6)} Q${x(0)} ${y(1.8)} ${x(12)} ${y(-1.6)} L${x(11)} ${y(1.4)} Q${x(0)} ${y(4.4)} ${x(-11)} ${y(1.4)}Z`, fill: '#fff' });
      }
      case 'wavy': return E('path', Object.assign({ d: `M${x(-10)} ${y(2)} q3.3 -3 6.6 0 q3.3 3 6.6 0 q3.3 -3 6.6 0` }, st));
      case 'flat': return E('path', Object.assign({ d: `M${x(-7)} ${y(2.5)} Q${x(0)} ${y(3.5)} ${x(7)} ${y(2)}` }, st));
      case 'o':
        return E('ellipse', Object.assign({ cx: CX, cy: my + 5, rx: 5.5, ry: 7 }, A.S(pal.mouth, line, 1.8))) +
          E('ellipse', { cx: CX, cy: my + 9, rx: 3.4, ry: 2.2, fill: pal.tongue });
      case 'pout':
        return E('path', Object.assign({ d: `M${x(-9)} ${y(4)} Q${x(0)} ${y(-2)} ${x(9)} ${y(4)} Q${x(0)} ${y(9)} ${x(-9)} ${y(4)}Z` }, A.S(pal.mouth, line, 1.8))) +
          E('path', { d: `M${x(2)} ${y(1.6)} L${x(6.5)} ${y(2.6)} L${x(4.6)} ${y(6.4)}Z`, fill: '#fff', stroke: line, 'stroke-width': 0.8, 'stroke-linejoin': 'round' });
      case 'cat': return E('path', Object.assign({ d: `M${x(-11)} ${y(0)} Q${x(-5.5)} ${y(7)} ${x(0)} ${y(1)} Q${x(5.5)} ${y(7)} ${x(11)} ${y(0)}` }, st));
      case 'small': return E('path', Object.assign({ d: `M${x(-4)} ${y(3)} Q${x(0)} ${y(5)} ${x(4)} ${y(3)}` }, st));
      case 'smirk': return E('path', Object.assign({ d: `M${x(-9)} ${y(2)} Q${x(-1)} ${y(5)} ${x(10)} ${y(-3)}` }, st));
    }
    return '';
  }

  A.drawFace = function (ctx, pal, T, faceD, hairShadowPaths) {
    const G = A.faceGeo(T), ex = G.ex, P = G.P;
    let s = E('path', Object.assign({ d: faceD }, A.S(pal.skin.base, pal.skin.line, 2)));
    const fc = A.clip(ctx, `<path d="${faceD}"/>`);
    // soft side shading + hair shadow on the forehead
    s += `<g clip-path="${fc}">` +
      E('path', { d: faceD, fill: A.lin(ctx, [[0, pal.skin.shadow, 0.55], [0.18, pal.skin.shadow, 0], [0.82, pal.skin.shadow, 0], [1, pal.skin.shadow, 0.55]], CX - 96, 0, CX + 96, 0) }) +
      `<g transform="translate(0 7)" fill="${pal.skin.shadow}">${hairShadowPaths}</g></g>`;
    // blush
    if (ex.blush > 0) {
      for (const sd of [-1, 1]) {
        const cx = CX + sd * 56, cy = G.eyeY + 33;
        const g = A.rad(ctx, [[0, pal.skin.blush, 0.7 * ex.blush], [0.6, pal.skin.blush, 0.35 * ex.blush], [1, pal.skin.blush, 0]], cx, cy, 24, { gradientTransform: `translate(${f(cx)} ${f(cy)}) scale(1 0.45) translate(${f(-cx)} ${f(-cy)})` });
        s += E('ellipse', { cx, cy, rx: 24, ry: 11, fill: g });
        if (ex.lines) {
          for (let k = 0; k < 3; k++) {
            const lx = cx - 9 + k * 8;
            s += E('path', { d: `M${f(lx + 3)} ${f(cy - 4)} l-5 8`, stroke: pal.skin.blushLine, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0.8 });
          }
        }
      }
    }
    // eyes
    const lookDir = T.face.look;
    const look = ex.look ? [ex.look[0] * lookDir, ex.look[1]] : [0, 0];
    for (const side of [-1, 1]) {
      const cx = CX + side * G.eyeX, cy = G.eyeY;
      const eyeCol = side === 1 && pal.eye2 ? pal.eye2 : pal.eye;
      const winkSide = lookDir; // which eye winks
      const closed = ex.closed === 'both' || (ex.closed === 'one' && side === winkSide);
      s += closed ? closedEye(pal, side, cx, cy, P) : drawEye(ctx, pal, eyeCol, side, cx, cy, P, ex, T.face.highlight, look);
    }
    // brows
    for (const d of A.browsD(T)) s += E('path', { d, fill: pal.brow });
    // nose
    const ny = (G.eyeY + G.mouthY) / 2 + 5;
    s += E('path', { d: `M${f(CX + 1.5)} ${f(ny - 3)} L${f(CX + 5.5)} ${f(ny + 2)} L${f(CX - 1.5)} ${f(ny + 2.5)}Z`, fill: pal.skin.shadow, opacity: 0.65 });
    s += E('path', { d: `M${f(CX + 2)} ${f(ny - 4)} Q${f(CX + 0.5)} ${f(ny + 1)} ${f(CX - 2.5)} ${f(ny + 2)}`, fill: 'none', stroke: pal.skin.line, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0.72 });
    s += E('circle', { cx: CX - 4, cy: ny - 3, r: 1.4, fill: '#fff', opacity: 0.65 });
    // mouth + subtle lower-lip tint
    s += mouth(pal, T, G);
    if (!['grin', 'o', 'pout'].includes(ex.mouth)) {
      s += E('path', { d: `M${f(CX - 3.5)} ${f(G.mouthY + 7.5)} Q${f(CX)} ${f(G.mouthY + 9.2)} ${f(CX + 3.5)} ${f(G.mouthY + 7.5)}`, fill: 'none', stroke: pal.skin.blushLine, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: 0.45 });
    }
    // beauty mark
    if (T.face.mole) s += E('circle', { cx: CX + T.face.mole * 62, cy: G.eyeY + 27, r: 1.6, fill: pal.skin.line });
    return s;
  };
})();
