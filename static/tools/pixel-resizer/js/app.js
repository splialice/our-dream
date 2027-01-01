(function () {
  'use strict';

  const I18N = {
    en: {
      title: 'Pixel Art Nearest Neighbor Resizer',
      subtitle: 'Upscale pixel art & game sprites cleanly in your browser — zero blur, no login',
      backHome: '← Back to Pixel Dango',
      langBtn: '中文',
      stepsGuide: '1. Drop / Ctrl+V image → 2. Pick 2×–16× → 3. Download PNG',
      noImage: 'No image loaded',
      trySample: 'Try 32×32 Sample',
      uploadBtn: 'Upload Image',
      dropTitle: 'Drop a pixel art image here, click to upload, or press Ctrl+V',
      dropHint: 'Supports PNG, WebP, GIF, JPG • 100% processed locally in your browser',
      smoothBadge: 'Previewing Smooth (Blurry)',
      compareSmooth: 'Compare: Smooth (Blurry)',
      compareCrisp: 'Back to Nearest Neighbor (Crisp)',
      checkerOn: 'Checkerboard: On',
      checkerOff: 'Checkerboard: Off',
      nonIntegerWarn: 'Non-integer scale: pixel sizes may look uneven. Use 2×, 4×, 8×, or 16× for crisp uniform pixels.',
      scalePresets: 'Integer Scale Multiplier',
      customSize: 'Output Dimensions (px)',
      lockRatio: 'Lock ratio',
      bgOption: 'Export Background',
      bgTransparent: 'Transparent',
      bgWhite: 'White',
      bgDark: 'Dark',
      bgCustom: 'Custom',
      downloadPng: 'Download Nearest-Neighbor PNG',
      copyPng: 'Copy PNG',
      download1x: 'Download 1× PNG',
      moreTools: 'More free Pixel Dango tools:',
      linkDango: 'Pixel Dango Maker',
      linkAnime: 'Anime Avatar SVG',
      f1Title: 'True Nearest Neighbor',
      f1Desc: 'Canvas imageSmoothingEnabled is strictly turned off so every pixel stays razor-sharp without anti-aliased halos.',
      f2Title: 'Integer Scale Guard',
      f2Desc: 'Quick 2×, 4×, 8×, and 16× presets plus automatic warnings whenever a custom size breaks pixel uniformity.',
      f3Title: 'Instant Crisp vs Blurry Check',
      f3Desc: 'Toggle Smooth (Bilinear) comparison in one click to verify why standard resizers blur small sprites.',
      f4Title: '100% Local & Private',
      f4Desc: 'Your sprites never leave your device. No account, no watermarks, and instant clipboard paste support.',
      guideTitle: 'Quick Guide: Exporting Pixel Art Without Blurring',
      g1Title: 'Always upscale by integer multiples',
      g1Text: 'A 32×32 sprite scaled by 8× becomes 256×256, where every original dot turns into a clean 8×8 square. Scaling to an uneven number like 100×100 forces some pixels to be 3px wide and others 4px wide.',
      g2Title: 'When to use Nearest Neighbor vs Smooth',
      g2Text: 'Use Nearest Neighbor for pixel art, retro game sprites, QR codes, and crisp UI icons. Avoid it for real-world photos or soft gradients, where bilinear/bicubic smoothing prevents jagged stair-stepping.',
      footerNote: '100% browser-side Canvas Nearest-Neighbor resizer • No images uploaded or stored',
      copiedOk: 'Copied crisp PNG to clipboard!',
      copyFail: 'Clipboard copy not supported in this browser — use Download PNG instead.',
      exportedOk: 'Exported crisp PNG!',
      loadErr: 'Could not read that image file.'
    },
    zh: {
      title: '像素画最近邻无损放大器',
      subtitle: '纯浏览器本地最近邻插值放大与导出 — 锐利不发糊、免登录',
      backHome: '← 返回 Pixel Dango',
      langBtn: 'EN',
      stepsGuide: '1. 拖图或 Ctrl+V 粘贴 → 2. 选 2×–16× 倍数 → 3. 一键导出无损 PNG',
      noImage: '尚未加载图片',
      trySample: '试玩 32×32 示例图',
      uploadBtn: '上传图片',
      dropTitle: '把像素画拖到这里、点击上传，或直接按 Ctrl+V 粘贴',
      dropHint: '支持 PNG、WebP、GIF、JPG • 全程在浏览器本地处理',
      smoothBadge: '当前预览：普通平滑插值（发糊效果）',
      compareSmooth: '对比：普通平滑缩放（发糊）',
      compareCrisp: '切回：最近邻缩放（锐利）',
      checkerOn: '透明棋盘格：开',
      checkerOff: '透明棋盘格：关',
      nonIntegerWarn: '非整数倍缩放：像素颗粒大小会不均匀，建议使用 2×、4×、8× 或 16×。',
      scalePresets: '整数倍放大预设',
      customSize: '输出尺寸 (px)',
      lockRatio: '锁定比例',
      bgOption: '导出背景',
      bgTransparent: '透明底',
      bgWhite: '纯白',
      bgDark: '深色',
      bgCustom: '自定义',
      downloadPng: '下载最近邻无损 PNG',
      copyPng: '复制 PNG',
      download1x: '下载 1× 原图',
      moreTools: '更多免费工具：',
      linkDango: '像素团子工坊',
      linkAnime: '纯代码动漫头像',
      f1Title: '严格最近邻插值',
      f1Desc: '强制关闭 Canvas 平滑抗锯齿，放大后每个像素边缘依旧像刀切一样清晰。',
      f2Title: '整数倍防糊提醒',
      f2Desc: '一键 2× / 4× / 8× / 16× 放大，输入非整数倍宽高时自动提醒避免像素大小不均。',
      f3Title: '一键对比“锐利 vs 发糊”',
      f3Desc: '点击即可切换普通双线性平滑缩放，直观看出为什么普通改图网站会把像素画弄糊。',
      f4Title: '100% 本地隐私处理',
      f4Desc: '图片不上传任何服务器，支持 Ctrl+V 剪贴板直接粘贴、无水印秒出图。',
      guideTitle: '快速指南：为什么像素画放大后会糊？',
      g1Title: '尽量使用整数倍放大',
      g1Text: '32×32 的像素画放大 8 倍后变成 256×256，原本每个像素都会变成标准的 8×8 方块；如果硬改成 100×100，就会出现有的像素宽 3px、有的宽 4px 的畸变。',
      g2Title: '什么时候该用 / 不该用最近邻？',
      g2Text: '像素画、复古游戏精灵图、二维码、锐利小图标必须用最近邻；真实照片或渐变插画请不要用最近邻，否则会产生明显锯齿。',
      footerNote: '100% 浏览器本地 Canvas 最近邻放大 • 不上传不保存任何图片',
      copiedOk: '已复制无损 PNG 到剪贴板！',
      copyFail: '当前浏览器不支持剪贴板写入图片，请直接点击下载按钮。',
      exportedOk: '已导出无损 PNG！',
      loadErr: '无法读取该图片文件。'
    }
  };

  let lang = localStorage.getItem('pd_resizer_lang') === 'zh' ? 'zh' : 'en';
  let sourceCanvas = null; // Holds original 1x image
  let sourceName = 'pixel-art';
  let outW = 256;
  let outH = 256;
  let compareSmooth = false;
  let showChecker = true;
  let exportBg = 'transparent';

  const els = {
    langToggle: document.getElementById('lang-toggle'),
    dimsPill: document.getElementById('dims-pill'),
    btnSample: document.getElementById('btn-sample'),
    btnUploadTop: document.getElementById('btn-upload-top'),
    fileInput: document.getElementById('file-input'),
    dropzone: document.getElementById('dropzone'),
    emptyState: document.getElementById('empty-state'),
    canvasStage: document.getElementById('canvas-stage'),
    previewCanvas: document.getElementById('preview-canvas'),
    compareBadge: document.getElementById('compare-badge'),
    btnCompare: document.getElementById('btn-compare'),
    btnChecker: document.getElementById('btn-checker'),
    scaleWarning: document.getElementById('scale-warning'),
    presetBtns: document.querySelectorAll('.preset-btn'),
    lockRatio: document.getElementById('lock-ratio'),
    outWidth: document.getElementById('out-width'),
    outHeight: document.getElementById('out-height'),
    bgBtns: document.querySelectorAll('.bg-btn'),
    bgCustomWrap: document.querySelector('.bg-custom'),
    bgPicker: document.getElementById('bg-color-picker'),
    btnDownload: document.getElementById('btn-download'),
    btnCopy: document.getElementById('btn-copy'),
    btnDownload1x: document.getElementById('btn-download-1x'),
    statusMsg: document.getElementById('status-msg')
  };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key === 'dimsPill' || el.id === 'dims-pill') return;
      if (key === 'compareSmooth') {
        el.textContent = compareSmooth ? t('compareCrisp') : t('compareSmooth');
        return;
      }
      if (key === 'checkerOn') {
        el.textContent = showChecker ? t('checkerOn') : t('checkerOff');
        return;
      }
      el.textContent = t(key);
    });
    els.langToggle.textContent = t('langBtn');
    updateDimsPill();
    postHeight();
  }

  function postHeight() {
    if (window.self === window.top) return;
    const page = document.querySelector('.page');
    if (!page) return;
    const h = Math.ceil(page.getBoundingClientRect().bottom) + 4;
    if (h > 200) {
      window.parent.postMessage({ type: 'resizer-height', height: h }, window.location.origin);
    }
  }

  function updateDimsPill() {
    if (!sourceCanvas) {
      els.dimsPill.textContent = t('noImage');
      return;
    }
    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    const isInt = outW % sw === 0 && outH % sh === 0 && (outW / sw) === (outH / sh);
    const mult = isInt ? ` (${outW / sw}×)` : '';
    els.dimsPill.textContent = `${sw}×${sh} → ${outW}×${outH}${mult}`;
    els.scaleWarning.hidden = isInt;
  }

  function renderPreview() {
    if (!sourceCanvas) return;
    const c = els.previewCanvas;
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, outW, outH);

    if (exportBg !== 'transparent') {
      ctx.fillStyle = exportBg;
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.imageSmoothingEnabled = compareSmooth;
    if (compareSmooth) {
      ctx.imageSmoothingQuality = 'high';
    }
    ctx.drawImage(sourceCanvas, 0, 0, outW, outH);

    c.style.imageRendering = compareSmooth ? 'auto' : 'pixelated';
    els.compareBadge.hidden = !compareSmooth;
    els.btnCompare.textContent = compareSmooth ? t('compareCrisp') : t('compareSmooth');
    els.btnCompare.classList.toggle('is-active', compareSmooth);
    updateDimsPill();
    postHeight();
  }

  function setActivePreset(scale) {
    els.presetBtns.forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.scale) === scale);
    });
  }

  function loadSourceCanvas(canvas, name) {
    sourceCanvas = canvas;
    sourceName = (name || 'pixel-art').replace(/\.[^.]+$/, '');
    const sw = canvas.width;
    const sh = canvas.height;
    // Pick a smart default integer multiplier targeting ~256-512px
    let mult = 8;
    if (Math.max(sw, sh) <= 24) mult = 16;
    else if (Math.max(sw, sh) <= 64) mult = 8;
    else if (Math.max(sw, sh) <= 160) mult = 4;
    else mult = 2;

    outW = Math.min(8192, sw * mult);
    outH = Math.min(8192, sh * mult);
    setActivePreset(mult);

    els.outWidth.value = outW;
    els.outHeight.value = outH;
    els.outWidth.disabled = false;
    els.outHeight.disabled = false;
    els.btnCompare.disabled = false;
    els.btnDownload.disabled = false;
    els.btnCopy.disabled = false;
    els.btnDownload1x.disabled = false;

    els.emptyState.hidden = true;
    els.canvasStage.hidden = false;
    els.dropzone.classList.add('has-image');
    els.statusMsg.textContent = '';

    renderPreview();
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      els.statusMsg.textContent = t('loadErr');
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      loadSourceCanvas(c, file.name);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      els.statusMsg.textContent = t('loadErr');
    };
    img.src = url;
  }

  function createSampleSprite() {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    const px = (x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); };

    // Bamboo skewer
    for (let y = 25; y <= 30; y++) px(15, y, '#c89b62');
    for (let y = 25; y <= 30; y++) px(16, y, '#a87c45');

    const drawDango = (cy, main, shade, hi) => {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -5; dx <= 5; dx++) {
          const d = dx * dx * 0.8 + dy * dy;
          if (d <= 20) {
            if (d > 14.5) px(16 + dx, cy + dy, '#5a3a45');
            else if (dx + dy < -2) px(16 + dx, cy + dy, hi);
            else if (dx + dy > 2.5) px(16 + dx, cy + dy, shade);
            else px(16 + dx, cy + dy, main);
          }
        }
      }
    };

    drawDango(21, '#9be09e', '#6cb975', '#ccf6ce'); // Matcha
    drawDango(14, '#fff8f2', '#e4d6cc', '#ffffff'); // White
    drawDango(7, '#ff9ec2', '#e2749f', '#ffd0e3');  // Sakura

    // Cute face on middle dango
    px(13, 14, '#472a36');
    px(18, 14, '#472a36');
    px(12, 15, '#ff8fb3');
    px(19, 15, '#ff8fb3');
    px(15, 15, '#472a36');
    px(16, 15, '#472a36');

    loadSourceCanvas(c, 'pixel-dango-32x32');
  }

  function renderExportCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (exportBg !== 'transparent') {
      ctx.fillStyle = exportBg;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sourceCanvas, 0, 0, w, h);
    return c;
  }

  function trackExport(action) {
    try {
      const g = (window.parent && window.parent.gtag) || window.gtag;
      if (typeof g === 'function') g('event', 'tool_export', { tool: 'pixel-resizer', action });
    } catch (_) {}
  }

  function triggerDownload(canvas, suffix) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${sourceName}-${suffix}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      trackExport(suffix.endsWith('-1x') ? 'download_1x' : 'download_scaled');
      els.statusMsg.textContent = t('exportedOk');
    }, 'image/png');
  }

  // Events
  els.langToggle.addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
    localStorage.setItem('pd_resizer_lang', lang);
    applyLang();
  });

  els.btnSample.addEventListener('click', (e) => {
    e.stopPropagation();
    createSampleSprite();
  });

  els.btnUploadTop.addEventListener('click', () => els.fileInput.click());

  els.dropzone.addEventListener('click', () => {
    if (!sourceCanvas) els.fileInput.click();
  });

  els.dropzone.addEventListener('keydown', (e) => {
    if (!sourceCanvas && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      els.fileInput.click();
    }
  });

  els.fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      loadImageFile(e.target.files[0]);
    }
    els.fileInput.value = '';
  });

  els.dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.dropzone.classList.add('is-dragover');
  });

  els.dropzone.addEventListener('dragleave', () => {
    els.dropzone.classList.remove('is-dragover');
  });

  els.dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.dropzone.classList.remove('is-dragover');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadImageFile(e.dataTransfer.files[0]);
    }
  });

  window.addEventListener('paste', (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        loadImageFile(item.getAsFile());
        break;
      }
    }
  });

  els.presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!sourceCanvas) return;
      const mult = Number(btn.dataset.scale);
      outW = Math.min(8192, sourceCanvas.width * mult);
      outH = Math.min(8192, sourceCanvas.height * mult);
      els.outWidth.value = outW;
      els.outHeight.value = outH;
      setActivePreset(mult);
      renderPreview();
    });
  });

  els.outWidth.addEventListener('input', () => {
    if (!sourceCanvas) return;
    const val = Math.max(1, Math.min(8192, parseInt(els.outWidth.value, 10) || 1));
    outW = val;
    if (els.lockRatio.checked) {
      outH = Math.max(1, Math.min(8192, Math.round((val * sourceCanvas.height) / sourceCanvas.width)));
      els.outHeight.value = outH;
    }
    setActivePreset(0);
    renderPreview();
  });

  els.outHeight.addEventListener('input', () => {
    if (!sourceCanvas) return;
    const val = Math.max(1, Math.min(8192, parseInt(els.outHeight.value, 10) || 1));
    outH = val;
    if (els.lockRatio.checked) {
      outW = Math.max(1, Math.min(8192, Math.round((val * sourceCanvas.width) / sourceCanvas.height)));
      els.outWidth.value = outW;
    }
    setActivePreset(0);
    renderPreview();
  });

  els.btnCompare.addEventListener('click', () => {
    compareSmooth = !compareSmooth;
    renderPreview();
  });

  els.btnChecker.addEventListener('click', () => {
    showChecker = !showChecker;
    els.canvasStage.classList.toggle('checkerboard', showChecker);
    els.btnChecker.classList.toggle('is-active', showChecker);
    els.btnChecker.textContent = showChecker ? t('checkerOn') : t('checkerOff');
  });

  els.bgBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      exportBg = btn.dataset.bg;
      els.bgBtns.forEach((b) => b.classList.remove('is-active'));
      els.bgCustomWrap.classList.remove('is-active');
      btn.classList.add('is-active');
      renderPreview();
    });
  });

  els.bgPicker.addEventListener('input', () => {
    exportBg = els.bgPicker.value;
    els.bgBtns.forEach((b) => b.classList.remove('is-active'));
    els.bgCustomWrap.classList.add('is-active');
    renderPreview();
  });

  els.btnDownload.addEventListener('click', () => {
    if (!sourceCanvas) return;
    const c = renderExportCanvas(outW, outH);
    triggerDownload(c, `${outW}x${outH}`);
  });

  els.btnDownload1x.addEventListener('click', () => {
    if (!sourceCanvas) return;
    const c = renderExportCanvas(sourceCanvas.width, sourceCanvas.height);
    triggerDownload(c, `${sourceCanvas.width}x${sourceCanvas.height}-1x`);
  });

  els.btnCopy.addEventListener('click', () => {
    if (!sourceCanvas) return;
    const c = renderExportCanvas(outW, outH);
    c.toBlob(async (blob) => {
      try {
        if (!navigator.clipboard || !window.ClipboardItem) throw new Error('no clipboard');
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        trackExport('copy_png');
        els.statusMsg.textContent = t('copiedOk');
      } catch {
        els.statusMsg.textContent = t('copyFail');
      }
    }, 'image/png');
  });

  window.addEventListener('resize', postHeight);
  window.addEventListener('load', postHeight);
  if (window.ResizeObserver) {
    const pageEl = document.querySelector('.page');
    if (pageEl) new ResizeObserver(postHeight).observe(pageEl);
  }
  applyLang();
  createSampleSprite();
  window.__toolReady = true;
  if (window.self !== window.top) {
    window.parent.postMessage({ type: 'tool-ready' }, window.location.origin);
  }
})();
