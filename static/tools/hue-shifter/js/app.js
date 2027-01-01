(() => {
  const baseColorEl = document.getElementById('baseColor');
  const hexInputEl = document.getElementById('hexInput');
  const swatchRowEl = document.getElementById('swatchRow');
  const flatRowEl = document.getElementById('flatRow');
  const statusEl = document.getElementById('statusMsg');
  const orbFlatCanvas = document.getElementById('orbFlat');
  const orbShiftCanvas = document.getElementById('orbShift');

  const state = {
    hex: '#e05666',
    steps: 5,
    shiftDeg: 18,
    mood: 'warm-light',
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        default:
          h = (r - g) / d + 4;
      }
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const col = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * col);
    };
    return rgbToHex(f(0), f(8), f(4));
  }

  function shortestHueDelta(fromHue, toHue) {
    return ((toHue - fromHue + 540) % 360) - 180;
  }

  function buildRamps() {
    const { r, g, b } = hexToRgb(state.hex);
    const base = rgbToHsl(r, g, b);
    const midIdx = Math.floor(state.steps / 2);

    const lightTarget = state.mood === 'warm-light' ? 56 : 198;
    const shadowTarget = state.mood === 'warm-light' ? 245 : 335;

    const shifted = [];
    const flat = [];

    for (let i = 0; i < state.steps; i++) {
      const t = (midIdx - i) / Math.max(midIdx, 1); // +1 at highlight, 0 at base, -1 at shadow
      const lDelta = t >= 0 ? t * Math.min(34, 92 - base.l) : t * Math.min(36, base.l - 12);
      const nextL = clamp(base.l + lDelta, 10, 94);

      flat.push(hslToHex(base.h, base.s, nextL));

      if (i === midIdx) {
        shifted.push(state.hex.toLowerCase());
        continue;
      }

      const targetHue = t > 0 ? lightTarget : shadowTarget;
      const dir = shortestHueDelta(base.h, targetHue);
      const weight = Math.abs(t) * state.shiftDeg;
      const stepHue =
        Math.abs(dir) < weight ? targetHue : base.h + Math.sign(dir) * weight;

      const sBoost = t > 0 ? -Math.abs(t) * 6 : Math.abs(t) * 10;
      const nextS = base.s < 8 ? base.s : clamp(base.s + sBoost, 10, 96);
      shifted.push(hslToHex(stepHue, nextS, nextL));
    }
    return { shifted, flat };
  }

  function drawOrb(canvas, ramp) {
    const size = 24;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');

    const outline = '#181622';
    const cx = 11.5;
    const cy = 11.5;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 >= 72 && d2 <= 96) {
          octx.fillStyle = outline;
          octx.fillRect(x, y, 1, 1);
        } else if (d2 < 72) {
          const light = clamp(((-dx * 0.55 - dy * 0.65) + 9.0) / 18.0, 0, 0.999);
          const idx = clamp(
            Math.floor((1 - light) * ramp.length),
            0,
            ramp.length - 1
          );
          octx.fillStyle = ramp[idx];
          octx.fillRect(x, y, 1, 1);
        }
      }
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
  }

  function notify(msg) {
    statusEl.textContent = msg;
    clearTimeout(notify._t);
    notify._t = setTimeout(() => {
      statusEl.textContent = '';
    }, 1800);
  }

  function render() {
    const { shifted, flat } = buildRamps();
    const midIdx = Math.floor(state.steps / 2);

    swatchRowEl.innerHTML = '';
    shifted.forEach((hex, idx) => {
      const role = idx === 0 ? 'Highlight' : idx === midIdx ? 'Base' : idx === shifted.length - 1 ? 'Shadow' : `Step ${idx + 1}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.innerHTML = `<span class="swatch-fill" style="background:${hex}"></span><div class="swatch-meta">${hex}<span class="swatch-role">${role}</span></div>`;
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(hex);
        notify(`Copied ${hex}`);
      });
      swatchRowEl.appendChild(btn);
    });

    flatRowEl.innerHTML = '';
    flat.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.innerHTML = `<span class="swatch-fill" style="background:${hex}"></span><div class="swatch-meta">${hex}</div>`;
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(hex);
        notify(`Copied ${hex}`);
      });
      flatRowEl.appendChild(btn);
    });

    drawOrb(orbFlatCanvas, flat);
    drawOrb(orbShiftCanvas, shifted);
    render._lastShifted = shifted;
  }

  baseColorEl.addEventListener('input', (e) => {
    state.hex = e.target.value;
    hexInputEl.value = state.hex;
    render();
  });

  hexInputEl.addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(v)) {
      state.hex = v.toLowerCase();
      baseColorEl.value = state.hex;
      render();
    }
  });

  document.querySelectorAll('.preset-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.hex = btn.dataset.hex;
      baseColorEl.value = state.hex;
      hexInputEl.value = state.hex;
      render();
    });
  });

  document.querySelectorAll('[data-steps]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-steps]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.steps = Number(btn.dataset.steps);
      render();
    });
  });

  document.querySelectorAll('[data-shift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shift]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.shiftDeg = Number(btn.dataset.shift);
      render();
    });
  });

  document.querySelectorAll('[data-mood]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mood]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.mood = btn.dataset.mood;
      render();
    });
  });

  function trackExport(action) {
    try {
      const g = (window.parent && window.parent.gtag) || window.gtag;
      if (typeof g === 'function') g('event', 'tool_export', { tool: 'hue-shifter', action });
    } catch (_) {}
  }

  document.getElementById('copyHexBtn').addEventListener('click', () => {
    const txt = (render._lastShifted || []).join(', ');
    navigator.clipboard?.writeText(txt);
    trackExport('copy_hex');
    notify('Copied HEX ramp');
  });

  document.getElementById('copyCssBtn').addEventListener('click', () => {
    const lines = (render._lastShifted || []).map((c, i) => `  --ramp-${i + 1}: ${c};`);
    navigator.clipboard?.writeText(`:root {\n${lines.join('\n')}\n}`);
    trackExport('copy_css');
    notify('Copied CSS variables');
  });

  document.getElementById('downloadPngBtn').addEventListener('click', () => {
    const ramp = render._lastShifted || [];
    const c = document.createElement('canvas');
    c.width = ramp.length;
    c.height = 1;
    const ctx = c.getContext('2d');
    ramp.forEach((hex, i) => {
      ctx.fillStyle = hex;
      ctx.fillRect(i, 0, 1, 1);
    });
    const a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download = `hue-shift-palette-${state.hex.slice(1)}.png`;
    a.click();
    trackExport('download_png');
    notify('Downloaded 1x PNG palette');
  });

  render();
  window.__toolReady = true;
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'tool-ready' }, location.origin);
    }
  } catch (_) {}
})();
