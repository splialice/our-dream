/* Pixel Dango App Controller — tabs, pure single-language EN/ZH i18n, safe iframe height sync.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const PD = window.PD;

  const I18N = {
    en: {
      brandTitle: 'Pixel Dango',
      brandBadge: 'Pixel Atelier',
      brandDesc: '16×16 & 32×32 pixel dango maker, sprite exporter & cozy stacking game',
      offlineBadge: 'Offline Ready',
      licenseBadge: 'Code: MIT · Art: CC0 1.0',
      langBtn: '中文',
      tabMaker: 'Pixel Dango Maker',
      tabGame: 'Dango Stack Game',
      gridBtn: 'Grid',
      toolPen: 'Pen',
      toolEraser: 'Eraser',
      toolPicker: 'Pick',
      btnUndo: 'Undo',
      btnRedo: 'Redo',
      btnReset: 'Reset',
      btnRandom: 'Randomize Dango',
      historyLabel: 'Recent',
      presetsTitle: 'Quick Presets',
      presetHanami: 'Hanami',
      presetMitarashi: 'Mitarashi',
      presetMatchaRed: 'Matcha Bean',
      presetSakuraMilk: 'Sakura Milk',
      presetBerrySoda: 'Berry Soda',
      presetMidnight: 'Midnight',
      ballsTitle: 'Three Dango Flavors',
      ballTop: 'Top',
      ballMid: 'Middle',
      ballBot: 'Bottom',
      faceTitle: 'Expression',
      faceSmile: 'Smile',
      faceBlush: 'Blush',
      faceSleepy: 'Sleepy',
      faceWink: 'Wink',
      faceSparkle: 'Sparkle',
      faceNone: 'None',
      styleTitle: 'Skewer & Toppings',
      stickBamboo: 'Bamboo',
      stickPointed: 'Pointed',
      stickRibbon: 'Ribbon',
      stickDark: 'Roasted',
      decoPetal: 'Sakura',
      decoBow: 'Bow',
      decoSteam: 'Steam',
      bgTitle: 'Background',
      bgNone: 'Transparent',
      seedTitle: 'Dango Seed & Share',
      seedPlaceholder: 'Enter 5-char seed or phrase...',
      seedApply: 'Apply',
      seedCopy: 'Copy Seed',
      shareLink: 'Copy Share Link',
      exportTitle: 'Lossless Pixel Export',
      dlNative: 'Sprite PNG',
      dlHd: 'HD Sticker PNG',
      dlSvg: 'Crisp SVG',
      svgSub: 'Vector Rects',
      gameScoreLbl: 'Score',
      gameBestLbl: 'Best',
      gameComboLbl: 'Combo',
      gameOrderLbl: 'Target Order',
      gameHowTitle: 'How to Play',
      gameHowBody: 'Move the bamboo skewer with Arrow keys, A/D, mouse, or touch drag. Catch 3 falling dango matching the target order from bottom to top. Gold stars match any flavor; avoid burnt dango!',
      gameReadyTitle: 'Dango Stack',
      gameReadySub: 'Catch 3 matching flavors from bottom to top!',
      gamePausedTitle: 'Paused',
      gamePausedSub: 'Take a tea break and resume anytime.',
      gameOverTitle: 'Shift Over!',
      gameOverSub: (s, b) => `Score ${s} · Best ${b}`,
      gameStart: 'Start Stacking',
      gamePause: 'Pause',
      gameResume: 'Resume',
      gameRestart: 'Restart',
      soundOn: 'Sound: On',
      soundOff: 'Sound: Off',
      feat1Title: 'No Login · Free',
      feat1Desc: 'Zero account, zero watermark. Create and play instantly in your browser.',
      feat2Title: '16×16 & 32×32 Sprites',
      feat2Desc: 'Export native transparent game sprites or crisp 512px nearest-neighbor PNGs.',
      feat3Title: 'Draw & Play',
      feat3Desc: 'Click pixels to hand-edit every dot, then switch tabs for an 8-bit stacking run.',
      feat4Title: 'CC0 1.0 Pixel Art',
      feat4Desc: 'Free for indie games, icons, stickers, and pixel displays with clean SVG output.',
      footerNote1: '100% browser-rendered pixel art & WebAudio synth. Zero external CDNs or AI APIs.',
      footerNote2: 'Code: MIT License · Generated Art: CC0 1.0 (waives own rights where permitted; does not remove third-party rights)',
      storyLink: 'Build Log: Why I Built Pixel Dango →',
      toastPicked: (c) => `Picked color ${c}`,
      toastReset: 'Reset canvas to generated dango',
      toastApplied: 'Restored dango from seed',
      toastCopiedSeed: (s) => `Copied seed: ${s}`,
      toastShared: 'Copied share link!',
      toastPng: (s) => `Downloaded ${s}×${s} PNG`,
      toastSvg: 'Downloaded crisp pixel SVG',
    },
    zh: {
      brandTitle: '像素团子工坊',
      brandBadge: 'Pixel Dango',
      brandDesc: '16×16 与 32×32 像素团子生成器、精灵图导出与串团子小游戏',
      offlineBadge: '离线可用',
      licenseBadge: '源码 MIT · 图像 CC0 1.0',
      langBtn: 'EN',
      tabMaker: '像素团子工坊',
      tabGame: '串团子小游戏',
      gridBtn: '网格线',
      toolPen: '画笔',
      toolEraser: '橡皮',
      toolPicker: '吸管',
      btnUndo: '撤销',
      btnRedo: '重做',
      btnReset: '还原',
      btnRandom: '随机生成团子',
      historyLabel: '最近生成',
      presetsTitle: '快捷口味预设',
      presetHanami: '花见三色',
      presetMitarashi: '酱油烤团',
      presetMatchaRed: '抹茶红豆',
      presetSakuraMilk: '樱花奶茶',
      presetBerrySoda: '莓果汽水',
      presetMidnight: '夜空星光',
      ballsTitle: '三颗团子独立配色',
      ballTop: '上层',
      ballMid: '中层',
      ballBot: '下层',
      faceTitle: '像素表情',
      faceSmile: '微笑',
      faceBlush: '害羞',
      faceSleepy: '困倦',
      faceWink: '眨眼',
      faceSparkle: '星星眼',
      faceNone: '无表情',
      styleTitle: '竹签与配饰',
      stickBamboo: '原木竹签',
      stickPointed: '削尖签',
      stickRibbon: '彩带签',
      stickDark: '炭烤签',
      decoPetal: '樱花瓣',
      decoBow: '蝴蝶结',
      decoSteam: '热气',
      bgTitle: '画布背景',
      bgNone: '透明底',
      seedTitle: '种子复现与分享',
      seedPlaceholder: '输入 5 位种子或任意词语...',
      seedApply: '应用',
      seedCopy: '复制种子',
      shareLink: '复制分享链接',
      exportTitle: '无损像素导出',
      dlNative: '原尺寸精灵 PNG',
      dlHd: '高清贴纸 PNG',
      dlSvg: '矢量像素 SVG',
      svgSub: '合并色块',
      gameScoreLbl: '得分',
      gameBestLbl: '最高分',
      gameComboLbl: '连击',
      gameOrderLbl: '目标顺序',
      gameHowTitle: '玩法说明',
      gameHowBody: '使用方向键、A/D、鼠标移动或触屏拖动竹签，按右侧目标订单“从下到上”依次接住 3 颗对应口味的团子。金色星星团子可百搭任意口味，小心避开焦黑团子！',
      gameReadyTitle: '像素串团子',
      gameReadySub: '按订单从下到上串齐 3 颗对应口味！',
      gamePausedTitle: '已暂停',
      gamePausedSub: '喝口茶，随时继续串团子。',
      gameOverTitle: '本局结束',
      gameOverSub: (s, b) => `本局得分 ${s} · 历史最高 ${b}`,
      gameStart: '开始游戏',
      gamePause: '暂停',
      gameResume: '继续',
      gameRestart: '重来',
      soundOn: '音效：开',
      soundOff: '音效：关',
      feat1Title: '免登录 · 免费',
      feat1Desc: '无需注册账号，无水印无限制，打开网页就能随手捏像素团子。',
      feat2Title: '16×16 / 32×32 素材',
      feat2Desc: '一键导出透明游戏精灵图或 512px 锐利无模糊高清贴纸。',
      feat3Title: '手绘 + 小游戏',
      feat3Desc: '支持逐格点击微调像素，切个标签还能来一局 8-bit 串团子。',
      feat4Title: 'CC0 1.0 可商用',
      feat4Desc: '适合独立游戏道具、像素屏显示、头像贴纸，支持纯净 SVG 导出。',
      footerNote1: '100% 浏览器本地像素渲染与 WebAudio 合成音效，零外部 CDN 与 AI 接口。',
      footerNote2: '源码授权：MIT License · 生成图像：CC0 1.0（在法律允许范围内放弃自身权利，不消除第三方权利）',
      storyLink: '开发手记：我为什么给 Pixel Dango 做了一串真像素团子 →',
      toastPicked: (c) => `已吸取颜色 ${c}`,
      toastReset: '已还原为当前团子模板',
      toastApplied: '已按种子恢复像素团子',
      toastCopiedSeed: (s) => `已复制种子：${s}`,
      toastShared: '已复制分享链接！',
      toastPng: (s) => `已导出 ${s}×${s} PNG`,
      toastSvg: '已导出矢量像素 SVG',
    },
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem('pd_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  let lang = detectLang();
  let activeTab = 'maker';
  let lastSentHeight = 0;
  let lastWidth = window.innerWidth;
  let toastTimer = 0;

  const $ = (id) => document.getElementById(id);
  const t = (key) => I18N[lang][key];

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 1800);
  }

  function notifyHeight(force) {
    if (window.self === window.top) return;
    try {
      const footer = document.querySelector('.footer');
      const h = footer
        ? Math.ceil(footer.getBoundingClientRect().bottom)
        : Math.ceil(document.body.getBoundingClientRect().height);
      if (h > 300 && (force || Math.abs(h - lastSentHeight) > 2)) {
        lastSentHeight = h;
        window.parent.postMessage({ type: 'pixel-dango-height', height: h }, window.location.origin);
      }
    } catch (_) {}
  }

  let maker = null;
  let game = null;

  function applyLang(next) {
    lang = next === 'zh' ? 'zh' : 'en';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem('pd_lang', lang); } catch (_) {}
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined && typeof dict[key] === 'string') el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    const langBtn = $('btn-lang');
    if (langBtn) langBtn.textContent = dict.langBtn;
    if (maker) maker.onLangChange();
    if (game) game.onLangChange();
    setTimeout(() => notifyHeight(true), 60);
  }

  function switchTab(tab) {
    activeTab = tab === 'game' ? 'game' : 'maker';
    document.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b.dataset.tab === activeTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $('panel-maker').classList.toggle('is-hidden', activeTab !== 'maker');
    $('panel-game').classList.toggle('is-hidden', activeTab !== 'game');
    if (activeTab === 'game' && !game) {
      game = PD.createGame({ t });
      game.init();
      game.onLangChange();
    }
    if (activeTab !== 'game' && game) game.pauseIfRunning();
    setTimeout(() => notifyHeight(true), 60);
  }

  function init() {
    if (window.self !== window.top) {
      document.documentElement.classList.add('is-embedded');
      const back = $('back-site-link');
      if (back) back.style.display = 'none';
    }

    maker = PD.createMaker({ t, getLang: () => lang, showToast, onHeightChange: () => notifyHeight(true) });
    maker.init();

    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => switchTab(b.dataset.tab));
    });
    $('btn-lang').addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));

    applyLang(lang);
    switchTab('maker');

    window.addEventListener('resize', () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        notifyHeight(true);
      }
    });
    setTimeout(() => notifyHeight(true), 120);
    setTimeout(() => notifyHeight(true), 450);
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
