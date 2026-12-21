/* Stoper Games — puzzle engines */
(function () {
  'use strict';
  var SG = window.SG, el = SG.el, clamp = SG.clamp;

  function btn(label, cls, fn) {
    var b = el('button', cls || 'btn btn-ghost btn-sm', label);
    b.type = 'button';
    if (fn) b.onclick = fn;
    return b;
  }

  /* ============================ 2048 ============================ */
  SG.register({
    id: 'g2048',
    mount: function (stage, api) {
      var N = 4;
      var wrap = el('div');
      wrap.style.cssText = 'width:min(440px,100%);position:relative';
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:var(--card);padding:10px;border-radius:18px;border:1px solid var(--line);aspect-ratio:1';
      wrap.appendChild(grid);
      stage.appendChild(wrap);
      var cells = [];
      for (var i = 0; i < N * N; i++) {
        var c = el('div');
        c.style.cssText = 'border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:clamp(16px,4.4vw,26px);background:rgba(255,255,255,.04);transition:transform .12s,background .12s;user-select:none';
        cells.push(c); grid.appendChild(c);
      }
      var COL = {
        2: ['#2A2F3D', '#C7D0E2'], 4: ['#353C4E', '#DCE3F2'], 8: ['#4B5568', '#FFFFFF'],
        16: ['#6A7791', '#FFFFFF'], 32: ['#8E6A3C', '#FFFFFF'], 64: ['#B57A2E', '#FFFFFF'],
        128: ['#E09A2B', '#1A1200'], 256: ['#F2B03D', '#1A1200'], 512: ['#F5C542', '#1A1200'],
        1024: ['#FF9E00', '#FFFFFF'], 2048: ['#FF6B3D', '#FFFFFF'], 4096: ['#FF4D6D', '#FFFFFF']
      };
      var board, score, alive, won;

      function reset() {
        board = new Array(16).fill(0); score = 0; alive = true; won = false;
        add(); add(); draw(); api.score(0);
      }
      function add() {
        var free = [];
        board.forEach(function (v, i) { if (!v) free.push(i); });
        if (!free.length) return;
        var i = free[Math.floor(Math.random() * free.length)];
        board[i] = Math.random() < .9 ? 2 : 4;
      }
      function draw() {
        board.forEach(function (v, i) {
          var c = cells[i];
          if (!v) { c.textContent = ''; c.style.background = 'rgba(255,255,255,.04)'; c.style.color = 'transparent'; return; }
          var col = COL[v] || ['#FF4D6D', '#fff'];
          c.textContent = v;
          c.style.background = col[0]; c.style.color = col[1];
          c.style.transform = 'scale(1)';
        });
      }
      function move(dir) {
        if (!alive) return;
        var moved = false, gained = 0;
        var rows = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]];
        var lines = [];
        if (dir === 'left' || dir === 'right') lines = rows;
        else for (var c = 0; c < 4; c++) lines.push([c, c + 4, c + 8, c + 12]);
        lines.forEach(function (line) {
          var vals = line.map(function (i) { return board[i]; }).filter(function (v) { return v; });
          if (dir === 'right' || dir === 'down') vals.reverse();
          var out = [];
          for (var i = 0; i < vals.length; i++) {
            if (vals[i] === vals[i + 1]) { out.push(vals[i] * 2); gained += vals[i] * 2; i++; }
            else out.push(vals[i]);
          }
          while (out.length < 4) out.push(0);
          if (dir === 'right' || dir === 'down') out.reverse();
          line.forEach(function (idx, k) {
            if (board[idx] !== out[k]) moved = true;
            board[idx] = out[k];
          });
        });
        if (!moved) return;
        score += gained; api.score(score);
        api.sound(gained ? 'ok' : 'click');
        add(); draw();
        if (!won && board.indexOf(2048) > -1) { won = true; SG.confetti(60); api.toast && api.toast('وصلت ٢٠٤٨!'); }
        if (!canMove()) { alive = false; api.done(score, { msg: 'أكبر رقم عندك ' + Math.max.apply(null, board) }); }
      }
      function canMove() {
        for (var i = 0; i < 16; i++) {
          if (!board[i]) return true;
          if (i % 4 < 3 && board[i] === board[i + 1]) return true;
          if (i < 12 && board[i] === board[i + 4]) return true;
        }
        return false;
      }
      SG.keys({
        ArrowLeft: function () { move('left'); }, ArrowRight: function () { move('right'); },
        ArrowUp: function () { move('up'); }, ArrowDown: function () { move('down'); },
        a: function () { move('left'); }, d: function () { move('right'); },
        w: function () { move('up'); }, s: function () { move('down'); }
      });
      SG.swipe(wrap, move);
      SG.pad(stage, [
        { label: '◀', down: function () { move('left'); } },
        { label: '▲', down: function () { move('up'); } },
        { label: '▼', down: function () { move('down'); } },
        { label: '▶', down: function () { move('right'); } }
      ]);
      reset();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('الأسهم أو اسحب • اجمع الأرقام المتشابهة للوصول إلى ٢٠٤٨');
    }
  });

  /* ============================ MEMORY ============================ */
  SG.register({
    id: 'memory',
    mount: function (stage, api) {
      var ICONS = ['🍎', '🌙', '⚡', '🎧', '🚀', '🌵', '🐟', '🔑', '🍩', '🎈', '⭐', '🧩'];
      var level = 1, pairs = 6, moves = 0, matched = 0, first = null, lock = false, alive = true, score = 0;
      var board = el('div');
      board.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:min(460px,100%)';
      stage.appendChild(board);
      var info = el('div', 'kv');
      stage.appendChild(info);

      function build() {
        pairs = Math.min(12, 5 + level);
        var cols = pairs <= 6 ? 4 : pairs <= 8 ? 4 : 5;
        board.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
        var deck = [];
        for (var i = 0; i < pairs; i++) { deck.push(ICONS[i % ICONS.length]); deck.push(ICONS[i % ICONS.length]); }
        SG.shuffle(deck);
        board.innerHTML = '';
        moves = 0; matched = 0; first = null; lock = false;
        info.innerHTML = '<span>الحركات: <b id="mv">0</b></span><span>الأزواج: <b id="pr">0/' + pairs + '</b></span><span>المستوى: <b>' + level + '</b></span>';
        deck.forEach(function (ic) {
          var card = el('button');
          card.type = 'button';
          card.style.cssText = 'aspect-ratio:1;border-radius:14px;border:1px solid var(--line2);background:var(--card);display:grid;place-items:center;font-size:clamp(22px,6vw,32px);transition:transform .18s,background .18s;position:relative;overflow:hidden';
          card.dataset.ic = ic;
          card.innerHTML = '<span style="opacity:0;transform:scale(.6);transition:.18s">' + ic + '</span>';
          card.addEventListener('click', function () { flip(card); });
          board.appendChild(card);
        });
      }
      function flip(card) {
        if (lock || !alive || card.classList.contains('done') || card === first) return;
        var sp = card.querySelector('span');
        sp.style.opacity = 1; sp.style.transform = 'scale(1)';
        card.style.background = 'var(--card2)';
        api.sound('click');
        if (!first) { first = card; return; }
        moves++;
        var mv = document.getElementById('mv'); if (mv) mv.textContent = moves;
        if (first.dataset.ic === card.dataset.ic) {
          first.classList.add('done'); card.classList.add('done');
          first.style.borderColor = 'var(--accent)'; card.style.borderColor = 'var(--accent)';
          matched++;
          score += 30; api.score(score);
          api.sound('ok');
          var pr = document.getElementById('pr'); if (pr) pr.textContent = matched + '/' + pairs;
          first = null;
          if (matched === pairs) {
            score += 60; api.score(score);
            level++;
            setTimeout(function () {
              if (!alive) return;
              if (level > 4) { alive = false; api.done(score, { win: true, msg: 'خلّصت ٤ مستويات في ' + moves + ' حركة' }); }
              else { SG.toast('المستوى ' + level); build(); }
            }, 520);
          }
        } else {
          lock = true;
          var a = first, b = card;
          setTimeout(function () {
            [a, b].forEach(function (c) {
              if (!c || c.classList.contains('done')) return;
              var s = c.querySelector('span');
              s.style.opacity = 0; s.style.transform = 'scale(.6)';
              c.style.background = 'var(--card)';
            });
            first = null; lock = false;
          }, 620);
          score = Math.max(0, score - 5); api.score(score);
        }
      }
      build();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اقلب بطاقتين متطابقتين • كل غلطة تنقص ٥');
    }
  });

  /* ============================ SLIDING PUZZLE ============================ */
  SG.register({
    id: 'sliding',
    mount: function (stage, api) {
      var N = 4;
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:min(420px,100%);background:var(--card);padding:8px;border-radius:18px;border:1px solid var(--line);aspect-ratio:1';
      stage.appendChild(grid);
      var tiles = [], order = [], moves = 0, alive = true;

      function build() {
        order = [];
        for (var i = 1; i < N * N; i++) order.push(i);
        order.push(0);
        // shuffle by legal moves
        var blank = 15;
        for (var k = 0; k < 400; k++) {
          var nb = neighbors(blank);
          var pick = nb[Math.floor(Math.random() * nb.length)];
          order[blank] = order[pick]; order[pick] = 0; blank = pick;
        }
        render(); moves = 0; api.score(0);
        var info = document.getElementById('slvInfo');
        if (info) info.innerHTML = 'حركات: <b id="slvMv">0</b>';
      }
      function neighbors(i) {
        var x = i % N, y = Math.floor(i / N), out = [];
        if (x > 0) out.push(i - 1);
        if (x < N - 1) out.push(i + 1);
        if (y > 0) out.push(i - N);
        if (y < N - 1) out.push(i + N);
        return out;
      }
      function render() {
        grid.innerHTML = '';
        order.forEach(function (v, i) {
          var b = el('button');
          b.type = 'button';
          b.style.cssText = 'aspect-ratio:1;border-radius:12px;font-size:clamp(15px,4vw,22px);font-weight:900;transition:transform .12s,background .12s;' +
            (v ? 'background:linear-gradient(135deg,var(--card2),var(--card));border:1px solid var(--line2);color:var(--text)' : 'background:transparent;border:1px dashed var(--line)');
          b.textContent = v || '';
          if (v) b.addEventListener('click', function () { tap(i); });
          grid.appendChild(b);
        });
      }
      function tap(i) {
        if (!alive) return;
        var blank = order.indexOf(0);
        if (neighbors(blank).indexOf(i) === -1) return;
        order[blank] = order[i]; order[i] = 0;
        moves++; api.score(moves); api.sound('click');
        var mv = document.getElementById('slvMv'); if (mv) mv.textContent = moves;
        render();
        var done = order.every(function (v, k) { return v === (k === N * N - 1 ? 0 : k + 1); });
        if (done) {
          alive = false;
          var sc = Math.max(50, 900 - moves * 6);
          api.score(sc);
          api.done(sc, { win: true, msg: 'خلصتها في ' + moves + ' حركة' });
        }
      }
      SG.keys({
        ArrowUp: function () { shift('down'); }, ArrowDown: function () { shift('up'); },
        ArrowLeft: function () { shift('right'); }, ArrowRight: function () { shift('left'); }
      });
      function shift(dir) {
        var blank = order.indexOf(0);
        var bx = blank % N, by = Math.floor(blank / N);
        var t = -1;
        if (dir === 'up' && by < N - 1) t = blank + N;
        if (dir === 'down' && by > 0) t = blank - N;
        if (dir === 'left' && bx < N - 1) t = blank + 1;
        if (dir === 'right' && bx > 0) t = blank - 1;
        if (t > -1) tap(t);
      }
      var info = el('div', 'kv'); info.id = 'slvInfo'; info.innerHTML = 'حركات: <b id="slvMv">0</b>';
      stage.appendChild(info);
      build();
      api.hud({ label: 'الحركات', extra: 1 });
      api.hint('رتّب الأرقام من ١ إلى ١٥ • اضغط القطعة المجاورة للفراغ');
    }
  });

  /* ============================ MINESWEEPER ============================ */
  SG.register({
    id: 'mines',
    mount: function (stage, api) {
      var N = 9, MINES = 10;
      var wrap = el('div');
      wrap.style.cssText = 'width:min(460px,100%)';
      var bar = el('div', 'kv');
      bar.style.marginBottom = '10px';
      bar.innerHTML = '<span>ألغام: <b>' + MINES + '</b></span><span>الوقت: <b id="msT">0</b></span><span>مكشوف: <b id="msR">0</b></span>';
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(9,1fr);gap:4px;background:var(--card);padding:6px;border-radius:14px;border:1px solid var(--line)';
      wrap.appendChild(bar); wrap.appendChild(grid);
      stage.appendChild(wrap);

      var cells = [], mines = [], revealed = 0, flags = 0, started = false, alive = true, t = 0;
      var NUMCOL = ['', '#4F8BFF', '#3DDC97', '#FF5C5C', '#A855F7', '#FF9E00', '#38E1FF', '#F5C542', '#FF4D6D'];

      function reset() {
        grid.innerHTML = ''; cells = []; mines = []; revealed = 0; flags = 0; started = false; alive = true; t = 0;
        for (var i = 0; i < N * N; i++) {
          var b = el('button');
          b.type = 'button';
          b.style.cssText = 'aspect-ratio:1;border-radius:7px;background:var(--card2);border:1px solid var(--line2);font-size:clamp(11px,3.4vw,16px);font-weight:900;display:grid;place-items:center;transition:background .12s';
          b.dataset.i = i;
          attach(b, i);
          cells.push(b); grid.appendChild(b);
        }
        var ms = document.getElementById('msT'); if (ms) ms.textContent = '0';
        var mr = document.getElementById('msR'); if (mr) mr.textContent = '0';
        api.score(0);
      }
      function attach(b, i) {
        var timer = null, long = false;
        b.addEventListener('pointerdown', function (e) {
          long = false;
          timer = setTimeout(function () { long = true; flag(i); }, 380);
        });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
          b.addEventListener(ev, function () { clearTimeout(timer); });
        });
        b.addEventListener('click', function (e) {
          e.preventDefault();
          if (long) { long = false; return; }
          reveal(i);
        });
        b.addEventListener('contextmenu', function (e) { e.preventDefault(); flag(i); });
      }
      function plant(seed) {
        var pool = [];
        for (var i = 0; i < N * N; i++) if (i !== seed) pool.push(i);
        SG.shuffle(pool);
        mines = pool.slice(0, MINES);
      }
      function count(i) {
        var x = i % N, y = Math.floor(i / N), n = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= N || ny >= N || (!dx && !dy)) continue;
          if (mines.indexOf(ny * N + nx) > -1) n++;
        }
        return n;
      }
      function flag(i) {
        if (!alive || cells[i].dataset.open) return;
        if (cells[i].dataset.flag) {
          cells[i].dataset.flag = ''; cells[i].textContent = ''; cells[i].style.color = '';
          flags--;
        } else {
          cells[i].dataset.flag = '1'; cells[i].textContent = '⚑'; cells[i].style.color = '#FF5C5C';
          flags++;
        }
        api.sound('click');
      }
      function reveal(i) {
        if (!alive || cells[i].dataset.open || cells[i].dataset.flag) return;
        if (!started) { started = true; plant(i); }
        if (mines.indexOf(i) > -1) { boom(); return; }
        var stack = [i];
        while (stack.length) {
          var k = stack.pop();
          if (cells[k].dataset.open || cells[k].dataset.flag) continue;
          cells[k].dataset.open = '1';
          cells[k].style.background = 'rgba(255,255,255,.07)';
          cells[k].style.borderColor = 'var(--line)';
          revealed++;
          var n = count(k);
          if (n) { cells[k].textContent = n; cells[k].style.color = NUMCOL[n]; }
          else {
            var x = k % N, y = Math.floor(k / N);
            for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
              var nx = x + dx, ny = y + dy;
              if (nx >= 0 && ny >= 0 && nx < N && ny < N) stack.push(ny * N + nx);
            }
          }
        }
        api.score(revealed * 10);
        var mr = document.getElementById('msR'); if (mr) mr.textContent = revealed;
        api.sound('click');
        if (revealed === N * N - MINES) {
          alive = false;
          var sc = Math.max(100, 1000 - t * 4);
          api.score(sc);
          api.done(sc, { win: true, msg: 'خلصت الشبكة في ' + t + ' ثانية' });
        }
      }
      function boom() {
        alive = false;
        mines.forEach(function (m) { cells[m].textContent = '💥'; cells[m].style.background = 'rgba(255,92,92,.25)'; });
        api.sound('bad');
        api.done(revealed * 10, { msg: 'دوست على لغم' });
      }
      SG.every(1000, function () {
        if (!alive || !started) return;
        t++;
        var ms = document.getElementById('msT'); if (ms) ms.textContent = t;
      });
      reset();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط لكشف مربع • اضغط مطوّلًا (أو كليك يمين) لتعليم لغم');
    }
  });

  /* ============================ SUDOKU ============================ */
  SG.register({
    id: 'sudoku',
    mount: function (stage, api) {
      var board = [], fixed = [], sel = -1, mistakes = 0, alive = true, t = 0, filled = 0;
      var wrap = el('div');
      wrap.style.cssText = 'width:min(470px,100%)';
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(9,1fr);gap:0;background:var(--line2);border:2px solid var(--line2);border-radius:12px;overflow:hidden;aspect-ratio:1';
      var pad = el('div');
      pad.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px';
      wrap.appendChild(grid); wrap.appendChild(pad);
      stage.appendChild(wrap);
      var bar = el('div', 'kv'); bar.style.marginBottom = '10px';
      bar.innerHTML = '<span>الوقت: <b id="sdT">0</b></span><span>الأخطاء: <b id="sdM">0</b></span><span>الفراغات: <b id="sdE">0</b></span>';
      wrap.insertBefore(bar, grid);

      function solveCount(b, limit) {
        var idx = b.indexOf(0);
        if (idx === -1) return 1;
        var count = 0, x = idx % 9, y = Math.floor(idx / 9);
        for (var v = 1; v <= 9; v++) {
          if (!ok(b, x, y, v)) continue;
          b[idx] = v;
          count += solveCount(b, limit - count);
          b[idx] = 0;
          if (count >= limit) break;
        }
        return count;
      }
      function ok(b, x, y, v) {
        for (var i = 0; i < 9; i++) {
          if (b[y * 9 + i] === v || b[i * 9 + x] === v) return false;
        }
        var bx = Math.floor(x / 3) * 3, by = Math.floor(y / 3) * 3;
        for (var dy = 0; dy < 3; dy++) for (var dx = 0; dx < 3; dx++) {
          if (b[(by + dy) * 9 + bx + dx] === v) return false;
        }
        return true;
      }
      function generate(holes) {
        var b = new Array(81).fill(0);
        (function fill(i) {
          if (i === 81) return true;
          var nums = SG.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
          for (var k = 0; k < 9; k++) {
            var x = i % 9, y = Math.floor(i / 9);
            if (ok(b, x, y, nums[k])) {
              b[i] = nums[k];
              if (fill(i + 1)) return true;
              b[i] = 0;
            }
          }
          return false;
        })(0);
        var puzzle = b.slice(), removed = 0, order = SG.shuffle(Array.from({ length: 81 }, function (_, i) { return i; }));
        for (var j = 0; j < order.length && removed < holes; j++) {
          var idx = order[j], keep = puzzle[idx];
          puzzle[idx] = 0;
          var copy = puzzle.slice();
          if (solveCount(copy, 2) !== 1) { puzzle[idx] = keep; }
          else removed++;
        }
        return { puzzle: puzzle, solution: b };
      }
      function build() {
        var gen = generate(45);
        board = gen.puzzle.slice();
        fixed = board.map(function (v) { return !!v; });
        sel = -1; mistakes = 0; t = 0; filled = 0; alive = true;
        render(); renderPad(); updateBar();
        api.score(0);
      }
      function updateBar() {
        document.getElementById('sdM').textContent = mistakes;
        document.getElementById('sdE').textContent = board.filter(function (v) { return !v; }).length;
      }
      function render() {
        grid.innerHTML = '';
        var sx = sel >= 0 ? sel % 9 : -1, sy = sel >= 0 ? Math.floor(sel / 9) : -1;
        board.forEach(function (v, i) {
          var x = i % 9, y = Math.floor(i / 9);
          var cell = el('button');
          cell.type = 'button';
          var same = sel >= 0 && v && v === board[sel];
          var hl = sel >= 0 && (x === sx || y === sy || (Math.floor(x / 3) === Math.floor(sx / 3) && Math.floor(y / 3) === Math.floor(sy / 3)));
          var borders = 'border-right:1px solid var(--line);border-bottom:1px solid var(--line);';
          if (x % 3 === 2) borders += 'border-right:2px solid var(--line2);';
          if (y % 3 === 2) borders += 'border-bottom:2px solid var(--line2);';
          cell.style.cssText = 'aspect-ratio:1;display:grid;place-items:center;font-size:clamp(13px,3.8vw,20px);font-weight:900;' + borders +
            'background:' + (i === sel ? 'var(--accent-soft)' : same ? 'rgba(201,255,61,.08)' : hl ? 'rgba(255,255,255,.04)' : 'var(--card)') + ';' +
            'color:' + (fixed[i] ? 'var(--text)' : v ? 'var(--accent)' : 'var(--muted2)');
          cell.textContent = v || '';
          cell.addEventListener('click', function () { sel = i; render(); });
          grid.appendChild(cell);
        });
      }
      function renderPad() {
        pad.innerHTML = '';
        for (var v = 1; v <= 9; v++) {
          (function (v) {
            var b = btn(String(v), 'btn btn-ghost btn-sm', function () { put(v); });
            b.style.height = '46px'; b.style.fontSize = '18px';
            pad.appendChild(b);
          })(v);
        }
        var er = btn('مسح', 'btn btn-ghost btn-sm', function () { put(0); });
        er.style.height = '46px'; pad.appendChild(er);
      }
      function put(v) {
        if (!alive || sel < 0 || fixed[sel]) { api.sound('bad'); return; }
        if (v === 0) { board[sel] = 0; render(); updateBar(); return; }
        var x = sel % 9, y = Math.floor(sel / 9);
        if (!ok(board, x, y, v)) {
          mistakes++; api.sound('bad');
          var cellEl = grid.children[sel];
          if (cellEl) { cellEl.style.background = 'rgba(255,92,92,.25)'; setTimeout(function () { render(); }, 260); }
          updateBar();
          if (mistakes >= 5) { alive = false; api.done(0, { msg: '٥ أخطاء — جرّب لغز جديد' }); }
          return;
        }
        board[sel] = v; api.sound('ok');
        api.score(Math.max(0, 500 - mistakes * 60 - Math.floor(t / 2)));
        render(); updateBar();
        if (board.indexOf(0) === -1) {
          alive = false;
          var sc = Math.max(100, 1200 - t * 6 - mistakes * 80);
          api.score(sc);
          api.done(sc, { win: true, msg: 'خلصت اللغز في ' + t + ' ثانية' });
        }
      }
      SG.keys({
        '1': function () { put(1); }, '2': function () { put(2); }, '3': function () { put(3); },
        '4': function () { put(4); }, '5': function () { put(5); }, '6': function () { put(6); },
        '7': function () { put(7); }, '8': function () { put(8); }, '9': function () { put(9); },
        Backspace: function () { put(0); }
      });
      SG.every(1000, function () {
        if (!alive) return;
        t++;
        var e = document.getElementById('sdT'); if (e) e.textContent = t;
      });
      build();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اختار خانة وبعدين الرقم • الأخطاء محدودة بـ٥');
    }
  });

  /* ============================ CONNECT FOUR ============================ */
  SG.register({
    id: 'connect4',
    mount: function (stage, api) {
      var COLS = 7, ROWS = 6;
      var wrap = el('div');
      wrap.style.cssText = 'width:min(470px,100%)';
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);gap:6px;background:var(--card);padding:8px;border-radius:16px;border:1px solid var(--line2)';
      var bar = el('div', 'kv'); bar.style.marginBottom = '10px';
      bar.innerHTML = '<span>أنت <b style="color:#C9FF3D">أصفر</b></span><span id="c4state">دورك</span>';
      wrap.appendChild(bar); wrap.appendChild(grid);
      stage.appendChild(wrap);
      var two = el('div'); two.style.marginTop = '10px';
      var toggle = btn('لاعبان على نفس الجهاز', 'btn btn-ghost btn-sm', function () {
        vsAI = !vsAI;
        toggle.textContent = vsAI ? 'لاعبان على نفس الجهاز' : 'العب ضد الكمبيوتر';
        reset();
      });
      two.appendChild(toggle); stage.appendChild(two);

      var board, turn, over, vsAI = true, score = 0;

      function reset() {
        board = [];
        for (var i = 0; i < COLS * ROWS; i++) board.push(0);
        turn = 1; over = false; score = 0; api.score(0);
        render(); setState('دورك');
      }
      function setState(t) { var s = document.getElementById('c4state'); if (s) s.textContent = t; }
      function render() {
        grid.innerHTML = '';
        for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
          var v = board[y * COLS + x];
          var d = el('div');
          d.style.cssText = 'aspect-ratio:1;border-radius:50%;background:' + (v === 1 ? '#C9FF3D' : v === 2 ? '#FF5C5C' : 'rgba(255,255,255,.06)') + ';box-shadow:inset 0 -3px 6px rgba(0,0,0,.25)';
          grid.appendChild(d);
        }
      }
      grid.addEventListener('click', function (e) {
        if (over) return;
        var r = grid.getBoundingClientRect();
        var x = clamp(Math.floor((e.clientX - r.left) / r.width * COLS), 0, COLS - 1);
        play(x);
      });
      function drop(x) {
        for (var y = ROWS - 1; y >= 0; y--) if (!board[y * COLS + x]) return y;
        return -1;
      }
      function play(x) {
        if (over || (vsAI && turn !== 1)) return;
        var y = drop(x);
        if (y < 0) return;
        board[y * COLS + x] = turn;
        api.sound('pop');
        render();
        var w = winner(board);
        if (w) { end(w); return; }
        turn = turn === 1 ? 2 : 1;
        if (vsAI) { setState('الكمبيوتر بيفكر…'); setTimeout(aiMove, 320); }
        else setState(turn === 1 ? 'دور الأصفر' : 'دور الأحمر');
      }
      function aiMove() {
        if (over) return;
        var best = -1, bestScore = -1e9;
        for (var x = 0; x < COLS; x++) {
          var y = drop(x);
          if (y < 0) continue;
          board[y * COLS + x] = 2;
          var s = -search(board, 3, 1);
          board[y * COLS + x] = 0;
          if (s > bestScore) { bestScore = s; best = x; }
        }
        if (best < 0) return;
        var y2 = drop(best);
        board[y2 * COLS + best] = 2;
        api.sound('click');
        render();
        var w = winner(board);
        if (w) { end(w); return; }
        turn = 1; setState('دورك');
      }
      function search(b, depth, who) {
        var w = winner(b);
        if (w) return w === 2 ? 100000 + depth : w === 1 ? -100000 - depth : 0;
        if (depth === 0 || b.indexOf(0) === -1) return evaluate(b);
        var best = who === 2 ? -1e9 : 1e9;
        for (var x = 0; x < COLS; x++) {
          var y = -1;
          for (var yy = ROWS - 1; yy >= 0; yy--) if (!b[yy * COLS + x]) { y = yy; break; }
          if (y < 0) continue;
          b[y * COLS + x] = who;
          var s = search(b, depth - 1, who === 2 ? 1 : 2);
          b[y * COLS + x] = 0;
          if (who === 2 ? s > best : s < best) best = s;
        }
        return best;
      }
      function evaluate(b) {
        var s = 0;
        for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
          var v = b[y * COLS + x];
          if (!v) continue;
          var val = (v === 2 ? 1 : -1);
          if (y === 2 || y === 3) s += val * 2;
          if (x === 3) s += val * 2;
        }
        return s;
      }
      function winner(b) {
        function at(x, y) { return x < 0 || y < 0 || x >= COLS || y >= ROWS ? 0 : b[y * COLS + x]; }
        for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
          var v = at(x, y);
          if (!v) continue;
          if (at(x + 1, y) === v && at(x + 2, y) === v && at(x + 3, y) === v) return v;
          if (at(x, y + 1) === v && at(x, y + 2) === v && at(x, y + 3) === v) return v;
          if (at(x + 1, y + 1) === v && at(x + 2, y + 2) === v && at(x + 3, y + 3) === v) return v;
          if (at(x - 1, y + 1) === v && at(x - 2, y + 2) === v && at(x - 3, y + 3) === v) return v;
        }
        return b.indexOf(0) === -1 ? 3 : 0;
      }
      function end(w) {
        over = true;
        if (w === 3) { setState('تعادل'); api.done(score, { msg: 'تعادل' }); return; }
        if (w === 1) { score = 500; api.score(score); setState('كسبت!'); api.done(score, { win: true, msg: 'كسبت الكمبيوتر' }); }
        else { setState('الكمبيوتر كسب'); api.done(0, { msg: 'الكمبيوتر كسب — جرّب تاني' }); }
      }
      reset();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط عمود لإسقاط قطعتك • ٤ في صف = فوز');
    }
  });

  /* ============================ MATCH 3 ============================ */
  SG.register({
    id: 'match3',
    mount: function (stage, api) {
      var N = 8, KINDS = ['#FF6FB5', '#38E1FF', '#C9FF3D', '#F5C542', '#A855F7', '#FF9E00'];
      var wrap = el('div');
      wrap.style.cssText = 'width:min(440px,100%)';
      var bar = el('div', 'kv'); bar.style.marginBottom = '10px';
      bar.innerHTML = '<span>الحركات: <b id="m3mv">30</b></span><span>الهدف: <b>1000</b></span>';
      var grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);gap:4px;background:var(--card);padding:6px;border-radius:16px;border:1px solid var(--line);aspect-ratio:1;touch-action:none';
      wrap.appendChild(bar); wrap.appendChild(grid);
      stage.appendChild(wrap);
      var b = [], moves = 30, score = 0, alive = true, busy = false, sel = -1;

      function idx(x, y) { return y * N + x; }
      function rand() { return Math.floor(Math.random() * KINDS.length); }
      function init() {
        b = [];
        for (var i = 0; i < N * N; i++) b.push(rand());
        // remove initial matches
        for (var guard = 0; guard < 40; guard++) {
          var m = findMatches();
          if (!m.length) break;
          m.forEach(function (i) { b[i] = rand(); });
        }
        moves = 30; score = 0; alive = true; sel = -1;
        render(); updateBar(); api.score(0);
      }
      function updateBar() {
        var mv = document.getElementById('m3mv'); if (mv) mv.textContent = moves;
      }
      function render() {
        grid.innerHTML = '';
        b.forEach(function (v, i) {
          var d = el('div');
          var isSel = i === sel;
          d.style.cssText = 'aspect-ratio:1;border-radius:9px;background:' + KINDS[v] + ';opacity:' + (v < 0 ? 0 : 1) + ';transition:transform .14s,opacity .14s;' + (isSel ? 'transform:scale(.86);box-shadow:0 0 0 2px #fff inset;' : '');
          d.dataset.i = i;
          grid.appendChild(d);
        });
      }
      function findMatches() {
        var out = {};
        for (var y = 0; y < N; y++) {
          var run = 1;
          for (var x = 1; x <= N; x++) {
            var cur = x < N ? b[idx(x, y)] : -99;
            var prev = b[idx(x - 1, y)];
            if (cur === prev && prev >= 0) run++;
            else { if (run >= 3) for (var k = 1; k <= run; k++) out[idx(x - k, y)] = 1; run = 1; }
          }
        }
        for (var x2 = 0; x2 < N; x2++) {
          var run2 = 1;
          for (var y2 = 1; y2 <= N; y2++) {
            var cur2 = y2 < N ? b[idx(x2, y2)] : -99;
            var prev2 = b[idx(x2, y2 - 1)];
            if (cur2 === prev2 && prev2 >= 0) run2++;
            else { if (run2 >= 3) for (var k2 = 1; k2 <= run2; k2++) out[idx(x2, y2 - k2)] = 1; run2 = 1; }
          }
        }
        return Object.keys(out).map(Number);
      }
      function gravity() {
        for (var x = 0; x < N; x++) {
          var col = [];
          for (var y = N - 1; y >= 0; y--) if (b[idx(x, y)] >= 0) col.push(b[idx(x, y)]);
          while (col.length < N) col.push(rand());
          for (var y2 = N - 1, k = 0; y2 >= 0; y2--, k++) b[idx(x, y2)] = col[k];
        }
      }
      function resolve() {
        var m = findMatches();
        if (!m.length) { busy = false; return; }
        var gained = m.length * 20;
        score += gained; api.score(score);
        m.forEach(function (i) { b[i] = -1; });
        render(); api.sound('pop');
        setTimeout(function () {
          gravity(); render();
          setTimeout(resolve, 120);
        }, 140);
      }
      function trySwap(a, c) {
        if (busy || !alive) return;
        var tmp = b[a]; b[a] = b[c]; b[c] = tmp;
        if (!findMatches().length) {
          b[c] = b[a]; b[a] = tmp;
          api.sound('bad'); render();
          return;
        }
        busy = true; moves--; updateBar(); render(); api.sound('click');
        setTimeout(function () {
          resolve();
          setTimeout(function () {
            if (moves <= 0 && alive) {
              alive = false;
              api.done(score, { msg: score >= 1000 ? 'عدّيت الهدف!' : 'هدفك كان ١٠٠٠' });
            }
          }, 400);
        }, 120);
      }
      grid.addEventListener('pointerdown', function (e) {
        var t = e.target.closest('[data-i]');
        if (!t || busy || !alive) return;
        var i = +t.dataset.i;
        if (sel < 0) { sel = i; render(); return; }
        if (sel === i) { sel = -1; render(); return; }
        var sx = sel % N, sy = Math.floor(sel / N), tx = i % N, ty = Math.floor(i / N);
        if (Math.abs(sx - tx) + Math.abs(sy - ty) === 1) { var a = sel; sel = -1; trySwap(a, i); }
        else { sel = i; render(); }
      });
      init();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط قطعتين متجاورتين لتبديلهما • ٣٠ حركة');
    }
  });

  /* ============================ MAZE ============================ */
  SG.register({
    id: 'maze',
    mount: function (stage, api) {
      var CW = 21, CH = 21, CELL = 20, W = CW * CELL, H = CH * CELL;
      var o = SG.canvas(stage, W, H, { maxWidth: 460 });
      var c = o.ctx;
      var cells, px, py, alive = true, t = 0, won = false, moves = 0;

      function gen() {
        cells = [];
        for (var i = 0; i < CW * CH; i++) cells.push(1);
        var stack = [[1, 1]];
        cells[1 * CW + 1] = 0;
        while (stack.length) {
          var cur = stack[stack.length - 1];
          var x = cur[0], y = cur[1];
          var dirs = SG.shuffle([[0, -2], [0, 2], [-2, 0], [2, 0]]);
          var moved = false;
          for (var d = 0; d < dirs.length; d++) {
            var nx = x + dirs[d][0], ny = y + dirs[d][1];
            if (nx > 0 && ny > 0 && nx < CW - 1 && ny < CH - 1 && cells[ny * CW + nx] === 1) {
              cells[(y + dirs[d][1] / 2) * CW + (x + dirs[d][0] / 2)] = 0;
              cells[ny * CW + nx] = 0;
              stack.push([nx, ny]); moved = true; break;
            }
          }
          if (!moved) stack.pop();
        }
        cells[(CH - 2) * CW + (CW - 2)] = 0;
      }
      function move(d) {
        if (!alive || won) return;
        var nx = px, ny = py;
        if (d === 'up') ny--;
        if (d === 'down') ny++;
        if (d === 'left') nx--;
        if (d === 'right') nx++;
        if (nx < 0 || ny < 0 || nx >= CW || ny >= CH) return;
        if (cells[ny * CW + nx] === 1) return;
        px = nx; py = ny; moves++;
        if (px === CW - 2 && py === CH - 2) {
          won = true;
          var sc = Math.max(80, 800 - t * 8 - moves);
          api.score(sc);
          api.done(sc, { win: true, msg: 'خرجت في ' + t + ' ثانية و' + moves + ' حركة' });
        }
      }
      SG.keys({
        ArrowUp: function () { move('up'); }, ArrowDown: function () { move('down'); },
        ArrowLeft: function () { move('left'); }, ArrowRight: function () { move('right'); },
        w: function () { move('up'); }, s: function () { move('down'); },
        a: function () { move('left'); }, d: function () { move('right'); }
      });
      SG.swipe(o.cv, move);
      SG.pad(stage, [
        { label: '◀', down: function () { move('left'); } },
        { label: '▲', down: function () { move('up'); } },
        { label: '▼', down: function () { move('down'); } },
        { label: '▶', down: function () { move('right'); } }
      ]);
      function draw() {
        c.fillStyle = '#08080C'; c.fillRect(0, 0, W, H);
        for (var y = 0; y < CH; y++) for (var x = 0; x < CW; x++) {
          if (cells[y * CW + x] === 1) {
            c.fillStyle = '#1A1F2B';
            c.fillRect(x * CELL, y * CELL, CELL, CELL);
          }
        }
        c.fillStyle = 'rgba(201,255,61,.35)';
        c.fillRect((CW - 2) * CELL + 4, (CH - 2) * CELL + 4, CELL - 8, CELL - 8);
        c.save();
        c.shadowColor = '#C9FF3D'; c.shadowBlur = 16;
        c.fillStyle = '#C9FF3D';
        c.beginPath(); c.arc(px * CELL + CELL / 2, py * CELL + CELL / 2, CELL * .34, 0, 7); c.fill();
        c.restore();
        c.fillStyle = 'rgba(255,255,255,.75)'; c.font = 'bold 13px Cairo,sans-serif'; c.textAlign = 'left';
        c.fillText(t + ' ث', 8, 14);
      }
      SG.every(1000, function () { if (alive && !won) t++; });
      gen(); px = 1; py = 1; api.hud({ label: 'النقاط', extra: 1 });
      SG.tick(function () { draw(); });
      api.hint('الأسهم أو اسحب • اوصل للمربع الأخضر');
    }
  });

  /* ============================ HANOI ============================ */
  SG.register({
    id: 'hanoi',
    mount: function (stage, api) {
      var N = 5;
      var wrap = el('div');
      wrap.style.cssText = 'width:min(520px,100%)';
      var board = el('div');
      board.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:end;height:260px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;position:relative';
      var bar = el('div', 'kv'); bar.style.marginTop = '10px';
      bar.innerHTML = '<span>الحركات: <b id="hnMv">0</b></span><span>الأقل: <b>' + (Math.pow(2, N) - 1) + '</b></span>';
      wrap.appendChild(board); wrap.appendChild(bar);
      stage.appendChild(wrap);
      var pegs = [[], [], []], sel = -1, moves = 0, alive = true;

      function reset() {
        N = 5; pegs = [[], [], []];
        for (var i = N; i >= 1; i--) pegs[0].push(i);
        sel = -1; moves = 0; alive = true;
        render(); updateBar(); api.score(0);
      }
      function updateBar() { var e = document.getElementById('hnMv'); if (e) e.textContent = moves; }
      function render() {
        board.innerHTML = '';
        pegs.forEach(function (peg, pi) {
          var col = el('button');
          col.type = 'button';
          col.style.cssText = 'display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:4px;height:100%;border:0;background:' + (sel === pi ? 'var(--accent-soft)' : 'transparent') + ';border-radius:12px;padding:6px 2px;position:relative';
          var rod = el('div');
          rod.style.cssText = 'position:absolute;bottom:6px;width:6px;height:88%;background:var(--line2);border-radius:3px';
          col.appendChild(rod);
          peg.forEach(function (d, di) {
            var disk = el('div');
            var w = 24 + d * 14;
            var hue = 100 + d * 34;
            disk.style.cssText = 'width:' + w + 'px;height:18px;border-radius:6px;background:hsl(' + hue + ',80%,55%);position:relative;z-index:1;box-shadow:0 2px 6px rgba(0,0,0,.35);' + (di === peg.length - 1 && sel === pi ? 'outline:2px solid #fff' : '');
            col.appendChild(disk);
          });
          col.addEventListener('click', function () { tap(pi); });
          board.appendChild(col);
        });
      }
      function tap(pi) {
        if (!alive) return;
        if (sel < 0) {
          if (!pegs[pi].length) { api.sound('bad'); return; }
          sel = pi; render(); api.sound('click'); return;
        }
        if (sel === pi) { sel = -1; render(); return; }
        var disk = pegs[sel][pegs[sel].length - 1];
        var target = pegs[pi][pegs[pi].length - 1];
        if (target && target < disk) { api.sound('bad'); sel = -1; render(); return; }
        pegs[sel].pop(); pegs[pi].push(disk);
        moves++; sel = -1; render(); updateBar();
        api.sound('pop');
        api.score(Math.max(0, (Math.pow(2, N) - 1) * 40 - moves * 10));
        if (pegs[2].length === N) {
          alive = false;
          var sc = Math.max(100, 1400 - moves * 12);
          api.score(sc);
          api.done(sc, { win: true, msg: 'خلصتها في ' + moves + ' حركة (الأقل ' + (Math.pow(2, N) - 1) + ')' });
        }
      }
      reset();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اضغط العمود لاختيار القرص العلوي ثم العمود اللي عايز تنقله');
    }
  });
})();
