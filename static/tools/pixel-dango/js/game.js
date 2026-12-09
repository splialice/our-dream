/* Pixel Dango Stack — cozy 8-bit pixel arcade mini-game + WebAudio synth SFX.
 * MIT License. Zero external dependencies. */
(function () {
  'use strict';
  const PD = window.PD;

  // Game uses 5 crisp distinct flavors + burnt hazard + star wildcard
  const GAME_FLAVORS = [0, 1, 2, 3, 8]; // pink, white, green, mitarashi, soda
  const BURNT = { id: 'burnt', base: '#3d3742', light: '#665e6d', shade: '#221e26', line: '#110e14' };
  const STAR = PD.FLAVORS[10]; // star gold wildcard

  function createSound() {
    let ctx = null;
    let muted = false;
    try { muted = localStorage.getItem('pd_mute') === '1'; } catch (_) {}

    function ensure() {
      if (muted) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, dur, type, vol, delay) {
      const ac = ensure();
      if (!ac) return;
      const now = ac.currentTime + (delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol || 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur);
    }

    return {
      isMuted: () => muted,
      toggleMute: () => {
        muted = !muted;
        try { localStorage.setItem('pd_mute', muted ? '1' : '0'); } catch (_) {}
        return muted;
      },
      catchOk: (step) => tone(440 + step * 110, 0.09, 'square', 0.07),
      combo: () => {
        tone(523.25, 0.08, 'square', 0.08, 0);
        tone(659.25, 0.08, 'square', 0.08, 0.07);
        tone(783.99, 0.14, 'square', 0.09, 0.14);
      },
      miss: () => {
        tone(210, 0.12, 'sawtooth', 0.08, 0);
        tone(145, 0.18, 'sawtooth', 0.08, 0.1);
      },
      gameOver: () => {
        tone(330, 0.12, 'triangle', 0.09, 0);
        tone(262, 0.14, 'triangle', 0.09, 0.12);
        tone(196, 0.28, 'triangle', 0.09, 0.25);
      },
    };
  }

  function createGame(opts) {
    const { t } = opts;
    const $ = (id) => document.getElementById(id);
    const canvas = $('game-canvas');
    const ctx = canvas.getContext('2d');
    const W = 320, H = 400;
    canvas.width = W;
    canvas.height = H;

    const sfx = createSound();

    // Pre-render crisp 22x22 pixel sprites for every ball type
    function makeBallSprite(fl, isStar, isBurnt) {
      const S = 22;
      const off = document.createElement('canvas');
      off.width = S; off.height = S;
      const octx = off.getContext('2d');
      const set = (x, y, c) => { octx.fillStyle = c; octx.fillRect(x, y, 1, 1); };
      PD.paintBall(set, 11, 11, 9.5, fl);
      if (isStar) {
        // sparkle cross in center
        set(11, 8, '#ffffff'); set(11, 9, '#ffffff'); set(11, 13, '#ffffff'); set(11, 14, '#ffffff');
        set(8, 11, '#ffffff'); set(9, 11, '#ffffff'); set(13, 11, '#ffffff'); set(14, 11, '#ffffff');
        set(11, 11, '#ffffff');
      } else if (isBurnt) {
        // tiny X eyes
        set(7, 9, '#ff6b6b'); set(9, 11, '#ff6b6b'); set(9, 9, '#ff6b6b'); set(7, 11, '#ff6b6b');
        set(13, 9, '#ff6b6b'); set(15, 11, '#ff6b6b'); set(15, 9, '#ff6b6b'); set(13, 11, '#ff6b6b');
      } else {
        // cute eyes
        set(8, 10, '#3b2a35'); set(8, 11, '#3b2a35');
        set(14, 10, '#3b2a35'); set(14, 11, '#3b2a35');
      }
      return off;
    }

    const sprites = {};
    GAME_FLAVORS.forEach((fi) => { sprites[fi] = makeBallSprite(PD.FLAVORS[fi], false, false); });
    sprites.burnt = makeBallSprite(BURNT, false, true);
    sprites.star = makeBallSprite(STAR, true, false);

    let bestScore = 0;
    try { bestScore = Number(localStorage.getItem('pd_best_v1')) || 0; } catch (_) {}

    const g = {
      running: false,
      paused: false,
      over: false,
      score: 0,
      combo: 0,
      hearts: 3,
      order: [2, 1, 0], // bottom -> middle -> top
      caught: [],
      skewerX: W / 2,
      keys: { left: false, right: false },
      drops: [],
      particles: [],
      spawnTimer: 0,
      shake: 0,
      lastTs: 0,
      raf: 0,
    };

    function rollOrder() {
      const pool = GAME_FLAVORS;
      // 35% chance classic Hanami order (green -> white -> pink)
      if (Math.random() < 0.35) return [2, 1, 0];
      return [
        pool[Math.floor(Math.random() * pool.length)],
        pool[Math.floor(Math.random() * pool.length)],
        pool[Math.floor(Math.random() * pool.length)],
      ];
    }

    function renderOrderHUD() {
      const wrap = $('order-preview');
      if (!wrap) return;
      // Display top-to-bottom on a mini skewer, highlighting next needed (bottom-up)
      const nextIdx = g.caught.length;
      const mobileWrap = document.querySelector('.game-mobile-order');
      wrap.innerHTML = [2, 1, 0].map((slot) => {
        const fi = g.order[slot];
        const fl = PD.FLAVORS[fi];
        const done = slot < nextIdx;
        const isNext = slot === nextIdx;
        return `<span class="order-ball${done ? ' is-done' : ''}${isNext ? ' is-next' : ''}" style="background:${fl.base};border-color:${fl.line}" title="${fl.name.en}"></span>`;
      }).join('');
      if (mobileWrap) mobileWrap.innerHTML = '<strong>Target · bottom first</strong>' + wrap.innerHTML;
    }

    function syncHUD() {
      const sc = $('game-score'), bs = $('game-best'), cb = $('game-combo'), ht = $('game-hearts');
      if (sc) sc.textContent = String(g.score);
      if (bs) bs.textContent = String(bestScore);
      if (cb) cb.textContent = g.combo > 1 ? `×${g.combo}` : '×1';
      if (ht) ht.textContent = '♥'.repeat(Math.max(0, g.hearts)) + '♡'.repeat(Math.max(0, 3 - g.hearts));
      renderOrderHUD();
    }

    function burst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 45 + Math.random() * 95;
        g.particles.push({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 30,
          life: 0.45 + Math.random() * 0.25, color, size: 3 + Math.floor(Math.random() * 3),
        });
      }
    }

    function spawnDrop() {
      const r = Math.random();
      let kind;
      if (r < 0.14) kind = 'burnt';
      else if (r < 0.21) kind = 'star';
      else if (r < 0.62) kind = g.order[g.caught.length] ?? GAME_FLAVORS[0]; // gentle bias toward needed flavor
      else kind = GAME_FLAVORS[Math.floor(Math.random() * GAME_FLAVORS.length)];

      const speed = 95 + Math.min(130, g.score * 0.12) + Math.random() * 45;
      g.drops.push({
        x: 24 + Math.random() * (W - 48),
        y: -16,
        vy: speed,
        kind,
      });
    }

    function resetGame() {
      g.running = true;
      g.paused = false;
      g.over = false;
      g.score = 0;
      g.combo = 0;
      g.hearts = 3;
      g.order = rollOrder();
      g.caught = [];
      g.skewerX = W / 2;
      g.drops = [];
      g.particles = [];
      g.spawnTimer = 0.25;
      g.shake = 0;
      g.lastTs = performance.now();
      syncHUD();
      updateOverlay();
      cancelAnimationFrame(g.raf);
      g.raf = requestAnimationFrame(loop);
    }

    function updateOverlay() {
      const ov = $('game-overlay');
      const title = $('game-overlay-title');
      const sub = $('game-overlay-sub');
      const btn = $('btn-game-start');
      const pauseBtn = $('btn-game-pause');
      if (pauseBtn) {
        pauseBtn.disabled = !g.running || g.over;
        pauseBtn.textContent = g.paused ? t('gameResume') : t('gamePause');
      }
      if (!ov) return;
      if (g.running && !g.paused && !g.over) {
        ov.classList.add('is-hidden');
        return;
      }
      ov.classList.remove('is-hidden');
      if (g.over) {
        title.textContent = t('gameOverTitle');
        sub.textContent = t('gameOverSub')(g.score, bestScore);
        btn.textContent = t('gameRestart');
      } else if (g.paused) {
        title.textContent = t('gamePausedTitle');
        sub.textContent = t('gamePausedSub');
        btn.textContent = t('gameResume');
      } else {
        title.textContent = t('gameReadyTitle');
        sub.textContent = t('gameReadySub');
        btn.textContent = t('gameStart');
      }
    }

    function step(dt) {
      const moveSpd = 260;
      if (g.keys.left) g.skewerX -= moveSpd * dt;
      if (g.keys.right) g.skewerX += moveSpd * dt;
      g.skewerX = Math.max(24, Math.min(W - 24, g.skewerX));

      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 28);

      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        spawnDrop();
        g.spawnTimer = Math.max(0.42, 0.92 - Math.min(0.45, g.score * 0.0004));
      }

      const catchY = H - 54 - g.caught.length * 18;
      for (let i = g.drops.length - 1; i >= 0; i--) {
        const d = g.drops[i];
        d.y += d.vy * dt;
        if (Math.abs(d.x - g.skewerX) < 20 && Math.abs(d.y - catchY) < 18) {
          g.drops.splice(i, 1);
          const wanted = g.order[g.caught.length];
          if (d.kind === 'burnt' || (d.kind !== 'star' && d.kind !== wanted)) {
            // wrong catch
            g.caught = [];
            g.combo = 0;
            g.hearts -= 1;
            g.shake = 7;
            burst(g.skewerX, catchY, '#ff6b6b', 10);
            if (g.hearts <= 0) {
              g.over = true;
              g.running = false;
              sfx.gameOver();
              updateOverlay();
            } else {
              sfx.miss();
            }
            syncHUD();
          } else {
            const placed = d.kind === 'star' ? wanted : d.kind;
            g.caught.push(placed);
            burst(g.skewerX, catchY, d.kind === 'star' ? '#ffd95a' : PD.FLAVORS[placed].light, 7);
            if (g.caught.length >= 3) {
              g.combo += 1;
              g.score += 100 * g.combo;
              if (g.score > bestScore) {
                bestScore = g.score;
                try { localStorage.setItem('pd_best_v1', String(bestScore)); } catch (_) {}
              }
              burst(g.skewerX, catchY - 12, '#ff9fbd', 16);
              g.caught = [];
              g.order = rollOrder();
              sfx.combo();
            } else {
              g.score += 15;
              sfx.catchOk(g.caught.length);
            }
            syncHUD();
          }
          continue;
        }
        if (d.y > H + 24) g.drops.splice(i, 1);
      }

      for (let i = g.particles.length - 1; i >= 0; i--) {
        const p = g.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 220 * dt;
        p.life -= dt;
        if (p.life <= 0) g.particles.splice(i, 1);
      }
    }

    function draw() {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      if (g.shake > 0) {
        ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      }

      // Cozy pixel sky backdrop
      ctx.fillStyle = '#fff5f8';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fde6ef';
      for (let y = 16; y < H - 36; y += 24) {
        for (let x = 16; x < W; x += 24) ctx.fillRect(x, y, 2, 2);
      }
      // Wooden counter strip at bottom
      ctx.fillStyle = '#f2d3b1';
      ctx.fillRect(0, H - 28, W, 28);
      ctx.fillStyle = '#d4a97d';
      ctx.fillRect(0, H - 28, W, 3);

      // Bamboo skewer
      const sx = Math.round(g.skewerX);
      ctx.fillStyle = '#c9a066';
      ctx.fillRect(sx - 2, H - 104, 4, 86);
      ctx.fillStyle = '#ecca92';
      ctx.fillRect(sx - 2, H - 104, 2, 86);
      // Skewer tip
      ctx.fillStyle = '#b4874b';
      ctx.fillRect(sx - 1, H - 108, 2, 4);

      // Stacked dango on skewer
      g.caught.forEach((fi, idx) => {
        const sy = H - 54 - idx * 18;
        ctx.drawImage(sprites[fi], sx - 11, sy - 11);
      });

      // Falling dango
      g.drops.forEach((d) => {
        ctx.drawImage(sprites[d.kind], Math.round(d.x - 11), Math.round(d.y - 11));
      });

      // Particles
      g.particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      });

      ctx.restore();
    }

    function loop(ts) {
      if (!g.running || g.paused || g.over) return;
      const dt = Math.min(0.05, (ts - g.lastTs) / 1000);
      g.lastTs = ts;
      step(dt);
      draw();
      g.raf = requestAnimationFrame(loop);
    }

    function setPaused(p) {
      if (!g.running || g.over) return;
      g.paused = p;
      updateOverlay();
      if (!g.paused) {
        g.lastTs = performance.now();
        g.raf = requestAnimationFrame(loop);
      }
    }

    function bindEvents() {
      $('btn-game-start').addEventListener('click', () => {
        if (g.paused) setPaused(false);
        else resetGame();
      });
      $('btn-game-pause').addEventListener('click', () => setPaused(!g.paused));
      $('btn-game-restart').addEventListener('click', resetGame);

      const muteBtn = $('btn-game-mute');
      const syncMute = () => {
        if (muteBtn) muteBtn.textContent = sfx.isMuted() ? t('soundOff') : t('soundOn');
      };
      muteBtn.addEventListener('click', () => { sfx.toggleMute(); syncMute(); });
      syncMute();

      // Pointer / touch drag on canvas
      const moveFromPointer = (e) => {
        if (!g.running || g.paused || g.over) return;
        const rect = canvas.getBoundingClientRect();
        g.skewerX = Math.max(24, Math.min(W - 24, ((e.clientX - rect.left) / rect.width) * W));
      };
      canvas.addEventListener('pointermove', moveFromPointer);
      canvas.addEventListener('pointerdown', (e) => {
        if (!g.running && !g.over) resetGame();
        moveFromPointer(e);
      });

      // Keyboard controls
      window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') g.keys.left = true;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') g.keys.right = true;
      });
      window.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') g.keys.left = false;
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') g.keys.right = false;
      });
    }

    function init() {
      bindEvents();
      syncHUD();
      draw();
      updateOverlay();
    }

    return {
      init,
      pauseIfRunning: () => { if (g.running && !g.paused) setPaused(true); },
      onLangChange: () => {
        updateOverlay();
        const muteBtn = $('btn-game-mute');
        if (muteBtn) muteBtn.textContent = sfx.isMuted() ? t('soundOff') : t('soundOn');
      },
    };
  }

  PD.createGame = createGame;
})();
