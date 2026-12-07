/* Pixel Dango — flavors, seeds, pixel ball renderer and dango grid builder.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const PD = (window.PD = window.PD || {});

  // id, English name, Chinese name, base, light, shade, outline
  const RAW = [
    ['pink', 'Hanami Pink', '花见粉', '#ff9fbd', '#ffd3e1', '#e9769b', '#b24a6d'],
    ['white', 'Milk White', '牛奶白', '#fff4ea', '#ffffff', '#e3d3c6', '#a8917f'],
    ['green', 'Matcha Green', '抹茶绿', '#9bd37a', '#cdeeb0', '#74b05a', '#437a3a'],
    ['mitarashi', 'Mitarashi', '酱油烤团子', '#c9843f', '#e7b26b', '#9c5f26', '#5e3411'],
    ['redbean', 'Red Bean', '红豆', '#a8404a', '#d36f76', '#7c2831', '#471018'],
    ['sakura', 'Sakura', '樱花', '#ffc4d6', '#ffe6ee', '#f09ab5', '#b8587b'],
    ['milk', 'Milk Tea', '奶茶', '#e8cfae', '#f6e6cf', '#c9a97f', '#84613a'],
    ['berry', 'Berry', '莓果', '#c95ad6', '#e69bef', '#9a39a8', '#5e1c6a'],
    ['soda', 'Soda Blue', '汽水蓝', '#7ed3f0', '#c2eefb', '#4fb0d6', '#2a6f8e'],
    ['midnight', 'Midnight', '夜空', '#4a4e8f', '#7a7fc4', '#2f3266', '#171a3d'],
    ['star', 'Star Gold', '星光金', '#ffd95a', '#fff0a8', '#e5b230', '#9b6d0b'],
    ['sesame', 'Black Sesame', '黑芝麻', '#5b5560', '#8a8491', '#3a353f', '#1c181f'],
  ];
  PD.FLAVORS = RAW.map((a) => ({
    id: a[0], name: { en: a[1], zh: a[2] }, base: a[3], light: a[4], shade: a[5], line: a[6],
  }));
  PD.FACES = ['smile', 'blush', 'sleepy', 'wink', 'sparkle', 'none'];
  PD.STICKS = ['bamboo', 'pointed', 'ribbon', 'dark'];
  PD.DECOS = ['petal', 'bow', 'steam']; // bit values 1, 2, 4
  PD.BG_IDS = ['none', 'cream', 'sakura', 'mint', 'sky', 'lilac', 'night'];
  PD.BGS = [null, '#fff6e3', '#ffe3ee', '#dff5e4', '#d9efff', '#ece3ff', '#232647'];

  PD.PRESETS = [
    { id: 'hanami', balls: [0, 1, 2], face: 0, stick: 0, deco: 1, bg: 1 },
    { id: 'mitarashi', balls: [3, 3, 3], face: 1, stick: 0, deco: 4, bg: 1 },
    { id: 'matchaRed', balls: [2, 1, 4], face: 0, stick: 0, deco: 0, bg: 3 },
    { id: 'sakuraMilk', balls: [5, 6, 5], face: 3, stick: 0, deco: 3, bg: 2 },
    { id: 'berrySoda', balls: [7, 8, 7], face: 4, stick: 2, deco: 0, bg: 5 },
    { id: 'midnight', balls: [9, 10, 9], face: 2, stick: 3, deco: 0, bg: 6 },
  ];

  // ------------------------------------------------------------ seeds
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  PD.encodeSeed = function (st) {
    let n = (st.size === 32 ? 1 : 0) | (st.balls[0] << 1) | (st.balls[1] << 5) | (st.balls[2] << 9)
      | (st.face << 13) | (st.stick << 16) | (st.deco << 18) | (st.bg << 21);
    let s = '';
    for (let i = 0; i < 5; i++) { s += ALPHA[n & 31]; n >>>= 5; }
    return s;
  };

  PD.decodeSeed = function (code) {
    if (!/^[A-HJ-NP-Z2-9]{5}$/.test(code)) return null;
    let n = 0;
    for (let i = 0; i < 5; i++) n += ALPHA.indexOf(code[i]) * Math.pow(32, i);
    if (n >= 16777216) return null;
    const st = {
      size: (n & 1) ? 32 : 16,
      balls: [(n >> 1) & 15, (n >> 5) & 15, (n >> 9) & 15],
      face: (n >> 13) & 7, stick: (n >> 16) & 3, deco: (n >> 18) & 7, bg: (n >> 21) & 7,
    };
    if (st.balls.some((b) => b >= PD.FLAVORS.length) || st.face >= PD.FACES.length || st.bg >= PD.BGS.length) return null;
    return st;
  };

  function stateFromRng(rnd, size) {
    const nF = PD.FLAVORS.length;
    const pick = (n) => Math.floor(rnd() * n);
    const mode = rnd();
    const a = pick(nF), b = pick(nF), c = pick(nF);
    const balls = mode < 0.5 ? [a, b, c] : mode < 0.75 ? [a, a, a] : [a, b, a];
    const faceRoll = rnd();
    return {
      size, balls,
      face: faceRoll < 0.07 ? 5 : pick(5),
      stick: pick(PD.STICKS.length),
      deco: pick(8) & pick(8),
      bg: pick(PD.BGS.length),
    };
  }

  PD.randomState = function (size) {
    const a = new Uint32Array(1);
    (window.crypto || { getRandomValues: (x) => { x[0] = Math.random() * 4294967296; return x; } }).getRandomValues(a);
    return stateFromRng(mulberry32(a[0]), size);
  };

  /** Seed code (5 chars) or any phrase. */
  PD.parseSeed = function (input, size) {
    const raw = String(input == null ? '' : input).trim();
    const code = raw.toUpperCase().replace(/[\s-]+/g, '');
    return PD.decodeSeed(code) || stateFromRng(mulberry32(hashStr(raw)), size || 16);
  };

  // ------------------------------------------------------------ pixel art
  /** Paint one shaded, outlined pixel ball. set(x, y, color). */
  PD.paintBall = function (set, cx, cy, r, fl) {
    const inside = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; return dx * dx + dy * dy <= r * r; };
    const hlx = cx - r * 0.42, hly = cy - r * 0.42, hlr = Math.max(0.9, r * 0.26);
    const x0 = Math.floor(cx - r - 1), x1 = Math.ceil(cx + r + 1);
    const y0 = Math.floor(cy - r - 1), y1 = Math.ceil(cy + r + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        if (!inside(x, y)) continue;
        let c = fl.base;
        if (!(inside(x + 1, y) && inside(x - 1, y) && inside(x, y + 1) && inside(x, y - 1))) {
          c = fl.line;
        } else {
          const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
          if (dx * 0.75 + dy * 0.66 > r * 0.52) c = fl.shade;
          const hx = x + 0.5 - hlx, hy = y + 0.5 - hly;
          if (hx * hx + hy * hy <= hlr * hlr) c = fl.light;
        }
        set(x, y, c);
      }
    }
  };

  const TOK = { E: '#3b2a35', W: '#ffffff', P: '#ff7b9c', M: '#7b2d45' };
  const FACE = {
    big: {
      smile: [[-3, -2, 'E'], [-3, -1, 'E'], [2, -2, 'E'], [2, -1, 'E'], [-2, 0, 'M'], [1, 0, 'M'], [-1, 1, 'M'], [0, 1, 'M']],
      blush: [[-3, -2, 'E'], [-3, -1, 'E'], [2, -2, 'E'], [2, -1, 'E'], [-4, 0, 'P'], [-3, 0, 'P'], [2, 0, 'P'], [3, 0, 'P'], [-1, 1, 'M'], [0, 1, 'M']],
      sleepy: [[-4, -1, 'E'], [-3, -1, 'E'], [2, -1, 'E'], [3, -1, 'E'], [-1, 1, 'M'], [0, 1, 'M'], [-1, 2, 'M'], [0, 2, 'M']],
      wink: [[-3, -2, 'E'], [-3, -1, 'E'], [1, -1, 'E'], [2, -2, 'E'], [3, -1, 'E'], [-2, 0, 'M'], [1, 0, 'M'], [-1, 1, 'M'], [0, 1, 'M']],
      sparkle: [[-4, -2, 'E'], [-3, -2, 'W'], [-4, -1, 'E'], [-3, -1, 'E'], [2, -2, 'W'], [3, -2, 'E'], [2, -1, 'E'], [3, -1, 'E'], [-2, 0, 'M'], [1, 0, 'M'], [-1, 1, 'M'], [0, 1, 'M']],
      none: [],
    },
    small: {
      smile: [[-2, -1, 'E'], [1, -1, 'E'], [-1, 1, 'M'], [0, 1, 'M']],
      blush: [[-2, -1, 'E'], [1, -1, 'E'], [-2, 0, 'P'], [1, 0, 'P'], [-1, 1, 'M'], [0, 1, 'M']],
      sleepy: [[-2, 0, 'E'], [1, 0, 'E']],
      wink: [[-2, -1, 'E'], [1, 0, 'E'], [-1, 1, 'M'], [0, 1, 'M']],
      sparkle: [[-2, -1, 'E'], [-2, 0, 'E'], [1, -1, 'E'], [1, 0, 'E'], [-1, 1, 'M'], [0, 1, 'M']],
      none: [],
    },
  };
  const BOW_BIG = ['.AA..AA.', 'AHAKKAHA', 'AAAKKAAA', '.AA..AA.'];
  const BOW_COL = { A: '#ff6b8a', K: '#c2415f', H: '#ffa6bb' };

  /** Build the base pixel grid (array of CSS colors or null) for a dango state. */
  PD.buildGrid = function (st) {
    const S = st.size, big = S === 32;
    const g = new Array(S * S).fill(null);
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < S && y < S) g[y * S + x] = c; };
    const cx = S / 2;
    const geo = big ? { r: 4.7, cys: [8.5, 16.5, 24.5], fy: 16 } : { r: 2.5, cys: [4, 8, 12], fy: 8 };

    // skewer
    const sk = PD.STICKS[st.stick];
    for (let y = big ? 1 : 0; y < S; y++) {
      if (sk === 'pointed' && y === S - 1) continue;
      const stripe = Math.floor(y / (big ? 2 : 1)) % 2;
      let a, b;
      if (sk === 'bamboo' || sk === 'pointed') { a = '#ecca92'; b = '#c9a066'; }
      else if (sk === 'ribbon') { a = stripe ? '#ffffff' : '#ff8fb0'; b = stripe ? '#e8e0e4' : '#e06a90'; }
      else { a = '#8a5a35'; b = '#6a4125'; }
      set(cx - 1, y, a); set(cx, y, b);
    }

    // dango, bottom to top
    for (let i = 2; i >= 0; i--) PD.paintBall(set, cx, geo.cys[i], geo.r, PD.FLAVORS[st.balls[i]]);

    // face on the middle dango
    const face = FACE[big ? 'big' : 'small'][PD.FACES[st.face]] || [];
    face.forEach((p) => set(cx + p[0], geo.fy + p[1], TOK[p[2]]));

    // extras
    if (st.deco & 1) { // sakura petals
      const pts = big ? [[5, 9], [26, 4], [4, 23], [25, 19], [7, 29]] : [[2, 2], [13, 5], [2, 12]];
      pts.forEach((p) => {
        set(p[0], p[1], '#ffb3cc');
        if (big) set(p[0] + 1, p[1] + 1, '#ff8db4');
      });
    }
    if (st.deco & 4) { // steam
      const w = big ? [[8, 6], [9, 5], [8, 4], [9, 3], [8, 2]] : [[3, 4], [4, 3], [3, 2]];
      w.forEach((p, i) => {
        const c = i % 2 ? '#e8eef8' : '#c6d3e8';
        set(p[0], p[1], c); set(S - 1 - p[0], p[1], c);
      });
    }
    if (st.deco & 2) { // bow on top of the skewer
      if (big) {
        BOW_BIG.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch !== '.') set(cx - 4 + rx, ry, BOW_COL[ch]); }));
      } else {
        set(cx - 2, 0, BOW_COL.A); set(cx - 1, 0, BOW_COL.K); set(cx, 0, BOW_COL.K); set(cx + 1, 0, BOW_COL.A);
      }
    }
    return g;
  };
})();
