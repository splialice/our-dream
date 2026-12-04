/* Trait generation from a seed. Each seed segment drives one category. MIT License. */
(function () {
  'use strict';
  const A = window.ACG;
  const { RNG } = A;

  A.HAIR_COLORS = [
    { name: 'Raven Black', c: [228, 18, 17] },
    { name: 'Chocolate Brown', c: [18, 35, 27] },
    { name: 'Chestnut', c: [20, 48, 40] },
    { name: 'Honey Blonde', c: [42, 78, 66] },
    { name: 'Platinum', c: [44, 35, 86] },
    { name: 'Silver', c: [222, 14, 78] },
    { name: 'Snow Lavender', c: [262, 30, 87] },
    { name: 'Sakura Pink', c: [342, 72, 80] },
    { name: 'Rose', c: [338, 55, 62] },
    { name: 'Crimson', c: [354, 62, 44] },
    { name: 'Tangerine', c: [22, 82, 60] },
    { name: 'Azure', c: [212, 68, 58] },
    { name: 'Midnight Navy', c: [226, 45, 28] },
    { name: 'Teal', c: [178, 48, 42] },
    { name: 'Mint', c: [158, 42, 72] },
    { name: 'Lavender', c: [268, 42, 64] },
    { name: 'Violet', c: [276, 38, 34] },
  ];
  A.EYE_COLORS = [
    { name: 'Ruby', c: [350, 72, 50] }, { name: 'Amber', c: [32, 85, 50] }, { name: 'Gold', c: [46, 90, 50] },
    { name: 'Emerald', c: [148, 62, 40] }, { name: 'Teal', c: [180, 70, 38] }, { name: 'Sapphire', c: [214, 78, 52] },
    { name: 'Sky Blue', c: [200, 80, 58] }, { name: 'Violet', c: [272, 56, 56] }, { name: 'Rose Pink', c: [332, 72, 60] },
    { name: 'Steel Grey', c: [212, 20, 52] }, { name: 'Hazel', c: [28, 48, 38] },
  ];
  A.SKINS = [
    [{ name: 'Porcelain', c: [24, 80, 95] }, 3], [{ name: 'Fair', c: [22, 72, 91] }, 4], [{ name: 'Peach', c: [20, 66, 87] }, 2.5],
    [{ name: 'Warm Beige', c: [26, 52, 80] }, 1.5], [{ name: 'Tan', c: [24, 46, 68] }, 1], [{ name: 'Deep', c: [20, 38, 50] }, 0.6],
  ];
  const OUTFIT_W = [['sailor', 3], ['blazer', 3], ['hoodie', 2], ['knit', 2], ['gothic', 2], ['mage', 2.4], ['kimono', 2], ['knight', 1.6]];
  const GIVEN = ['Aoi', 'Hina', 'Mio', 'Rin', 'Sakura', 'Yui', 'Kaede', 'Nanami', 'Hikari', 'Asuka', 'Mei', 'Sora', 'Akari', 'Kotone', 'Shiori', 'Yuzuki', 'Hotaru', 'Tsubaki', 'Rei', 'Miyu', 'Chiyo', 'Suzu', 'Nozomi', 'Kanon', 'Iroha', 'Sayo', 'Mashiro', 'Koharu', 'Ririka', 'Fuuka'];
  const FAMILY = ['Hoshino', 'Tsukimiya', 'Amane', 'Shirasaki', 'Kazama', 'Mizuhara', 'Aikawa', 'Kurosawa', 'Hanazono', 'Asahina', 'Kirishima', 'Sakuraba', 'Minase', 'Takanashi', 'Yukishiro', 'Hiiragi', 'Kagura', 'Tachibana', 'Morimiya', 'Sorano'];

  function genHair(r) {
    const style = r.weighted([['long', 3], ['hime', 1.3], ['wavy', 2], ['bob', 2.2], ['short', 1.3], ['twin', 2.6], ['pony', 2.2], ['buns', 1.5]]);
    const def = A.HAIRSTYLES[style];
    const bangs = r.pick(def.bangs);
    const locks = r.pick(def.locks);
    const part = bangs === 'side' ? r.pick([-1, 1]) * r.range(30, 40) : bangs === 'curtain' || bangs === 'blunt' ? 0 : r.range(-12, 12);
    return {
      style, back: def.back, bangs, locks, part,
      ahoge: r.chance(0.28), ponySide: r.pick([-1, 1]), jitter: r.int(0, 99999),
      tie: r.pick(['ribbon', 'scrunchie', 'orbs']), earsVisible: locks === 'short',
    };
  }

  function genFace(r) {
    return {
      shape: r.pick(Object.keys(A.FACE_SHAPES)),
      eye: r.weighted([['round', 3], ['almond', 3], ['sharp', 2], ['droopy', 2], ['sparkle', 2.2]]),
      expr: r.weighted([['smile', 3], ['cheer', 2], ['joy', 1.4], ['shy', 2], ['cool', 2], ['surprised', 1.3], ['tsun', 1.8], ['wink', 1.4], ['sleepy', 1.2], ['smug', 1.6]]),
      highlight: r.weighted([['classic', 4], ['double', 2.2], ['star', 1.6]]),
      look: r.pick([-1, 1]),
      mole: r.chance(0.14) ? r.pick([-1, 1]) : 0,
    };
  }

  function genColors(r) {
    const hair = r.pick(A.HAIR_COLORS);
    let tip = null;
    if (r.chance(0.22)) { tip = r.pick(A.HAIR_COLORS.filter((h) => h !== hair && Math.abs(h.c[2] - hair.c[2]) < 40 && h.c[1] > 25)) || null; }
    const eye = r.pick(A.EYE_COLORS);
    const eye2 = r.chance(0.05) ? r.pick(A.EYE_COLORS.filter((e) => e !== eye)) : null;
    const skin = r.weighted(A.SKINS);
    const hh = hair.c, eh = eye.c;
    const mode = r.pick(['eye', 'eye', 'comp', 'analog', 'free']);
    let baseHue = mode === 'eye' ? eh[0] : mode === 'comp' ? (hh[1] > 22 ? hh[0] + 180 : eh[0] + 180) : mode === 'analog' ? eh[0] + r.pick([-35, 35]) : r.range(0, 360);
    const primary = [baseHue, r.range(32, 58), r.range(30, 46)];
    const accent = [baseHue + r.pick([150, 180, 205, -150, 35, -35]), r.range(62, 78), r.range(52, 62)];
    const light = [baseHue, r.range(18, 35), r.range(93, 97)];
    const bgHue = r.pick([eh[0], accent[0], baseHue + 40, hh[1] > 22 ? hh[0] : eh[0]]);
    const bgDir = r.pick([-1, 1]);
    return {
      hair: { name: hair.name, c: hh, tip: tip ? tip.c : null, tipName: tip ? tip.name : null },
      eye: { name: eye.name, c: eh }, eye2: eye2 ? { name: eye2.name, c: eye2.c } : null,
      skin: { name: skin.name, c: skin.c },
      primary, accent, light, metal: r.pick(['gold', 'gold', 'silver']),
      bg1: [bgHue, r.range(45, 70), r.range(85, 91)], bg2: [bgHue + bgDir * r.range(25, 60), r.range(45, 70), r.range(77, 86)],
      pattern: r.pick(Object.keys(A.BG_PATTERNS)), bgSeed: r.int(1, 1e9),
    };
  }

  function genOutfit(r, hair) {
    const type = r.weighted(OUTFIT_W);
    let accs = [['none', 2], ['ribbon', 2.4], ['clips', 2], ['star', 1.4], ['flower', 1.6], ['headband', 1.4], ['catears', 1], ['beret', 1.1]];
    if (hair.back === 'buns') accs = accs.filter(([a]) => ['none', 'clips', 'star', 'flower'].includes(a));
    if (hair.back === 'twin') accs = accs.filter(([a]) => a !== 'ribbon');
    if (hair.back === 'pony') accs = accs.filter(([a]) => a !== 'beret');
    const hairAcc = r.weighted(accs);
    const info = A.OUTFITS[type];
    const neckR = r.next();
    return {
      type, tie: r.pick(['tie', 'ribbon']), hairAcc, accSide: r.pick([-1, 1]), ribbonTop: r.chance(0.35),
      glasses: r.chance(0.16) ? r.pick(['round', 'half']) : null,
      earrings: hair.earsVisible && r.chance(0.65) ? r.pick(['drop', 'hoop']) : null,
      neck: info.necklace && neckR < 0.6 ? 'necklace' : !info.highNeck && !info.necklace && neckR < 0.25 ? 'choker' : null,
    };
  }

  A.generate = function (seedStr) {
    const seg = A.parseSeed(seedStr);
    const hair = genHair(new RNG('hair:' + seg.hair));
    const face = genFace(new RNG('face:' + seg.face));
    const colors = genColors(new RNG('colors:' + seg.colors));
    const outfit = genOutfit(new RNG('outfit:' + seg.outfit), hair);
    if (hair.ahoge && outfit.hairAcc === 'beret') hair.ahoge = false;
    const rn = new RNG('name:' + seg.seed);
    const name = `${rn.pick(FAMILY)} ${rn.pick(GIVEN)}`;
    return { seed: seg.seed, segs: seg, hair, face, colors, outfit, name };
  };

  /** Human-readable attribute list (bilingual ZH / EN). */
  const ZH = {
    hairStyle: { long: '黑长直风长发', hime: '姬发式长发', wavy: '浪漫大波浪', bob: '清爽波波头', short: '俏皮精灵短发', twin: '元气双马尾', pony: '活力高马尾', buns: '可爱双丸子头' },
    bangs: { wispy: '空气碎刘海', blunt: '齐刘海', side: '斜分刘海', curtain: '八字窗帘刘海' },
    hairCol: { 'Raven Black': '鸦羽黑', 'Chocolate Brown': '可可棕', Chestnut: '栗子棕', 'Honey Blonde': '蜜糖金', Platinum: '铂金浅金', Silver: '月光银', 'Snow Lavender': '雪雾紫', 'Sakura Pink': '樱花粉', Rose: '蔷薇粉', Crimson: '绯红', Tangerine: '蜜柑橙', Azure: '晴空蓝', 'Midnight Navy': '夜幕深蓝', Teal: '孔雀青', Mint: '薄荷绿', Lavender: '薰衣草紫', Violet: '夜堇紫' },
    eyeShape: { round: '圆润杏眼', almond: '经典瑞凤眼', sharp: '凛冽吊眼', droopy: '温柔垂眼', sparkle: '星眸大眼' },
    eyeCol: { Ruby: '红宝石', Amber: '琥珀金', Gold: '璀璨金', Emerald: '祖母绿', Teal: '碧海青', Sapphire: '蓝宝石', 'Sky Blue': '晴空蓝', Violet: '紫罗兰', 'Rose Pink': '蔷薇粉', 'Steel Grey': '雾银灰', Hazel: '榛果褐' },
    faceShape: { oval: '柔和鹅蛋脸', heart: '精致心形脸', round: '甜美圆脸', slim: '清冷瓜子脸' },
    expr: { smile: '温柔微笑', cheer: '元气笑颜', joy: '眯眼欢笑', shy: '害羞脸红', cool: '清冷淡然', surprised: '微讶好奇', tsun: '傲娇鼓脸', wink: '俏皮眨眼', sleepy: '慵懒微醺', smug: '自信得意' },
    outfit: { sailor: '学院水手服', blazer: '学生会西装', hoodie: '休闲连帽卫衣', knit: '甜美露肩针织', gothic: '哥特蕾丝洋装', mage: '星辉秘术斗篷', kimono: '花影祭典和服', knight: '皇家女骑士轻甲' },
    acc: { ribbon: '丝带蝴蝶结', clips: '十字发夹', star: '星芒发卡', flower: '花朵发饰', headband: '甜美发箍', catears: '灵动猫耳', beret: '画家贝雷帽' },
    bg: { dots: '波点糖果', stripes: '斜纹彩带', stars: '星光闪烁', rings: '柔光同心圆', diamonds: '菱格花纹', petals: '樱瓣飞舞', halftone: '漫画网点', confetti: '缤纷纸屑' },
    persona: { Kind: '温柔系', Sunny: '元气系', Bubbly: '明朗系', Bashful: '害羞系', Aloof: '高冷系', Curious: '好奇系', Tsundere: '傲娇系', Mischievous: '小恶魔系', Dreamy: '梦幻系', Proud: '自信系' },
    role: { sailor: '转校生', blazer: '学生会纪检', hoodie: '夜猫子主播', knit: '午后咖啡偶像', gothic: '月夜人偶少女', mage: '星光魔导师', kimono: '夏日祭典少女', knight: '王立见习骑士' },
  };
  A.describe = function (T) {
    const C = T.colors;
    const hc1 = ZH.hairCol[C.hair.name] || C.hair.name;
    const hc2 = C.hair.tipName ? (ZH.hairCol[C.hair.tipName] || C.hair.tipName) : null;
    const hairColor = hc2 ? `${hc1} → ${hc2}渐变` : hc1;
    const ec1 = ZH.eyeCol[C.eye.name] || C.eye.name;
    const ec2 = C.eye2 ? (ZH.eyeCol[C.eye2.name] || C.eye2.name) : null;
    const eyes = ec2 ? `${ec1} / ${ec2}（异瞳）` : ec1;
    const acc = [];
    if (T.outfit.hairAcc !== 'none') acc.push(ZH.acc[T.outfit.hairAcc]);
    if (T.hair.back === 'twin') acc.push({ ribbon: '双马尾蝴蝶结', scrunchie: '发圈束带', orbs: '糖球发绳' }[T.hair.tie]);
    if (T.outfit.glasses) acc.push(T.outfit.glasses === 'round' ? '圆框眼镜' : '半框眼镜');
    if (T.outfit.earrings) acc.push(T.outfit.earrings === 'hoop' ? '金属圆耳环' : '宝石水滴耳坠');
    if (T.outfit.neck) acc.push(T.outfit.neck === 'choker' ? '丝绒颈环' : '宝石项链');
    if (T.hair.ahoge) acc.push('灵动呆毛');
    if (T.face.mole) acc.push('眼角泪痣');
    const ex = A.EXPRESSIONS[T.face.expr];
    return {
      title: `${ZH.persona[ex.persona] || ex.persona} · ${ZH.role[T.outfit.type]}`,
      subtitle: `${ex.persona} ${A.OUTFITS[T.outfit.type].title}`,
      swatches: [
        { label: '发色', color: A.hex(A.hsl(...C.hair.c)) },
        { label: '瞳色', color: A.hex(A.hsl(...C.eye.c)) },
        { label: '主色', color: A.hex(A.hsl(...C.primary)) },
        { label: '点缀', color: A.hex(A.hsl(...C.accent)) },
      ],
      rows: [
        ['hair', '发型 Hairstyle', `${ZH.hairStyle[T.hair.style]} · ${ZH.bangs[T.hair.bangs]}`],
        ['colors', '发色 Hair Color', hairColor],
        ['face', '眼瞳 Eyes', `${ZH.eyeShape[T.face.eye]} · ${eyes}`],
        ['face', '脸型 Face', ZH.faceShape[T.face.shape]],
        ['face', '神态 Expression', ZH.expr[T.face.expr]],
        ['outfit', '服饰 Outfit', ZH.outfit[T.outfit.type]],
        ['outfit', '配饰 Accessories', acc.length ? acc.join('、') : '简约无饰'],
        ['colors', '背景 Backdrop', ZH.bg[C.pattern]],
      ],
    };
  };
})();
