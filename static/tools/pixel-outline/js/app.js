(() => {
  const SAMPLES = {
    potion: {
      palette: {
        '.': null,
        c: '#c8925a',
        b: '#9a683a',
        g: '#b4e4f4',
        h: '#eefaff',
        r: '#e84a78',
        w: '#ffbad0',
        d: '#aa2852',
      },
      rows: [
        '.......cc.......',
        '......ccbc......',
        '.....gggggg.....',
        '......gggg......',
        '.....ghhhgg.....',
        '....grrrrrgg....',
        '...grrrrrrrgg...',
        '..grrrwwwrrrgg..',
        '..grrrrrrrrrgg..',
        '..grrddddddrrg..',
        '...grddddddrg...',
        '....grddddrg....',
        '.....gggggg.....',
      ],
    },
    sword: {
      palette: {
        '.': null,
        h: '#eef6ff',
        s: '#a6c0de',
        d: '#6480a6',
        g: '#f2ba49',
        o: '#b87624',
        w: '#7a4828',
      },
      rows: [
        '...........hh...',
        '..........hhs...',
        '.........hhsd...',
        '........hhsd....',
        '.......hhsd.....',
        '......hhsd......',
        '....gghsd.......',
        '....oggo........',
        '...wog..........',
        '..wwog..........',
        '.ww.............',
        '.o..............',
      ],
    },
    dango: {
      palette: {
        '.': null,
        p: '#f9afc6',
        q: '#e684a4',
        w: '#f7f4ec',
        v: '#dad2c8',
        g: '#96d17e',
        f: '#6ca85a',
        e: '#2a1f2d',
        b: '#f47a94',
        s: '#c49660',
      },
      rows: [
        '.....pppp.....',
        '....pppppq....',
        '....pppppq....',
        '.....pqqq.....',
        '....wwwwww....',
        '...wwewwwew...',
        '...wbwwewbw...',
        '....wwvvvv....',
        '....gggggg....',
        '...gggggggf...',
        '...gggggggf...',
        '....gfffff....',
        '......ss......',
        '......ss......',
        '......ss......',
      ],
    },
    slime: {
      palette: {
        '.': null,
        h: '#b4f5c8',
        m: '#58c87e',
        d: '#2f9458',
        e: '#1f2633',
        w: '#ffffff',
      },
      rows: [
        '.....mmmm.....',
        '...mhhmmmmm...',
        '..mhhmmmmmmm..',
        '.mhhmmmmmmmdm.',
        '.mmmwemmmwemdm',
        '.mmmeemmmmeemd',
        '.mmmmmmmmmmmdd',
        '.mdddddddddddm',
        '..ddddddddddd.',
      ],
    },
  };

  const origCanvas = document.getElementById('origCanvas');
  const outCanvas = document.getElementById('outCanvas');
  const origDims = document.getElementById('origDims');
  const outDims = document.getElementById('outDims');
  const outTitle = document.getElementById('outTitle');
  const stageOrig = document.getElementById('stageOrig');
  const stageOut = document.getElementById('stageOut');
  const outlineColorEl = document.getElementById('outlineColor');
  const selDepthEl = document.getElementById('selDepth');
  const depthLabel = document.getElementById('depthLabel');
  const statusEl = document.getElementById('statusMsg');

  const state = {
    source: null, // ImageData
    style: 'selout',
    conn: 4,
    solidHex: '#1e1828',
    darkenPct: 58,
    bg: 'checker',
    scale: 1,
  };

  function hexToRgb(hex) {
    const c = hex.replace('#', '');
    return [
      parseInt(c.slice(0, 2), 16),
      parseInt(c.slice(2, 4), 16),
      parseInt(c.slice(4, 6), 16),
    ];
  }

  function loadSample(key) {
    const spec = SAMPLES[key] || SAMPLES.potion;
    const h = spec.rows.length;
    const w = spec.rows[0].length;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const ctx = off.getContext('2d');
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const ch = spec.rows[y][x];
        const hex = spec.palette[ch];
        if (!hex) continue;
        const [r, g, b] = hexToRgb(hex);
        const idx = (y * w + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    state.source = img;
    render();
  }

  function buildOutlined(src) {
    if (state.style === 'none') return src;

    const w = src.width;
    const h = src.height;
    const outW = w + 2;
    const outH = h + 2;
    const off = document.createElement('canvas');
    off.width = outW;
    off.height = outH;
    const out = off.getContext('2d').createImageData(outW, outH);

    // Copy original into center (1, 1)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const si = (y * w + x) * 4;
        const di = ((y + 1) * outW + (x + 1)) * 4;
        out.data[di] = src.data[si];
        out.data[di + 1] = src.data[si + 1];
        out.data[di + 2] = src.data[si + 2];
        out.data[di + 3] = src.data[si + 3];
      }
    }

    const dirs4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const dirs8 = [...dirs4, [-1, -1], [1, -1], [1, 1], [-1, 1]];
    const dirs = state.conn === 8 ? dirs8 : dirs4;

    const [sr, sg, sb] = hexToRgb(state.solidHex);
    const factor = 1 - state.darkenPct / 100;

    for (let y = 0; y < outH; y++) {
      for (let x = 0; x < outW; x++) {
        const sx = x - 1;
        const sy = y - 1;
        const isOrigOpaque =
          sx >= 0 && sx < w && sy >= 0 && sy < h && src.data[(sy * w + sx) * 4 + 3] > 128;
        if (isOrigOpaque) continue;

        let hit = null;
        for (const [dx, dy] of dirs) {
          const nx = sx + dx;
          const ny = sy + dy;
          if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
            const ni = (ny * w + nx) * 4;
            if (src.data[ni + 3] > 128) {
              hit = [src.data[ni], src.data[ni + 1], src.data[ni + 2]];
              break;
            }
          }
        }
        if (!hit) continue;

        const di = (y * outW + x) * 4;
        if (state.style === 'selout') {
          // Darken + subtle cool shadow shift toward blue/violet
          out.data[di] = Math.max(8, Math.round(hit[0] * factor * 0.92));
          out.data[di + 1] = Math.max(8, Math.round(hit[1] * factor * 0.9));
          out.data[di + 2] = Math.min(255, Math.max(14, Math.round(hit[2] * factor * 1.12 + 8)));
          out.data[di + 3] = 255;
        } else {
          // Solid black or custom colored
          out.data[di] = state.style === 'solid' ? 24 : sr;
          out.data[di + 1] = state.style === 'solid' ? 20 : sg;
          out.data[di + 2] = state.style === 'solid' ? 32 : sb;
          out.data[di + 3] = 255;
        }
      }
    }
    return out;
  }

  function drawPreview(canvas, imgData) {
    const off = document.createElement('canvas');
    off.width = imgData.width;
    off.height = imgData.height;
    off.getContext('2d').putImageData(imgData, 0, 0);

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    const pad = 16;
    const maxDim = Math.min(canvas.width, canvas.height) - pad * 2;
    const mult = Math.max(1, Math.floor(maxDim / Math.max(imgData.width, imgData.height)));
    const dw = imgData.width * mult;
    const dh = imgData.height * mult;
    const ox = Math.floor((canvas.width - dw) / 2);
    const oy = Math.floor((canvas.height - dh) / 2);
    ctx.drawImage(off, ox, oy, dw, dh);
  }

  function render() {
    if (!state.source) return;
    const outlined = buildOutlined(state.source);
    drawPreview(origCanvas, state.source);
    drawPreview(outCanvas, outlined);

    origDims.textContent = `${state.source.width} × ${state.source.height} px`;
    outDims.textContent = `${outlined.width} × ${outlined.height} px`;

    const styleNames = {
      none: 'No Outline',
      solid: 'Solid Black Outline',
      colored: 'Colored Outline',
      selout: 'Selective Outline (Sel-Out)',
    };
    outTitle.textContent =
      state.style === 'none'
        ? styleNames.none
        : `${styleNames[state.style]} · ${state.conn}-Way`;

    render._lastOutlined = outlined;
  }

  document.querySelectorAll('[data-sample]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sample]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      loadSample(btn.dataset.sample);
    });
  });

  document.getElementById('fileInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (img.width > 128 || img.height > 128) {
          statusEl.textContent = 'Tip: works best on 1× sprites ≤ 128px';
        } else {
          statusEl.textContent = `Loaded ${img.width}×${img.height}`;
        }
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        state.source = ctx.getImageData(0, 0, img.width, img.height);
        document.querySelectorAll('[data-sample]').forEach((b) => b.classList.remove('active'));
        render();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  document.querySelectorAll('[data-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-style]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.style = btn.dataset.style;
      render();
    });
  });

  document.querySelectorAll('[data-conn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-conn]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.conn = Number(btn.dataset.conn);
      render();
    });
  });

  outlineColorEl.addEventListener('input', (e) => {
    state.solidHex = e.target.value;
    if (state.style !== 'colored') {
      state.style = 'colored';
      document.querySelectorAll('[data-style]').forEach((b) => {
        b.classList.toggle('active', b.dataset.style === 'colored');
      });
    }
    render();
  });

  selDepthEl.addEventListener('input', (e) => {
    state.darkenPct = Number(e.target.value);
    depthLabel.textContent = `Darken: ${state.darkenPct}%`;
    render();
  });

  document.querySelectorAll('[data-bg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-bg]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.bg = btn.dataset.bg;
      stageOrig.className = `stage ${state.bg}`;
      stageOut.className = `stage ${state.bg}`;
    });
  });

  document.querySelectorAll('[data-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-scale]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.scale = Number(btn.dataset.scale);
    });
  });

  function trackExport(action, extra) {
    try {
      const g = (window.parent && window.parent.gtag) || window.gtag;
      if (typeof g === 'function') g('event', 'tool_export', { tool: 'pixel-outline', action, ...extra });
    } catch (_) {}
  }

  document.getElementById('downloadBtn').addEventListener('click', () => {
    const img = render._lastOutlined;
    if (!img) return;
    const off = document.createElement('canvas');
    off.width = img.width;
    off.height = img.height;
    off.getContext('2d').putImageData(img, 0, 0);

    const out = document.createElement('canvas');
    out.width = img.width * state.scale;
    out.height = img.height * state.scale;
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, out.width, out.height);

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `pixel-outline-${state.style}-${state.scale}x.png`;
    a.click();
    trackExport('download_png', { style: state.style, scale: state.scale });
    statusEl.textContent = `Exported ${out.width}×${out.height} PNG`;
  });

  loadSample('potion');
  window.__toolReady = true;
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'tool-ready' }, location.origin);
    }
  } catch (_) {}
})();
