'use strict';
// ===== Дуэль на реакцию (против робота 3 уровней или вдвоём) =====
const rr = (x, y, w, h, r, c) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = css(c); g.fill(); };
const ell = (x, y, w, h, c) => { g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 6.283); g.fillStyle = css(c); g.fill(); };
function keycapC(label, cx, y) {
  const w = Math.max(28, tw(label, 16, true) + 18);
  panel(cx - w / 2, y, w, 26, { fill: 'rgba(255,255,255,.09)', stroke: 'rgba(255,255,255,.27)', r: 8 });
  text(label, cx, y + 13, { size: 15, bold: true });
}
function drawCowboy(x, y, color, f, mode, isBot = false) {
  const skin = isBot ? [185, 210, 232] : [238, 204, 168], dk = [40, 28, 30];
  if (mode === 'dead') {
    rr(x - 40, y - 16, 70, 16, 8, color);
    rr(x + 30, y - 12, 26, 10, 5, dk);
    disc(x - 52, y - 10, 12, skin);
    ell(x - 70, y - 24, 40, 9, dk);
    return;
  }
  rr(x - 13, y - 42, 11, 42, 4, dk); rr(x + 2, y - 42, 11, 42, 4, dk);
  rr(x - 17, y - 92, 34, 54, 10, color);
  g.fillStyle = css(dark(color, .6)); g.fillRect(x - 17, y - 56, 34, 6);
  disc(x, y - 106, 14, skin);
  if (isBot) {
    rr(x - 10, y - 110, 20, 6, 3, [20, 32, 44]);
    disc(x + f * 4, y - 107, 2.3, [255, 95, 95]);
  }
  ell(x - 27, y - 114, 54, 11, dk);
  rr(x - 13, y - 132, 26, 22, 6, dk);
  const ay = mode === 'idle' ? y - 70 : y - 84, ax = x + f * (mode === 'idle' ? 12 : 36);
  line(x, y - 82, ax, ay, skin, 8);
  if (mode === 'aim' || mode === 'shoot') {
    const gx = ax + f * 26; line(ax, ay, gx, ay, [30, 30, 36], 7);
    if (mode === 'shoot') { glow(gx + f * 14, ay, 60, [255, 200, 80]); disc(gx + f * 10, ay, 12, [255, 240, 150]); }
  }
}

