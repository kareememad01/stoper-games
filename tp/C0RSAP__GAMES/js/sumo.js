'use strict';
// ===== Сумо-арена (против 1–3 роботов или 2–4 игрока на одном экране) =====
async function sumoRound(n, mode, wins) {
  FX.reset();
  const isAI = mode !== 'pvp';
  setTouchDeckVariant(isAI ? '1p' : '2p');

  const botSkill = {
    'ai-easy': { thrust: .74, safety: .76, iceSafety: .66, dodgeBomb: .35 },
    'ai-med': { thrust: .92, safety: .68, iceSafety: .57, dodgeBomb: .82 },
    'ai-hard': { thrust: 1.02, safety: .62, iceSafety: .5, dodgeBomb: 1.0 }
  }[mode] || { thrust: .92, safety: .68, iceSafety: .57, dodgeBomb: .82 };

  const CX = W / 2, CY = H / 2 + 24;
  const R0 = Math.min(285, Math.floor(Math.min(W - 44, H - 92) / 2));
  const R1 = Math.max(96, Math.round(R0 * .45));
  const DUR = 70, PR = Math.min(22, Math.round(R0 * .078));
  const spawnDist = Math.round(R0 * .52);

  const ctrl = [
    ['KeyW', 'KeyS', 'KeyA', 'KeyD'],
    ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'],
    ['KeyI', 'KeyK', 'KeyJ', 'KeyL'],
    ['Numpad8', 'Numpad5', 'Numpad4', 'Numpad6']
  ];
  const names = Array.from({ length: n }, (_, i) => isAI ? (i === 0 ? 'Вы' : `Бот ${i + 1}`) : PN[i]);
  const P = Array.from({ length: n }, (_, i) => {
    const a = 6.283 * i / n + rnd(-.18, .18);
    return {
      i,
      isBot: isAI && i > 0,
      x: CX + spawnDist * Math.cos(a),
      y: CY + spawnDist * Math.sin(a),
      vx: 0,
      vy: 0,
      alive: true,
      fall: 0,
      seed: rnd(0, 100),
      targetIdx: -1,
      retargetAt: 0
    };
  });

  const S = { start: now(), ice: 0, blast: null, next: 0, msg: ['', 0], end: null };
  const arenaR = t => R0 - (R0 - R1) * Math.min(1, (t - S.start) / 1000 / DUR);

  function arenaSurface(center, edge) {
    return bakeSprite(512, 512, () => {
      const material = g.createRadialGradient(232, 210, 8, 256, 256, 256);
      material.addColorStop(0, center);
      material.addColorStop(1, edge);
      g.fillStyle = material;
      g.beginPath();
      g.arc(256, 256, 255, 0, Math.PI * 2);
      g.fill();
    });
  }
  const grass = arenaSurface('#28344a', '#141a26');
  const iceSurface = arenaSurface('#bae6fd', '#38bdf8');

  function getTouchDragVector() {
    if (!isAI) return null;
    for (const ptr of activePointers.values()) {
      const dx = ptr.x - ptr.startX, dy = ptr.y - ptr.startY;
      const dist = Math.hypot(dx, dy);
      if (dist > 8) {
        const mag = Math.min(1, dist / 42);
        return { x: (dx / dist) * mag, y: (dy / dist) * mag, ox: ptr.startX, oy: ptr.startY, px: ptr.x, py: ptr.y };
      }
    }
    return null;
  }

  function computeBotInput(bot, t, ar, ice) {
    const opponents = P.filter(o => o.alive && o.i !== bot.i);
    if (!opponents.length) return [0, 0];

    const lookAhead = ice ? 16 : 9;
    const px = bot.x + bot.vx * lookAhead - CX;
    const py = bot.y + bot.vy * lookAhead - CY;
    const pDist = Math.hypot(px, py) || .01;
    const safeLimit = ar * (ice ? botSkill.iceSafety : botSkill.safety);

    let sx = 0, sy = 0;
    if (pDist > safeLimit) {
      const urgency = Math.min(2.4, (pDist - safeLimit) / Math.max(18, ar - safeLimit) * 2.4 + .65);
      sx += (-px / pDist) * urgency;
      sy += (-py / pDist) * urgency;
    }

    if (S.blast && botSkill.dodgeBomb > .4) {
      const bdx = bot.x - S.blast[0], bdy = bot.y - S.blast[1];
      const bd = Math.hypot(bdx, bdy) || .01;
      if (bd < 148) {
        const flee = ((148 - bd) / 148) * 2.1 * botSkill.dodgeBomb;
        sx += (bdx / bd) * flee;
        sy += (bdy / bd) * flee;
      }
    }

    if (t >= bot.retargetAt || !P[bot.targetIdx]?.alive || bot.targetIdx === bot.i) {
      let bestTarget = opponents[0], bestScore = -1e9;
      for (const o of opponents) {
        const d = Math.hypot(o.x - bot.x, o.y - bot.y);
        const edgeBonus = Math.hypot(o.x - CX, o.y - CY) * .65;
        const sc = edgeBonus - d * .8 + rnd(-25, 25);
        if (sc > bestScore) { bestScore = sc; bestTarget = o; }
      }
      bot.targetIdx = bestTarget.i;
      bot.retargetAt = t + rnd(900, 1700);
    }

    const target = P[bot.targetIdx];
    if (target && target.alive) {
      const tdx = target.x - bot.x, tdy = target.y - bot.y;
      const td = Math.hypot(tdx, tdy) || .01;
      const weave = Math.sin(t / 340 + bot.seed) * .28;
      const nx = tdx / td, ny = tdy / td;
      sx += nx + (-ny * weave);
      sy += ny + (nx * weave);
    }

    const len = Math.hypot(sx, sy);
    if (len < .05) return [0, 0];
    return [(sx / len) * botSkill.thrust, (sy / len) * botSkill.thrust];
  }

  function draw(t, blend = 1) {
    backdrop();
    const ice = t < S.ice, ar = arenaR(t), base = ice ? [140, 196, 240] : [56, 74, 108];
    glow(CX, CY, ar + 40, dark(base, .25));
    g.drawImage(ice ? iceSurface : grass, CX - ar, CY - ar, ar * 2, ar * 2);
    const dg = 1 - (ar - R1) / Math.max(1, R0 - R1);
    g.strokeStyle = css(mix(LIME, RED, dg)); g.lineWidth = 5;
    g.beginPath(); g.arc(CX, CY, ar, 0, 6.283); g.stroke();

    if (S.blast) {
      const pl = 1 + .15 * Math.sin(t / 60);
      g.strokeStyle = 'rgb(255,90,70)'; g.lineWidth = 3;
      g.beginPath(); g.arc(S.blast[0], S.blast[1], 130 * pl, 0, 6.283); g.stroke();
      disc(S.blast[0], S.blast[1], 14 * pl, [255, 150, 70]);
    }

    for (const p of P) {
      let col = PC[p.i], sc = 1;
      if (!p.alive) {
        sc = 1 - (t - p.fall) / 700;
        if (sc <= 0) continue;
        col = dark(col, Math.max(.2, sc));
      }
      const x = interpolate(p.prevX ?? p.x, p.x, blend), y = interpolate(p.prevY ?? p.y, p.y, blend);
      const r = PR * sc;
      if (p.alive) glow(x, y, 46, dark(col, .5));
      disc(x, y, r + 2, dark(col, .5));
      disc(x, y, r, col);
      disc(x - r * .3, y - r * .3, Math.max(1, r / 4), light(col, 70));
      if (p.alive) {
        const badge = p.isBot ? '🤖' : String(p.i + 1);
        text(badge, x, y + (p.isBot ? 1 : 0), { size: p.isBot ? Math.max(13, r * .75) : 17, bold: true, color: [12, 14, 28] });
      }
    }

    const drag = getTouchDragVector();
    if (drag) {
      g.save();
      g.strokeStyle = 'rgba(56, 189, 248, .35)';
      g.lineWidth = 2;
      g.beginPath(); g.arc(drag.ox, drag.oy, 36, 0, 6.283); g.stroke();
      disc(drag.ox + drag.x * 32, drag.oy + drag.y * 32, 12, LIME);
      g.restore();
    }

    const spacing = Math.min(195, Math.floor((W - 20) / n));
    const startX = (W - (spacing * n - 10)) / 2;
    for (const p of P) {
      const label = W < 740 && n >= 4 ? `${names[p.i].slice(0, 5)} ${wins[p.i]}` : `${names[p.i]}  ${wins[p.i]}`;
      chip(Math.max(10, startX + p.i * spacing), 10, label, PC[p.i]);
    }
    if (t < S.msg[1]) pill(S.msg[0], 76);
  }

  function update(t) {
    const ar = arenaR(t);
    const ice = t < S.ice, [fr, acc] = ice ? [.975, .25] : [.9, .55];
    if (t >= S.next && !ice && !S.blast) {
      S.next = t + rnd(6000, 10000);
      if (Math.random() < .5) {
        S.ice = t + 6000; S.msg = ['ЛЁД! Всё скользит!', t + 2500]; sfx('bonus');
      } else {
        const a = rnd(0, 6.283), d = rnd(0, ar * .6);
        S.blast = [CX + d * Math.cos(a), CY + d * Math.sin(a), t + 1500];
        S.msg = ['ВЗРЫВ! Бегите!', t + 1500]; sfx('bad');
      }
    }

    const drag = getTouchDragVector();
    for (const p of P) {
      p.prevX = p.x; p.prevY = p.y;
      if (p.alive) {
        let ix = 0, iy = 0;
        if (p.isBot) {
          [ix, iy] = computeBotInput(p, t, ar, ice);
        } else {
          const [u, d, l, r] = ctrl[p.i].map(c => held.has(c));
          ix = +r - +l;
          iy = +d - +u;
          if (isAI && p.i === 0) {
            if (held.has('ArrowLeft')) ix -= 1;
            if (held.has('ArrowRight')) ix += 1;
            if (held.has('ArrowUp')) iy -= 1;
            if (held.has('ArrowDown')) iy += 1;
            if (drag && ix === 0 && iy === 0) { ix = drag.x; iy = drag.y; }
          }
          const mag = Math.hypot(ix, iy);
          if (mag > 1) { ix /= mag; iy /= mag; }
        }
        p.vx += ix * acc; p.vy += iy * acc;
        p.vx *= fr; p.vy *= fr;
      } else {
        p.vx *= .95; p.vy *= .95;
      }
      p.x += p.vx; p.y += p.vy;
    }

    const bl = S.blast;
    if (bl && t >= bl[2]) {
      for (const p of P) if (p.alive) {
        const dx = p.x - bl[0], dy = p.y - bl[1], d = Math.hypot(dx, dy) || .01;
        if (d < 130) { const f = (130 - d) / 130 * 14 + 3; p.vx += dx / d * f; p.vy += dy / d * f; }
      }
      burst(bl[0], bl[1], [255, 150, 50], 60, 9, 50, 6); FX.shake = 14; sfx('boom'); haptic(18); S.blast = null;
    }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = P[i], b = P[j]; if (!(a.alive && b.alive)) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01;
      if (d < 2 * PR) {
        const nx = dx / d, ny = dy / d, ov = 2 * PR - d;
        a.x -= nx * ov / 2; a.y -= ny * ov / 2; b.x += nx * ov / 2; b.y += ny * ov / 2;
        const vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (vn > 0) {
          const j2 = 2.2 * vn / 2;
          a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny;
          if (vn > 2) {
            burst((a.x + b.x) / 2, (a.y + b.y) / 2, WHITE, 8, 4, 20);
            FX.shake = Math.max(FX.shake, Math.min(8, vn));
            sfx('hit');
          }
        }
      }
    }
    for (const p of P) if (p.alive && Math.hypot(p.x - CX, p.y - CY) > ar + 4) {
      p.alive = false; p.fall = t;
      burst(p.x, p.y, PC[p.i], 25, 5, 40); sfx('bad'); haptic(14);
    }
  }

  if (!await countdown(draw)) return 'menu';
  S.start = now(); S.next = S.start + 6000;
  const step = simulationClock();
  let prevFrame = now();
  for (;;) {
    const t = now();
    if (pump().keys.some(e => is(e, 'Escape'))) return 'menu';
    draw(t, step(t, update));
    drawFx();
    await presentLive((t - prevFrame) / FRAME_MS);
    prevFrame = t;
    const alive = P.filter(p => p.alive);
    if (alive.length <= 1 && S.end === null) S.end = t + 1150;
    if (S.end !== null && t >= S.end) {
      if (!alive.length) return endScreen('Ничья!', ['Все улетели за край арены']);
      const w = alive[0].i;
      wins[w]++;
      if (isAI && w === 0) recordWin('sumo');
      const title = isAI && w === 0 ? 'Ты победил на арене!' : `Победил ${names[w]}!`;
      return endScreen(title, P.map(p => `${names[p.i]}: ${wins[p.i]}`), PC[w]);
    }
  }
}

async function sumo() {
  const cfg = await configureGame('Сумо', 'Выталкивай соперников за сужающийся край арены и берегись льда и бомб.', 'sumo', [
    {
      label: 'Соперники',
      initial: 'ai-med',
      options: [
        [1, 'ai-easy', 'Роботы · Новички', 'Удобно освоиться на арене'],
        [2, 'ai-med', 'Роботы · Бойцы', 'Умные боты, теснят к краю'],
        [3, 'ai-hard', 'Роботы · Йокодзуны', 'Уворачиваются от бомб и атакуют'],
        [4, 'pvp', 'Компания (без ботов)', 'Играйте вживую за одним экраном']
      ]
    },
    {
      label: 'Участников на арене',
      initial: 4,
      options: [
        [5, 2, '2 борца (Дуэль)', 'Один на один'],
        [6, 3, '3 борца', 'Каждый сам за себя'],
        [7, 4, '4 борца (Куча-мала)', 'Полная арена']
      ]
    }
  ], false);
  if (!cfg) return;
  const [mode, n] = cfg;
  const wins = Array(n).fill(0);
  while (await sumoRound(n, mode, wins) === 'again') { /* Следующий раунд */ }
}
