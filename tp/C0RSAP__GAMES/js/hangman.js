'use strict';
// ===== Виселица (против компьютера или вдвоём, адаптировано под ПК и телефон) =====
const KB_ROWS = ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбю'];
const KB_COL = { none: [35, 44, 64], green: GREEN, yellow: YELLOW, gray: [24, 30, 44], red: [150, 52, 72] };

function drawHangmanKeyboard(top, status, withActions = false) {
  const rects = [];
  const compact = W < 700;
  const kw = compact ? 42 : 41;
  const kh = compact ? 46 : 42;
  const gap = compact ? 4 : 5;
  const actW = compact ? 60 : 64;

  KB_ROWS.forEach((row, ri) => {
    const hasAct = withActions && ri === 2;
    const totalW = row.length * kw + (row.length - 1) * gap + (hasAct ? (actW + gap) * 2 : 0);
    let x = (W - totalW) / 2;
    const y = top + ri * (kh + gap);

    if (hasAct) {
      const r = [x, y, actW, kh];
      const hov = inRect(mouse, r);
      panel(x, y, actW, kh, { fill: hov ? '#24314a' : '#182032', stroke: css(LIME, .45), r: 9 });
      text('ВВОД', x + actW / 2, y + kh / 2, { size: 12, bold: true, color: LIME });
      rects.push({ action: 'enter', rect: r });
      x += actW + gap;
    }

    for (const ch of row) {
      const r = [x, y, kw, kh], st = status[ch];
      let col = KB_COL[st || 'none'];
      if (inRect(mouse, r)) col = light(col, 18);
      panel(x, y, kw, kh, { fill: css(col), stroke: null, r: 9 });
      text(ch.toUpperCase(), x + kw / 2, y + kh / 2, { size: 17, bold: true, color: st === 'gray' ? MUTED : INK });
      rects.push({ ch, rect: r });
      x += kw + gap;
    }

    if (hasAct) {
      const r = [x, y, actW, kh];
      const hov = inRect(mouse, r);
      panel(x, y, actW, kh, { fill: hov ? '#483034' : '#2f2528', stroke: 'rgba(255,255,255,.18)', r: 9 });
      text('⌫', x + actW / 2, y + kh / 2, { size: 18, bold: true });
      rects.push({ action: 'back', rect: r });
    }
  });
  return rects;
}

