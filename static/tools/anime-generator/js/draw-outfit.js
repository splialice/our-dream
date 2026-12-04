/* Outfits (original designs). MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { CX, E, f, pt } = A;
  const m = (x) => 2 * CX - x;
  const S = A.S;

  function shoulder(e, nx, ny) {
    return [
      [[nx + 26, ny + 13], [CX + 116 + e, 384 - e * 0.6], [CX + 150 + e, 398 - e * 0.6]],
      [[CX + 184 + e, 411 - e * 0.3], [CX + 201 + e, 450], [CX + 205 + e, 522]],
    ];
  }
  /** Torso silhouette; `neck` must run from (nx,ny) to (mirror nx, ny). */
  function torsoD(e, nx, ny, neck) {
    const segs = shoulder(e, nx, ny);
    const r = A.revSegs([nx, ny], segs);
    return `M${pt(r.start)}` + A.segsD(r.segs) + neck + A.segsD(A.mirSegs(segs)) + 'Z';
  }
  const crew = (nx, ny, d) => ` C${f(nx)} ${f(ny + d)} ${f(m(nx))} ${f(ny + d)} ${f(m(nx))} ${f(ny)}`;
  const vneck = (nx, ny, vx, vy) => ` L${f(vx)} ${f(vy)} L${f(m(nx))} ${f(ny)}`;
  A.torsoD = torsoD;

  function sideShade(ctx, d) {
    return E('path', { d, fill: A.lin(ctx, [[0, '#1a1030', 0.2], [0.25, '#1a1030', 0], [0.75, '#1a1030', 0], [1, '#1a1030', 0.2]], CX - 210, 0, CX + 210, 0) });
  }
  const shadowCopy = (d, dy) => E('path', { d, fill: '#1a1030', opacity: 0.13, transform: `translate(0 ${dy || 5})` });

  /** Ribbon bow, centered at (x,y). col = {fill, shade, line} */
  A.bow = function (x, y, sc, rot, col, tails) {
    const sw = 1.7 / sc;
    const loop = (k) => `M0 0 C${6 * k} -14 ${26 * k} -21 ${33 * k} -11 C${37 * k} -3 ${35 * k} 8 ${28 * k} 12 C${20 * k} 16 ${8 * k} 8 0 0Z`;
    const tail = (k) => `M${2 * k} 4 C${6 * k} 14 ${10 * k} 25 ${17 * k} 35 L${10 * k} 33 L${7 * k} 40 C${2 * k} 29 ${-1 * k} 17 ${-1 * k} 6Z`;
    let s = '';
    if (tails) s += E('path', Object.assign({ d: tail(-1) }, S(col.shade, col.line, sw))) + E('path', Object.assign({ d: tail(1) }, S(col.shade, col.line, sw)));
    for (const k of [-1, 1]) {
      s += E('path', Object.assign({ d: loop(k) }, S(col.fill, col.line, sw)));
      s += E('path', { d: `M${4 * k} -1 C${11 * k} -7 ${20 * k} -10 ${27 * k} -8`, fill: 'none', stroke: col.shade, 'stroke-width': 2.2 / sc, 'stroke-linecap': 'round' });
      s += E('path', { d: `M${5 * k} 3 C${12 * k} 7 ${19 * k} 9 ${25 * k} 8`, fill: 'none', stroke: col.shade, 'stroke-width': 1.6 / sc, 'stroke-linecap': 'round', opacity: 0.7 });
    }
    s += E('rect', Object.assign({ x: -6.5, y: -7, width: 13, height: 14, rx: 4.5 }, S(col.fill, col.line, sw)));
    s += E('path', { d: 'M-3 -4 L-3 4', stroke: col.shade, 'stroke-width': 1.5 / sc, 'stroke-linecap': 'round' });
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">${s}</g>`;
  };

  A.OUTFITS = {
    sailor: {
      name: 'Sailor Uniform', title: 'Transfer Student', collarbone: true,
      front(ctx, P) {
        const o = P.o;
        const torso = torsoD(4, CX + 28, 366, vneck(CX + 28, 366, CX, 440));
        let s = E('path', Object.assign({ d: torso }, S(o.l, o.lLine)));
        s += sideShade(ctx, torso);
        s += E('path', Object.assign({ d: `M${CX - 11} 413 L${CX + 11} 413 L${CX} 440Z` }, S(o.l, o.lLine, 1.4)));
        s += E('path', { d: `M${CX - 8} 419 L${CX + 8} 419`, stroke: o.p, 'stroke-width': 2 });
        const collar = `M${CX - 28} 364 C${CX - 70} 372 ${CX - 125} 381 ${CX - 152} 397 L${CX} 484 L${CX + 152} 397 C${CX + 125} 381 ${CX + 70} 372 ${CX + 28} 364 L${CX} 440Z`;
        s += shadowCopy(collar, 5);
        s += E('path', Object.assign({ d: collar }, S(o.p, o.pLine)));
        s += E('path', { d: `M${CX - 130} 400.4 L${CX} 474.8 L${CX + 130} 400.4`, fill: 'none', stroke: o.l, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
        s += E('path', { d: `M${CX - 116} 400.6 L${CX} 467 L${CX + 116} 400.6`, fill: 'none', stroke: o.l, 'stroke-width': 1.6, 'stroke-linejoin': 'round' });
        s += A.bow(CX, 449, 1.05, 0, { fill: o.a, shade: o.aS, line: o.aLine }, true);
        return s;
      },
    },
    blazer: {
      name: 'Academy Blazer', title: 'Student Council Member',
      front(ctx, P, T) {
        const o = P.o;
        let s = E('path', Object.assign({ d: torsoD(2, CX + 26, 352, crew(CX + 26, 352, 12)) }, S(o.l, o.lLine)));
        if (T.outfit.tie === 'tie') {
          s += E('path', Object.assign({ d: `M${CX - 6} 386 L${CX + 6} 386 L${CX + 13} 470 L${CX} 492 L${CX - 13} 470Z` }, S(o.a, o.aLine, 1.6)));
          for (let k = 0; k < 4; k++) s += E('path', { d: `M${CX - 9} ${404 + k * 20} L${CX + 10} ${394 + k * 20}`, stroke: o.aS, 'stroke-width': 3, opacity: 0.8 });
          s += E('path', Object.assign({ d: `M${CX - 8} 373 L${CX + 8} 373 L${CX + 6} 387 L${CX - 6} 387Z` }, S(o.a, o.aLine, 1.6)));
        }
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          s += E('path', Object.assign({ d: `M${X(2)} 371 L${X(26)} 352 L${X(39)} 377 L${X(13)} 394Z` }, S(o.l, o.lLine, 1.6)));
        }
        const blazer = torsoD(6, CX + 42, 372, ` L${CX + 8} 530 L${CX - 8} 530 L${CX - 42} 372`);
        s += E('path', Object.assign({ d: blazer }, S(o.p, o.pLine)));
        s += sideShade(ctx, blazer);
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          const lapel = `M${X(41)} 371 L${X(20)} 472 L${X(51)} 428 L${X(45)} 418 L${X(67)} 403 L${X(60)} 380Z`;
          s += shadowCopy(lapel, 3);
          s += E('path', Object.assign({ d: lapel }, S(o.pL, o.pLine, 1.7)));
        }
        if (T.outfit.tie !== 'tie') s += A.bow(CX, 384, 0.72, 0, { fill: o.a, shade: o.aS, line: o.aLine }, true);
        // crest
        const ex = CX + 98, ey = 455;
        s += E('path', Object.assign({ d: `M${ex - 9} ${ey - 10} L${ex + 9} ${ey - 10} L${ex + 9} ${ey + 2} Q${ex + 9} ${ey + 10} ${ex} ${ey + 14} Q${ex - 9} ${ey + 10} ${ex - 9} ${ey + 2}Z` }, S(o.metal, o.metalLine, 1.5)));
        s += E('path', { d: A.sparkleD(ex, ey + 1, 6, 1.6), fill: o.p });
        s += E('path', { d: `M${CX + 70} 486 L${CX + 128} 481`, stroke: o.pLine, 'stroke-width': 1.6, 'stroke-linecap': 'round' });
        return s;
      },
    },
    hoodie: {
      name: 'Cozy Hoodie', title: 'Night-owl Streamer',
      back(ctx, P) {
        const o = P.o;
        return E('path', Object.assign({ d: `M${CX - 102} 404 C${CX - 114} 345 ${CX - 64} 316 ${CX} 314 C${CX + 64} 316 ${CX + 114} 345 ${CX + 102} 404Z` }, S(o.pS, o.pLine)));
      },
      front(ctx, P) {
        const o = P.o;
        const torso = torsoD(8, CX + 36, 372, crew(CX + 36, 372, 22));
        let s = E('path', Object.assign({ d: torso }, S(o.p, o.pLine)));
        s += sideShade(ctx, torso);
        const rim = `M${CX - 86} 378 C${CX - 76} 438 ${CX + 76} 438 ${CX + 86} 378 L${CX + 54} 372 C${CX + 48} 404 ${CX - 48} 404 ${CX - 54} 372Z`;
        s += shadowCopy(rim, 4);
        s += E('path', Object.assign({ d: rim }, S(o.pL, o.pLine)));
        for (const k of [-1, 1]) {
          const x = CX + k * 16;
          s += E('circle', { cx: x, cy: 418, r: 2.6, fill: o.pLine });
          s += E('path', { d: `M${x} 418 Q${x + k * -3} 452 ${x + k * 2} 482`, fill: 'none', stroke: o.l, 'stroke-width': 3.2, 'stroke-linecap': 'round' });
          s += E('rect', Object.assign({ x: x + k * 2 - 2.5, y: 480, width: 5, height: 10, rx: 2 }, S(o.metal, o.metalLine, 1)));
        }
        s += E('path', Object.assign({ d: A.sparkleD(CX + 84, 470, 15, 4) }, S(o.a, o.aLine, 1.5)));
        s += E('path', { d: A.sparkleD(CX + 108, 455, 6, 1.6), fill: o.a });
        return s;
      },
    },
    knit: {
      name: 'Off-shoulder Knit', title: 'Café Idol', collarbone: true, necklace: true,
      front(ctx, P) {
        const o = P.o;
        let s = '';
        for (const k of [-1, 1]) s += E('path', { d: `M${CX + k * 98} 384 L${CX + k * 103} 436`, stroke: o.a, 'stroke-width': 3, 'stroke-linecap': 'round' });
        const top = [[CX - 196, 428], [CX - 104, 448], [CX + 104, 448], [CX + 196, 428]];
        const sw = `M${pt(top[0])} C${pt(top[1])} ${pt(top[2])} ${pt(top[3])} C${CX + 200} 440 ${CX + 204} 470 ${CX + 207} 522 L${CX - 207} 522 C${CX - 204} 470 ${CX - 200} 440 ${CX - 196} 428Z`;
        s += E('path', Object.assign({ d: sw }, S(o.knit, o.pLine)));
        s += sideShade(ctx, sw);
        // ribbed band
        const band = `M${pt(top[0])} C${pt(top[1])} ${pt(top[2])} ${pt(top[3])} L${CX + 197} 448 C${CX + 104} 468 ${CX - 104} 468 ${CX - 197} 448Z`;
        s += E('path', Object.assign({ d: band }, S(o.knitS, o.pLine, 1.6)));
        for (let i = 1; i < 40; i++) {
          const t = i / 40, p = A.bez(top, t);
          s += E('path', { d: `M${f(p[0])} ${f(p[1] + 2)} l0 16`, stroke: o.pLine, 'stroke-width': 1, opacity: 0.35 });
        }
        // knit cable pattern
        for (const k of [-1, 1]) {
          const x = CX + k * 70;
          for (let y = 478; y < 522; y += 14) s += E('path', { d: `M${x - 6} ${y} q6 7 12 0 M${x - 6} ${y + 7} q6 -7 12 0`, fill: 'none', stroke: o.knitS, 'stroke-width': 2.2, 'stroke-linecap': 'round' });
        }
        return s;
      },
    },
    gothic: {
      name: 'Gothic Frill Dress', title: 'Moonlit Doll',
      front(ctx, P) {
        const o = P.o;
        const torso = torsoD(4, CX + 27, 358, crew(CX + 27, 358, 10));
        let s = E('path', Object.assign({ d: torso }, S(o.goth, o.gothLine)));
        s += sideShade(ctx, torso);
        // lacing
        for (let y = 440; y < 520; y += 16) {
          s += E('path', { d: `M${CX - 9} ${y} L${CX + 9} ${y + 16} M${CX + 9} ${y} L${CX - 9} ${y + 16}`, stroke: o.a, 'stroke-width': 1.8 });
          s += E('circle', { cx: CX - 10, cy: y, r: 2, fill: o.metal }) + E('circle', { cx: CX + 10, cy: y, r: 2, fill: o.metal });
        }
        // shoulder frills
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          s += E('path', { d: `M${X(118)} 392 Q${X(150)} 386 ${X(178)} 408`, fill: 'none', stroke: o.l, 'stroke-width': 6, 'stroke-dasharray': '0 7', 'stroke-linecap': 'round' });
        }
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          const flap = `M${X(2)} 368 C${X(20)} 362 ${X(62)} 362 ${X(84)} 380 C${X(88)} 404 ${X(62)} 426 ${X(30)} 423 C${X(14)} 421 ${X(4)} 406 ${X(2)} 390Z`;
          s += shadowCopy(flap, 4);
          s += E('path', { d: flap, fill: 'none', stroke: o.l, 'stroke-width': 7, 'stroke-dasharray': '0 6.5', 'stroke-linecap': 'round' });
          s += E('path', Object.assign({ d: flap }, S(o.l, o.lLine, 1.6)));
          s += E('path', { d: `M${X(14)} 392 C${X(30)} 384 ${X(56)} 384 ${X(70)} 392`, fill: 'none', stroke: o.lLine, 'stroke-width': 1, opacity: 0.4 });
        }
        s += A.bow(CX, 400, 0.95, 0, { fill: o.a, shade: o.aS, line: o.aLine }, true);
        s += E('circle', Object.assign({ cx: CX, cy: 400, r: 4 }, S(o.metal, o.metalLine, 1)));
        return s;
      },
    },
    mage: {
      name: 'Arcane Mage Cloak', title: 'Starlight Sorceress', highNeck: false,
      back(ctx, P) {
        const o = P.o;
        let s = '';
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          const d = `M${X(26)} 374 C${X(46)} 350 ${X(64)} 322 ${X(88)} 300 C${X(104)} 330 ${X(110)} 366 ${X(100)} 394Z`;
          s += E('path', Object.assign({ d }, S(o.pS, o.metal, 3)));
          s += E('path', { d: `M${X(40)} 370 C${X(56)} 348 ${X(72)} 330 ${X(88)} 314`, fill: 'none', stroke: o.p, 'stroke-width': 2, opacity: 0.6 });
        }
        return s;
      },
      front(ctx, P) {
        const o = P.o;
        let s = E('path', Object.assign({ d: torsoD(2, CX + 26, 356, crew(CX + 26, 356, 12)) }, S(o.l, o.lLine)));
        s += E('path', { d: `M${CX} 372 L${CX} 522`, stroke: o.metal, 'stroke-width': 2 });
        for (let y = 440; y < 520; y += 26) s += E('path', Object.assign({ d: `M${CX} ${y - 6} L${CX + 5} ${y} L${CX} ${y + 6} L${CX - 5} ${y}Z` }, S(o.metal, o.metalLine, 1)));
        const neck = ` C${CX + 30} 420 ${CX + 46} 470 ${CX + 52} 530 L${CX - 52} 530 C${CX - 46} 470 ${CX - 30} 420 ${CX - 30} 370`;
        const cloak = torsoD(10, CX + 30, 370, neck);
        s += E('path', Object.assign({ d: cloak }, S(o.p, o.pLine)));
        s += sideShade(ctx, cloak);
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          s += E('path', { d: `M${X(31)} 370 C${X(31)} 420 ${X(47)} 470 ${X(53)} 530`, fill: 'none', stroke: o.metal, 'stroke-width': 5 });
          s += E('path', { d: `M${X(38)} 372 C${X(38)} 420 ${X(54)} 470 ${X(60)} 530`, fill: 'none', stroke: o.metalLine, 'stroke-width': 1, opacity: 0.6 });
          // star embroidery
          s += E('path', { d: A.sparkleD(CX + k * 110, 470, 9, 2.4), fill: o.metal, opacity: 0.9 });
          s += E('path', { d: A.sparkleD(CX + k * 132, 440, 5, 1.4), fill: o.metal, opacity: 0.8 });
        }
        s += E('path', { d: `M${CX - 36} 400 Q${CX} 420 ${CX + 36} 400`, fill: 'none', stroke: o.metal, 'stroke-width': 2 });
        for (const k of [-1, 1]) s += E('circle', Object.assign({ cx: CX + k * 36, cy: 400, r: 6 }, S(o.metal, o.metalLine, 1.4)));
        const gem = A.rad(ctx, [[0, '#ffffff'], [0.35, o.a], [1, o.aS]], CX - 3, 409, 14);
        s += E('path', Object.assign({ d: `M${CX} 400 L${CX + 9} 412 L${CX} 426 L${CX - 9} 412Z` }, S(gem, o.metal, 2)));
        return s;
      },
    },
    kimono: {
      name: 'Floral Kimono', title: 'Festival Maiden', collarbone: true,
      front(ctx, P) {
        const o = P.o;
        const torso = torsoD(4, CX + 30, 366, ` L${CX - 12} 482 L${CX - 30} 366`);
        let s = E('path', Object.assign({ d: torso }, S(o.p, o.pLine)));
        // floral pattern
        const pid = ctx.id('p');
        const petal = (a) => `<ellipse cx="0" cy="-4.2" rx="2.6" ry="4" transform="rotate(${a})"/>`;
        ctx.def(`<pattern id="${pid}" patternUnits="userSpaceOnUse" width="46" height="40"><g fill="${o.pL}" opacity="0.75"><g transform="translate(10 10)">${[0, 72, 144, 216, 288].map(petal).join('')}<circle r="1.8" fill="${o.a}"/></g><g transform="translate(33 30) scale(0.7)">${[0, 72, 144, 216, 288].map(petal).join('')}<circle r="1.8" fill="${o.a}"/></g></g></pattern>`);
        s += E('path', { d: torso, fill: `url(#${pid})` });
        s += sideShade(ctx, torso);
        // collars: left lapel under, right lapel over (wearer's left over right)
        s += E('path', { d: `M${CX - 24} 366 L${CX - 8} 474`, stroke: '#fbfaf7', 'stroke-width': 10 });
        s += E('path', { d: `M${CX - 33} 368 L${CX - 15} 482`, stroke: o.pS, 'stroke-width': 6 });
        s += E('path', { d: `M${CX + 24} 364 L${CX - 16} 476`, stroke: '#fbfaf7', 'stroke-width': 10 });
        s += E('path', { d: `M${CX + 33} 367 L${CX - 9} 486`, stroke: o.pS, 'stroke-width': 6 });
        s += E('path', { d: `M${CX + 19} 362 L${CX - 21} 474`, stroke: o.pLine, 'stroke-width': 1.2, opacity: 0.6 });
        // obi
        const clipT = A.clip(ctx, `<path d="${torso}"/>`);
        s += `<g clip-path="${clipT}">` +
          E('rect', Object.assign({ x: CX - 230, y: 490, width: 460, height: 40 }, S(o.a, o.aLine, 2))) +
          E('path', { d: `M${CX - 230} 503 L${CX + 230} 503`, stroke: o.l, 'stroke-width': 3 }) +
          E('path', { d: `M${CX - 230} 503 L${CX + 230} 503`, stroke: o.metal, 'stroke-width': 3, 'stroke-dasharray': '6 6' }) +
          '</g>';
        return s;
      },
    },
    knight: {
      name: 'Knight Armor', title: 'Royal Knight', highNeck: true,
      back(ctx, P) {
        const o = P.o;
        return E('path', Object.assign({ d: torsoD(16, CX + 34, 368, crew(CX + 34, 368, 12)) }, S(o.a, o.aLine)));
      },
      front(ctx, P) {
        const o = P.o;
        const metal = A.lin(ctx, [[0, '#f6f8fc'], [0.45, '#c3cbd8'], [1, '#8a93a6']], 0, 390, 0, 522);
        const metalLine = '#4a5266';
        let s = E('path', Object.assign({ d: torsoD(3, CX + 28, 362, crew(CX + 28, 362, 12)) }, S(o.p, o.pLine)));
        const plate = `M${CX - 120} 522 C${CX - 122} 460 ${CX - 106} 416 ${CX - 60} 404 C${CX - 30} 413 ${CX + 30} 413 ${CX + 60} 404 C${CX + 106} 416 ${CX + 122} 460 ${CX + 120} 522Z`;
        s += E('path', Object.assign({ d: plate }, S(metal, metalLine)));
        s += E('path', { d: `M${CX - 60} 404 C${CX - 30} 413 ${CX + 30} 413 ${CX + 60} 404`, fill: 'none', stroke: o.metal, 'stroke-width': 4 });
        s += E('path', { d: `M${CX} 414 L${CX} 522`, stroke: metalLine, 'stroke-width': 1.4, opacity: 0.6 });
        s += E('path', { d: `M${CX - 80} 430 C${CX - 92} 460 ${CX - 94} 490 ${CX - 92} 522`, fill: 'none', stroke: '#ffffff', 'stroke-width': 3, opacity: 0.6 });
        const gem = A.rad(ctx, [[0, '#ffffff'], [0.35, o.a], [1, o.aS]], CX - 3, 440, 14);
        s += E('path', Object.assign({ d: A.sparkleD(CX, 446, 16, 5) }, S(o.metal, o.metalLine, 1.5)));
        s += E('circle', Object.assign({ cx: CX, cy: 446, r: 6 }, S(gem, o.metalLine, 1.2)));
        // gorget
        const gorget = `M${CX - 30} 344 C${CX - 30} 362 ${CX - 38} 378 ${CX - 50} 390 L${CX + 50} 390 C${CX + 38} 378 ${CX + 30} 362 ${CX + 30} 344 Q${CX} 354 ${CX - 30} 344Z`;
        s += E('path', Object.assign({ d: gorget }, S(A.lin(ctx, [[0, '#eef1f7'], [1, '#9aa3b5']], 0, 344, 0, 390), metalLine)));
        s += E('path', { d: `M${CX - 34} 372 Q${CX} 384 ${CX + 34} 372`, fill: 'none', stroke: metalLine, 'stroke-width': 1.2, opacity: 0.6 });
        // pauldrons
        for (const k of [-1, 1]) {
          const X = (u) => f(CX + k * u);
          for (let i = 2; i >= 0; i--) {
            const dy = i * 17;
            const d = `M${X(96 + i * 6)} ${400 + dy} C${X(122 + i * 4)} ${372 + dy} ${X(186)} ${374 + dy} ${X(215)} ${420 + dy} C${X(198)} ${431 + dy} ${X(142 + i * 4)} ${421 + dy} ${X(96 + i * 6)} ${417 + dy}Z`;
            s += E('path', Object.assign({ d }, S(A.lin(ctx, [[0, '#f6f8fc'], [1, '#97a0b3']], 0, 372 + dy, 0, 431 + dy), metalLine)));
            s += E('path', { d: `M${X(104 + i * 6)} ${410 + dy} C${X(140)} ${416 + dy} ${X(184)} ${420 + dy} ${X(205)} ${422 + dy}`, fill: 'none', stroke: o.metal, 'stroke-width': 2.4 });
          }
        }
        return s;
      },
    },
  };
})();
