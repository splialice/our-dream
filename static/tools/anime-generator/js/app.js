/* Interactive app controller: state, segmented randomization, seed sync, history, PNG/SVG export.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const A = window.ACG;

  const I18N = {
    en: {
      share: 'Copy character link', shared: 'Character link copied', change: {hair:'Change hair',face:'Change face',outfit:'Change outfit',colors:'Change palette'},
      brandTitle: 'Anime Character Generator',
      brandBadge: 'Procedural Anime SVG',
      brandDesc: '100% Procedural SVG Illustration · Zero AI API · Instant Local Render',
      offlineBadge: 'Offline Ready',
      licenseBadge: 'Code: MIT · Art: CC0 1.0',
      langBtn: '中文',
      btnGenerate: 'Generate Character',
      historyLabel: 'Recent',
      partTitle: 'Part Randomizer',
      partSub: 'Lock other traits, roll one part',
      partAll: 'Randomize All',
      partAllDesc: 'Refresh hair, face, outfit & palette',
      partHair: 'Randomize Hair',
      partHairDesc: 'Hairstyle & bangs only',
      partOutfit: 'Randomize Outfit',
      partOutfitDesc: 'Clothing & accessories only',
      partFace: 'Randomize Face',
      partFaceDesc: 'Face shape, eyes & expression',
      partColors: 'Randomize Colors',
      partColorsDesc: 'Harmonized palette & backdrop',
      seedTitle: 'Character Seed',
      seedSub: 'Hair · Face · Outfit · Colors',
      seedPlaceholder: 'Enter a seed or any phrase...',
      seedApply: 'Apply',
      seedCopy: 'Copy Seed',
      seedHint: 'The same seed always reproduces the exact same character. You can also enter any nickname or phrase.',
      exportTitle: 'Export Artwork',
      dlPng: '⬇ Download PNG',
      dlSvg: '⬇ Download SVG',
      svgSub: 'Vector Source',
      profileTitle: 'Character Profile',
      profileSub: 'Click 🎲 to reroll a category',
      rerollTitle: 'Reroll this category',
      feat1Title: 'No Login · Free Forever',
      feat1Desc: 'No account, no credits, no watermark. Roll as many original anime portraits as you want.',
      feat2Title: 'Instant Local Render',
      feat2Desc: '100% browser-rendered vector SVG with zero server queue. Responds in milliseconds, even offline.',
      feat3Title: 'Rich Variety · Part Lock',
      feat3Desc: 'Mix hairstyles, faces, outfits, accessories & harmonized palettes, or reroll a single part.',
      feat4Title: 'HD Export · CC0 Art',
      feat4Desc: 'Download lossless SVG or up to 2048px PNG anytime. Generated images are CC0 1.0.',
      footerNote1: 'Original procedural artwork: all hairstyles, faces, outfits, and backdrops are generated locally via SVG paths with no AI API or external image assets.',
      footerNote2: 'Source Code: MIT License · Generated Art: CC0 1.0 (waives own rights to the extent permitted by law; does not remove third-party IP or other legal rights)',
      techPostLink: "How it's built: Technical Breakdown →",
      toastSvg: 'Downloaded vector SVG file',
      toastPngFail: 'PNG export failed, please try again',
      toastPngOk: (s) => `Exported ${s}×${s} HD PNG`,
      toastRenderErr: 'Error rendering image',
      toastCopied: (seed) => `Copied seed: ${seed}`,
      toastCurrent: (seed) => `Current seed: ${seed}`,
      toastApplied: 'Character restored from seed',
    },
    zh: {
      share: '复制角色链接', shared: '角色链接已复制', change: {hair:'换发型',face:'换五官',outfit:'换服装',colors:'换配色'},
      brandTitle: '纯代码动漫角色生成器',
      brandBadge: '原创角色扭蛋',
      brandDesc: '100% 浏览器本地纯代码 SVG 绘制 · 零 AI 接口 · 即时出图',
      offlineBadge: '离线可用',
      licenseBadge: '源码 MIT · 图像 CC0 1.0',
      langBtn: 'EN',
      btnGenerate: '随机生成角色',
      historyLabel: '最近生成',
      partTitle: '部位随机',
      partSub: '锁定其余特征，仅换局部',
      partAll: '全部重新随机',
      partAllDesc: '焕新发型、五官、服饰与配色',
      partHair: '随机发型',
      partHairDesc: '只随机发型与刘海',
      partOutfit: '随机服饰',
      partOutfitDesc: '只随机服装与配饰',
      partFace: '随机五官',
      partFaceDesc: '只随机脸型与神态',
      partColors: '随机配色',
      partColorsDesc: '只改变协调配色与背景',
      seedTitle: '角色种子',
      seedSub: '发型 · 五官 · 服饰 · 配色',
      seedPlaceholder: '输入 Seed 或任意词语...',
      seedApply: '应用恢复',
      seedCopy: '复制 Seed',
      seedHint: '相同 Seed 必定复现同一角色；也支持输入任意昵称或短语生成专属角色。',
      exportTitle: '无损导出',
      dlPng: '⬇ 下载 PNG',
      dlSvg: '⬇ 下载 SVG',
      svgSub: '矢量原图',
      profileTitle: '角色档案',
      profileSub: '点击右侧 🎲 可单换该类',
      rerollTitle: '单独随机此部位',
      feat1Title: '免登录 · 永久免费',
      feat1Desc: '无需注册账号、无次数限制、无水印，随时无限次生成原创日系角色立绘。',
      feat2Title: '毫秒出图 · 本地渲染',
      feat2Desc: '100% 浏览器本地实时绘制矢量 SVG，不排队不卡顿，断网离线同样可用。',
      feat3Title: '海量组合 · 部位锁定',
      feat3Desc: '多种发型、表情、服饰、配饰与协调配色自由搭配，支持锁定其余部位单独重摇。',
      feat4Title: '高清导出 · 可商用',
      feat4Desc: '支持无损矢量 SVG 与 2048px 高清 PNG 一键下载，生成图像采用 CC0 1.0 声明。',
      footerNote1: '原创纯代码绘制：所有发型、五官、服饰与几何背景均由本地 SVG 路径实时生成，不调用任何 AI 接口或外部素材库。',
      footerNote2: '源码授权：MIT License · 生成图像声明：CC0 1.0（在法律允许范围内放弃相关权利；不消除第三方知识产权或其他法律权利）',
      techPostLink: '技术实现拆解：纯代码日系角色生成器是如何做出来的 →',
      toastSvg: '已下载矢量 SVG 文件',
      toastPngFail: 'PNG 导出失败，请重试',
      toastPngOk: (s) => `已导出 ${s}×${s} 高清 PNG`,
      toastRenderErr: '渲染图像时出错',
      toastCopied: (seed) => `已复制 Seed：${seed}`,
      toastCurrent: (seed) => `当前 Seed：${seed}`,
      toastApplied: '已按 Seed 恢复角色',
    },
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem('acg_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  const state = {
    segs: null,
    traits: null,
    svg: '',
    pngSize: 1024,
    lang: detectLang(),
    history: [], // [{ seed, name, thumbSvg }]
  };

  const $ = (id) => document.getElementById(id);
  const t = (key) => I18N[state.lang][key];

  let lastSentHeight = 0;
  let lastWidth = window.innerWidth;
  function notifyHeight() {
    if (window.self === window.top) return;
    try {
      const footer = document.querySelector('.footer');
      const h = footer
        ? Math.ceil(footer.getBoundingClientRect().bottom)
        : Math.ceil(document.body.getBoundingClientRect().height);
      if (h > 400 && Math.abs(h - lastSentHeight) > 2) {
        lastSentHeight = h;
        window.parent.postMessage({ type: 'acg-height', height: h }, window.location.origin);
      }
    } catch (_) {}
  }

  function applyLang(lang) {
    state.lang = lang === 'zh' ? 'zh' : 'en';
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem('acg_lang', state.lang); } catch (_) {}
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    const langBtn = $('btn-lang');
    if (langBtn) langBtn.textContent = dict.langBtn;
    if (state.traits) renderAttributes(state.traits);
    setTimeout(notifyHeight, 60);
  }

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

  let popRaf = 0;
  function triggerPop() {
    const mount = $('portrait-mount');
    const burst = $('sparkle-burst');
    mount.classList.remove('is-popping');
    burst.classList.remove('is-active');
    cancelAnimationFrame(popRaf);
    popRaf = requestAnimationFrame(() => {
      mount.classList.add('is-popping');
      burst.classList.add('is-active');
    });
  }

  function updateHistoryCurrent(currentSeed) {
    const wrap = $('history-list');
    if (!wrap) return;
    wrap.querySelectorAll('.history-item').forEach((btn) => {
      btn.classList.toggle('is-current', btn.dataset.seed === currentSeed);
    });
  }

  function pushHistory(traits, svgStr) {
    const wrap = $('history-list');
    if (!wrap) return;
    const existingIdx = state.history.findIndex((h) => h.seed === traits.seed);
    if (existingIdx !== -1) {
      updateHistoryCurrent(traits.seed);
      return;
    }
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const thumbUrl = URL.createObjectURL(blob);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item is-current';
    btn.dataset.seed = traits.seed;
    btn.title = `${traits.name} (${traits.seed})`;
    btn.setAttribute('aria-label', `Restore ${traits.name}`);
    const img = document.createElement('img');
    img.src = thumbUrl;
    img.alt = traits.name;
    img.decoding = 'async';
    btn.appendChild(img);
    btn.addEventListener('click', () => applySeed(traits.seed, { animate: true }));

    state.history.unshift({ seed: traits.seed, name: traits.name, thumbUrl, btn });
    wrap.prepend(btn);

    if (state.history.length > 10) {
      const removed = state.history.pop();
      if (removed.btn && removed.btn.parentNode) removed.btn.remove();
      if (removed.thumbUrl) URL.revokeObjectURL(removed.thumbUrl);
    }
    updateHistoryCurrent(traits.seed);
  }

  function renderAttributes(traits) {
    const info = A.describe(traits, state.lang);
    $('char-name').textContent = traits.name;
    $('char-persona').textContent = info.title;

    const swatchWrap = $('swatch-bar');
    swatchWrap.innerHTML = info.swatches
      .map((s) => `<span class="swatch-dot" style="background:${s.color}" title="${s.label}: ${s.color}"></span>`)
      .join('');

    const list = $('attr-list');
    list.innerHTML = '';
    for (const [cat, label, val] of info.rows) {
      const li = document.createElement('li');
      li.className = 'attr-item';
      li.dataset.partRow = cat;
      li.innerHTML =
        `<span class="attr-key">${label}</span>` +
        `<span class="attr-val-wrap"><span class="attr-val">${val}</span>` +
        `<button type="button" class="attr-reroll" title="${t('rerollTitle')}" >${t('change')[cat]}</button></span>`;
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
    if (opts.animate) triggerPop();

    renderAttributes(traits);
    const saved = [traits.seed, ...recent.filter(seed => seed !== traits.seed)].slice(0, 10);
    recent = saved;
    try { localStorage.setItem('acg_recent_v1', JSON.stringify(saved)); } catch (_) {}
    const svgSnap = state.svg;
    requestAnimationFrame(() => {
      pushHistory(traits, svgSnap);
      try {
        history.replaceState(null, '', '#' + traits.seed);
      } catch (_) { /* ignore file:// restrictions if any */ }
    });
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
    const focused = document.activeElement;
    const row = focused.closest('[data-part-row]');
    const index = row && Array.from($('attr-list').children).indexOf(row);
    applySeed(formatSeed(next), { animate: true });
    if (row) $('attr-list').children[index]?.querySelector('button')?.focus({preventScroll:true});
    document.querySelectorAll('[data-part-row="' + cat + '"]').forEach(item => item.classList.add('just-changed'));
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
    showToast(t('toastSvg'));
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
          showToast(t('toastPngFail'));
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        triggerDownload(pngUrl, `${fileBaseName()}-${size}px.png`, true);
        showToast(t('toastPngOk')(size));
      }, 'image/png');
    };
    img.onerror = function () {
      URL.revokeObjectURL(svgUrl);
      showToast(t('toastRenderErr'));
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
      showToast(t('toastCopied')(seed));
    } catch (_) {
      showToast(t('toastCurrent')(seed));
    }
  }

  let recent = [];
  function init() {
    if (window.self !== window.top) {
      document.documentElement.classList.add('is-embedded');
      const backLink = $('back-site-link');
      if (backLink) backLink.style.display = 'none';
    }

    const langBtn = $('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => applyLang(state.lang === 'zh' ? 'en' : 'zh'));
    }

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
      showToast(t('toastApplied'));
    });

    $('btn-share').onclick = async () => {
      const url = new URL('/generator/', location.origin);
      url.searchParams.set('seed', state.traits.seed);
      try {
        await navigator.clipboard.writeText(url.href);
        showToast(t('shared'));
      } catch (_) { window.prompt(t('share'), url.href); }
    };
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
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, select, button, a[href], [contenteditable="true"]')) return;
      if (e.code === 'Space' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        randomizeAll();
      }
    });

    applyLang(state.lang);

    // Initial seed from URL hash if present, else generate fresh
    const initialHash = (location.hash || '').replace(/^#/, '').trim();
    let shared;
    try { shared = new URL(window.parent.location.href).searchParams.get('seed'); } catch (_) {}
    try {
      const stored = JSON.parse(localStorage.getItem('acg_recent_v1'));
      if (Array.isArray(stored)) recent = stored.filter(seed => typeof seed === 'string' && A.parseSeed(seed).seed === seed).slice(0, 10);
    } catch (_) {}
    const initial = shared || initialHash || recent[0] || formatSeed(randomAllSegs());
    applySeed(initial, { animate: false });
    const restore = recent.slice().reverse();
    const restoreNext = () => {
      const seed = restore.shift();
      if (seed && !state.history.some(item => item.seed === seed) && recent.includes(seed)) {
        const traits = A.generate(seed);
        pushHistory(traits, A.render(traits, {prefix:'thumb_',size:128}));
        updateHistoryCurrent(state.traits.seed);
      }
      if (restore.length) requestAnimationFrame(restoreNext);
      else {
        state.history.sort((a,b) => recent.indexOf(a.seed) - recent.indexOf(b.seed));
        $('history-list').append(...state.history.map(item => item.btn));
      }
    };
    requestAnimationFrame(restoreNext);

    window.addEventListener('resize', () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        notifyHeight();
      }
    });
    setTimeout(notifyHeight, 120);
    setTimeout(notifyHeight, 450);

    // Expose tiny test/inspection handle for verification
    window.ACGApp = { state, applySeed, applyLang, randomizeAll, randomizeCategory, downloadPNG, downloadSVG };
  }

  function reportReady() {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.__toolReady = true;
      if (window.parent !== window) window.parent.postMessage({ type: 'tool-ready' }, location.origin);
    }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { init(); reportReady(); });
  else { init(); reportReady(); }
})();