async function hangman() {
  FX.reset();
  const mode = await configureGame('Виселица', 'Отгадывай слово по буквам до седьмой ошибки.', 'hangman', [{
    options: [
      [1, 1, 'Одиночная игра', 'Случайное слово из словаря'],
      [2, 2, 'Вдвоём', 'Первый загадывает, второй отгадывает']
    ]
  }]);
  if (mode === null) return 'menu';

  let word = null;
  if (mode === 2) {
    let buf = '', hide = true, toast = 0, kb2p = [];
    const submitSecret = t => {
      if (buf.length >= 3 && buf.length <= 12) word = buf;
      else { toast = t + 1800; sfx('bad'); }
    };
    while (!word) {
      const t = now(), { keys, clicks } = pump();
      const eyeBtn = [W / 2 - 90, 344, 180, 34];
      for (const e of keys) {
        if (is(e, 'Escape')) return 'menu';
        if (is(e, 'Enter', 'NumpadEnter')) submitSecret(t);
        else if (is(e, 'Backspace')) buf = buf.slice(0, -1);
        else if (is(e, 'Tab')) hide = !hide;
        else { const ch = ruLetter(e); if (ch && buf.length < 12) buf += ch; }
      }
      for (const c of clicks) {
        if (inRect(c, eyeBtn)) { hide = !hide; sfx('beep'); continue; }
        const hit = kb2p.find(k => inRect(c, k.rect));
        if (!hit) continue;
        haptic(6);
        if (hit.action === 'enter') submitSecret(t);
        else if (hit.action === 'back') buf = buf.slice(0, -1);
        else if (hit.ch && buf.length < 12) { buf += hit.ch; sfx('beep'); }
      }

      backdrop();
      text('Игрок 1 загадывает слово', W / 2, 74, { size: W < 700 ? 30 : 38, bold: true });
      text('Второй игрок — отвернись!', W / 2, 114, { color: MUTED });
      const n = Math.max(buf.length, 1);
      const sw = Math.min(54, (W - 64 - 8 * (n - 1)) / n);
      const x0 = (W - (n * sw + 8 * (n - 1))) / 2;
      for (let i = 0; i < n; i++) {
        panel(x0 + i * (sw + 8), 168, sw, sw + 10, { fill: 'rgba(255,255,255,.06)', stroke: css(LIME, .47), r: 12, lw: 2 });
        if (i < buf.length) {
          text(hide ? '•' : buf[i].toUpperCase(), x0 + i * (sw + 8) + sw / 2, 168 + (sw + 10) / 2, { size: Math.min(34, sw * .75), bold: true, color: GOLD });
        }
      }
      text(`${buf.length} из 12 букв (минимум 3)`, W / 2, 266, { size: 16, color: MUTED });
      panel(...eyeBtn, { fill: '#182032', stroke: css(LIME, .38), r: 17 });
      text(hide ? '👁 Показать буквы' : '🙈 Скрыть буквы', W / 2, eyeBtn[1] + 17, { size: 14, bold: true, color: LIME });
      if (t < toast) pill('Нужно от 3 до 12 букв', 312, RED);
      kb2p = drawHangmanKeyboard(432, {}, true);
      hints([['Enter', 'готово'], ['Tab', 'показать / скрыть'], ['ESC', 'назад']], H - 22);
      await present();
    }

    for (let wait = true; wait;) {
      const { keys, clicks } = pump();
      for (const e of keys) {
        if (is(e, 'Escape')) return 'menu';
        if (is(e, 'Space', 'Enter', 'NumpadEnter')) wait = false;
      }
      if (clicks.length) { haptic(10); wait = false; }
      backdrop();
      text('Слово загадано!', W / 2, 235, { size: W < 700 ? 46 : 60, bold: true, color: GOLD });
      text('Передай устройство второму игроку', W / 2, 305, { size: W < 700 ? 20 : 25, bold: true });
      const startBtn = [W / 2 - 120, 360, 240, 50];
      panel(...startBtn, { fill: css(LIME), stroke: null, r: 13 });
      text('Начать отгадывать →', W / 2, 385, { size: 17, bold: true, color: [16, 24, 10] });
      await present();
    }
  } else {
    word = pick(secretPool(pick([5, 6])));
  }

  const LETTERS = 'абвгдежзийклмнопрстуфхцчшщъыьэюя', MAX = 7, guessed = new Set();
  const S = { wrong: 0, state: 'play' };
  let kb = [];

  const guess = ch => {
    if (S.state !== 'play' || guessed.has(ch) || !LETTERS.includes(ch)) return;
    guessed.add(ch);
    haptic(6);
    if (!word.includes(ch)) {
      S.wrong++; sfx('bad'); FX.shake = 6;
      if (S.wrong >= MAX) { S.state = 'lose'; sfx('boom'); haptic([20, 35, 25]); }
    } else {
      sfx('coin');
      if ([...word].every(c => guessed.has(c))) {
        S.state = 'win'; sfx('bonus');
        burst(W / 2, 165, GOLD, 40, 6);
        if (mode === 1) recordWin('hangman');
      }
    }
  };

  function drawGallows(boxX, boxY, boxW, boxH, w) {
    panel(boxX, boxY, boxW, boxH, { fill: 'rgba(255,255,255,.05)', stroke: 'rgba(255,255,255,.15)', r: 22 });
    const sc = Math.min(boxW / 380, boxH / 404);
    const ox = boxX + (boxW - 380 * sc) / 2;
    const oy = boxY + (boxH - 404 * sc) / 2;
    const wood = [186, 146, 104], body = [238, 208, 176];
    const p = (x, y) => [ox + x * sc, oy + y * sc];
    const lw = v => Math.max(2.5, v * sc);

    line(...p(30, 370), ...p(350, 370), [52, 64, 88], lw(6));
    const parts = [
      () => line(...p(90, 370), ...p(90, 50), wood, lw(7)),
      () => { line(...p(90, 50), ...p(250, 50), wood, lw(7)); line(...p(90, 100), ...p(140, 50), wood, lw(5)); },
      () => line(...p(250, 50), ...p(250, 95), wood, lw(4)),
      () => { g.strokeStyle = css(body); g.lineWidth = lw(4); g.beginPath(); g.arc(ox + 250 * sc, oy + 122 * sc, 27 * sc, 0, 6.283); g.stroke(); },
      () => line(...p(250, 149), ...p(250, 255), body, lw(5)),
      () => { line(...p(250, 175), ...p(205, 225), body, lw(5)); line(...p(250, 175), ...p(295, 225), body, lw(5)); },
      () => { line(...p(250, 255), ...p(212, 330), body, lw(5)); line(...p(250, 255), ...p(288, 330), body, lw(5)); }
    ];
    for (let i = 0; i < Math.min(w, parts.length); i++) parts[i]();
  }

  function drawScene() {
    backdrop();
    const compact = W < 860;
    if (compact) {
      drawGallows(24, 24, 184, 198, S.wrong);
      const rightCX = 220 + (W - 236) / 2;
      text(mode === 1 ? 'ВИСЕЛИЦА · СЛОВАРЬ' : 'ВИСЕЛИЦА · 2 ИГРОКА', rightCX, 52, { size: 13, bold: true, color: MUTED });
      for (let i = 0; i < MAX; i++) disc(rightCX - (MAX - 1) * 12 + i * 24, 96, 6.5, i < S.wrong ? RED : [42, 52, 72]);
      text(`Ошибки: ${S.wrong} из ${MAX}`, rightCX, 132, { size: 17, color: MUTED });
      text('Выбирай букву ниже', rightCX, 168, { size: 14, color: FAINT });

      const n = word.length;
      const sw = Math.min(54, (W - 48 - 8 * (n - 1)) / n);
      const x0 = (W - (n * sw + 8 * (n - 1))) / 2;
      [...word].forEach((c, i) => {
        const x = x0 + i * (sw + 8), miss = S.state === 'lose' && !guessed.has(c);
        panel(x, 268, sw, sw + 12, { fill: 'rgba(255,255,255,.06)', stroke: css(LIME, .45), r: 12, lw: 2 });
        if (guessed.has(c) || S.state === 'lose') {
          text(c.toUpperCase(), x + sw / 2, 268 + (sw + 12) / 2, { size: Math.min(36, sw * .74), bold: true, color: miss ? RED : INK });
        }
      });

      const status = {};
      for (const c of guessed) status[c] = word.includes(c) ? 'green' : 'red';
      kb = drawHangmanKeyboard(444, status, false);
    } else {
      const OX = (W - 960) / 2;
      drawGallows(40 + OX, 56, 360, 384, S.wrong);
      const rightCX = 675 + OX;
      text(mode === 1 ? 'против компьютера' : 'два игрока', rightCX, 84, { size: 15, color: MUTED });
      const n = word.length, sw = Math.min(56, (470 - 8 * (n - 1)) / n), x0 = OX + 440 + (470 - (n * sw + 8 * (n - 1))) / 2;
      [...word].forEach((c, i) => {
        const x = x0 + i * (sw + 8), miss = S.state === 'lose' && !guessed.has(c);
        panel(x, 132, sw, sw + 12, { fill: 'rgba(255,255,255,.06)', stroke: css(LIME, .43), r: 12, lw: 2 });
        if (guessed.has(c) || S.state === 'lose') {
          text(c.toUpperCase(), x + sw / 2, 132 + (sw + 12) / 2, { size: Math.min(38, sw * .77), bold: true, color: miss ? RED : INK });
        }
      });
      for (let i = 0; i < MAX; i++) disc(rightCX - (MAX - 1) * 14 + i * 28, 244, 7, i < S.wrong ? RED : [42, 52, 72]);
      text(`Ошибки: ${S.wrong} / ${MAX}`, rightCX, 278, { color: MUTED });
      text('Жми буквы на клавиатуре или экране', rightCX, 324, { size: 15, color: FAINT });

      const status = {};
      for (const c of guessed) status[c] = word.includes(c) ? 'green' : 'red';
      kb = drawHangmanKeyboard(468, status, false);
    }
  }

  for (;;) {
    const { keys, clicks } = pump();
    for (const e of keys) {
      if (is(e, 'Escape')) return 'menu';
      const ch = ruLetter(e);
      if (ch) guess(ch);
    }
    for (const c of clicks) {
      if (S.state !== 'play') break;
      const hit = kb.find(k => k.ch && inRect(c, k.rect));
      if (hit) guess(hit.ch);
    }

    drawScene();
    updateFx();
    drawFx();

    if (S.state !== 'play') {
      await finishAnim(() => drawScene(), 48);
      const won = S.state === 'win';
      return endScreen(
        won ? 'Слово отгадано!' : 'Не удалось спасти',
        [`Слово: ${word.toUpperCase()}`, `Ошибок: ${S.wrong} из ${MAX}`],
        won ? GREEN : RED
      );
    }
    await present();
  }
}

async function hangmanLoop() { while (await hangman() === 'again') { /* Новая партия */ } }
