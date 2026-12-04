/* Interactive app controller: state, segmented randomization, seed sync, history, PNG/SVG export.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const A = window.ACG;

  const state = {
    segs: null,
    traits: null,
    svg: '',
    pngSize: 1024,
    history: [], // [{ seed, name, thumbSvg }]
  };

  const $ = (id) => document.getElementById(id);

  function randomAllSegs() {
    return {
      hair: A.randomSegment(),
      face: A.randomSegment(),
      outfit: A.randomSegment(),
      colors: A.randomSegment(),
    };
  }

  function formatSeed(segs) {
    return `${segs.hair}-${segs.face}-${segs.outfit}-${segs.colors}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 1900);
  }

  function triggerPop() {
    const mount = $('portrait-mount');
    const burst = $('sparkle-burst');
    mount.classList.remove('is-popping');
    burst.classList.remove('is-active');
    void mount.offsetWidth;
    mount.classList.add('is-popping');
    burst.classList.add('is-active');
  }

  function pushHistory(traits) {
    const existingIdx = state.history.findIndex((h) => h.seed === traits.seed);
    if (existingIdx !== -1) {
      renderHistory();
      return;
    }
    const thumbSvg = A.render(traits, { prefix: 'h' + (Date.now() % 100000) + '_', size: 96 });
    state.history.unshift({ seed: traits.seed, name: traits.name, thumbSvg });
    if (state.history.length > 10) state.history.pop();
    renderHistory();
  }

  function renderHistory() {
    const wrap = $('history-list');
    wrap.innerHTML = '';
    state.history.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'history-item' + (state.traits && item.seed === state.traits.seed ? ' is-current' : '');
      btn.title = `${item.name} (${item.seed})`;
      btn.setAttribute('aria-label', `Restore ${item.name}`);
      btn.innerHTML = item.thumbSvg;
      btn.addEventListener('click', () => applySeed(item.seed, { animate: true }));
      wrap.appendChild(btn);
    });
  }

  function renderAttributes(traits) {
    const info = A.describe(traits);
    $('char-name').textContent = traits.name;
    $('char-persona').textContent = `${info.title} · ${info.subtitle}`;

    const swatchWrap = $('swatch-bar');
    swatchWrap.innerHTML = info.swatches
      .map((s) => `<span class="swatch-dot" style="background:${s.color}" title="${s.label}: ${s.color}"></span>`)
      .join('');

    const list = $('attr-list');
    list.innerHTML = '';
    for (const [cat, label, val] of info.rows) {
      const li = document.createElement('li');
      li.className = 'attr-item';
      li.innerHTML =
        `<span class="attr-key">${label}</span>` +
        `<span class="attr-val-wrap"><span class="attr-val">${val}</span>` +
        `<button type="button" class="attr-reroll" title="单独随机此部位" aria-label="Reroll ${cat}">🎲</button></span>`;
      li.querySelector('.attr-reroll').addEventListener('click', () => randomizeCategory(cat));
      list.appendChild(li);
    }
  }

  function applySeed(seedInput, opts) {
    opts = opts || {};
    const parsed = A.parseSeed(seedInput);
    state.segs = { hair: parsed.hair, face: parsed.face, outfit: parsed.outfit, colors: parsed.colors };
    const traits = A.generate(parsed.seed);
    state.traits = traits;
    state.svg = A.render(traits, { prefix: 'm_', size: 512 });

    $('portrait-mount').innerHTML = state.svg;
    $('seed-input').value = traits.seed;

    try {
      history.replaceState(null, '', '#' + traits.seed);
    } catch (_) { /* ignore file:// restrictions if any */ }

    renderAttributes(traits);
    pushHistory(traits);
    if (opts.animate) triggerPop();
  }

  function randomizeAll() {
    const segs = randomAllSegs();
    applySeed(formatSeed(segs), { animate: true });
  }

  function randomizeCategory(cat) {
    if (!state.segs) return randomizeAll();
    const next = Object.assign({}, state.segs);
    let candidate = A.randomSegment();
    let guard = 0;
    while (candidate === next[cat] && guard++ < 6) candidate = A.randomSegment();
    next[cat] = candidate;
    applySeed(formatSeed(next), { animate: true });
  }

  function fileBaseName() {
    const slug = (state.traits ? state.traits.name : 'character').toLowerCase().replace(/\s+/g, '-');
    const seed = state.traits ? state.traits.seed : 'seed';
    return `anime-${slug}-${seed}`;
  }

  function triggerDownload(url, filename, revokeAfter) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (revokeAfter) setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadSVG() {
    if (!state.traits) return;
    const exportSvg = A.render(state.traits, { prefix: 'acg_', size: 1024, meta: true });
    const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + exportSvg], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${fileBaseName()}.svg`, true);
    showToast('已下载矢量 SVG 文件');
  }

  function downloadPNG() {
    if (!state.traits) return;
    const size = state.pngSize || 1024;
    const exportSvg = A.render(state.traits, { prefix: 'png_', size, meta: true });
    const svgBlob = new Blob([exportSvg], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.decoding = 'sync';
    img.onload = function () {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(svgUrl);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          showToast('PNG 导出失败，请重试');
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        triggerDownload(pngUrl, `${fileBaseName()}-${size}px.png`, true);
        showToast(`已导出 ${size}×${size} 高清 PNG`);
      }, 'image/png');
    };
    img.onerror = function () {
      URL.revokeObjectURL(svgUrl);
      showToast('渲染图像时出错');
    };
    img.src = svgUrl;
  }

  async function copySeed() {
    if (!state.traits) return;
    const seed = state.traits.seed;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(seed);
      } else {
        const inp = $('seed-input');
        inp.select();
        document.execCommand('copy');
      }
      showToast(`已复制 Seed：${seed}`);
    } catch (_) {
      showToast(`当前 Seed：${seed}`);
    }
  }

  function init() {
    $('btn-generate').addEventListener('click', randomizeAll);

    document.querySelectorAll('[data-part]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const part = btn.getAttribute('data-part');
        if (part === 'all') randomizeAll();
        else randomizeCategory(part);
      });
    });

    $('seed-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('seed-input').value.trim();
      if (!val) return randomizeAll();
      applySeed(val, { animate: true });
      showToast(`已按 Seed 恢复角色`);
    });

    $('btn-copy-seed').addEventListener('click', copySeed);
    $('btn-dl-png').addEventListener('click', downloadPNG);
    $('btn-dl-svg').addEventListener('click', downloadSVG);

    document.querySelectorAll('[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pngSize = Number(btn.getAttribute('data-size')) || 1024;
        document.querySelectorAll('[data-size]').forEach((b) => b.classList.toggle('is-active', b === btn));
        $('png-size-label').textContent = `${state.pngSize}×${state.pngSize}`;
      });
    });

    // Keyboard shortcut: Space / R to roll when not typing in input
    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === 'Space' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        randomizeAll();
      }
    });

    // Initial seed from URL hash if present, else generate fresh
    const initialHash = (location.hash || '').replace(/^#/, '').trim();
    if (initialHash) applySeed(initialHash, { animate: false });
    else randomizeAll();

    // Expose tiny test/inspection handle for verification
    window.ACGApp = { state, applySeed, randomizeAll, randomizeCategory, downloadPNG, downloadSVG };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
