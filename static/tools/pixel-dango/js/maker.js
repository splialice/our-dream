/* Pixel Dango Maker — interactive 16x16/32x32 pixel editor, presets, seeds, PNG/SVG export.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const PD = window.PD;

  function createMaker(opts) {
    const { t, getLang, showToast, onHeightChange } = opts;
    const $ = (id) => document.getElementById(id);

    const state = {
      dango: { size: 32, balls: [0, 1, 2], face: 0, stick: 0, deco: 1, bg: 1 },
      grid: [],
      tool: 'pen', // pen | eraser | picker
      brushColor: '#ff9fbd',
      showGrid: true,
      undo: [],
      redo: [],
      drawing: false,
      strokeDirty: false,
      history: [], // [{ seed, dataUrl, btn }]
    };

    const canvas = $('maker-canvas');
    const ctx = canvas.getContext('2d');
    const DISPLAY = 384; // divisible by 16 and 32
    canvas.width = DISPLAY;
    canvas.height = DISPLAY;

    function cloneGrid(g) { return g.slice(); }

    function pushUndo() {
      state.undo.push(cloneGrid(state.grid));
      if (state.undo.length > 40) state.undo.shift();
      state.redo.length = 0;
      syncUndoBtns();
    }

    function syncUndoBtns() {
      const u = $('btn-undo'), r = $('btn-redo');
      if (u) u.disabled = state.undo.length === 0;
      if (r) r.disabled = state.redo.length === 0;
    }

    function drawCanvas() {
      const S = state.dango.size;
      const cell = DISPLAY / S;
      const bgCol = PD.BGS[state.dango.bg];
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, DISPLAY, DISPLAY);

      // Background or checkerboard
      if (bgCol) {
        ctx.fillStyle = bgCol;
        ctx.fillRect(0, 0, DISPLAY, DISPLAY);
      } else {
        const chk = Math.max(8, cell / 2);
        for (let y = 0; y < DISPLAY; y += chk) {
          for (let x = 0; x < DISPLAY; x += chk) {
            ctx.fillStyle = ((x / chk + y / chk) & 1) ? '#f1ebf7' : '#ffffff';
            ctx.fillRect(x, y, chk, chk);
          }
        }
      }

      // Pixels
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const c = state.grid[y * S + x];
          if (c) {
            ctx.fillStyle = c;
            ctx.fillRect(x * cell, y * cell, cell, cell);
          }
        }
      }

      // Optional grid lines
      if (state.showGrid) {
        ctx.strokeStyle = bgCol === '#232647' ? 'rgba(255,255,255,0.14)' : 'rgba(60,40,85,0.11)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 1; i < S; i++) {
          const pos = Math.floor(i * cell) + 0.5;
          ctx.moveTo(pos, 0); ctx.lineTo(pos, DISPLAY);
          ctx.moveTo(0, pos); ctx.lineTo(DISPLAY, pos);
        }
        ctx.stroke();
      }
    }

    function renderToOffscreen(outSize, includeBg) {
      const S = state.dango.size;
      const off = document.createElement('canvas');
      off.width = outSize;
      off.height = outSize;
      const octx = off.getContext('2d');
      octx.imageSmoothingEnabled = false;
      const bgCol = PD.BGS[state.dango.bg];
      if (includeBg && bgCol) {
        octx.fillStyle = bgCol;
        octx.fillRect(0, 0, outSize, outSize);
      }
      const scale = outSize / S;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const c = state.grid[y * S + x];
          if (c) {
            octx.fillStyle = c;
            octx.fillRect(x * scale, y * scale, scale, scale);
          }
        }
      }
      return off;
    }

    function updateHistoryCurrent(seed) {
      const wrap = $('history-list');
      if (!wrap) return;
      wrap.querySelectorAll('.history-item').forEach((btn) => {
        btn.classList.toggle('is-current', btn.dataset.seed === seed);
      });
    }

    function pushHistory(seed) {
      const wrap = $('history-list');
      if (!wrap) return;
      const existing = state.history.find((h) => h.seed === seed);
      if (existing) {
        updateHistoryCurrent(seed);
        return;
      }
      const thumbUrl = renderToOffscreen(64, true).toDataURL('image/png');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'history-item is-current';
      btn.dataset.seed = seed;
      btn.title = seed;
      btn.setAttribute('aria-label', seed);
      const img = document.createElement('img');
      img.src = thumbUrl;
      img.alt = seed;
      img.decoding = 'async';
      btn.appendChild(img);
      btn.addEventListener('click', () => applyDango(PD.parseSeed(seed, state.dango.size)));

      state.history.unshift({ seed, thumbUrl, btn });
      wrap.prepend(btn);
      if (state.history.length > 8) {
        const old = state.history.pop();
        if (old.btn && old.btn.parentNode) old.btn.remove();
      }
      updateHistoryCurrent(seed);
    }

    function syncControls() {
      const d = state.dango;
      document.querySelectorAll('[data-res]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.res) === d.size);
      });
      const nativeLbl = $('native-size-label');
      if (nativeLbl) nativeLbl.textContent = `${d.size}×${d.size}`;

      [0, 1, 2].forEach((idx) => {
        const sel = $('ball-sel-' + idx);
        if (sel) sel.value = String(d.balls[idx]);
      });
      document.querySelectorAll('[data-face]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.face) === d.face);
      });
      document.querySelectorAll('[data-stick]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.stick) === d.stick);
      });
      document.querySelectorAll('[data-deco]').forEach((b) => {
        const bit = Number(b.dataset.deco);
        b.classList.toggle('is-active', Boolean(d.deco & bit));
      });
      document.querySelectorAll('[data-bg]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.bg) === d.bg);
      });
      const seed = PD.encodeSeed(d);
      const inp = $('seed-input');
      if (inp) inp.value = seed;
    }

    function applyDango(next, opts) {
      opts = opts || {};
      state.dango = {
        size: next.size === 32 ? 32 : 16,
        balls: next.balls.slice(0, 3),
        face: next.face,
        stick: next.stick,
        deco: next.deco,
        bg: next.bg,
      };
      state.grid = PD.buildGrid(state.dango);
      state.undo.length = 0;
      state.redo.length = 0;
      syncUndoBtns();
      drawCanvas();
      syncControls();
      const seed = PD.encodeSeed(state.dango);
      requestAnimationFrame(() => pushHistory(seed));
      if (opts.notify) onHeightChange();
    }

    function populateFlavorSelects() {
      const lang = getLang();
      [0, 1, 2].forEach((idx) => {
        const sel = $('ball-sel-' + idx);
        if (!sel) return;
        const cur = String(state.dango.balls[idx]);
        sel.innerHTML = PD.FLAVORS.map((f, i) => `<option value="${i}">${f.name[lang]}</option>`).join('');
        sel.value = cur;
      });
    }

    function setBrushColor(hex) {
      state.brushColor = hex;
      const sw = $('brush-color');
      if (sw) sw.value = hex;
      document.querySelectorAll('[data-swatch]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.swatch.toLowerCase() === hex.toLowerCase());
      });
    }

    function setTool(tool) {
      state.tool = tool;
      document.querySelectorAll('[data-tool]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.tool === tool);
      });
      canvas.style.cursor = tool === 'picker' ? 'copy' : 'crosshair';
    }

    function cellFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      const S = state.dango.size;
      const x = Math.floor(((e.clientX - rect.left) / rect.width) * S);
      const y = Math.floor(((e.clientY - rect.top) / rect.height) * S);
      if (x < 0 || y < 0 || x >= S || y >= S) return null;
      return { x, y };
    }

    function applyToolAt(pt) {
      if (!pt) return;
      const idx = pt.y * state.dango.size + pt.x;
      if (state.tool === 'picker') {
        const picked = state.grid[idx] || PD.BGS[state.dango.bg];
        if (picked) {
          setBrushColor(picked);
          setTool('pen');
          showToast(t('toastPicked')(picked));
        }
        return;
      }
      const nextVal = state.tool === 'eraser' ? null : state.brushColor;
      if (state.grid[idx] === nextVal) return;
      if (!state.strokeDirty) {
        pushUndo();
        state.strokeDirty = true;
      }
      state.grid[idx] = nextVal;
      drawCanvas();
    }

    function triggerDownload(url, filename, revoke) {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (revoke) setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function exportPNG(size) {
      const seed = PD.encodeSeed(state.dango);
      const off = renderToOffscreen(size, true);
      off.toBlob((blob) => {
        if (!blob) return;
        triggerDownload(URL.createObjectURL(blob), `pixel-dango-${seed}-${size}px.png`, true);
        showToast(t('toastPng')(size));
      }, 'image/png');
    }

    function exportSVG() {
      const S = state.dango.size;
      const seed = PD.encodeSeed(state.dango);
      const bgCol = PD.BGS[state.dango.bg];
      const rects = [];
      if (bgCol) rects.push(`<rect width="${S}" height="${S}" fill="${bgCol}"/>`);
      // Merge horizontal runs of identical pixels for clean compact SVG
      for (let y = 0; y < S; y++) {
        let x = 0;
        while (x < S) {
          const c = state.grid[y * S + x];
          if (!c) { x++; continue; }
          let w = 1;
          while (x + w < S && state.grid[y * S + x + w] === c) w++;
          rects.push(`<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`);
          x += w;
        }
      }
      const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="512" height="512" shape-rendering="crispEdges">` +
        `<title>Pixel Dango ${seed}</title>` +
        rects.join('') + `</svg>`;
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      triggerDownload(URL.createObjectURL(blob), `pixel-dango-${seed}.svg`, true);
      showToast(t('toastSvg'));
    }

    function bindEvents() {
      // Canvas pointer painting
      canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        state.drawing = true;
        state.strokeDirty = false;
        applyToolAt(cellFromEvent(e));
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!state.drawing || state.tool === 'picker') return;
        applyToolAt(cellFromEvent(e));
      });
      const stopDraw = () => { state.drawing = false; state.strokeDirty = false; };
      canvas.addEventListener('pointerup', stopDraw);
      canvas.addEventListener('pointercancel', stopDraw);

      // Resolution toggle
      document.querySelectorAll('[data-res]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextSize = Number(btn.dataset.res);
          if (nextSize === state.dango.size) return;
          applyDango(Object.assign({}, state.dango, { size: nextSize }));
        });
      });

      // Grid lines toggle
      $('btn-grid').addEventListener('click', () => {
        state.showGrid = !state.showGrid;
        $('btn-grid').classList.toggle('is-active', state.showGrid);
        drawCanvas();
      });

      // Tools & color swatches
      document.querySelectorAll('[data-tool]').forEach((b) => {
        b.addEventListener('click', () => setTool(b.dataset.tool));
      });
      $('brush-color').addEventListener('input', (e) => {
        setBrushColor(e.target.value);
        if (state.tool === 'eraser') setTool('pen');
      });
      const swatchBar = $('quick-swatches');
      swatchBar.innerHTML = PD.FLAVORS.slice(0, 10).map((f) =>
        `<button type="button" class="mini-swatch" data-swatch="${f.base}" style="background:${f.base}" title="${f.name.en}"></button>`
      ).join('');
      swatchBar.querySelectorAll('[data-swatch]').forEach((b) => {
        b.addEventListener('click', () => {
          setBrushColor(b.dataset.swatch);
          if (state.tool === 'eraser') setTool('pen');
        });
      });

      // Undo / Redo / Reset
      $('btn-undo').addEventListener('click', () => {
        if (!state.undo.length) return;
        state.redo.push(cloneGrid(state.grid));
        state.grid = state.undo.pop();
        drawCanvas();
        syncUndoBtns();
      });
      $('btn-redo').addEventListener('click', () => {
        if (!state.redo.length) return;
        state.undo.push(cloneGrid(state.grid));
        state.grid = state.redo.pop();
        drawCanvas();
        syncUndoBtns();
      });
      $('btn-reset-art').addEventListener('click', () => {
        pushUndo();
        state.grid = PD.buildGrid(state.dango);
        drawCanvas();
        showToast(t('toastReset'));
      });

      // Randomize & presets
      $('btn-randomize').addEventListener('click', () => {
        applyDango(PD.randomState(state.dango.size));
      });
      document.querySelectorAll('[data-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          const p = PD.PRESETS.find((x) => x.id === b.dataset.preset);
          if (p) applyDango(Object.assign({ size: state.dango.size }, p));
        });
      });

      // Balls, faces, sticks, decos, backgrounds
      [0, 1, 2].forEach((idx) => {
        const sel = $('ball-sel-' + idx);
        if (sel) sel.addEventListener('change', () => {
          const balls = state.dango.balls.slice();
          balls[idx] = Number(sel.value);
          applyDango(Object.assign({}, state.dango, { balls }));
        });
      });
      document.querySelectorAll('[data-face]').forEach((b) => {
        b.addEventListener('click', () => applyDango(Object.assign({}, state.dango, { face: Number(b.dataset.face) })));
      });
      document.querySelectorAll('[data-stick]').forEach((b) => {
        b.addEventListener('click', () => applyDango(Object.assign({}, state.dango, { stick: Number(b.dataset.stick) })));
      });
      document.querySelectorAll('[data-deco]').forEach((b) => {
        b.addEventListener('click', () => {
          const bit = Number(b.dataset.deco);
          applyDango(Object.assign({}, state.dango, { deco: state.dango.deco ^ bit }));
        });
      });
      document.querySelectorAll('[data-bg]').forEach((b) => {
        b.addEventListener('click', () => applyDango(Object.assign({}, state.dango, { bg: Number(b.dataset.bg) })));
      });

      // Seed & share link
      $('seed-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = $('seed-input').value.trim();
        if (!val) return applyDango(PD.randomState(state.dango.size));
        applyDango(PD.parseSeed(val, state.dango.size));
        showToast(t('toastApplied'));
      });
      $('btn-copy-seed').addEventListener('click', async () => {
        const seed = PD.encodeSeed(state.dango);
        try {
          await navigator.clipboard.writeText(seed);
          showToast(t('toastCopiedSeed')(seed));
        } catch (_) { showToast(seed); }
      });
      $('btn-share-link').addEventListener('click', async () => {
        const seed = PD.encodeSeed(state.dango);
        const url = new URL('/pixel-dango/', window.location.origin);
        url.searchParams.set('seed', seed);
        try {
          await navigator.clipboard.writeText(url.href);
          showToast(t('toastShared'));
        } catch (_) { window.prompt(t('shareLink'), url.href); }
      });

      // Exports
      $('btn-dl-native').addEventListener('click', () => exportPNG(state.dango.size));
      $('btn-dl-hd').addEventListener('click', () => exportPNG(512));
      $('btn-dl-svg').addEventListener('click', exportSVG);
    }

    function init() {
      populateFlavorSelects();
      bindEvents();
      setBrushColor('#ff9fbd');
      setTool('pen');
      let seedParam = null;
      try { seedParam = new URL(window.parent.location.href).searchParams.get('seed'); } catch (_) {}
      if (!seedParam) {
        try { seedParam = new URLSearchParams(window.location.search).get('seed'); } catch (_) {}
      }
      if (seedParam) applyDango(PD.parseSeed(seedParam, 32));
      else applyDango(Object.assign({ size: 32 }, PD.PRESETS[0]));
    }

    return {
      init,
      onLangChange: populateFlavorSelects,
    };
  }

  PD.createMaker = createMaker;
})();
