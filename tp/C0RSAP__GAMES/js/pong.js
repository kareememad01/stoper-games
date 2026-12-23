'use strict';
// ===== Понг+ (против робота 3 уровней или вдвоём, до 7 очков) =====
async function pongMatch(mode) {
  FX.reset();
  const isAI = mode !== 'pvp';
  setTouchDeckVariant(isAI ? '1p' : '2p');

  const botCfg = {
    'ai-easy': { speed: 5.2, reactX: .36, err: 42, smartOrb: false, label: 'Робот (лёгк.)' },
    'ai-med': { speed: 7.0, reactX: .16, err: 22, smartOrb: false, label: 'Робот' },
    'ai-hard': { speed: 8.6, reactX: .0, err: 8, smartOrb: true, label: 'Робот (мастер)' }
  }[mode] || { speed: 7.0, reactX: .16, err: 22, smartOrb: false, label: 'Робот' };

  const P = [
    { x: 30, y: H / 2 - 50, h: 100, up: 'KeyW', dn: 'KeyS', score: 0, big: 0, small: 0, color: PC[0], name: isAI ? 'Вы' : PN[0] },
    { x: W - 44, y: H / 2 - 50, h: 100, up: 'ArrowUp', dn: 'ArrowDown', score: 0, big: 0, small: 0, color: PC[1], name: isAI ? botCfg.label : PN[1] }
  ];
  const B = { x: W / 2, y: H / 2, vx: 0, vy: 0, last: null, trail: [] }, WIN = 7, PW = 14;
  let orb = null, msg = ['', 0], serveAt = 0, aiOffset = 0;

  const rerollAiOffset = () => {
    aiOffset = rnd(-botCfg.err, botCfg.err) + (mode === 'ai-hard' ? pick([-26, 26, 0]) : 0);
  };
  const serve = (dir, t) => {
    const a = rnd(-.68, .68);
    Object.assign(B, { x: W / 2, y: H / 2, vx: dir * 6.2 * Math.cos(a), vy: 6.2 * Math.sin(a), last: null, trail: [] });
    B.prevX = B.x; B.prevY = B.y;
    serveAt = t + 850;
    rerollAiOffset();
  };
  const rdir = () => Math.random() < .5 ? -1 : 1;

  function predictLandingY() {
    if (B.vx <= .2) return H / 2;
    const steps = (P[1].x - 9 - B.x) / B.vx;
    if (steps <= 0) return B.y;
    let simY = B.y + B.vy * steps;
    const span = H - 18;
    let norm = (simY - 9) % (span * 2);
    if (norm < 0) norm += span * 2;
    if (norm > span) norm = span * 2 - norm;
    return 9 + norm;
  }

  function draw(t, blend = 1) {
    backdrop();
    g.fillStyle = '#2b364d'; for (let y = 10; y < H; y += 32) g.fillRect(W / 2 - 2, y, 4, 16);
    g.fillStyle = '#334463'; g.fillRect(0, 0, W, 4); g.fillRect(0, H - 4, W, 4);
    text(String(P[0].score), W / 2 - 120, 104, { size: 108, bold: true, color: dark(P[0].color, .55) });
    text(String(P[1].score), W / 2 + 120, 104, { size: 108, bold: true, color: dark(P[1].color, .55) });
    chip(24, 14, P[0].name, P[0].color, 'left');
    chip(W - 24, 14, P[1].name, P[1].color, 'right');
    text(`до ${WIN}`, W / 2, 28, { color: FAINT });

    B.trail.forEach(([x, y], i) => disc(x, y, 2 + 7 * (i + 1) / B.trail.length, dark([148, 212, 250], (i + 1) / B.trail.length * .45)));
    const bx = interpolate(B.prevX, B.x, blend), by = interpolate(B.prevY, B.y, blend);
    glow(bx, by, 40, [56, 189, 248]); disc(bx, by, 9, WHITE);
    if (t < serveAt) {
      g.strokeStyle = '#fff'; g.lineWidth = 2;
      g.beginPath(); g.arc(B.x, B.y, 16 + 8 * Math.sin(t / 90), 0, 6.283); g.stroke();
    }
    for (const p of P) {
      const y = interpolate(p.prevY ?? p.y, p.y, blend);
      glow(p.x + PW / 2, y + p.h / 2, 70, dark(p.color, .5));
      let sw = PW, sh = p.h, ox = 0, oy = 0;
      if (p.hitT && t - p.hitT < 200) {
        const sq = Math.sin((t - p.hitT) / 200 * Math.PI);
        sw = PW * (1 - sq * 0.4); sh = p.h * (1 + sq * 0.2);
        ox = (PW - sw) / 2; oy = (p.h - sh) / 2;
      }
      g.fillStyle = css(p.color); g.fillRect(p.x + ox, y - oy, sw, sh);
      g.strokeStyle = css(light(p.color, 70)); g.lineWidth = 2; g.strokeRect(p.x + ox, y - oy, sw, sh);
    }
    if (orb) {
      glow(orb.x + 15, orb.y + 15, 44, [150, 120, 20]);
      disc(orb.x + 15, orb.y + 15, 15, GOLD);
      text('?', orb.x + 15, orb.y + 15, { size: 20, bold: true, color: [80, 46, 0] });
    }
    if (t < msg[1]) pill(msg[0], H - 40);
  }

  function steerToward(p, targetCenterY, maxStep) {
    const cur = p.y + p.h / 2;
    const diff = targetCenterY - cur;
    if (Math.abs(diff) > 2) {
      p.y += Math.sign(diff) * Math.min(maxStep, Math.abs(diff));
    }
  }

  function update(t) {
    B.prevX = B.x; B.prevY = B.y;

    P[0].prevY = P[0].y;
    const p1Up = held.has('KeyW') || (isAI && held.has('ArrowUp'));
    const p1Dn = held.has('KeyS') || (isAI && held.has('ArrowDown'));
    if (p1Up) P[0].y -= 8.2;
    if (p1Dn) P[0].y += 8.2;

    if (isAI) {
      if (mouse.down && mouse.y >= 0) steerToward(P[0], mouse.y, 11.5);
    } else {
      for (const ptr of activePointers.values()) {
        if (ptr.x < W * .48) steerToward(P[0], ptr.y, 11.5);
        else if (ptr.x > W * .52) steerToward(P[1], ptr.y, 11.5);
      }
    }

    P[1].prevY = P[1].y;
    if (isAI) {
      let targetY = H / 2;
      if (B.vx > 0 && B.x >= W * botCfg.reactX) {
        targetY = predictLandingY() + aiOffset;
        if (botCfg.smartOrb && orb && B.x > W * .6) {
          const orbBias = Math.sign((orb.y + 15) - targetY) * 16;
          targetY -= orbBias;
        }
      } else {
        targetY = H / 2 + Math.sin(t / 600) * 28;
      }
      steerToward(P[1], targetY, botCfg.speed);
    } else {
      if (held.has('ArrowUp')) P[1].y -= 8.2;
      if (held.has('ArrowDown')) P[1].y += 8.2;
    }

    for (const p of P) {
      const cy = p.y + p.h / 2;
      p.h = t < p.big ? 170 : t < p.small ? 60 : 100;
      p.y = Math.max(0, Math.min(H - p.h, cy - p.h / 2));
    }

    if (t >= serveAt) {
      B.x += B.vx; B.y += B.vy;
      B.trail.push([B.x, B.y]); if (B.trail.length > 16) B.trail.shift();
      if (B.y < 9) { B.y = 9; B.vy = Math.abs(B.vy); sfx('beep'); }
      if (B.y > H - 9) { B.y = H - 9; B.vy = -Math.abs(B.vy); sfx('beep'); }
      P.forEach((p, i) => {
        const cx = p.x + PW / 2, coming = i === 0 ? B.vx < 0 : B.vx > 0, front = i === 0 ? B.x > cx : B.x < cx;
        if (coming && front && B.x + 9 > p.x && B.x - 9 < p.x + PW && B.y + 9 > p.y && B.y - 9 < p.y + p.h) {
          const off = Math.max(-1, Math.min(1, (B.y - (p.y + p.h / 2)) / (p.h / 2 + 9)));
          const sp = Math.min(Math.hypot(B.vx, B.vy) * 1.06, 16);
          const vy = off * sp * .75;
          B.vx = Math.sqrt(Math.max(sp * sp - vy * vy, 1)) * (i === 0 ? 1 : -1);
          B.vy = vy;
          B.x = i === 0 ? p.x + PW + 10 : p.x - 10;
          B.last = i;
          burst(B.x, B.y, p.color, 12, 5); FX.shake = Math.max(FX.shake, 3); sfx('hit');
          p.hitT = t;
          if (i === 0) rerollAiOffset();
        }
      });
      if (!orb && Math.random() < .004) orb = { x: rnd(W / 2 - 220, W / 2 + 190), y: rnd(80, H - 110) };
      if (orb && B.last !== null && B.x + 9 > orb.x && B.x - 9 < orb.x + 30 && B.y + 9 > orb.y && B.y - 9 < orb.y + 30) {
        const me = P[B.last], en = P[1 - B.last], eff = pick(['big', 'small', 'slow', 'fast']);
        if (eff === 'big') { me.big = t + 8000; msg = [`${me.name}: ракетка больше!`, t + 2000]; }
        else if (eff === 'small') { en.small = t + 8000; msg = [`${me.name}: ракетка соперника меньше!`, t + 2000]; }
        else if (eff === 'slow') { B.vx *= .6; B.vy *= .6; msg = ['Мяч замедлился', t + 2000]; }
        else { B.vx *= 1.4; B.vy *= 1.4; msg = ['Мяч ускорился!', t + 2000]; }
        burst(orb.x + 15, orb.y + 15, GOLD, 24, 6); sfx('bonus'); orb = null;
      }
      if (B.x < 0 || B.x > W) {
        const s = B.x < 0 ? 1 : 0;
        P[s].score++;
        burst(Math.max(5, Math.min(W - 5, B.x)), B.y, P[s].color, 40, 7, 50);
        FX.shake = 10; sfx('boom'); haptic(16);
        serve(s === 1 ? -1 : 1, t);
      }
    }
  }

  serve(rdir(), now()); serveAt = 0;
  if (!await countdown(draw)) return 'menu';
  serve(rdir(), now());
  const step = simulationClock();
  let prevFrame = now();
  for (;;) {
    const t = now();
    if (pump().keys.some(e => is(e, 'Escape'))) return 'menu';
    const blend = step(t, update);
    draw(t, blend);
    drawFx();
    await presentLive((t - prevFrame) / FRAME_MS);
    prevFrame = t;
    for (let i = 0; i < 2; i++) {
      const p = P[i];
      if (p.score >= WIN) {
        if (isAI && i === 0) recordWin('pong');
        const title = isAI ? (i === 0 ? 'Победа над роботом!' : 'Робот победил') : `Победил ${p.name}!`;
        return endScreen(title, [`Счёт: ${P[0].score} : ${P[1].score}`], p.color);
      }
    }
  }
}

async function pong() {
  const mode = await configureGame('Понг+', 'Отбивай ускоряющийся мяч и лови бонусные сферы на поле.', 'pong', [{
    options: [
      [1, 'ai-easy', 'Робот · Лёгкий', 'Спокойный темп для разминки'],
      [2, 'ai-med', 'Робот · Средний', 'Быстрая реакция и кручёные удары'],
      [3, 'ai-hard', 'Робот · Мастер', 'Читает отскоки от стен и бонусы'],
      [4, 'pvp', 'Вдвоём за экраном', 'Игрок 1 (W/S) против Игрока 2 (↑/↓)']
    ]
  }]);
  if (!mode) return;
  while (await pongMatch(mode) === 'again') { /* Повтор матча с тем же режимом */ }
}