async function duelMatch(mode) {
  FX.reset();
  const isAI = mode !== 'pvp';
  setTouchDeckVariant(isAI ? '1p' : '2p');

  const botProfile = {
    'ai-easy': { minRt: 365, maxRt: 495, fakeChance: .14, name: 'Робот-новичок' },
    'ai-med': { minRt: 255, maxRt: 348, fakeChance: .06, name: 'Робот-стрелок' },
    'ai-hard': { minRt: 188, maxRt: 244, fakeChance: .015, name: 'Робот-шериф' }
  }[mode] || { minRt: 255, maxRt: 348, fakeChance: .06, name: 'Робот' };

  const names = isAI ? ['Вы', botProfile.name] : [PN[0], PN[1]];
  const keys = ['KeyA', 'KeyL'], colors = [[70, 210, 130], [96, 156, 255]], scores = [0, 0], TARGET = 3, GY = 470;
  let bestRtRecord = null;
  let R = {};

  const leftX = Math.min(250, Math.round(W * .25));
  const rightX = W - leftX;

  const triggerShot = (playerIdx, t, customFalseMsg = '') => {
    if (R.state !== 'wait' && R.state !== 'go') return;
    if (R.state === 'wait') {
      const other = 1 - playerIdx;
      Object.assign(R, {
        state: 'result',
        winner: other,
        rt: null,
        tRes: t,
        text: customFalseMsg || `Фальстарт! ${names[playerIdx]} выстрелил раньше сигнала`
      });
      scores[other]++;
      sfx('bad');
      haptic([20, 30, 20]);
    } else {
      const rt = Math.max(1, Math.round(t - R.goTime));
      Object.assign(R, {
        state: 'result',
        winner: playerIdx,
        rt,
        tRes: t,
        text: `${names[playerIdx]} стреляет первым!`
      });
      scores[playerIdx]++;
      if (isAI && playerIdx === 0) {
        bestRtRecord = recordBestScore('duel', rt, { lowerIsBetter: true, label: `${rt} мс` });
      }
      sfx('boom');
      haptic(18);
    }
    FX.shake = 10;
    burst(leftX, GY - 70, [255, 200, 80], 20, 5);
    burst(rightX, GY - 70, [255, 200, 80], 20, 5);
  };

  const newRound = () => {
    const t = now(), goAt = t + rnd(2400, 6200) | 0;
    let fake = null, botFakeAt = 0;
    if (Math.random() < .6) {
      const fs = t + rnd(950, Math.max(1050, goAt - t - 1150));
      fake = [fs, fs + 800];
      if (isAI && Math.random() < botProfile.fakeChance) {
        botFakeAt = fs + rnd(180, 440);
      }
    }
    const botShootAt = isAI ? goAt + rnd(botProfile.minRt, botProfile.maxRt) : Infinity;
    R = { state: 'wait', goAt, fake, botFakeAt, botShootAt, goTime: 0, winner: null, text: '', rt: null, tRes: 0 };
  };

  newRound();
  for (;;) {
    const t = now();
    const { keys: pressedKeys, clicks } = pump();

    for (const e of pressedKeys) {
      if (is(e, 'Escape')) return 'menu';
      if (isAI && is(e, 'KeyA', 'Space', 'Enter', 'NumpadEnter')) {
        triggerShot(0, t);
      } else {
        const i = keys.indexOf(e.code);
        if (i >= 0 && (!isAI || i === 0)) triggerShot(i, t);
      }
    }

    for (const c of clicks) {
      if (R.state !== 'wait' && R.state !== 'go') continue;
      if (isAI) triggerShot(0, t);
      else triggerShot(c.x < W / 2 ? 0 : 1, t);
    }

    if (isAI && R.state === 'wait' && R.botFakeAt > 0 && t >= R.botFakeAt) {
      triggerShot(1, t, `Фальстарт! ${names[1]} повёлся на ворону!`);
    }
    if (R.state === 'wait' && t >= R.goAt) {
      R.state = 'go';
      R.goTime = t;
      R.botShootAt = isAI ? t + rnd(botProfile.minRt, botProfile.maxRt) : Infinity;
      sfx('go');
      haptic(14);
    }
    if (isAI && R.state === 'go' && t >= R.botShootAt) {
      triggerShot(1, t);
    }

    if (R.state === 'go' && t - R.goTime > 3500) {
      Object.assign(R, { state: 'result', winner: null, rt: null, tRes: t, text: 'Никто не выстрелил — раунд без очков' });
    }
    if (R.state === 'result' && t - R.tRes > 2400) {
      if (Math.max(...scores) >= TARGET) {
        const w = scores.indexOf(Math.max(...scores));
        if (isAI && w === 0) recordWin('duel');
        const title = isAI ? (w === 0 ? 'Ты лучший стрелок!' : `${names[1]} оказался быстрее`) : `${names[w]} — лучший стрелок!`;
        return endScreen(title, [`Счёт: ${scores[0]} : ${scores[1]}`], colors[w], bestRtRecord ? { record: bestRtRecord } : {});
      }
      newRound();
    }

    backdrop();
    disc(W / 2, 330, 90, [245, 198, 92]);
    g.fillStyle = '#182030'; g.fillRect(0, GY, W, H - GY);
    g.fillStyle = '#2d3a54'; g.fillRect(0, GY, W, 8);
    for (const cx of [70, W - 90, W / 2 + 40]) {
      const cc = [38, 52, 74];
      rr(cx, GY - 90, 16, 90, 7, cc);
      g.fillStyle = css(cc);
      g.fillRect(cx - 16, GY - 66, 12, 8); rr(cx - 16, GY - 66, 8, 30, 4, cc);
      g.fillRect(cx + 20, GY - 56, 12, 8); rr(cx + 24, GY - 56, 8, 28, 4, cc);
    }

    const st = R.state;
    let modes = ['idle', 'idle'];
    if (st === 'go') modes = ['aim', 'aim'];
    else if (st === 'result' && R.winner !== null) { modes[R.winner] = 'shoot'; modes[1 - R.winner] = 'dead'; }
    drawCowboy(leftX, GY, colors[0], 1, modes[0], false);
    drawCowboy(rightX, GY, colors[1], -1, modes[1], isAI);

    const sh = { shadow: true };
    if (st === 'wait') {
      text('Приготовьтесь...', W / 2, 118, { size: W < 820 ? 48 : 60, bold: true, ...sh });
      text('Жми только на сигнал ОГОНЬ! Раньше — фальстарт', W / 2, 174, { size: W < 820 ? 17 : 19, color: [233, 241, 220], ...sh });
      if (R.fake && R.fake[0] <= t && t < R.fake[1]) {
        const bx = W / 2 + Math.sin(t / 90) * 20, k = [15, 15, 20];
        ell(bx - 24, 258, 48, 22, k);
        g.fillStyle = css(k);
        g.beginPath(); g.moveTo(bx - 24, 266); g.lineTo(bx - 50, 248); g.lineTo(bx - 14, 260); g.fill();
        g.beginPath(); g.moveTo(bx + 24, 266); g.lineTo(bx + 50, 248); g.lineTo(bx + 14, 260); g.fill();
        text('Каркнула ворона... не ведись!', W / 2, 228, { size: 24, bold: true, color: [255, 240, 210], ...sh });
      }
    } else if (st === 'go') {
      if (t - R.goTime < 120) {
        g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgb(110,0,0)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
      }
      text('ОГОНЬ!', W / 2, 150, { size: W < 820 ? 94 : 112, bold: true, color: [255, 70, 56], ...sh });
    } else {
      text(R.text, W / 2, 148, { size: W < 820 ? 22 : 26, bold: true, ...sh });
      if (R.rt !== null) text(`Реакция: ${R.rt} мс`, W / 2, 196, { size: 26, bold: true, color: GOLD, ...sh });
    }

    chip(16, 14, `${names[0]}  ${scores[0]}`, colors[0]);
    chip(W - 16, 14, `${names[1]}  ${scores[1]}`, colors[1], 'right');
    text(`до ${TARGET} побед`, W / 2, 32, { color: [233, 241, 220], ...sh });

    if (!touchMode) {
      if (isAI) keycapC('A / Пробел / Клик', leftX, GY + 28);
      else { keycapC('A', leftX, GY + 28); keycapC('L', rightX, GY + 28); }
    } else if (isAI) {
      text('Тапни по экрану или кнопке внизу на сигнал «ОГОНЬ!»', W / 2, GY + 42, { size: 16, color: MUTED });
    } else {
      text('Тап по левой половине', leftX, GY + 42, { size: 15, color: colors[0] });
      text('Тап по правой половине', rightX, GY + 42, { size: 15, color: colors[1] });
    }

    updateFx(); drawFx(); await present();
  }
}

async function duel() {
  const mode = await configureGame('Дуэль', 'Дождись сигнала «ОГОНЬ!» и выстрели за доли секунды. Не ведись на ворону!', 'duel', [{
    options: [
      [1, 'ai-easy', 'Робот · Новичок', 'Реакция ~370–490 мс'],
      [2, 'ai-med', 'Робот · Стрелок', 'Реакция ~255–350 мс'],
      [3, 'ai-hard', 'Робот · Шериф', 'Молниеносная реакция ~190–245 мс'],
      [4, 'pvp', 'Вдвоём за экраном', 'Игрок 1 (A) против Игрока 2 (L)']
    ]
  }]);
  if (!mode) return;
  while (await duelMatch(mode) === 'again') { /* Повтор матча */ }
}
