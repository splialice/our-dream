/* Accessories and backgrounds. MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { CX, E, f, S } = A;

  A.HAIR_ACC = {
    none: 'None', ribbon: 'Ribbon Bow', clips: 'Cross Hairpins', star: 'Star Clip', flower: 'Flower Pin',
    headband: 'Headband', catears: 'Cat Ears', beret: 'Beret',
  };

  A.drawScrunchie = function (pal, x, y, rot) {
    const o = pal.o;
    let s = E('ellipse', Object.assign({ cx: 0, cy: 0, rx: 9, ry: 16 }, S(o.a, o.aLine, 1.6)));
    for (let k = -2; k <= 2; k++) s += E('path', { d: `M-7 ${k * 6} Q0 ${k * 6 + 3} 7 ${k * 6}`, fill: 'none', stroke: o.aS, 'stroke-width': 1.4 });
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">${s}</g>`;
  };

  function flower(x, y, sc, petal, petalLine, center) {
    let s = '';
    for (let i = 0; i < 5; i++) {
      s += E('path', Object.assign({ d: 'M0 0 C-7 -6 -6 -16 0 -17 C6 -16 7 -6 0 0Z', transform: `rotate(${i * 72})` }, S(petal, petalLine, 1.3)));
    }
    s += E('circle', Object.assign({ r: 4.2 }, S(center, petalLine, 1)));
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${s}</g>`;
  }

  /** Accessories that sit behind the front hair (cat ears). */
  A.drawHairAccBack = function (ctx, T, pal) {
    if (T.outfit.hairAcc !== 'catears') return '';
    let s = '';
    for (const k of [-1, 1]) {
      const X = (u) => f(CX + k * u);
      s += E('path', Object.assign({ d: `M${X(26)} 100 C${X(46)} 62 ${X(74)} 34 ${X(98)} 26 C${X(108)} 50 ${X(114)} 88 ${X(108)} 128Z` }, S(pal.hair.fill, pal.hair.line, 2)));
      s += E('path', { d: `M${X(48)} 92 C${X(62)} 66 ${X(80)} 50 ${X(94)} 44 C${X(100)} 62 ${X(102)} 86 ${X(100)} 106Z`, fill: pal.skin.blush, opacity: 0.75 });
      s += E('path', { d: `M${X(80)} 70 L${X(90)} 84 M${X(84)} 62 L${X(96)} 74`, stroke: pal.hair.light, 'stroke-width': 1.4, 'stroke-linecap': 'round' });
    }
    return s;
  };

  /** Accessories on top of the hair. */
  A.drawHairAcc = function (ctx, T, pal, g) {
    const o = pal.o, O = T.outfit, sd = O.accSide;
    const acc = { fill: o.a, shade: o.aS, line: o.aLine };
    let s = '';
    switch (O.hairAcc) {
      case 'ribbon':
        if (T.hair.back === 'pony' && g.tie) s += A.bow(g.tie[0], g.tie[1] + 2, 1.05, T.hair.ponySide * 24, acc, true);
        else if (O.ribbonTop) s += A.bow(CX + sd * 36, 82, 1.25, sd * 10, acc, false);
        else s += A.bow(CX + sd * 95, 116, 1.05, sd * 28, acc, true);
        break;
      case 'clips': {
        const x = CX + sd * 76, y = 166;
        for (const r of [32, -28]) {
          s += `<g transform="translate(${x} ${y}) rotate(${r * sd})">` + E('rect', Object.assign({ x: -16, y: -3, width: 32, height: 6, rx: 3 }, S(o.a, o.aLine, 1.4))) + E('rect', { x: -12, y: -1.6, width: 12, height: 1.6, rx: 0.8, fill: '#fff', opacity: 0.6 }) + '</g>';
        }
        break;
      }
      case 'star': {
        const x = CX + sd * 80, y = 158;
        let star = 'M';
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 6.5 : 15;
          star += `${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)} ${i < 9 ? 'L' : 'Z'}`;
        }
        s += E('path', Object.assign({ d: star }, S(o.metal, o.metalLine, 1.6)));
        s += E('circle', { cx: x - 3, cy: y - 3, r: 2.2, fill: '#fff', opacity: 0.8 });
        s += E('circle', Object.assign({ cx: x + sd * 16, cy: y + 13, r: 3.5 }, S(o.a, o.aLine, 1)));
        break;
      }
      case 'flower': {
        const x = CX + sd * 98, y = 124;
        s += E('path', Object.assign({ d: `M${x} ${y} q${sd * 22} 4 ${sd * 30} 22 q${sd * -18} 2 ${sd * -30} -22Z` }, S('#7cc49a', '#3f7a5a', 1.3)));
        s += flower(x, y, 1.15, pal.flower, o.aLine, o.metal);
        s += flower(x - sd * 22, y + 14, 0.7, pal.flower, o.aLine, o.metal);
        break;
      }
      case 'headband':
        s += E('path', { d: `M${CX - 112} 182 C${CX - 104} 92 ${CX + 104} 92 ${CX + 112} 182`, fill: 'none', stroke: o.aLine, 'stroke-width': 13, 'stroke-linecap': 'round' });
        s += E('path', { d: `M${CX - 112} 182 C${CX - 104} 92 ${CX + 104} 92 ${CX + 112} 182`, fill: 'none', stroke: o.a, 'stroke-width': 9.5, 'stroke-linecap': 'round' });
        s += E('path', { d: `M${CX - 80} 130 C${CX - 50} 106 ${CX - 20} 102 ${CX + 10} 103`, fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.6 });
        s += A.bow(CX + sd * 74, 118, 0.62, sd * 32, acc, false);
        break;
      case 'beret': {
        const fill = pal.o.beret;
        const d = `M${CX - 120} 120 C${CX - 132} 70 ${CX - 42} 26 ${CX + 40} 32 C${CX + 112} 38 ${CX + 142} 78 ${CX + 122} 112 C${CX + 80} 100 ${CX - 60} 106 ${CX - 120} 120Z`;
        s += E('path', { d, fill: '#1a1030', opacity: 0.18, transform: 'translate(0 6)' });
        s += E('path', Object.assign({ d }, S(fill, o.pLine, 2)));
        s += E('path', { d: `M${CX - 116} 114 C${CX - 60} 100 ${CX + 80} 94 ${CX + 120} 106`, fill: 'none', stroke: o.pLine, 'stroke-width': 1.4, opacity: 0.5 });
        s += E('path', { d: `M${CX - 70} 60 C${CX - 40} 42 ${CX} 36 ${CX + 30} 40`, fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.35 });
        s += E('path', Object.assign({ d: `M${CX + 30} 34 q2 -12 10 -12 q2 6 -2 13` }, S(fill, o.pLine, 1.6)));
        s += E('circle', Object.assign({ cx: CX + 90, cy: 92, r: 6 }, S(o.metal, o.metalLine, 1.2)));
        break;
      }
    }
    // twin-tail ties drawn on top so ribbons/bobbles sit cleanly in front of headbands
    if (T.hair.back === 'twin') {
      for (const k of [-1, 1]) {
        const x = CX + k * 106, y = 140;
        if (T.hair.tie === 'ribbon') s += A.bow(x, y, 0.75, k * 20, acc, true);
        else if (T.hair.tie === 'orbs') {
          s += E('circle', Object.assign({ cx: x - k * 2, cy: y - 9, r: 7.5 }, S(A.rad(ctx, [[0, '#fff'], [0.4, o.a], [1, o.aS]], x - k * 2 - 2, y - 12, 10), o.aLine, 1.5)));
          s += E('circle', Object.assign({ cx: x + k * 3, cy: y + 7, r: 7.5 }, S(A.rad(ctx, [[0, '#fff'], [0.4, o.a], [1, o.aS]], x + k * 3 - 2, y + 4, 10), o.aLine, 1.5)));
        } else s += A.drawScrunchie(pal, x, y, k * 30);
      }
    }
    return s;
  };

  A.drawGlasses = function (ctx, T, pal, G) {
    const type = T.outfit.glasses;
    if (!type) return '';
    const fr = pal.o.glassFrame, y = G.eyeY + 2;
    let s = '';
    for (const k of [-1, 1]) {
      const x = CX + k * G.eyeX;
      if (type === 'round') {
        s += E('circle', { cx: x, cy: y, r: 33, fill: '#ffffff', opacity: 0.12 });
        s += E('circle', { cx: x, cy: y, r: 33, fill: 'none', stroke: fr, 'stroke-width': 2.4 });
      } else {
        const d = `M${f(x - 33)} ${f(y - 18)} L${f(x + 33)} ${f(y - 18)} Q${f(x + 34)} ${f(y + 14)} ${f(x + 18)} ${f(y + 18)} L${f(x - 18)} ${f(y + 18)} Q${f(x - 34)} ${f(y + 14)} ${f(x - 33)} ${f(y - 18)}Z`;
        s += E('path', { d, fill: '#ffffff', opacity: 0.12 });
        s += E('path', { d, fill: 'none', stroke: fr, 'stroke-width': 1.4, opacity: 0.8 });
        s += E('path', { d: `M${f(x - 34)} ${f(y - 18)} L${f(x + 34)} ${f(y - 18)}`, stroke: fr, 'stroke-width': 4, 'stroke-linecap': 'round' });
      }
      s += E('path', { d: `M${f(x - 14)} ${f(y + 12)} L${f(x + 4)} ${f(y - 16)}`, stroke: '#fff', 'stroke-width': 4, opacity: 0.45, 'stroke-linecap': 'round' });
      s += E('path', { d: `M${f(x - 4)} ${f(y + 16)} L${f(x + 10)} ${f(y - 6)}`, stroke: '#fff', 'stroke-width': 2, opacity: 0.4, 'stroke-linecap': 'round' });
      s += E('path', { d: `M${f(CX + k * (G.eyeX + 32))} ${f(y - 6)} L${f(CX + k * 98)} ${f(y - 10)}`, stroke: fr, 'stroke-width': 2.4, 'stroke-linecap': 'round' });
    }
    s += E('path', { d: `M${CX - 17} ${y - 4} Q${CX} ${y - 11} ${CX + 17} ${y - 4}`, fill: 'none', stroke: fr, 'stroke-width': 2.4, 'stroke-linecap': 'round' });
    return s;
  };

  A.drawEarrings = function (ctx, T, pal) {
    const type = T.outfit.earrings;
    if (!type) return '';
    const W = A.FACE_SHAPES[T.face.shape].W, o = pal.o;
    let s = '';
    for (const k of [-1, 1]) {
      const x = CX + k * (W + 4), y = 279;
      if (type === 'hoop') s += E('circle', { cx: x, cy: y + 7, r: 7, fill: 'none', stroke: o.metal, 'stroke-width': 2.4 });
      else {
        s += E('path', { d: `M${f(x)} ${y} L${f(x)} ${y + 7}`, stroke: o.metal, 'stroke-width': 1.6 });
        const gem = A.rad(ctx, [[0, '#fff'], [0.4, o.a], [1, o.aS]], x - 2, y + 11, 8);
        s += E('path', Object.assign({ d: `M${f(x)} ${y + 6} L${f(x + 5)} ${y + 13} L${f(x)} ${y + 22} L${f(x - 5)} ${y + 13}Z` }, S(gem, o.metalLine, 1.2)));
      }
    }
    return s;
  };

  A.drawNeckAcc = function (ctx, T, pal) {
    const n = T.outfit.neck, o = pal.o;
    if (n === 'choker') {
      let s = E('path', Object.assign({ d: `M${CX - 24.5} 343 Q${CX} 353 ${CX + 24.5} 343 L${CX + 25} 350.5 Q${CX} 360.5 ${CX - 25} 350.5Z` }, S(o.choker, o.pLine, 1.4)));
      s += E('path', Object.assign({ d: `M${CX} 356 C${CX - 6} 350 ${CX - 10} 358 ${CX} 366 C${CX + 10} 358 ${CX + 6} 350 ${CX} 356Z` }, S(o.metal, o.metalLine, 1.2)));
      return s;
    }
    if (n === 'necklace') {
      let s = E('path', { d: `M${CX - 34} 376 Q${CX} 420 ${CX + 34} 376`, fill: 'none', stroke: o.metal, 'stroke-width': 1.6 });
      const gem = A.rad(ctx, [[0, '#fff'], [0.4, o.a], [1, o.aS]], CX - 2, 402, 8);
      s += E('path', Object.assign({ d: `M${CX} 396 L${CX + 6} 404 L${CX} 413 L${CX - 6} 404Z` }, S(gem, o.metalLine, 1.2)));
      return s;
    }
    return '';
  };

  // ---------------------------------------------------------------- backgrounds
  A.BG_PATTERNS = { dots: 'Polka Dots', stripes: 'Candy Stripes', stars: 'Starry Sparkles', rings: 'Halo Rings', diamonds: 'Argyle', petals: 'Sakura Petals', halftone: 'Halftone', confetti: 'Confetti' };

  A.drawBackground = function (ctx, T, pal) {
    const C = T.colors, r = new A.RNG('bg:' + C.bgSeed);
    const b = pal.bg;
    let s = E('rect', { x: 0, y: 0, width: 512, height: 512, fill: A.lin(ctx, [[0, b.c1], [1, b.c2]], 0, 0, 512, 512) });
    let p = '';
    const W = '#ffffff';
    switch (C.pattern) {
      case 'dots':
        for (let y = 16, row = 0; y < 512; y += 34, row++) for (let x = row % 2 ? 33 : 16; x < 520; x += 34) p += E('circle', { cx: x, cy: y, r: 5 });
        p = `<g fill="${W}" opacity="0.4">${p}</g>`;
        break;
      case 'stripes':
        for (let i = -14; i < 14; i++) p += E('path', { d: `M${i * 44} 0 L${i * 44 + 512} 512` });
        p = `<g stroke="${W}" stroke-width="15" opacity="0.25">${p}</g>`;
        break;
      case 'stars':
        for (let i = 0; i < 34; i++) {
          const x = r.range(0, 512), y = r.range(0, 512), R = r.range(4, 13);
          p += E('path', { d: A.sparkleD(x, y, R, R * 0.22), opacity: f(r.range(0.45, 0.95)) });
        }
        for (let i = 0; i < 40; i++) p += E('circle', { cx: r.range(0, 512), cy: r.range(0, 512), r: r.range(1, 2.4), opacity: 0.7 });
        p = `<g fill="${W}">${p}</g>`;
        break;
      case 'rings':
        for (let R = 120, i = 0; R < 420; R += 30, i++) p += E('circle', { cx: CX, cy: 220, r: R, 'stroke-width': i % 2 ? 2 : 7 });
        p = `<g fill="none" stroke="${W}" opacity="0.3">${p}</g>`;
        break;
      case 'diamonds':
        for (let y = 0; y < 560; y += 56) for (let x = 0; x < 560; x += 56) p += E('path', { d: `M${x} ${y - 28} L${x + 28} ${y} L${x} ${y + 28} L${x - 28} ${y}Z` });
        p = `<g fill="none" stroke="${W}" stroke-width="2" opacity="0.4">${p}</g>`;
        for (let y = 28; y < 560; y += 56) for (let x = 28; x < 560; x += 56) p += E('circle', { cx: x, cy: y, r: 3, fill: W, opacity: 0.5 });
        break;
      case 'petals':
        for (let i = 0; i < 30; i++) {
          const x = r.range(0, 512), y = r.range(0, 512), sc = r.range(0.7, 1.6), rot = r.range(0, 360);
          p += E('path', { d: 'M0 -9 L2.4 -11 C7 -7 7 3 0 9 C-7 3 -7 -7 -2.4 -11Z', transform: `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`, opacity: f(r.range(0.5, 0.9)) });
        }
        p = `<g fill="${b.petal}">${p}</g>`;
        break;
      case 'halftone':
        for (let y = 8; y < 512; y += 18) for (let x = 8; x < 512; x += 18) {
          const rr = Math.max(0, ((x + y) / 1024) * 6 - 0.6);
          if (rr > 0.4) p += E('circle', { cx: x, cy: y, r: rr });
        }
        p = `<g fill="${W}" opacity="0.45">${p}</g>`;
        break;
      case 'confetti': {
        const cols = [b.c3, W, b.petal];
        for (let i = 0; i < 46; i++) {
          const x = r.range(0, 512), y = r.range(0, 512), rot = r.range(0, 180);
          p += E('rect', { x: -5, y: -2, width: r.range(7, 12), height: 4, rx: 2, fill: r.pick(cols), transform: `translate(${f(x)} ${f(y)}) rotate(${f(rot)})`, opacity: 0.75 });
        }
        break;
      }
    }
    s += p;
    s += E('circle', { cx: CX, cy: 250, r: 230, fill: A.rad(ctx, [[0, '#ffffff', 0.6], [0.6, '#ffffff', 0.22], [1, '#ffffff', 0]], CX, 250, 230) });
    // a few sparkles around the head
    for (let i = 0; i < 4; i++) {
      const a = r.range(0, Math.PI * 2), R = r.range(150, 200);
      const x = CX + Math.cos(a) * R * 1.05, y = 200 + Math.sin(a) * R * 0.8;
      s += E('path', { d: A.sparkleD(x, y, r.range(7, 12), 2), fill: '#fff', opacity: 0.9 });
    }
    s += E('rect', { x: 12, y: 12, width: 488, height: 488, rx: 26, fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: 0.55 });
    return s;
  };
})();
