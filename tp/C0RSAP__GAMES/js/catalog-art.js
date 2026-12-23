'use strict';
// Обложки игр: единый стиль Carbon Slate + Arctic Signal (HiDPI, единая безопасная рамка).

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const rgba = (hex, a) => { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; };

function poolArtBall(ctx, x, y, radius, color, number, stripe = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.42)';
  ctx.beginPath();
  ctx.ellipse(radius * .22, radius * .6, radius * 1.02, radius * .48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = stripe ? '#f2f5fb' : color; ctx.fill();
  if (stripe) {
    ctx.save(); ctx.clip();
    ctx.fillStyle = color; ctx.fillRect(-radius, -radius * .55, radius * 2, radius * 1.1);
    ctx.restore();
  }
  if (number) {
    ctx.beginPath(); ctx.arc(0, 0, radius * .46, 0, Math.PI * 2);
    ctx.fillStyle = '#f2f5fb'; ctx.fill();
    ctx.fillStyle = '#0c1018'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `800 ${radius * .58}px "Onest", system-ui, sans-serif`;
    ctx.fillText(number, 0, radius * .05);
  }
  const gloss = ctx.createRadialGradient(-radius * .38, -radius * .45, 0, 0, 0, radius);
  gloss.addColorStop(0, 'rgba(255,255,255,.78)');
  gloss.addColorStop(.28, 'rgba(255,255,255,.08)');
  gloss.addColorStop(1, 'rgba(0,0,0,.58)');
  ctx.fillStyle = gloss; ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawFeatureArt(canvas, teal = false) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#090b10');
  bg.addColorStop(1, '#0e1420');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  const sky = ctx.createRadialGradient(w * .74, h * .18, 12, w * .74, h * .38, w * .55);
  sky.addColorStop(0, 'rgba(56,189,248,.16)');
  sky.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

  const cx = w * .62, cy = h * .58;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-.12);
  const tw = w * .86, th = h * .78;
  ctx.fillStyle = '#1d1614';
  ctx.beginPath(); ctx.roundRect(-tw / 2 - 26, -th / 2 - 26, tw + 52, th + 52, 34); ctx.fill();
  const rail = ctx.createLinearGradient(0, -th / 2 - 26, 0, th / 2 + 26);
  rail.addColorStop(0, '#462c1e'); rail.addColorStop(1, '#20140e');
  ctx.fillStyle = rail;
  ctx.beginPath(); ctx.roundRect(-tw / 2 - 18, -th / 2 - 18, tw + 36, th + 36, 28); ctx.fill();

  const felt = ctx.createRadialGradient(0, -th * .1, 20, 0, 0, tw * .62);
  felt.addColorStop(0, teal ? '#1c858f' : '#1f7f56');
  felt.addColorStop(.62, teal ? '#115862' : '#14583c');
  felt.addColorStop(1, teal ? '#09343b' : '#0b3222');
  ctx.fillStyle = felt;
  ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, 16); ctx.fill();

  let seed = 7;
  for (let i = 0; i < 2400; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.03)' : 'rgba(0,0,0,.06)';
    ctx.fillRect((seed % tw) - tw / 2, ((seed >>> 11) % th) - th / 2, 2, 1);
  }
  ctx.fillStyle = '#05070a';
  for (const [px, py] of [[-tw / 2, -th / 2], [0, -th / 2 - 4], [tw / 2, -th / 2], [-tw / 2, th / 2], [0, th / 2 + 4], [tw / 2, th / 2]]) {
    ctx.beginPath(); ctx.arc(px, py, 20, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-tw * .25, -th / 2 + 8); ctx.lineTo(-tw * .25, th / 2 - 8); ctx.stroke();
  ctx.restore();

  const colors = ['#f5c65c', '#3b82f6', '#ef4444', '#6366f1', '#f97316', '#10b981', '#991b1b', '#17171c'];
  const startX = w * .74, startY = h * .5, r = h * .062;
  let k = 0;
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row <= col; row++) {
      const bx = startX + col * r * 1.76;
      const by = startY + (row - col / 2) * r * 2.04;
      const idx = k++;
      const isEight = col === 2 && row === 1;
      poolArtBall(ctx, bx, by, r, isEight ? '#14171f' : colors[idx % colors.length], isEight ? '8' : String(idx + 1), idx % 3 === 2 && !isEight);
    }
  }

  const cueBallX = w * .42, cueBallY = h * .6;
  ctx.save();
  ctx.strokeStyle = 'rgba(56,189,248,.32)'; ctx.setLineDash([6, 8]); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cueBallX, cueBallY); ctx.lineTo(startX - r, startY + r * .2); ctx.stroke();
  ctx.restore();
  poolArtBall(ctx, cueBallX, cueBallY, r, '#f2f5fb');

  ctx.save();
  const cueAng = Math.atan2(startY - cueBallY, startX - cueBallX);
  ctx.translate(cueBallX - Math.cos(cueAng) * r * 1.5, cueBallY - Math.sin(cueAng) * r * 1.5);
  ctx.rotate(cueAng);
  const wood = ctx.createLinearGradient(0, -7, 0, 7);
  wood.addColorStop(0, '#f0d6a8'); wood.addColorStop(.5, '#b2743f'); wood.addColorStop(1, '#58331a');
  ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.fillRect(-w * .5, 6, w * .5, 8);
  ctx.fillStyle = wood;
  ctx.beginPath(); ctx.moveTo(-w * .55, -9); ctx.lineTo(0, -4); ctx.lineTo(0, 4); ctx.lineTo(-w * .55, 10); ctx.fill();
  ctx.fillStyle = '#eceef4'; ctx.fillRect(-10, -4, 10, 8);
  ctx.fillStyle = '#38bdf8'; ctx.fillRect(-2, -4, 4, 8);
  ctx.restore();

  const lamp = ctx.createRadialGradient(w * .62, -h * .1, 10, w * .62, h * .3, w * .6);
  lamp.addColorStop(0, 'rgba(226,242,255,.14)');
  lamp.addColorStop(1, 'rgba(226,242,255,0)');
  ctx.fillStyle = lamp; ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function drawGameArt(canvas, id, color = '#38bdf8', height = 120) {
  const ctx = canvas.getContext('2d');
  const W0 = 270, H0 = height;
  ctx.save();
  ctx.setTransform(canvas.width / W0, 0, 0, canvas.height / H0, 0, 0);

  // Бесшовный фон #0c1018 — идеально сливается и в карточках каталога, и в окне выбора режима
  ctx.fillStyle = '#0c1018';
  ctx.fillRect(0, 0, W0, H0);

  const glowBg = ctx.createRadialGradient(W0 * .5, H0 * .5, 4, W0 * .5, H0 * .5, W0 * .48);
  glowBg.addColorStop(0, rgba(color, .16));
  glowBg.addColorStop(.58, rgba(color, .04));
  glowBg.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glowBg;
  ctx.fillRect(0, 0, W0, H0);

  ctx.translate(W0 / 2, H0 / 2);
  const s = Math.min(1.06, H0 / 118);
  ctx.scale(s, s);

  const fillR = (x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const strokeR = (x, y, w, h, r, st, lw = 1.4) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.strokeStyle = st; ctx.lineWidth = lw; ctx.stroke(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); };
  const stroke = (pts, width, st, close = false) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (close) ctx.closePath();
    ctx.strokeStyle = st; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  };
  const glyph = (t, x, y, size, fill, weight = 800) => {
    ctx.font = `${weight} ${size}px "Onest", "Segoe UI Symbol", system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = fill; ctx.fillText(t, x, y);
  };
  // Единая безопасная сцена с отсечением внутри [-100..+100] x [-43..+43]
  const stageBox = (drawInner, fill = '#121826', border = 'rgba(56,189,248,.22)') => {
    fillR(-100, -43, 200, 86, 12, fill);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-100, -43, 200, 86, 12);
    ctx.clip();
    drawInner();
    ctx.restore();
    strokeR(-100, -43, 200, 86, 12, border, 1.3);
  };

  // Единая внутренняя сетка только внутри области иллюстрации
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-104, -46, 208, 92, 14);
  ctx.clip();
  ctx.strokeStyle = 'rgba(148,163,184,.05)';
  ctx.lineWidth = 1;
  for (let gx = -90; gx <= 90; gx += 18) {
    ctx.beginPath(); ctx.moveTo(gx, -46); ctx.lineTo(gx, 46); ctx.stroke();
  }
  for (let gy = -36; gy <= 36; gy += 18) {
    ctx.beginPath(); ctx.moveTo(-104, gy); ctx.lineTo(104, gy); ctx.stroke();
  }
  ctx.restore();

  switch (id) {
    case 'billiards-3d': {
      ctx.beginPath();
      ctx.moveTo(-64, -34); ctx.lineTo(64, -34); ctx.lineTo(96, 36); ctx.lineTo(-96, 36); ctx.closePath();
      ctx.fillStyle = '#241812'; ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-57, -28); ctx.lineTo(57, -28); ctx.lineTo(86, 30); ctx.lineTo(-86, 30); ctx.closePath();
      const f = ctx.createLinearGradient(0, -28, 0, 30);
      f.addColorStop(0, '#0f5c4d'); f.addColorStop(1, '#1a8468');
      ctx.fillStyle = f; ctx.fill();
      for (const [x, y] of [[-57, -28], [57, -28], [-86, 30], [86, 30], [0, -29], [0, 31]]) circle(x, y, 4.2, '#05070c');
      poolArtBall(ctx, 18, -7, 8.8, '#14171f', '8');
      poolArtBall(ctx, 31, -13, 6.8, '#f5c65c', '1');
      poolArtBall(ctx, 5, -13, 6.8, '#ef4444', '3');
      poolArtBall(ctx, -28, 15, 9, '#f2f5fb');
      stroke([[-90, 28], [-39, 18]], 3.2, '#e5c18a');
      stroke([[-39, 18], [-35, 17]], 3.2, '#38bdf8');
      break;
    }
    case 'billiards': {
      fillR(-92, -38, 184, 76, 14, '#241812');
      strokeR(-92, -38, 184, 76, 14, 'rgba(255,255,255,.1)', 1.2);
      fillR(-84, -30, 168, 60, 9, '#156d4c');
      for (const [x, y] of [[-84, -30], [0, -31], [84, -30], [-84, 30], [0, 31], [84, 30]]) circle(x, y, 4.8, '#05070c');
      poolArtBall(ctx, 30, -4, 11, '#14171f', '8');
      poolArtBall(ctx, 50, -14, 9.2, '#f5c65c', '1');
      poolArtBall(ctx, 50, 8, 9.2, '#3b82f6', '2', true);
      poolArtBall(ctx, -38, 6, 10, '#f2f5fb');
      ctx.save(); ctx.setLineDash([3, 4]);
      stroke([[-38, 6], [18, -2]], 1.4, 'rgba(56,189,248,.55)');
      ctx.restore();
      break;
    }
    case 'chess': {
      stageBox(() => {
        const sq = 22;
        for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
          const isDark = (r + c) % 2 === 1;
          const x = -88 + c * sq, y = -33 + r * sq;
          let tile = isDark ? '#1a2334' : '#31405c';
          if (r === 1 && c === 4) tile = '#214c75';
          fillR(x, y, sq, sq, 2, tile);
        }
        ctx.font = '800 40px "Segoe UI Symbol", system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round'; ctx.lineWidth = 3;
        ctx.strokeStyle = '#090b10';
        ctx.strokeText('♔', -36, -6);
        ctx.fillStyle = '#f2f5fb';
        ctx.fillText('♔', -36, -6);

        ctx.font = '800 36px "Segoe UI Symbol", system-ui, sans-serif';
        ctx.strokeStyle = '#090b10';
        ctx.strokeText('♞', 18, -4);
        ctx.fillStyle = '#242e42';
        ctx.fillText('♞', 18, -4);
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = '#38bdf8';
        ctx.strokeText('♞', 18, -4);

        circle(40, 16, 4, '#38bdf8');
      });
      break;
    }
    case 'checkers': {
      stageBox(() => {
        const sq = 20;
        for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
          fillR(-80 + c * sq, -30 + r * sq, sq, sq, 2, (r + c) % 2 ? '#1a2334' : '#31405c');
        }
        const piece = (x, y, light, king) => {
          ctx.save(); ctx.translate(x, y);
          circle(0, 4, 15, 'rgba(0,0,0,.45)');
          circle(0, 2.5, 14, light ? '#cbd5e1' : '#181e2c');
          circle(0, 0, 14, light ? '#f2f5fb' : '#263044');
          ctx.strokeStyle = light ? 'rgba(15,23,42,.2)' : 'rgba(56,189,248,.4)'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(0, 0, 9.2, 0, Math.PI * 2); ctx.stroke();
          if (king) glyph('♛', 0, 0.5, 13.5, light ? '#d97706' : '#38bdf8');
          ctx.restore();
        };
        piece(-36, 0, true, false);
        piece(0, -9, false, true);
        piece(36, 2, true, true);
      }, '#131926', 'rgba(255,255,255,.1)');
      break;
    }
    case 'airhockey': {
      fillR(-92, -38, 184, 76, 20, '#131a29');
      strokeR(-92, -38, 184, 76, 20, 'rgba(56,189,248,.45)', 1.8);
      stroke([[0, -38], [0, 38]], 1.5, 'rgba(148,163,184,.28)');
      ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(56,189,248,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
      fillR(-95, -14, 5, 28, 2, '#38bdf8'); fillR(90, -14, 5, 28, 2, '#818cf8');
      const mallet = (x, y, c) => {
        circle(x, y + 2, 12.5, 'rgba(0,0,0,.4)');
        circle(x, y, 12.5, c);
        circle(x, y, 6.2, 'rgba(9,11,16,.38)');
        circle(x - 3, y - 3, 2.5, 'rgba(255,255,255,.5)');
      };
      mallet(-52, 8, '#38bdf8'); mallet(54, -10, '#818cf8');
      circle(10, -2, 6.5, '#f2f5fb');
      stroke([[-18, 7], [2, 0]], 2, 'rgba(56,189,248,.35)');
      break;
    }
    case 'battleship': {
      stageBox(() => {
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          for (let x = -100; x <= 100; x += 4) {
            const y = 18 + i * 7 + Math.sin(x * .09 + i) * 2;
            x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.strokeStyle = rgba('#38bdf8', .32 - i * .06); ctx.lineWidth = 1.8; ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(-72, 8); ctx.lineTo(78, 8); ctx.lineTo(62, 22); ctx.lineTo(-60, 22); ctx.closePath();
        ctx.fillStyle = '#253147'; ctx.fill();
        fillR(-44, -4, 68, 12, 3, '#33425e');
        fillR(-18, -17, 28, 13, 3, '#445678');
        fillR(-6, -30, 5, 13, 1, '#445678');
        fillR(28, -2, 22, 4, 2, '#5c7099'); fillR(-60, 0, 18, 4, 2, '#5c7099');
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(54, -20, 10, 0, Math.PI * 2); ctx.stroke();
        stroke([[54, -34], [54, -25]], 2, '#fb7185'); stroke([[54, -15], [54, -6]], 2, '#fb7185');
        stroke([[40, -20], [49, -20]], 2, '#fb7185'); stroke([[59, -20], [68, -20]], 2, '#fb7185');
      });
      break;
    }
    case 'pong': {
      stageBox(() => {
        for (let y = -34; y < 36; y += 10) fillR(-1.5, y, 3, 5, 1, 'rgba(148,163,184,.22)');
        glyph('03', -38, -20, 22, 'rgba(242,245,251,.22)', 800);
        glyph('02', 38, -20, 22, 'rgba(242,245,251,.22)', 800);
        fillR(-80, -4, 7, 36, 3.5, '#38bdf8');
        fillR(73, -28, 7, 36, 3.5, '#818cf8');
        for (let i = 0; i < 5; i++) circle(-34 + i * 13, 18 - i * 8, 1.5 + i * .55, rgba('#38bdf8', .14 + i * .09));
        circle(32, -22, 6, '#f2f5fb');
      }, '#111623', 'rgba(255,255,255,.09)');
      break;
    }
    case 'sumo': {
      ctx.save(); ctx.scale(1.8, .72);
      circle(0, 6, 48, '#171e2e');
      ctx.strokeStyle = 'rgba(56,189,248,.65)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 6, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      const fighter = (x, y, c, n) => {
        circle(x + 1, y + 11, 14, 'rgba(0,0,0,.42)');
        circle(x, y, 14, c);
        circle(x - 4, y - 5, 3.4, 'rgba(255,255,255,.45)');
        glyph(n, x, y + 1, 13, '#090b10', 900);
      };
      fighter(-22, -4, '#38bdf8', '1');
      fighter(22, -2, '#818cf8', '2');
      fighter(60, 12, '#fb923c', '3');
      stroke([[-4, -12], [4, -16]], 2.2, 'rgba(255,255,255,.65)');
      stroke([[-2, 4], [6, 8]], 2.2, 'rgba(255,255,255,.65)');
      break;
    }
    case 'duel': {
      stageBox(() => {
        const sun = ctx.createRadialGradient(0, 14, 2, 0, 14, 38);
        sun.addColorStop(0, 'rgba(245,198,92,.72)'); sun.addColorStop(1, 'rgba(245,198,92,0)');
        circle(0, 14, 38, sun);
        fillR(-100, 22, 200, 24, 0, '#182133');
        stroke([[-100, 22], [100, 22]], 1.5, 'rgba(255,255,255,.12)');
        const cowboy = (x, f) => {
          ctx.fillStyle = '#090b10';
          ctx.beginPath(); ctx.ellipse(x, -16, 12.5, 3, 0, 0, Math.PI * 2); ctx.fill();
          fillR(x - 5.5, -24, 11, 8.5, 2, '#090b10');
          circle(x, -10, 5.2, '#090b10');
          fillR(x - 6.5, -4, 13, 20, 4, '#090b10');
          fillR(x - 5.5, 15, 4.5, 11, 2, '#090b10'); fillR(x + 1, 15, 4.5, 11, 2, '#090b10');
          stroke([[x, 0], [x + f * 17, -2]], 3.8, '#090b10');
          stroke([[x + f * 17, -2], [x + f * 24, -2]], 2.8, '#090b10');
        };
        cowboy(-52, 1); cowboy(52, -1);
        ctx.beginPath(); ctx.moveTo(4, -32); ctx.lineTo(-7, -4); ctx.lineTo(2, -4); ctx.lineTo(-4, 18); ctx.lineTo(11, -12); ctx.lineTo(2, -12); ctx.closePath();
        ctx.fillStyle = '#f5c65c'; ctx.fill();
      });
      break;
    }
    case 'hangman':
    case 'wordle': {
      stageBox(() => {
        const word = id === 'wordle' ? 'СЛОВО' : 'С_О_О';
        const states = id === 'wordle' ? ['#34d399', '#eab308', '#2a3244', '#34d399', '#34d399'] : null;
        word.split('').forEach((ch, i) => {
          const x = (i - 2) * 34 + (id === 'hangman' ? 14 : 0);
          const fill = states ? states[i] : (ch === '_' ? '#131926' : '#1b263b');
          fillR(x - 14, -17, 28, 34, 7, fill);
          strokeR(x - 14, -17, 28, 34, 7, states ? 'rgba(255,255,255,.15)' : rgba('#38bdf8', .5), 1.3);
          if (ch !== '_') glyph(ch, x, 1, 18, states && states[i] !== '#2a3244' ? '#090b10' : '#f2f5fb', 800);
          else stroke([[x - 7, 9], [x + 7, 9]], 2.2, '#38bdf8');
        });
        if (id === 'hangman') {
          stroke([[-88, 30], [-66, 30]], 2.4, '#38bdf8');
          stroke([[-77, 30], [-77, -30], [-57, -30], [-57, -22]], 2.4, '#38bdf8');
        }
      }, '#111623', 'rgba(255,255,255,.08)');
      break;
    }
    case 'race': {
      stageBox(() => {
        ctx.beginPath(); ctx.moveTo(-18, -44); ctx.lineTo(18, -44); ctx.lineTo(96, 44); ctx.lineTo(-96, 44); ctx.closePath();
        ctx.fillStyle = '#151c2c'; ctx.fill();
        stroke([[-18, -44], [-96, 44]], 2.2, '#38bdf8');
        stroke([[18, -44], [96, 44]], 2.2, '#38bdf8');
        for (let i = 0; i < 5; i++) {
          const t = i / 5, y = -40 + t * t * 84, hgt = 3 + t * 9;
          fillR(-1 - t * 1.8, y, 2 + t * 3.6, hgt, 1, 'rgba(148,163,184,.36)');
        }
        ctx.save(); ctx.translate(-26, 17);
        fillR(-17, -11, 34, 24, 6.5, '#38bdf8');
        fillR(-11, -7, 22, 8.5, 3, '#0b101a');
        fillR(-14, 8, 6.5, 3, 1, '#fb7185'); fillR(7.5, 8, 6.5, 3, 1, '#fb7185');
        ctx.restore();
        fillR(28, -14, 15, 13, 3.5, '#818cf8');
        fillR(4, -30, 9.5, 8.5, 2.5, '#f5c65c');
      });
      break;
    }
    case 'flappy': {
      stageBox(() => {
        const pipe = (x, top, gap) => {
          fillR(x, -44, 20, top + 44, 2, '#1d293d');
          strokeR(x, -44, 20, top + 44, 2, '#2d3e59', 1.2);
          fillR(x, top + gap, 20, 46, 2, '#1d293d');
          strokeR(x, top + gap, 20, 46, 2, '#2d3e59', 1.2);
          fillR(x - 3, top - 7, 26, 7, 2, '#2e4260');
          fillR(x - 3, top + gap, 26, 7, 2, '#2e4260');
        };
        pipe(-74, -10, 36); pipe(46, -24, 38);
        for (let i = 0; i < 5; i++) circle(-44 + i * 8, 16 - i * 3.5, 1.4, rgba('#38bdf8', .25 + i * .12));
        ctx.save(); ctx.translate(-4, -3); ctx.rotate(-.2);
        fillR(-12, -12, 24, 24, 6, '#38bdf8');
        strokeR(-12, -12, 24, 24, 6, 'rgba(255,255,255,.35)', 1.2);
        fillR(3, -6, 5.5, 5.5, 1.5, '#090b10');
        fillR(8.5, 1, 6.5, 4.5, 2, '#f5c65c');
        ctx.restore();
      });
      break;
    }
    case 'pacman': {
      stageBox(() => {
        ctx.strokeStyle = 'rgba(56,189,248,.65)'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(-88, -33, 176, 66, 8); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-60, -20, 36, 9, 4); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(24, 11, 44, 9, 4); ctx.stroke();
        for (let x = -12; x <= 44; x += 13) circle(x, 0, 2.3, '#f5c65c');
        circle(68, -20, 4.2, '#f5c65c');
        ctx.beginPath(); ctx.moveTo(-38, 0); ctx.arc(-38, 0, 17, .55, Math.PI * 2 - .55); ctx.closePath();
        ctx.fillStyle = '#f5c65c'; ctx.fill();
        const gx = 64, gy = 2;
        ctx.beginPath();
        ctx.arc(gx, gy - 4, 12, Math.PI, 0);
        ctx.lineTo(gx + 12, gy + 11);
        for (let i = 0; i < 4; i++) ctx.lineTo(gx + 12 - (i + .5) * 6, gy + (i % 2 ? 11 : 6.5));
        ctx.lineTo(gx - 12, gy + 11); ctx.closePath();
        ctx.fillStyle = '#fb7185'; ctx.fill();
        circle(gx - 4.5, gy - 4, 3.2, '#fff'); circle(gx + 4.5, gy - 4, 3.2, '#fff');
        circle(gx - 5.8, gy - 4, 1.6, '#0f172a'); circle(gx + 3.2, gy - 4, 1.6, '#0f172a');
      }, '#111623', 'rgba(255,255,255,.08)');
      break;
    }
    case 'mines': {
      stageBox(() => {
        const sq = 14.5;
        const nums = { '1,0': ['1', '#38bdf8'], '2,1': ['2', '#34d399'], '0,2': ['3', '#fb7185'], '3,2': ['1', '#38bdf8'] };
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
          const open = (r + c) % 3 !== 0;
          const x = -86 + c * (sq + 2), y = -32 + r * (sq + 2);
          fillR(x, y, sq, sq, 3, open ? '#141a27' : '#232e44');
          strokeR(x, y, sq, sq, 3, 'rgba(255,255,255,.08)', 1);
          const n = nums[`${c},${r}`];
          if (n && open) glyph(n[0], x + sq / 2, y + sq / 2 + 1, 10, n[1], 800);
        }
        fillR(-53, -32 + 3 * (sq + 2), sq, sq, 3, '#232e44');
        glyph('⚑', -53 + sq / 2, -32 + 3 * (sq + 2) + sq / 2, 10, '#fb7185');
        ctx.save(); ctx.translate(48, 0);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          stroke([[Math.cos(a) * 12, Math.sin(a) * 12], [Math.cos(a) * 24, Math.sin(a) * 24]], 3.4, '#33415c');
        }
        circle(0, 0, 18, '#232d40');
        ctx.strokeStyle = 'rgba(56,189,248,.35)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
        circle(-5.5, -5.5, 4.4, 'rgba(255,255,255,.45)');
        ctx.restore();
      }, '#111623', 'rgba(255,255,255,.08)');
      break;
    }
    case 'slots': {
      fillR(-82, -36, 164, 72, 14, '#131926');
      strokeR(-82, -36, 164, 72, 14, 'rgba(56,189,248,.55)', 1.8);
      const syms = ['7', '7', '7'];
      for (let i = 0; i < 3; i++) {
        const x = -50 + i * 50;
        fillR(x - 20, -26, 40, 52, 8, '#f2f5fb');
        ctx.font = 'italic 900 30px "Onest", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.2; ctx.strokeStyle = '#090b10'; ctx.strokeText(syms[i], x, 2);
        ctx.fillStyle = '#e11d48'; ctx.fillText(syms[i], x, 2);
      }
      stroke([[-76, 0], [76, 0]], 1.4, 'rgba(245,198,92,.75)');
      for (let i = 0; i < 7; i++) circle(-72 + i * 24, -41, 2.1, i % 2 ? '#f5c65c' : '#38bdf8');
      break;
    }
    case 'tictactoe': {
      stageBox(() => {
        const sq = 24;
        ctx.strokeStyle = 'rgba(148,163,184,.28)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
        for (const v of [-sq / 2, sq / 2]) {
          ctx.beginPath(); ctx.moveTo(v, -sq * 1.4); ctx.lineTo(v, sq * 1.4); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-sq * 1.4, v); ctx.lineTo(sq * 1.4, v); ctx.stroke();
        }
        const X = (x, y) => { stroke([[x - 6.5, y - 6.5], [x + 6.5, y + 6.5]], 3.4, '#38bdf8'); stroke([[x + 6.5, y - 6.5], [x - 6.5, y + 6.5]], 3.4, '#38bdf8'); };
        const O = (x, y) => { ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2); ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 3.2; ctx.stroke(); };
        X(-sq, -sq); X(0, 0); X(sq, sq); O(sq, -sq); O(-sq, sq);
        stroke([[-sq - 10, -sq - 10], [sq + 10, sq + 10]], 2.2, 'rgba(242,245,251,.85)');
      }, '#111623', 'rgba(255,255,255,.08)');
      break;
    }
  }
  ctx.restore();
}
