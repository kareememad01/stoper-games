/* Stoper Games — brain, words & speed engines */
(function () {
  'use strict';
  var SG = window.SG, el = SG.el, clamp = SG.clamp;

  function btn(label, cls, fn) {
    var b = el('button', cls || 'btn btn-ghost btn-sm', label);
    b.type = 'button';
    if (fn) b.onclick = fn;
    return b;
  }

  /* ============================ MATH BLITZ ============================ */
  SG.register({
    id: 'math',
    mount: function (stage, api) {
      var wrap = el('div');
      wrap.style.cssText = 'width:min(480px,100%)';
      var bar = el('div', 'kv'); bar.style.marginBottom = '12px';
      bar.innerHTML = '<span>الوقت: <b id="mtT">60</b></span><span>صح: <b id="mtR">0</b></span><span>غلط: <b id="mtW">0</b></span>';
      var q = el('div');
      q.style.cssText = 'background:var(--card);border:1px solid var(--line2);border-radius:18px;padding:26px 16px;text-align:center;font-size:clamp(26px,8vw,40px);font-weight:900;letter-spacing:.02em;margin-bottom:14px;min-height:110px;display:grid;place-items:center';
      var opts = el('div');
      opts.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px';
      wrap.appendChild(bar); wrap.appendChild(q); wrap.appendChild(opts);
      stage.appendChild(wrap);

      var timeLeft = 60, right = 0, wrong = 0, alive = true, ans = 0, streak = 0;

      function next() {
        var lvl = 1 + Math.floor(right / 5);
        var a, b, op, res;
        var r = Math.random();
        if (r < .4) { a = 5 + Math.floor(Math.random() * 12 * lvl); b = 3 + Math.floor(Math.random() * 12 * lvl); op = '+'; res = a + b; }
        else if (r < .7) { a = 10 + Math.floor(Math.random() * 20 * lvl); b = 2 + Math.floor(Math.random() * (a - 1)); op = '−'; res = a - b; }
        else { a = 2 + Math.floor(Math.random() * 9); b = 2 + Math.floor(Math.random() * 8); op = '×'; res = a * b; }
        ans = res;
        q.textContent = a + ' ' + op + ' ' + b + ' = ?';
        var choices = [res];
        while (choices.length < 4) {
          var d = res + (Math.floor(Math.random() * 11) - 5);
          if (d !== res && d >= 0 && choices.indexOf(d) === -1) choices.push(d);
        }
        SG.shuffle(choices);
        opts.innerHTML = '';
        choices.forEach(function (v) {
          var b2 = btn(String(v), 'btn btn-ghost');
          b2.style.height = '58px'; b2.style.fontSize = '20px'; b2.style.background = 'var(--card)';
          b2.onclick = function () { answer(v, b2); };
          opts.appendChild(b2);
        });
      }
      function answer(v, node) {
        if (!alive) return;
        if (v === ans) {
          right++; streak++;
          var gain = 10 + Math.min(20, streak * 2);
          api.score(api.score() + gain);
          node.style.background = 'rgba(61,220,151,.3)';
          api.sound('ok');
        } else {
          wrong++; streak = 0;
          api.score(Math.max(0, api.score() - 5));
          node.style.background = 'rgba(255,92,92,.3)';
          api.sound('bad');
        }
        document.getElementById('mtR').textContent = right;
        document.getElementById('mtW').textContent = wrong;
        setTimeout(function () { if (alive) next(); }, 180);
      }
      SG.every(1000, function () {
        if (!alive) return;
        timeLeft--;
        document.getElementById('mtT').textContent = timeLeft;
        if (timeLeft <= 0) { alive = false; api.done(api.score(), { msg: right + ' صح و' + wrong + ' غلط' }); }
      });
      next(); api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اختار الإجابة الصح بسرعة • ٦٠ ثانية');
    }
  });

  /* ============================ WORD GUESS ============================ */
  SG.register({
    id: 'word',
    mount: function (stage, api) {
      var WORDS = [
        ['برتقال', 'فاكهة لونها برتقالي'], ['مكتبة', 'مكان فيه كتب كتير'], ['سماء', 'اللي فوقنا وفيها سحاب'],
        ['بحر', 'مياه مالحة واسعة'], ['جبل', 'مرتفع عالي جدًا'], ['مدرسة', 'مكان التعلّم'],
        ['قلم', 'بنكتب بيه'], ['كتاب', 'بنقراه'], ['هاتف', 'بنكلم بيه'], ['سيارة', 'بتمشي على أربع عجلات'],
        ['طائرة', 'بتطير في السماء'], ['مفتاح', 'بنفتح بيه الباب'], ['شمس', 'بتطلع بالنهار'], ['نجم', 'بيلمع بالليل'],
        ['مطر', 'بينزل من السحاب'], ['ثلج', 'مياه متجمدة بيضاء'], ['خبز', 'أكل أساسي من الدقيق'], ['عسل', 'حلو بتعمله النحل'],
        ['تفاح', 'فاكهة حمراء أو خضراء'], ['موز', 'فاكهة صفراء طويلة'], ['عنب', 'فاكهة في عناقيد'], ['ليمون', 'فاكهة حامية'],
        ['بطيخ', 'فاكهة صيفية كبيرة'], ['أسد', 'ملك الغابة'], ['فيل', 'أكبر حيوان بري'], ['قطة', 'حيوان أليف بينون'],
        ['حصان', 'بنجري بيه وبنركبه'], ['سمكة', 'بتعيش في الماء'], ['نحلة', 'بتعمل العسل'], ['طبيب', 'بيداوي المرضى'],
        ['مهندس', 'بيبني ويصمم'], ['معلم', 'بيعلّم الطلبة'], ['صيدلي', 'بيصرف الدوا'], ['ممرض', 'بيساعد المرضى'],
        ['ملعب', 'مكان الماتش'], ['شطرنج', 'لعبة الملك والملكة'], ['قهوة', 'مشروب صباحي غامق'], ['شاي', 'مشروب ساخن'],
        ['سحاب', 'بيغطي السماء'], ['قمر', 'بيبان بالليل منوّر'], ['مدينة', 'أكبر من قرية'], ['شارع', 'بنمشي فيه'],
        ['طاولة', 'بنحط عليها الأكل'], ['كرسي', 'بنقعد عليه'], ['نافذة', 'بنشوف منها بره'], ['مرآة', 'بنشوف نفسنا فيها'],
        ['ساعة', 'بتقيس الوقت'], ['حقيبة', 'بنشيل فيها حاجتنا'], ['ملعقة', 'بنأكل بيها'], ['سكين', 'بنقطع بيه']
      ];
      var LETTERS = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
      var norm = function (s) { return s.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ء/g, ''); };

      var wrap = el('div');
      wrap.style.cssText = 'width:min(520px,100%)';
      var hint = el('div');
      hint.style.cssText = 'text-align:center;font-size:14px;color:var(--muted);font-weight:800;margin-bottom:10px';
      var slots = el('div');
      slots.style.cssText = 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px;direction:rtl';
      var hearts = el('div');
      hearts.style.cssText = 'text-align:center;font-size:20px;letter-spacing:4px;margin-bottom:12px';
      var keys = el('div');
      keys.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(42px,1fr));gap:7px';
      wrap.appendChild(hint); wrap.appendChild(slots); wrap.appendChild(hearts); wrap.appendChild(keys);
      stage.appendChild(wrap);

      var word, clue, guessed, wrong, alive;

      function start() {
        var pick = WORDS[Math.floor(Math.random() * WORDS.length)];
        word = pick[0]; clue = pick[1];
        guessed = []; wrong = 0; alive = true;
        hint.textContent = 'تلميح: ' + clue;
        draw(); api.score(0);
      }
      function draw() {
        var target = norm(word);
        slots.innerHTML = '';
        for (var i = 0; i < word.length; i++) {
          var s = el('div');
          var ch = norm(word[i]);
          var shown = guessed.indexOf(ch) > -1;
          s.style.cssText = 'width:clamp(28px,7vw,38px);height:clamp(38px,9vw,48px);border-radius:10px;display:grid;place-items:center;font-size:clamp(18px,5vw,24px);font-weight:900;border-bottom:3px solid var(--line2);background:var(--card)' + (shown ? ';border-color:var(--accent)' : '');
          s.textContent = shown ? word[i] : '';
          slots.appendChild(s);
        }
        hearts.innerHTML = '❤️'.repeat(6 - wrong) + '<span style="opacity:.18">' + '❤️'.repeat(wrong) + '</span>';
        keys.innerHTML = '';
        LETTERS.forEach(function (L) {
          var b = btn(L, 'btn btn-ghost btn-sm');
          b.style.height = '42px'; b.style.fontSize = '16px';
          if (guessed.indexOf(L) > -1) { b.style.opacity = '.35'; b.disabled = true; }
          b.onclick = function () { pick(L); };
          keys.appendChild(b);
        });
      }
      function pick(L) {
        if (!alive || guessed.indexOf(L) > -1) return;
        guessed.push(L);
        var inWord = norm(word).indexOf(L) > -1;
        if (inWord) { api.sound('ok'); api.score(api.score() + 15); }
        else {
          wrong++; api.sound('bad');
          if (wrong >= 6) {
            alive = false; draw();
            api.done(api.score(), { msg: 'الكلمة كانت: ' + word });
            return;
          }
        }
        draw();
        var done = norm(word).split('').every(function (ch) { return guessed.indexOf(ch) > -1; });
        if (done) {
          alive = false;
          var sc = Math.max(50, 400 - wrong * 40 + word.length * 20);
          api.score(sc);
          api.done(sc, { win: true, msg: 'كلمة «' + word + '» بـ' + wrong + ' غلطة' });
        }
      }
      start(); api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اختار حروف • ٦ محاولات غلط');
    }
  });

  /* ============================ TYPING ============================ */
  SG.register({
    id: 'typing',
    mount: function (stage, api) {
      var TEXTS = [
        'القراءة اليومية بتخلي العقل أسرع والذاكرة أقوى، والكتابة بتحوّل الأفكار لكلام واضح.',
        'أفضل طريقة تتعلّم بيها حاجة جديدة إنك تشرحها لحد تاني بكلامك البسيط.',
        'التركيز مش إنك تشتغل وقت أطول، لكن إنك تشتغل من غير ما تقاطع نفسك.',
        'الصبر مفتاح الفرج، واللي بيجرب كل يوم بيوصل قبل اللي بيستنى المعجزة.'
      ];
      var wrap = el('div');
      wrap.style.cssText = 'width:min(560px,100%)';
      var stats = el('div', 'kv'); stats.style.marginBottom = '10px';
      stats.innerHTML = '<span>الوقت: <b id="tpT">45</b></span><span>السرعة: <b id="tpW">0</b> كلمة/د</span><span>الدقة: <b id="tpA">100</b>%</span>';
      var text = el('div');
      text.style.cssText = 'font-size:clamp(17px,4.4vw,22px);line-height:2;font-weight:800;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:12px;letter-spacing:.01em';
      var input = el('textarea');
      input.rows = 3;
      input.placeholder = 'اكتب هنا…';
      input.style.cssText = 'width:100%;border-radius:14px;border:1px solid var(--line2);background:var(--surface);padding:14px;font-size:16px;font-weight:800;resize:none;line-height:1.9';
      input.dir = 'rtl';
      wrap.appendChild(stats); wrap.appendChild(text); wrap.appendChild(input);
      stage.appendChild(wrap);

      var sample = TEXTS[Math.floor(Math.random() * TEXTS.length)];
      var started = false, startT = 0, alive = true, timeLeft = 45, correct = 0, typed = 0;
      input.focus();

      function paint() {
        var val = input.value;
        var out = '';
        for (var i = 0; i < sample.length; i++) {
          var ch = sample[i] === ' ' ? '&nbsp;' : sample[i].replace(/</g, '&lt;');
          if (i < val.length) {
            out += '<span style="color:' + (val[i] === sample[i] ? 'var(--accent)' : '#FF5C5C') + '">' + ch + '</span>';
          } else if (i === val.length) {
            out += '<span style="background:var(--accent);color:var(--accent-ink)">' + ch + '</span>';
          } else out += '<span style="opacity:.55">' + ch + '</span>';
        }
        text.innerHTML = out;
      }
      input.addEventListener('input', function () {
        if (!alive) return;
        if (!started) { started = true; startT = Date.now(); }
        paint();
        var val = input.value;
        var ok = 0;
        for (var i = 0; i < val.length && i < sample.length; i++) if (val[i] === sample[i]) ok++;
        typed = val.length; correct = ok;
        var mins = Math.max(1 / 60, (Date.now() - startT) / 60000);
        var wpm = Math.round((ok / 5) / mins);
        document.getElementById('tpW').textContent = wpm;
        document.getElementById('tpA').textContent = Math.round(ok / Math.max(1, val.length) * 100);
        api.score(Math.max(0, Math.round(wpm * (ok / Math.max(1, val.length)))));
        if (val === sample) finish(true);
      });
      function finish(done) {
        if (!alive) return;
        alive = false;
        var mins = Math.max(1 / 60, (Date.now() - startT) / 60000);
        var wpm = Math.round((correct / 5) / mins);
        var acc = Math.round(correct / Math.max(1, typed) * 100);
        var sc = Math.max(0, Math.round(wpm * acc / 10));
        api.score(sc);
        api.done(sc, { win: done, msg: wpm + ' كلمة/دقيقة بدقة ' + acc + '%' });
      }
      SG.every(1000, function () {
        if (!alive || !started) return;
        timeLeft--;
        document.getElementById('tpT').textContent = timeLeft;
        if (timeLeft <= 0) finish(false);
      });
      paint(); api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اكتب النص بالظبط • الوقت يبدأ مع أول حرف');
    }
  });

  /* ============================ SIMON ============================ */
  SG.register({
    id: 'simon',
    mount: function (stage, api) {
      var COLORS = [
        { c: '#C9FF3D', d: '#6E8F00', f: 523 },
        { c: '#38E1FF', d: '#0A5A6B', f: 659 },
        { c: '#FF6FB5', d: '#7A1F4D', f: 784 },
        { c: '#F5C542', d: '#7A5C00', f: 880 }
      ];
      var wrap = el('div');
      wrap.style.cssText = 'width:min(420px,100%)';
      var board = el('div');
      board.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:12px;aspect-ratio:1;background:var(--card);padding:12px;border-radius:24px;border:1px solid var(--line2)';
      wrap.appendChild(board);
      var info = el('div', 'kv'); info.style.marginTop = '12px';
      info.innerHTML = '<span>الجولة: <b id="smL">1</b></span><span id="smState">شاهد التسلسل</span>';
      wrap.appendChild(info);
      stage.appendChild(wrap);

      var pads = [], seq = [], input = [], showing = false, alive = true, level = 1;
      COLORS.forEach(function (col, i) {
        var p = el('button');
        p.type = 'button';
        p.style.cssText = 'border-radius:18px;background:' + col.d + ';transition:background .12s,transform .1s;border:1px solid rgba(255,255,255,.08)';
        p.addEventListener('click', function () { press(i); });
        pads.push(p); board.appendChild(p);
      });
      function lit(i, on) {
        pads[i].style.background = on ? COLORS[i].c : COLORS[i].d;
        pads[i].style.transform = on ? 'scale(.97)' : '';
      }
      function playSeq() {
        showing = true;
        input = [];
        setState('شاهد…');
        var i = 0;
        function step() {
          if (!alive) return;
          if (i >= seq.length) { showing = false; setState('دورك'); return; }
          var k = seq[i];
          lit(k, true); SG.beep(COLORS[k].f, .18, 'sine');
          setTimeout(function () {
            lit(k, false);
            i++;
            setTimeout(step, 180);
          }, 340);
        }
        setTimeout(step, 420);
      }
      function setState(t) { var s = document.getElementById('smState'); if (s) s.textContent = t; }
      function press(i) {
        if (showing || !alive) return;
        lit(i, true); SG.beep(COLORS[i].f, .16, 'sine');
        setTimeout(function () { lit(i, false); }, 180);
        input.push(i);
        var k = input.length - 1;
        if (input[k] !== seq[k]) {
          alive = false; api.sound('bad');
          api.done((level - 1) * 100, { msg: 'وصلت للجولة ' + level });
          return;
        }
        if (input.length === seq.length) {
          level++;
          api.score((level - 1) * 100);
          api.hud({ extra: level });
          document.getElementById('smL').textContent = level;
          api.sound('ok');
          seq.push(Math.floor(Math.random() * 4));
          setTimeout(playSeq, 620);
        }
      }
      seq = [Math.floor(Math.random() * 4)];
      playSeq();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('شاهد التسلسل وأعد إدخاله بنفس الترتيب');
    }
  });

  /* ============================ COLOR TRAP ============================ */
  SG.register({
    id: 'color',
    mount: function (stage, api) {
      var COLORS = [
        { n: 'أحمر', c: '#FF5C5C' }, { n: 'أخضر', c: '#3DDC97' },
        { n: 'أزرق', c: '#4F8BFF' }, { n: 'أصفر', c: '#F5C542' },
        { n: 'بنفسجي', c: '#A855F7' }, { n: 'برتقالي', c: '#FF9E00' }
      ];
      var wrap = el('div');
      wrap.style.cssText = 'width:min(480px,100%)';
      var bar = el('div', 'kv'); bar.style.marginBottom = '12px';
      bar.innerHTML = '<span>الوقت: <b id="ctT">45</b></span><span>صح: <b id="ctR">0</b></span>';
      var word = el('div');
      word.style.cssText = 'background:var(--card);border:1px solid var(--line2);border-radius:20px;padding:40px 16px;text-align:center;font-size:clamp(34px,11vw,56px);font-weight:900;margin-bottom:14px';
      var opts = el('div');
      opts.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px';
      wrap.appendChild(bar); wrap.appendChild(word); wrap.appendChild(opts);
      stage.appendChild(wrap);

      var timeLeft = 45, right = 0, alive = true, answer = 0;
      function next() {
        var wi = Math.floor(Math.random() * COLORS.length);
        var ci = Math.floor(Math.random() * COLORS.length);
        if (ci === wi) ci = (ci + 1 + Math.floor(Math.random() * (COLORS.length - 1))) % COLORS.length;
        word.textContent = COLORS[wi].n;
        word.style.color = COLORS[ci].c;
        answer = ci;
        opts.innerHTML = '';
        SG.shuffle(COLORS.map(function (_, i) { return i; })).forEach(function (i) {
          var b = btn(COLORS[i].n, 'btn btn-ghost btn-sm');
          b.style.height = '48px';
          b.onclick = function () { pick(i, b); };
          opts.appendChild(b);
        });
      }
      function pick(i, node) {
        if (!alive) return;
        if (i === answer) {
          right++;
          api.score(api.score() + 12);
          node.style.background = 'rgba(61,220,151,.3)';
          api.sound('ok');
          document.getElementById('ctR').textContent = right;
        } else {
          api.score(Math.max(0, api.score() - 6));
          node.style.background = 'rgba(255,92,92,.3)';
          api.sound('bad');
        }
        setTimeout(function () { if (alive) next(); }, 200);
      }
      SG.every(1000, function () {
        if (!alive) return;
        timeLeft--;
        document.getElementById('ctT').textContent = timeLeft;
        if (timeLeft <= 0) { alive = false; api.done(api.score(), { msg: right + ' إجابة صح' }); }
      });
      next(); api.hud({ label: 'النقاط', extra: 1 });
      api.hint('اختار لون النص نفسه، مش الكلمة المكتوبة');
    }
  });

  /* ============================ TIC TAC TOE ============================ */
  SG.register({
    id: 'ttt',
    mount: function (stage, api) {
      var wrap = el('div');
      wrap.style.cssText = 'width:min(400px,100%)';
      var stateEl = el('div', 'kv'); stateEl.style.marginBottom = '12px';
      stateEl.innerHTML = '<span id="ttState">دورك</span><span>فوز: <b id="ttW">0</b></span><span>خسارة: <b id="ttL">0</b></span><span>تعادل: <b id="ttD">0</b></span>';
      var board = el('div');
      board.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;aspect-ratio:1;background:var(--card);padding:10px;border-radius:20px;border:1px solid var(--line2)';
      var tools = el('div'); tools.style.cssText = 'display:flex;gap:8px;margin-top:12px;justify-content:center;flex-wrap:wrap';
      wrap.appendChild(stateEl); wrap.appendChild(board); wrap.appendChild(tools);
      stage.appendChild(wrap);

      var cells = [], b = [], turn = 'X', over = false, vsAI = true, wins = 0, losses = 0, draws = 0, two = false;

      var modeBtn = btn('لاعبان على نفس الجهاز', 'btn btn-ghost btn-sm', function () {
        vsAI = !vsAI;
        modeBtn.textContent = vsAI ? 'لاعبان على نفس الجهاز' : 'العب ضد الكمبيوتر';
        reset();
      });
      var resetBtn = btn('لعبة جديدة', 'btn btn-primary btn-sm', function () { reset(); });
      tools.appendChild(modeBtn); tools.appendChild(resetBtn);

      var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      function winner(bd) {
        for (var i = 0; i < LINES.length; i++) {
          var l = LINES[i];
          if (bd[l[0]] && bd[l[0]] === bd[l[1]] && bd[l[0]] === bd[l[2]]) return bd[l[0]];
        }
        return bd.indexOf('') === -1 ? 'draw' : null;
      }
      function reset() {
        b = ['', '', '', '', '', '', '', '', ''];
        turn = 'X'; over = false;
        render(); setState('دورك');
      }
      function setState(t) { var s = document.getElementById('ttState'); if (s) s.textContent = t; }
      function render() {
        board.innerHTML = '';
        b.forEach(function (v, i) {
          var c = el('button');
          c.type = 'button';
          c.style.cssText = 'aspect-ratio:1;border-radius:14px;background:var(--card2);border:1px solid var(--line2);display:grid;place-items:center;font-size:clamp(30px,9vw,46px);font-weight:900;color:' + (v === 'X' ? '#C9FF3D' : '#FF5C5C');
          c.textContent = v === 'X' ? '✕' : v === 'O' ? '◯' : '';
          c.addEventListener('click', function () { play(i); });
          board.appendChild(c);
        });
      }
      function play(i) {
        if (over || b[i] || (vsAI && turn === 'O')) return;
        b[i] = turn; api.sound('click'); render();
        var w = winner(b);
        if (w) return end(w);
        turn = turn === 'X' ? 'O' : 'X';
        if (vsAI) { setState('الكمبيوتر بيلعب…'); setTimeout(aiMove, 260); }
        else setState(turn === 'X' ? 'دور ✕' : 'دور ◯');
      }
      function aiMove() {
        if (over) return;
        var best = bestMove(b, 'O');
        if (best < 0) return;
        b[best] = 'O'; api.sound('click'); render();
        var w = winner(b);
        if (w) return end(w);
        turn = 'X'; setState('دورك');
      }
      function bestMove(bd, me) {
        var bestScore = -2, move = -1;
        for (var i = 0; i < 9; i++) {
          if (bd[i]) continue;
          bd[i] = me;
          var s = minimax(bd, me === 'O' ? 'X' : 'O', 0, me);
          bd[i] = '';
          if (s > bestScore) { bestScore = s; move = i; }
        }
        return move;
      }
      function minimax(bd, who, depth, me) {
        var w = winner(bd);
        if (w === me) return 10 - depth;
        if (w === 'draw') return 0;
        if (w) return depth - 10;
        var best = who === me ? -99 : 99;
        for (var i = 0; i < 9; i++) {
          if (bd[i]) continue;
          bd[i] = who;
          var s = minimax(bd, who === 'X' ? 'O' : 'X', depth + 1, me);
          bd[i] = '';
          best = who === me ? Math.max(best, s) : Math.min(best, s);
        }
        return best;
      }
      function end(w) {
        over = true;
        if (w === 'draw') { draws++; api.score(api.score() + 50); setState('تعادل'); api.done(50, { msg: 'تعادل' }); }
        else if (w === 'X') {
          wins++; api.score(300); setState('كسبت!');
          api.done(300, { win: true, msg: 'كسبت الجولة' });
        } else {
          losses++; setState('خسرت');
          api.done(0, { msg: 'الكمبيوتر كسب — جرّب تاني' });
        }
        document.getElementById('ttW').textContent = wins;
        document.getElementById('ttL').textContent = losses;
        document.getElementById('ttD').textContent = draws;
      }
      reset();
      api.hud({ label: 'النقاط', extra: 1 });
      api.hint('ثلاثة في صف تفوز • اختار ضد الكمبيوتر أو لاعبان');
    }
  });
})();
