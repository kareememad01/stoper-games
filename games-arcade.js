/* Stoper Games — arcade & speed engines */
(function () {
  'use strict';
  var SG = window.SG, el = SG.el, clamp = SG.clamp;

  /* ============================ SNAKE ============================ */
  SG.register({
    id: 'snake',
    mount: function (stage, api) {
      var N = 20, CELL = 24, W = N * CELL, H = N * CELL;
      var o = SG.canvas(stage, W, H, { maxWidth: 480 });
      var c = o.ctx;
      var snake, dir, nextDir, food, alive, acc, stepMs, score, eaten;

      function reset() {
        snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
        dir = { x: 1, y: 0 }; nextDir = dir;
        food = spawn(); alive = true; acc = 0; stepMs = 150; score = 0; eaten = 0;
        api.score(0); api.hud({ label: 'النقاط', extra: 1 });
      }
      function spawn() {
        var p;
        do { p = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; }
        while (snake && snake.some(function (s) { return s.x === p.x && s.y === p.y; }));
        return p;
      }
      function turn(x, y) {
        if (dir.x === -x && dir.y === -y) return;
        nextDir = { x: x, y: y };
      }
      SG.keys({
        ArrowUp: function () { turn(0, -1); }, ArrowDown: function () { turn(0, 1); },
        ArrowLeft: function () { turn(-1, 0); }, ArrowRight: function () { turn(1, 0); },
        w: function () { turn(0, -1); }, s: function () { turn(0, 1); },
        a: function () { turn(-1, 0); }, d: function () { turn(1, 0); }
      });
      SG.swipe(o.cv, function (d) {
        if (d === 'up') turn(0, -1); else if (d === 'down') turn(0, 1);
        else if (d === 'left') turn(-1, 0); else turn(1, 0);
      });
      SG.pad(stage, [
        { label: '◀', down: function () { turn(-1, 0); } },
        { label: '▲', down: function () { turn(0, -1); } },
        { label: '▼', down: function () { turn(0, 1); } },
        { label: '▶', down: function () { turn(1, 0); } }
      ]);

      function step() {
        dir = nextDir;
        var head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
        if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N ||
          snake.some(function (s) { return s.x === head.x && s.y === head.y; })) {
          alive = false; api.sound('bad'); api.done(score, { msg: 'طولك ' + snake.length + ' مربع' });
          return;
        }
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          eaten++; score += 10 + eaten * 2; api.score(score); api.sound('ok');
          food = spawn();
          if (eaten % 5 === 0) { stepMs = Math.max(70, stepMs - 12); api.hud({ extra: Math.floor(eaten / 5) + 1 }); }
        } else snake.pop();
      }

      function draw() {
        c.clearRect(0, 0, W, H);
        var g = c.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, '#0E1A12'); g.addColorStop(1, '#08080C');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.045)'; c.lineWidth = 1;
        for (var i = 1; i < N; i++) {
          c.beginPath(); c.moveTo(i * CELL, 0); c.lineTo(i * CELL, H); c.stroke();
          c.beginPath(); c.moveTo(0, i * CELL); c.lineTo(W, i * CELL); c.stroke();
        }
        // food
        var fx = food.x * CELL + CELL / 2, fy = food.y * CELL + CELL / 2;
        c.save();
        c.shadowColor = '#FF5C5C'; c.shadowBlur = 16;
        c.fillStyle = '#FF4D4D';
        c.beginPath(); c.arc(fx, fy, CELL * 0.34, 0, 7); c.fill();
        c.restore();
        c.fillStyle = '#3DDC97'; c.fillRect(fx - 1, fy - CELL * 0.42, 3, 6);
        // snake
        snake.forEach(function (s, i) {
          var t = i / snake.length;
          c.fillStyle = i === 0 ? '#C9FF3D' : 'rgba(201,255,61,' + (0.9 - t * 0.45) + ')';
          var pad = i === 0 ? 1.5 : 2.5;
          var x = s.x * CELL + pad, y = s.y * CELL + pad, w = CELL - pad * 2;
          c.beginPath();
          if (c.roundRect) c.roundRect(x, y, w, w, i === 0 ? 8 : 6); else c.rect(x, y, w, w);
          c.fill();
        });
        var hd = snake[0];
        c.fillStyle = '#0A0F00';
        var cx = hd.x * CELL + CELL / 2, cy = hd.y * CELL + CELL / 2;
        c.beginPath(); c.arc(cx - 3 + dir.x * 3, cy - 3 + dir.y * 3, 2, 0, 7); c.fill();
        c.beginPath(); c.arc(cx + 3 + dir.x * 3, cy + 3 + dir.y * 3, 2, 0, 7); c.fill();
      }

      reset();
      SG.tick(function (dt) {
        if (!alive) return;
        acc += dt;
        while (acc >= stepMs) { acc -= stepMs; if (alive) step(); }
        draw();
      });
      api.hint('الأسهم أو WASD أو الأزرار تحت • كل ٥ تفاحات تزيد السرعة');
    }
  });

  /* ============================ TETRIS ============================ */
  SG.register({
    id: 'tetris',
    mount: function (stage, api) {
      var COLS = 10, ROWS = 20, CELL = 25, W = COLS * CELL, H = ROWS * CELL;
      var o = SG.canvas(stage, W, H, { maxWidth: 270 });
      var c = o.ctx;
      var COLORS = { I: '#38E1FF', O: '#F5C542', T: '#A855F7', S: '#3DDC97', Z: '#FF5C5C', J: '#4F8BFF', L: '#FF9E00' };
      var SHAPES = {
        I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
        O: [[1, 1], [1, 1]],
        T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
        S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
        Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
        J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
        L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
      };
      var board, piece, px, py, dropAcc, dropMs, score, lines, level, alive, bag;

      function newBag() { bag = SG.shuffle(['I', 'O', 'T', 'S', 'Z', 'J', 'L']); }
      function spawn() {
        if (!bag || !bag.length) newBag();
        var k = bag.pop();
        piece = SHAPES[k].map(function (r) { return r.slice(); });
        piece.color = COLORS[k];
        px = Math.floor((COLS - piece[0].length) / 2); py = 0;
        if (collide(piece, px, py)) { alive = false; api.sound('bad'); api.done(score, { msg: 'مسحت ' + lines + ' صف' }); }
      }
      function collide(p, ox, oy) {
        for (var y = 0; y < p.length; y++) for (var x = 0; x < p[y].length; x++) {
          if (!p[y][x]) continue;
          var bx = ox + x, by = oy + y;
          if (bx < 0 || bx >= COLS || by >= ROWS) return true;
          if (by >= 0 && board[by][bx]) return true;
        }
        return false;
      }
      function rotate(p) {
        var N = p.length, out = [];
        for (var y = 0; y < N; y++) { out.push([]); for (var x = 0; x < N; x++) out[y].push(p[N - 1 - x][y]); }
        out.color = p.color;
        return out;
      }
      function merge() {
        piece.forEach(function (row, y) { row.forEach(function (v, x) { if (v && py + y >= 0) board[py + y][px + x] = piece.color; }); });
        var cleared = 0;
        for (var y = ROWS - 1; y >= 0; y--) {
          if (board[y].every(function (v) { return v; })) {
            board.splice(y, 1); board.unshift(new Array(COLS).fill(null)); cleared++; y++;
          }
        }
        if (cleared) {
          lines += cleared;
          score += [0, 100, 300, 500, 800][cleared] * level;
          level = 1 + Math.floor(lines / 10);
          dropMs = Math.max(90, 700 - (level - 1) * 70);
          api.score(score); api.hud({ extra: level }); api.sound(cleared >= 3 ? 'win' : 'ok');
        }
        spawn();
      }
      function move(dx) { if (!collide(piece, px + dx, py)) px += dx; }
      function rotateCur() {
        var r = rotate(piece);
        for (var k = 0; k < 4; k++) {
          var off = [0, -1, 1, -2][k];
          if (!collide(r, px + off, py)) { piece = r; px += off; api.sound('click'); return; }
        }
      }
      function softDrop() { if (!collide(piece, px, py + 1)) { py++; score += 1; api.score(score); } else merge(); }
      function hardDrop() {
        while (!collide(piece, px, py + 1)) { py++; score += 2; }
        merge(); api.score(score);
      }

      SG.keys({
        ArrowLeft: function () { move(-1); }, ArrowRight: function () { move(1); },
        ArrowDown: softDrop, ArrowUp: rotateCur,
        ' ': hardDrop, a: function () { move(-1); }, d: function () { move(1); }
      });
      SG.swipe(o.cv, function (d) {
        if (d === 'left') move(-1); else if (d === 'right') move(1);
        else if (d === 'down') hardDrop(); else rotateCur();
      });
      SG.pad(stage, [
        { label: '◀', down: function () { move(-1); } },
        { label: '⟳', down: rotateCur },
        { label: '▼', down: softDrop },
        { label: '▶', down: function () { move(1); } },
        { label: 'إسقاط', wide: true, down: hardDrop }
      ]);

      function drawCell(x, y, col) {
        c.fillStyle = col;
        c.beginPath();
        if (c.roundRect) c.roundRect(x + 1, y + 1, CELL - 2, CELL - 2, 4); else c.rect(x + 1, y + 1, CELL - 2, CELL - 2);
        c.fill();
        c.fillStyle = 'rgba(255,255,255,.22)';
        c.fillRect(x + 3, y + 3, CELL - 6, 3);
      }
      function draw() {
        c.clearRect(0, 0, W, H);
        c.fillStyle = '#08080C'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.05)';
        for (var i = 1; i < COLS; i++) { c.beginPath(); c.moveTo(i * CELL, 0); c.lineTo(i * CELL, H); c.stroke(); }
        for (var j = 1; j < ROWS; j++) { c.beginPath(); c.moveTo(0, j * CELL); c.lineTo(W, j * CELL); c.stroke(); }
        board.forEach(function (row, y) { row.forEach(function (v, x) { if (v) drawCell(x * CELL, y * CELL, v); }); });
        if (alive && piece) piece.forEach(function (row, y) { row.forEach(function (v, x) { if (v) drawCell((px + x) * CELL, (py + y) * CELL, piece.color); }); });
        // ghost
        if (alive && piece) {
          var gy = py; while (!collide(piece, px, gy + 1)) gy++;
          c.globalAlpha = .16;
          piece.forEach(function (row, y) { row.forEach(function (v, x) { if (v) drawCell((px + x) * CELL, (gy + y) * CELL, '#fff'); }); });
          c.globalAlpha = 1;
        }
      }

      board = [];
      for (var y = 0; y < ROWS; y++) board.push(new Array(COLS).fill(null));
      score = 0; lines = 0; level = 1; dropMs = 700; dropAcc = 0; alive = true;
      api.hud({ label: 'النقاط', extra: 1 });
      spawn();
      SG.tick(function (dt) {
        if (!alive) return;
        dropAcc += dt;
        if (dropAcc >= dropMs) { dropAcc = 0; softDrop(); }
        draw();
      });
      api.hint('الأسهم للتحريك والتدوير • مسافة للإسقاط السريع');
    }
  });

  /* ============================ BREAKOUT ============================ */
  SG.register({
    id: 'breakout',
    mount: function (stage, api) {
      var W = 480, H = 420;
      var o = SG.canvas(stage, W, H, { maxWidth: 520 });
      var c = o.ctx;
      var paddle = { x: W / 2 - 44, w: 88, h: 12, y: H - 28 };
      var ball = { x: W / 2, y: H - 60, vx: 3.4, vy: -3.8, r: 7 };
      var bricks = [], score = 0, lives = 3, level = 1, alive = true, launched = false;
      var COLORS = ['#FF5C5C', '#FF9E00', '#F5C542', '#3DDC97', '#38E1FF'];

      function build() {
        bricks = [];
        var cols = 8, rows = 4 + Math.min(2, level), bw = (W - 40) / cols, bh = 20;
        for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
          bricks.push({ x: 20 + x * bw, y: 50 + y * (bh + 6), w: bw - 4, h: bh, col: COLORS[y % COLORS.length], hp: 1 });
        }
      }
      function resetBall() {
        launched = false;
        ball.x = paddle.x + paddle.w / 2; ball.y = paddle.y - 12;
        ball.vx = (Math.random() > .5 ? 1 : -1) * (3 + level * .3); ball.vy = -(3.6 + level * .3);
      }
      function movePaddle(clientX) {
        var r = o.cv.getBoundingClientRect();
        var x = (clientX - r.left) / r.width * W;
        paddle.x = clamp(x - paddle.w / 2, 0, W - paddle.w);
      }
      SG.on(o.cv, 'pointermove', function (e) { movePaddle(e.clientX); });
      SG.on(o.cv, 'pointerdown', function (e) { movePaddle(e.clientX); launched = true; });
      SG.keys({
        ArrowLeft: { down: function () { left = true; }, up: function () { left = false; } },
        ArrowRight: { down: function () { right = true; }, up: function () { right = false; } }
      });
      var left = false, right = false;
      SG.pad(stage, [
        { label: '◀', down: function () { left = true; }, up: function () { left = false; } },
        { label: '▶', down: function () { right = true; }, up: function () { right = false; } }
      ]);

      function draw() {
        var g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#161022'); g.addColorStop(1, '#08080C');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        bricks.forEach(function (b) {
          c.fillStyle = b.col;
          c.beginPath();
          if (c.roundRect) c.roundRect(b.x, b.y, b.w, b.h, 6); else c.rect(b.x, b.y, b.w, b.h);
          c.fill();
          c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(b.x + 3, b.y + 3, b.w - 6, 2.5);
        });
        var pg = c.createLinearGradient(paddle.x, 0, paddle.x + paddle.w, 0);
        pg.addColorStop(0, '#C9FF3D'); pg.addColorStop(1, '#7BE382');
        c.fillStyle = pg;
        c.beginPath();
        if (c.roundRect) c.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 6); else c.rect(paddle.x, paddle.y, paddle.w, paddle.h);
        c.fill();
        c.save(); c.shadowColor = '#C9FF3D'; c.shadowBlur = 18;
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.fill(); c.restore();
        c.fillStyle = 'rgba(255,255,255,.75)'; c.font = 'bold 14px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText('♥ ' + lives + '   •   مستوى ' + level, W / 2, 26);
      }

      function update() {
        if (!alive) return;
        if (left) paddle.x = clamp(paddle.x - 7, 0, W - paddle.w);
        if (right) paddle.x = clamp(paddle.x + 7, 0, W - paddle.w);
        if (!launched) { ball.x = paddle.x + paddle.w / 2; ball.y = paddle.y - 12; return; }
        ball.x += ball.vx; ball.y += ball.vy;
        if (ball.x < ball.r) { ball.x = ball.r; ball.vx *= -1; }
        if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx *= -1; }
        if (ball.y < ball.r + 40) { ball.y = ball.r + 40; ball.vy *= -1; }
        if (ball.y > H - 40 && ball.y < H - 20 && ball.x > paddle.x - 4 && ball.x < paddle.x + paddle.w + 4) {
          ball.vy = -Math.abs(ball.vy);
          ball.vx += ((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2)) * 2.2;
          ball.vx = clamp(ball.vx, -7, 7);
          api.sound('click');
        }
        for (var i = bricks.length - 1; i >= 0; i--) {
          var b = bricks[i];
          if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
            bricks.splice(i, 1);
            score += 15; api.score(score); api.sound('pop');
            var overlapX = Math.min(ball.x + ball.r - b.x, b.x + b.w - (ball.x - ball.r));
            var overlapY = Math.min(ball.y + ball.r - b.y, b.y + b.h - (ball.y - ball.r));
            if (overlapX < overlapY) ball.vx *= -1; else ball.vy *= -1;
            break;
          }
        }
        if (!bricks.length) {
          level++; score += 100; api.score(score); api.hud({ extra: level });
          build(); resetBall(); api.sound('win');
        }
        if (ball.y > H + 20) {
          lives--; api.sound('bad');
          if (lives <= 0) { alive = false; api.done(score, { msg: 'وصلت للمستوى ' + level }); }
          else resetBall();
        }
      }

      build(); resetBall(); api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function () { update(); draw(); });
      api.hint('حرّك المضرب بالماوس أو الإصبع • اضغط للإطلاق');
    }
  });

  /* ============================ PONG ============================ */
  SG.register({
    id: 'pong',
    mount: function (stage, api) {
      var W = 480, H = 320;
      var o = SG.canvas(stage, W, H, { maxWidth: 560 });
      var c = o.ctx;
      var ph = 74, py = H / 2 - ph / 2, ay = H / 2 - ph / 2;
      var ball = { x: W / 2, y: H / 2, vx: 4.2, vy: 2.6, r: 7 };
      var ps = 0, as = 0, alive = true, up = false, down = false, speed = 4.2;

      function reset(dir) {
        ball.x = W / 2; ball.y = H / 2; speed = 4.2;
        ball.vx = dir * speed; ball.vy = (Math.random() - .5) * 3.4;
      }
      function moveTo(clientY) {
        var r = o.cv.getBoundingClientRect();
        py = clamp((clientY - r.top) / r.height * H - ph / 2, 0, H - ph);
      }
      SG.on(o.cv, 'pointermove', function (e) { moveTo(e.clientY); });
      SG.on(o.cv, 'pointerdown', function (e) { moveTo(e.clientY); });
      SG.keys({
        ArrowUp: { down: function () { up = true; }, up: function () { up = false; } },
        ArrowDown: { down: function () { down = true; }, up: function () { down = false; } }
      });
      SG.pad(stage, [
        { label: '▲', down: function () { up = true; }, up: function () { up = false; } },
        { label: '▼', down: function () { down = true; }, up: function () { down = false; } }
      ]);

      function draw() {
        c.fillStyle = '#08080C'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.16)'; c.setLineDash([8, 12]); c.lineWidth = 2;
        c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(255,255,255,.06)'; c.font = 'bold 64px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText(ps, W / 2 - 60, 70); c.fillText(as, W / 2 + 60, 70);
        c.fillStyle = '#C9FF3D'; c.fillRect(W - 18, py, 10, ph);
        c.fillStyle = '#FF5C5C'; c.fillRect(8, ay, 10, ph);
        c.save(); c.shadowColor = '#fff'; c.shadowBlur = 16;
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.fill(); c.restore();
      }

      function update() {
        if (!alive) return;
        if (up) py = clamp(py - 7, 0, H - ph);
        if (down) py = clamp(py + 7, 0, H - ph);
        // AI
        var target = ball.y - ph / 2 + (Math.random() - .5) * 26;
        ay += clamp(target - ay, -5.2, 5.2);
        ay = clamp(ay, 0, H - ph);
        ball.x += ball.vx; ball.y += ball.vy;
        if (ball.y < ball.r) { ball.y = ball.r; ball.vy *= -1; }
        if (ball.y > H - ball.r) { ball.y = H - ball.r; ball.vy *= -1; }
        if (ball.vx > 0 && ball.x + ball.r > W - 18 && ball.y > py && ball.y < py + ph) {
          ball.x = W - 18 - ball.r; speed = Math.min(9, speed + .28);
          ball.vx = -speed; ball.vy = ((ball.y - (py + ph / 2)) / (ph / 2)) * 4; api.sound('click');
        }
        if (ball.vx < 0 && ball.x - ball.r < 18 && ball.y > ay && ball.y < ay + ph) {
          ball.x = 18 + ball.r; speed = Math.min(9, speed + .22);
          ball.vx = speed; ball.vy = ((ball.y - (ay + ph / 2)) / (ph / 2)) * 4; api.sound('click');
        }
        if (ball.x > W + 20) { as++; api.sound('bad'); api.score(ps * 100); if (as >= 7) { alive = false; api.done(ps * 100, { msg: 'النتيجة ' + ps + ' - ' + as }); } else reset(-1); }
        if (ball.x < -20) { ps++; api.sound('ok'); api.score(ps * 100); if (ps >= 7) { alive = false; api.done(ps * 100, { win: true, msg: 'النتيجة ' + ps + ' - ' + as }); } else reset(1); }
      }

      api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function () { update(); draw(); });
      api.hint('حرّك المضرب بالماوس أو الإصبع أو الأسهم • أول من يصل ٧ نقاط يفوز');
    }
  });

  /* ============================ FLAPPY ============================ */
  SG.register({
    id: 'flappy',
    mount: function (stage, api) {
      var W = 400, H = 520;
      var o = SG.canvas(stage, W, H, { maxWidth: 420 });
      var c = o.ctx;
      var bird = { x: 110, y: H / 2, v: 0, r: 15 };
      var pipes = [], gap = 150, speed = 2.7, score = 0, alive = true, started = false, t = 0;

      function flap() {
        if (!alive) return;
        started = true; bird.v = -6.4; api.sound('pop');
      }
      SG.on(o.cv, 'pointerdown', function (e) { e.preventDefault(); flap(); });
      SG.on(document, 'keydown', function (e) {
        if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); flap(); }
      });

      function addPipe() {
        var top = 60 + Math.random() * (H - gap - 200);
        pipes.push({ x: W + 30, top: top, done: false });
      }
      function draw() {
        var g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#0B1B33'); g.addColorStop(1, '#050810');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.fillStyle = 'rgba(255,255,255,.05)';
        for (var i = 0; i < 5; i++) {
          var yy = ((i * 120 + t * 0.4) % (H + 120)) - 60;
          c.beginPath(); c.arc(60 + i * 90, yy, 42, 0, 7); c.fill();
        }
        pipes.forEach(function (p) {
          var pg = c.createLinearGradient(p.x, 0, p.x + 62, 0);
          pg.addColorStop(0, '#1FA34A'); pg.addColorStop(1, '#0B5B2A');
          c.fillStyle = pg;
          c.fillRect(p.x, 0, 62, p.top);
          c.fillRect(p.x, p.top + gap, 62, H - p.top - gap);
          c.fillStyle = '#3DDC97';
          c.fillRect(p.x - 5, p.top - 22, 72, 22);
          c.fillRect(p.x - 5, p.top + gap, 72, 22);
        });
        c.save(); c.translate(bird.x, bird.y); c.rotate(clamp(bird.v / 14, -.5, .9));
        c.fillStyle = '#F5C542';
        c.beginPath(); c.ellipse(0, 0, bird.r + 3, bird.r, 0, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(5, -5, 5, 0, 7); c.fill();
        c.fillStyle = '#111'; c.beginPath(); c.arc(7, -5, 2.2, 0, 7); c.fill();
        c.fillStyle = '#FF9E00'; c.beginPath(); c.moveTo(14, 2); c.lineTo(24, 6); c.lineTo(14, 9); c.fill();
        c.restore();
        c.fillStyle = 'rgba(255,255,255,.85)'; c.font = 'bold 30px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText(score, W / 2, 58);
        if (!started) {
          c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, H / 2 - 50, W, 100);
          c.fillStyle = '#fff'; c.font = 'bold 20px Cairo,sans-serif';
          c.fillText('اضغط للطيران', W / 2, H / 2 - 6);
          c.font = 'bold 14px Cairo,sans-serif'; c.fillStyle = 'rgba(255,255,255,.7)';
          c.fillText('تجنّب الأنابيب', W / 2, H / 2 + 22);
        }
      }
      function update(dt) {
        if (!alive) return;
        t += dt;
        if (!started) { bird.y = H / 2 + Math.sin(t / 320) * 10; return; }
        bird.v += 0.36; bird.y += bird.v;
        if (!pipes.length || pipes[pipes.length - 1].x < W - 190) addPipe();
        pipes.forEach(function (p) {
          p.x -= speed;
          if (!p.done && p.x + 62 < bird.x - bird.r) { p.done = true; score++; api.score(score); api.sound('ok'); }
        });
        pipes = pipes.filter(function (p) { return p.x > -90; });
        speed = 2.7 + Math.min(2.4, score * 0.045);
        for (var i = 0; i < pipes.length; i++) {
          var p = pipes[i];
          if (bird.x + bird.r > p.x && bird.x - bird.r < p.x + 62 && (bird.y - bird.r < p.top || bird.y + bird.r > p.top + gap)) {
            alive = false; api.sound('bad'); api.done(score, { msg: 'عدّيت ' + score + ' أنبوب' });
            return;
          }
        }
        if (bird.y > H - bird.r - 10 || bird.y < -20) {
          alive = false; api.sound('bad'); api.done(score, { msg: 'عدّيت ' + score + ' أنبوب' });
        }
      }
      api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function (dt) { update(dt); draw(); });
      api.hint('اضغط على الشاشة أو مسافة للطيران');
    }
  });

  /* ============================ STACK ============================ */
  SG.register({
    id: 'stack',
    mount: function (stage, api) {
      var W = 360, H = 520;
      var o = SG.canvas(stage, W, H, { maxWidth: 400 });
      var c = o.ctx;
      var blocks = [], cur = null, dir = 1, score = 0, alive = true, perfect = 0;
      var bw = 150, bh = 26, camY = 0, speed = 2.4;

      function start() {
        blocks = [{ x: (W - 150) / 2, w: 150, y: H - 60, col: '#3DDC97' }];
        spawn();
      }
      function spawn() {
        var top = blocks[blocks.length - 1];
        var w = top.w;
        cur = { x: dir > 0 ? -w : W, w: w, y: top.y - bh, col: 'hsl(' + ((blocks.length * 24) % 360) + ',80%,58%)' };
        speed = 2.4 + Math.min(4.4, blocks.length * 0.14);
      }
      function drop() {
        if (!alive || !cur) return;
        var top = blocks[blocks.length - 1];
        var overlap = Math.min(cur.x + cur.w, top.x + top.w) - Math.max(cur.x, top.x);
        if (overlap <= 2) {
          alive = false; api.sound('bad'); api.done(score, { msg: 'طول البرج ' + blocks.length + ' دور' });
          return;
        }
        var perfectHit = Math.abs(cur.x - top.x) < 6;
        if (perfectHit) { perfect++; score += 20; api.sound('ok'); }
        else { score += 8; api.sound('click'); }
        var nx = Math.max(cur.x, top.x);
        blocks.push({ x: nx, w: overlap, y: cur.y, col: cur.col });
        api.score(score); api.hud({ extra: blocks.length - 1 });
        dir *= -1;
        if (blocks.length > 9) camY += bh;
        spawn();
      }
      SG.on(o.cv, 'pointerdown', function (e) { e.preventDefault(); drop(); });
      SG.keys({ ' ': drop, ArrowDown: drop });
      SG.on(document, 'keydown', function (e) { if (e.key === ' ') { e.preventDefault(); drop(); } });

      function draw() {
        var g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#0A1B14'); g.addColorStop(1, '#05080A');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.save(); c.translate(0, camY);
        blocks.forEach(function (b) {
          c.fillStyle = b.col;
          c.beginPath();
          if (c.roundRect) c.roundRect(b.x, b.y, b.w, bh - 2, 5); else c.rect(b.x, b.y, b.w, bh - 2);
          c.fill();
          c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(b.x + 3, b.y + 3, b.w - 6, 3);
        });
        if (cur) {
          c.fillStyle = cur.col;
          c.beginPath();
          if (c.roundRect) c.roundRect(cur.x, cur.y, cur.w, bh - 2, 5); else c.rect(cur.x, cur.y, cur.w, bh - 2);
          c.fill();
        }
        c.restore();
        c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'bold 26px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText(blocks.length - 1, W / 2, 46);
        if (perfect > 2) { c.font = 'bold 13px Cairo,sans-serif'; c.fillStyle = '#C9FF3D'; c.fillText('متتالية دقيقة ×' + perfect, W / 2, 70); }
      }
      function update(dt) {
        if (!alive || !cur) return;
        cur.x += dir * speed * (dt / 16.67);
        if (cur.x + cur.w > W) { cur.x = W - cur.w; dir = -1; }
        if (cur.x < 0) { cur.x = 0; dir = 1; }
      }
      start(); api.hud({ label: 'النقاط', extra: 0 });
      SG.tick(function (dt) { update(dt); draw(); });
      api.hint('اضغط لإسقاط القطعة فوق اللي تحتها');
    }
  });

  /* ============================ PIANO TILES ============================ */
  SG.register({
    id: 'piano',
    mount: function (stage, api) {
      var LANES = 4, W = 320, H = 480, laneW = W / LANES;
      var o = SG.canvas(stage, W, H, { maxWidth: 360 });
      var c = o.ctx;
      var tiles = [], score = 0, alive = true, speed = 3.2, spawnAcc = 0, hitZone = 92, combo = 0, flash = [];

      function spawn() {
        var lane = Math.floor(Math.random() * LANES);
        tiles.push({ lane: lane, y: -100, h: 110, hit: false });
      }
      function tap(lane) {
        if (!alive) return;
        var best = null;
        tiles.forEach(function (t) {
          if (t.lane === lane && !t.hit) {
            var y = t.y + t.h;
            if (y > H - hitZone - 90 && y < H + 20) { if (!best || y > best.y + best.h) best = t; }
          }
        });
        if (best) {
          best.hit = true; combo++;
          score += 10 + Math.min(40, combo * 2);
          api.score(score); api.sound('pop');
          flash.push({ lane: lane, a: 1 });
        } else {
          combo = 0; api.sound('bad');
          alive = false;
          api.done(score, { msg: 'ضغطت في مكان فاضي' });
        }
      }
      SG.on(o.cv, 'pointerdown', function (e) {
        e.preventDefault();
        var r = o.cv.getBoundingClientRect();
        var lane = clamp(Math.floor((e.clientX - r.left) / r.width * LANES), 0, LANES - 1);
        tap(lane);
      });
      SG.keys({ a: function () { tap(0); }, s: function () { tap(1); }, d: function () { tap(2); }, f: function () { tap(3); } });
      SG.pad(stage, [0, 1, 2, 3].map(function (i) {
        return { label: ['١', '٢', '٣', '٤'][i], down: function () { tap(i); } };
      }));

      function draw() {
        c.fillStyle = '#08080C'; c.fillRect(0, 0, W, H);
        for (var i = 0; i < LANES; i++) {
          c.fillStyle = i % 2 ? '#0E0E15' : '#111119';
          c.fillRect(i * laneW, 0, laneW - 1, H);
        }
        c.fillStyle = 'rgba(201,255,61,.10)'; c.fillRect(0, H - hitZone, W, hitZone);
        c.strokeStyle = 'rgba(201,255,61,.5)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, H - hitZone); c.lineTo(W, H - hitZone); c.stroke();
        flash.forEach(function (f) {
          c.fillStyle = 'rgba(201,255,61,' + (f.a * .3) + ')';
          c.fillRect(f.lane * laneW, 0, laneW - 1, H);
          f.a -= .06;
        });
        flash = flash.filter(function (f) { return f.a > 0; });
        tiles.forEach(function (t) {
          var g = c.createLinearGradient(0, t.y, 0, t.y + t.h);
          g.addColorStop(0, t.hit ? 'rgba(61,220,151,.35)' : '#C9FF3D');
          g.addColorStop(1, t.hit ? 'rgba(61,220,151,.12)' : '#7BE382');
          c.fillStyle = g;
          c.beginPath();
          if (c.roundRect) c.roundRect(t.lane * laneW + 5, t.y, laneW - 11, t.h, 10); else c.rect(t.lane * laneW + 5, t.y, laneW - 11, t.h);
          c.fill();
        });
        c.fillStyle = '#fff'; c.font = 'bold 24px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText(score, W / 2, 38);
        if (combo > 2) { c.fillStyle = '#C9FF3D'; c.font = 'bold 14px Cairo,sans-serif'; c.fillText('×' + combo, W / 2, 60); }
      }
      function update(dt) {
        if (!alive) return;
        spawnAcc += dt;
        if (spawnAcc > Math.max(380, 900 - score * 0.6)) { spawnAcc = 0; spawn(); }
        speed = 3.2 + Math.min(4, score / 260);
        tiles.forEach(function (t) { t.y += speed * (dt / 16.67); });
        tiles = tiles.filter(function (t) {
          if (t.hit && t.y > H) return false;
          if (!t.hit && t.y > H) {
            alive = false; api.sound('bad'); api.done(score, { msg: 'فاتتك بلاطة' }); return false;
          }
          return true;
        });
      }
      api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function (dt) { update(dt); draw(); });
      api.hint('اضغط العمود اللي فيه البلاطة وقت ما توصل للخط');
    }
  });

  /* ============================ ROAD RUSH ============================ */
  SG.register({
    id: 'dodge',
    mount: function (stage, api) {
      var W = 340, H = 520, LANES = 3, laneW = W / LANES;
      var o = SG.canvas(stage, W, H, { maxWidth: 380 });
      var c = o.ctx;
      var lane = 1, targetX = laneW * 1.5, cars = [], coins = [], score = 0, alive = true;
      var speed = 4.2, spawnAcc = 0, coinAcc = 0, road = 0, px = laneW * 1.5;

      function go(d) {
        if (!alive) return;
        if (d === 'left') lane = Math.max(0, lane - 1);
        if (d === 'right') lane = Math.min(LANES - 1, lane + 1);
        targetX = laneW * (lane + 0.5);
        api.sound('click');
      }
      SG.keys({ ArrowLeft: function () { go('left'); }, ArrowRight: function () { go('right'); }, a: function () { go('left'); }, d: function () { go('right'); } });
      SG.swipe(o.cv, go);
      SG.pad(stage, [
        { label: '◀', down: function () { go('left'); } },
        { label: '▶', down: function () { go('right'); } }
      ]);

      function drawCar(x, y, col, w, h) {
        c.fillStyle = col;
        c.beginPath();
        if (c.roundRect) c.roundRect(x - w / 2, y, w, h, 8); else c.rect(x - w / 2, y, w, h);
        c.fill();
        c.fillStyle = 'rgba(255,255,255,.55)';
        c.fillRect(x - w / 2 + 5, y + h * .18, w - 10, h * .16);
        c.fillStyle = 'rgba(0,0,0,.35)';
        c.fillRect(x - w / 2 + 5, y + h * .58, w - 10, h * .14);
      }
      function draw() {
        c.fillStyle = '#0B0F17'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#141B26';
        c.fillRect(laneW * 0.12, 0, laneW * 0.76, H);
        c.fillRect(laneW * 1.12, 0, laneW * 0.76, H);
        c.fillRect(laneW * 2.12, 0, laneW * 0.76, H);
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.setLineDash([26, 26]);
        c.lineDashOffset = -road;
        [1, 2].forEach(function (l) {
          c.beginPath(); c.moveTo(l * laneW, 0); c.lineTo(l * laneW, H); c.stroke();
        });
        c.setLineDash([]);
        coins.forEach(function (co) {
          c.save(); c.translate(laneW * (co.lane + .5), co.y);
          c.shadowColor = '#F5C542'; c.shadowBlur = 14;
          c.fillStyle = '#F5C542'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
          c.fillStyle = '#8A6A00'; c.font = 'bold 12px Cairo,sans-serif'; c.textAlign = 'center'; c.fillText('$', 0, 4);
          c.restore();
        });
        cars.forEach(function (car) { drawCar(laneW * (car.lane + .5), car.y, car.col, 46, 82); });
        drawCar(px, H - 118, '#C9FF3D', 50, 86);
        c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'bold 20px Cairo,sans-serif'; c.textAlign = 'center';
        c.fillText(score, W / 2, 34);
      }
      function update(dt) {
        if (!alive) return;
        var k = dt / 16.67;
        px += (targetX - px) * 0.22 * k;
        road += speed * 3 * k;
        spawnAcc += dt; coinAcc += dt;
        speed = 4.2 + Math.min(5, score / 90);
        if (spawnAcc > Math.max(520, 1100 - score * 3)) {
          spawnAcc = 0;
          var l = Math.floor(Math.random() * LANES);
          var cols = ['#FF5C5C', '#4F8BFF', '#A855F7', '#FF9E00'];
          cars.push({ lane: l, y: -90, col: cols[Math.floor(Math.random() * cols.length)] });
        }
        if (coinAcc > 1400) {
          coinAcc = 0;
          coins.push({ lane: Math.floor(Math.random() * LANES), y: -30 });
        }
        cars.forEach(function (car) { car.y += speed * k; });
        coins.forEach(function (co) { co.y += speed * k; });
        cars = cars.filter(function (car) { return car.y < H + 100; });
        coins = coins.filter(function (co) { return co.y < H + 40; });
        for (var i = 0; i < cars.length; i++) {
          var car = cars[i];
          if (car.lane === lane && car.y + 82 > H - 118 && car.y < H - 32) {
            alive = false; api.sound('bad'); api.done(score, { msg: 'خبطت بعد ' + Math.floor(road / 10) + ' متر' });
            return;
          }
        }
        coins = coins.filter(function (co) {
          if (co.lane === lane && co.y > H - 130 && co.y < H - 10) {
            score += 25; api.score(score); api.sound('ok'); return false;
          }
          return true;
        });
        score += 0.06 * k; api.score(score);
      }
      api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function (dt) { update(dt); draw(); });
      api.hint('اسحب يمين ويسار أو استخدم الأسهم');
    }
  });

  /* ============================ WHACK A MOLE ============================ */
  SG.register({
    id: 'whack',
    mount: function (stage, api) {
      var board = el('div');
      board.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(420px,100%)';
      var holes = [];
      var score = 0, alive = true, timeLeft = 30, active = -1, tAcc = 0, speed = 900;
      for (var i = 0; i < 9; i++) {
        (function (i) {
          var h = el('button');
          h.type = 'button';
          h.style.cssText = 'aspect-ratio:1;border-radius:18px;border:1px solid var(--line2);background:radial-gradient(circle at 50% 120%,#2A2114,#12100A);display:grid;place-items:center;font-size:clamp(28px,7vw,42px);transition:transform .12s,background .18s';
          h.innerHTML = '<span style="opacity:0;transition:opacity .12s">🦫</span>';
          h.addEventListener('pointerdown', function (e) {
            e.preventDefault();
            if (!alive) return;
            if (i === active) {
              score += 10; api.score(score); api.sound('pop');
              h.style.transform = 'scale(.94)';
              setTimeout(function () { h.style.transform = ''; }, 90);
              active = -1; h.querySelector('span').style.opacity = 0;
            } else {
              score = Math.max(0, score - 5); api.score(score); api.sound('bad');
              h.style.background = 'radial-gradient(circle at 50% 120%,#3A1010,#12100A)';
              setTimeout(function () { h.style.background = ''; }, 160);
            }
          });
          holes.push(h); board.appendChild(h);
        })(i);
      }
      stage.appendChild(board);
      var bar = el('div', 'kv');
      bar.innerHTML = '<span>الوقت: <b id="whTime">30</b></span><span>المستوى: <b id="whLvl">1</b></span>';
      stage.appendChild(bar);

      function pop() {
        if (!alive) return;
        if (active > -1) { var prev = holes[active]; prev.querySelector('span').style.opacity = 0; }
        active = Math.floor(Math.random() * 9);
        holes[active].querySelector('span').style.opacity = 1;
        speed = Math.max(380, 900 - score * 6);
        api.hud({ extra: 1 + Math.floor(score / 60) });
        SG.after(speed, function () {
          if (active > -1 && holes[active]) holes[active].querySelector('span').style.opacity = 0;
          active = -1;
          if (alive) pop();
        });
      }
      SG.every(1000, function () {
        if (!alive) return;
        timeLeft--;
        var t = document.getElementById('whTime');
        if (t) t.textContent = timeLeft;
        if (timeLeft <= 0) { alive = false; api.done(score, { msg: 'خلص الوقت' }); }
      });
      pop(); api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط الخُلد بسرعة قبل ما يختفي — الضغط الغلط ينقص ٥');
    }
  });

  /* ============================ AIM TRAINER ============================ */
  SG.register({
    id: 'aim',
    mount: function (stage, api) {
      var W = 480, H = 420;
      var o = SG.canvas(stage, W, H, { maxWidth: 520 });
      var c = o.ctx;
      var targets = [], score = 0, alive = true, timeLeft = 30, hits = 0, misses = 0, r = 26;

      function add() {
        targets.push({ x: 40 + Math.random() * (W - 80), y: 40 + Math.random() * (H - 80), r: r, life: 1400 });
        if (targets.length > 3) targets.shift();
      }
      SG.on(o.cv, 'pointerdown', function (e) {
        e.preventDefault();
        if (!alive) return;
        var rect = o.cv.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width * W, y = (e.clientY - rect.top) / rect.height * H;
        for (var i = targets.length - 1; i >= 0; i--) {
          var t = targets[i];
          if (Math.hypot(t.x - x, t.y - y) < t.r + 4) {
            targets.splice(i, 1); hits++; score += 10 + Math.max(0, Math.floor(t.life / 140));
            api.score(score); api.sound('pop'); add(); return;
          }
        }
        misses++; score = Math.max(0, score - 5); api.score(score); api.sound('bad');
      });
      function draw() {
        c.fillStyle = '#0A0A10'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(255,255,255,.05)';
        for (var i = 0; i < W; i += 40) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); }
        for (var j = 0; j < H; j += 40) { c.beginPath(); c.moveTo(0, j); c.lineTo(W, j); c.stroke(); }
        targets.forEach(function (t) {
          var p = t.life / 1400;
          c.strokeStyle = 'rgba(255,77,77,' + (0.4 + p * 0.6) + ')'; c.lineWidth = 3;
          c.beginPath(); c.arc(t.x, t.y, t.r, 0, 7); c.stroke();
          c.fillStyle = 'rgba(255,77,77,' + (0.15 + p * 0.25) + ')';
          c.beginPath(); c.arc(t.x, t.y, t.r * 0.62, 0, 7); c.fill();
          c.fillStyle = '#FF4D4D'; c.beginPath(); c.arc(t.x, t.y, 4, 0, 7); c.fill();
        });
        c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'bold 16px Cairo,sans-serif'; c.textAlign = 'left';
        c.fillText(timeLeft + ' ث', 14, 26);
        c.textAlign = 'right'; c.fillText('إصابات ' + hits, W - 14, 26);
      }
      SG.every(1000, function () {
        if (!alive) return;
        timeLeft--;
        if (timeLeft <= 0) { alive = false; api.done(score, { msg: hits + ' إصابة • ' + misses + ' خطأ' }); }
      });
      SG.tick(function (dt) {
        if (!alive) return;
        targets.forEach(function (t) { t.life -= dt; });
        targets = targets.filter(function (t) { return t.life > 0; });
        while (targets.length < 3) add();
        draw();
      });
      add(); add(); add();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط على الأهداف • الخطأ ينقص ٥ نقاط');
    }
  });

  /* ============================ REACTION ============================ */
  SG.register({
    id: 'reaction',
    mount: function (stage, api) {
      var panel = el('div');
      panel.style.cssText = 'width:min(480px,100%);aspect-ratio:4/3;border-radius:24px;display:grid;place-items:center;text-align:center;border:1px solid var(--line2);background:#1B1B26;cursor:pointer;transition:background .12s;padding:20px;user-select:none';
      panel.innerHTML = '<div><div id="rcBig" style="font-size:clamp(22px,6vw,34px);font-weight:900">اضغط للبدء</div><div id="rcSub" style="color:var(--muted);font-size:14px;margin-top:8px;font-weight:800">٥ محاولات — اضغط أول ما اللون يتغيّر</div></div>';
      stage.appendChild(panel);
      var times = [], waiting = false, ready = false, t0 = 0, round = 0, alive = true, timer = null;
      var big = panel.querySelector('#rcBig'), sub = panel.querySelector('#rcSub');

      function paint(bg) { panel.style.background = bg; }
      function startRound() {
        if (round >= 5) { finish(); return; }
        waiting = true; ready = false;
        paint('#1B1B26');
        big.textContent = 'استنى…';
        sub.textContent = 'محاولة ' + (round + 1) + ' من ٥';
        var delay = 900 + Math.random() * 2200;
        timer = setTimeout(function () {
          ready = true; t0 = performance.now();
          paint('#3DDC97'); big.textContent = 'اضغط!'; sub.textContent = '';
          api.sound('ok');
        }, delay);
      }
      function finish() {
        alive = false;
        var best = Math.min.apply(null, times);
        var avg = times.reduce(function (a, b) { return a + b; }, 0) / times.length;
        api.done(Math.max(0, Math.round(1000 - avg)), { msg: 'متوسطك ' + Math.round(avg) + ' مللي ثانية • أسرع محاولة ' + Math.round(best) + ' مللي' });
      }
      panel.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (!alive) return;
        if (!waiting && !ready) { startRound(); return; }
        if (waiting && !ready) {
          clearTimeout(timer); waiting = false;
          paint('#FF5C5C'); big.textContent = 'بدّأت بدري!'; sub.textContent = 'اضغط للمحاولة من جديد';
          api.sound('bad');
          return;
        }
        if (ready) {
          var ms = performance.now() - t0;
          times.push(ms); round++;
          waiting = false; ready = false;
          paint('#0E2A1C'); big.textContent = Math.round(ms) + ' مللي';
          sub.textContent = round < 5 ? 'جاهز للمحاولة اللي بعدها…' : 'خلصنا';
          api.score(Math.max(0, Math.round(1000 - ms)));
          setTimeout(function () { if (alive) { if (round >= 5) finish(); else startRound(); } }, 850);
        }
      });
      SG.keys({ ' ': function () { panel.dispatchEvent(new Event('pointerdown')); } });
      api.hud({ label: 'النتيجة', extra: 1 });
      api.hint('اضغط أول ما المربع يبقى أخضر');
    }
  });
})();
