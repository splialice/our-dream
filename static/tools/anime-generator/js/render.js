/* Palette + layer composition into one self-contained SVG. MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { CX, E, hex, hsl, adj } = A;

  A.buildPalette = function (ctx, T) {
    const C = T.colors;
    const hb = hsl(...C.hair.c);
    const dark = hb.l < 30;
    const hairLine = hsl(hb.h - 6, Math.min(70, hb.s * 0.8 + 12), dark ? 8 : hb.l * 0.38 + 4);
    const hair = {
      base: hex(hb),
      light: hex(hsl(hb.h, hb.s - 6, Math.min(97, hb.l + (dark ? 18 : 15)))),
      shade: hex(adj(hb, -6, 4, dark ? -6 : -13)),
      line: hex(hairLine),
    };
    const tip = C.hair.tip ? hsl(...C.hair.tip) : null;
    hair.fill = A.lin(ctx, tip
      ? [[0, hex(adj(hb, 0, 0, 5))], [0.3, hair.base], [0.5, hair.base], [0.82, hex(tip)], [1, hex(tip)]]
      : [[0, hex(adj(hb, 0, 0, 5))], [0.3, hair.base], [1, hex(adj(hb, -4, 2, -7))]], 0, 76, 0, 512);
    hair.backFill = A.lin(ctx, tip
      ? [[0, hair.shade], [0.45, hair.shade], [0.9, hex(adj(tip, -6, 4, -13))]]
      : [[0, hair.shade], [1, hex(adj(hb, -8, 4, dark ? -10 : -20))]], 0, 80, 0, 512);

    const sk = hsl(...C.skin.c);
    const deepSkin = sk.l < 60;
    const skin = {
      base: hex(sk),
      shadow: hex(adj(sk, -6, 6, -9)),
      shadowDeep: hex(adj(sk, -8, 10, -18)),
      line: hex(hsl(sk.h - 10, 45, Math.max(22, sk.l - 50))),
      blush: deepSkin ? hex(hsl(352, 65, 52)) : hex(hsl(354, 85, 72)),
      blushLine: hex(hsl(350, 65, deepSkin ? 40 : 60)),
    };
    const mkEye = (c) => {
      const e = hsl(...c);
      return {
        base: hex(e), dark: hex(adj(e, 0, 5, -26)), light: hex(hsl(e.h + 6, e.s - 5, Math.min(86, e.l + 24))),
        glow: hex(hsl(e.h + 8, e.s, Math.min(92, e.l + 34))), pupil: hex(hsl(e.h, e.s + 10, Math.max(6, e.l - 40))),
      };
    };
    const eye = mkEye(C.eye.c);
    const eye2 = C.eye2 ? mkEye(C.eye2.c) : null;
    const eh = hsl(...C.eye.c);

    const p = hsl(...C.primary), a = hsl(...C.accent), l = hsl(...C.light);
    const gold = C.metal === 'gold';
    const o = {
      p: hex(p), pS: hex(adj(p, 0, 0, -9)), pL: hex(adj(p, 0, -4, 10)), pLine: hex(hsl(p.h, p.s, Math.max(10, p.l - 24))),
      l: hex(l), lS: hex(adj(l, 0, 0, -10)), lLine: hex(hsl(p.h, 18, 52)),
      a: hex(a), aS: hex(adj(a, -4, 0, -14)), aLine: hex(hsl(a.h, a.s - 10, Math.max(16, a.l - 32))),
      metal: gold ? '#e8c35e' : '#d5dbe6', metalLine: gold ? '#9a7426' : '#6f788c',
      knit: hex(hsl(p.h, Math.min(p.s, 45), 76)), knitS: hex(hsl(p.h, Math.min(p.s, 45), 66)),
      goth: hex(hsl(p.h, 28, 17)), gothLine: hex(hsl(p.h, 30, 6)),
      choker: hex(hsl(p.h, 30, 16)),
      beret: hex(hsl(a.h, a.s - 12, a.l - 6)),
      glassFrame: hex(hsl(p.h, 30, 24)),
    };
    const b1 = hsl(...C.bg1), b2 = hsl(...C.bg2);
    return {
      hair, skin, eye, eye2, o,
      lash: hex(hsl(hb.s > 15 ? hb.h : 230, Math.min(Math.max(hb.s, 20), 40), 13)),
      brow: hex(hsl(hb.h - 4, Math.min(70, hb.s * 0.8 + 10), dark ? 12 : Math.max(18, hb.l * 0.55))),
      sclera: hex(hsl(eh.h, 30, 90)),
      eyeShadow: hex(hsl(eh.h - 10, 35, 28)),
      mouth: hex(hsl(352, 55, 38)),
      tongue: hex(hsl(354, 80, 72)),
      flower: hex(hsl(a.h, 70, 88)),
      bg: { c1: hex(b1), c2: hex(b2), c3: hex(hsl(b1.h + 160, 60, 70)), petal: hex(hsl(345, 80, 90)) },
    };
  };

  function drawBody(ctx, pal, T, faceD) {
    const bodyD = `M${CX - 23} 290 C${CX - 23} 330 ${CX - 25} 355 ${CX - 30} 372 C${CX - 58} 388 ${CX - 118} 386 ${CX - 150} 400 C${CX - 184} 413 ${CX - 200} 452 ${CX - 204} 522 L${CX + 204} 522 C${CX + 200} 452 ${CX + 184} 413 ${CX + 150} 400 C${CX + 118} 386 ${CX + 58} 388 ${CX + 30} 372 C${CX + 25} 355 ${CX + 23} 330 ${CX + 23} 290 Z`;
    let s = E('path', Object.assign({ d: bodyD }, A.S(pal.skin.base, pal.skin.line, 2)));
    const cl = A.clip(ctx, `<path d="${bodyD}"/>`);
    s += `<g clip-path="${cl}">` + E('path', { d: faceD, fill: pal.skin.shadow, transform: 'translate(0 16)' }) + '</g>';
    // collarbones
    for (const k of [-1, 1]) {
      s += E('path', { d: `M${CX + k * 16} 402 Q${CX + k * 46} 395 ${CX + k * 80} 401`, fill: 'none', stroke: pal.skin.shadowDeep, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0.8 });
    }
    s += E('path', { d: `M${CX - 3} 392 Q${CX} 398 ${CX + 3} 392`, fill: 'none', stroke: pal.skin.shadowDeep, 'stroke-width': 1.3, opacity: 0.7 });
    return s;
  }

  /** Render a trait set to an SVG string. opts: {prefix, size, meta} */
  A.render = function (T, opts) {
    opts = opts || {};
    const ctx = A.makeCtx(opts.prefix || 'a');
    const pal = A.buildPalette(ctx, T);
    const g = A.hairGeometry(T.hair);
    const G = A.faceGeo(T);
    const faceD = A.faceD(G.fs);
    const outfit = A.OUTFITS[T.outfit.type];
    const L = [];
    L.push(A.drawBackground(ctx, T, pal));
    L.push('<g class="acg-char">');
    L.push(A.drawHairBack(ctx, g, T, pal));
    if (outfit.back) L.push(outfit.back(ctx, pal, T));
    L.push(drawBody(ctx, pal, T, faceD));
    L.push(outfit.front(ctx, pal, T));
    L.push(A.drawNeckAcc(ctx, T, pal));
    L.push(A.drawEars(ctx, pal, T));
    L.push(A.drawFace(ctx, pal, T, faceD, A.hairShadowPaths(g)));
    L.push(A.drawGlasses(ctx, T, pal, G));
    L.push(A.drawLocks(ctx, g, T, pal));
    L.push(A.drawEarrings(ctx, T, pal));
    L.push(A.drawHairAccBack(ctx, T, pal));
    L.push(A.drawHairFront(ctx, g, T, pal));
    // brows faintly visible through the bangs (classic anime convention)
    L.push(`<g opacity="0.4">${A.browsD(T).map((d) => E('path', { d, fill: pal.brow })).join('')}</g>`);
    L.push(A.drawHairAcc(ctx, T, pal, g));
    L.push('</g>');
    const size = opts.size || 512;
    const meta = opts.meta
      ? `<title>${T.name} — seed ${T.seed}</title><desc>Generated by Anime Character Generator (code-drawn, no AI). Image dedicated to the public domain under CC0 1.0 where legally possible.</desc>`
      : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${size}" height="${size}">${meta}<defs>${ctx.defs.join('')}</defs>${L.join('')}</svg>`;
  };
})();
