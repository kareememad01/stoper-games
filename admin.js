/* Stoper Games — owner dashboard */
(function () {
  'use strict';
  var DATA = window.SG_DATA;
  var K = 'stoper.';
  var $ = function (s) { return document.querySelector(s); };

  var DEFAULT_CONFIG = {
    siteName: 'Stoper Games',
    tagline: 'ألعاب مجانية تلعبها فورًا في المتصفح',
    announcement: '',
    featured: 'tetris',
    hidden: [],
    custom: [],
    order: [],
    sections: { trending: true, fresh: true, favs: true },
    accent: ''
  };
  var DEFAULT_PW = 'stoper2026';
  var ACCENTS = ['', '#C9FF3D', '#38E1FF', '#3DDC97', '#FF6FB5', '#F5C542', '#A855F7', '#FF7A3D'];

  function get(key, def) {
    try { var v = localStorage.getItem(K + key); return v == null ? def : JSON.parse(v); }
    catch (e) { return def; }
  }
  function set(key, val) {
    try { localStorage.setItem(K + key, JSON.stringify(val)); } catch (e) {}
  }
  var config = Object.assign({}, DEFAULT_CONFIG, get('config', {}));

  function hash(str) {
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
      });
    }
    var h = 0;
    for (var i = 0; i < str.length; i++) { h = ((h << 5) - h) + str.charCodeAt(i); h |= 0; }
    return Promise.resolve('x' + h);
  }

  function allGames() {
    var base = DATA.games.map(function (g) { return { id: g.id, title: g.title, cat: g.cat, thumb: g.thumb, custom: false }; });
    (window.SG_TP || []).forEach(function (g) {
      base.push({ id: g.id, title: g.title, cat: g.cat, thumb: g.thumb || '', custom: false, tp: true });
    });
    (config.custom || []).forEach(function (g) {
      base.push({ id: g.id, title: g.title, cat: g.cat || 'أركيد', custom: true, thumb: '<svg viewBox="0 0 40 30"><rect width="40" height="30" fill="#2A3145"/><path d="M8 15h6l3-6 4 12 3-6h8" stroke="#fff" fill="none" stroke-width="1.6"/></svg>' });
    });
    var order = config.order || [];
    if (order.length) {
      base.sort(function (a, b) {
        var ia = order.indexOf(a.id), ib = order.indexOf(b.id);
        if (ia === -1 && ib === -1) return 0;
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
    }
    return base;
  }
  function save(patch) {
    Object.assign(config, patch || {});
    set('config', config);
  }
  function msg(id, text, ok) {
    var e = document.getElementById(id);
    if (!e) return;
    e.textContent = text;
    e.style.color = ok ? 'var(--accent)' : '#FF8080';
    clearTimeout(e._t);
    e._t = setTimeout(function () { e.textContent = ''; }, 3200);
  }

  /* ---------------- gate ---------------- */
  function showAdmin() {
    $('#gate').hidden = true;
    $('#adm').hidden = false;
    renderAll();
  }
  function checkPw(pw) {
    var stored = get('adminHash', null);
    return hash(pw).then(function (h) {
      if (!stored) return h === storedDefault;
      return h === stored;
    });
  }
  var storedDefault = null;
  hash(DEFAULT_PW).then(function (h) { storedDefault = h; });

  $('#gateForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var pw = $('#pw').value;
    hash(pw).then(function (h) {
      var stored = get('adminHash', null) || storedDefault;
      if (h === stored) {
        sessionStorage.setItem('stoper.admin', '1');
        $('#gateMsg').textContent = '';
        showAdmin();
      } else {
        $('#gateMsg').textContent = 'كلمة السر غلط';
        $('#gateMsg').style.color = '#FF8080';
        $('#pw').value = '';
      }
    });
  });
  $('#resetPw').addEventListener('click', function () {
    localStorage.removeItem(K + 'adminHash');
    $('#gateMsg').textContent = 'رجعت لكلمة السر الافتراضية.';
    $('#gateMsg').style.color = 'var(--accent)';
  });
  $('#logout').addEventListener('click', function () {
    sessionStorage.removeItem('stoper.admin');
    location.reload();
  });
  if (sessionStorage.getItem('stoper.admin') === '1') showAdmin();

  /* ---------------- tabs ---------------- */
  document.querySelectorAll('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.toggle('on', x === t); });
      ['overview', 'games', 'add', 'settings', 'backup'].forEach(function (name) {
        var sec = document.getElementById('tab-' + name);
        if (sec) sec.hidden = name !== t.dataset.tab;
      });
      if (t.dataset.tab === 'overview') renderOverview();
    });
  });

  /* ---------------- overview ---------------- */
  function renderOverview() {
    var plays = get('plays', {});
    var bests = get('bests', {});
    var favs = get('favs', []);
    var stats = get('stats', {});
    var totalPlays = Object.keys(plays).reduce(function (a, k) { return a + plays[k]; }, 0);
    var games = allGames();
    document.getElementById('kpis').innerHTML =
      '<div class="kpi"><span>جلسات</span><b>' + (stats.sessions || 0) + '</b></div>' +
      '<div class="kpi"><span>مرات لعب</span><b>' + totalPlays + '</b></div>' +
      '<div class="kpi"><span>ألعاب متاحة</span><b>' + (games.length - (config.hidden || []).length) + '</b></div>' +
      '<div class="kpi"><span>مفضلة</span><b>' + favs.length + '</b></div>';

    var top = Object.keys(plays).sort(function (a, b) { return plays[b] - plays[a]; }).slice(0, 8);
    document.getElementById('topGames').innerHTML = top.length ? top.map(function (id) {
      var g = games.filter(function (x) { return x.id === id; })[0];
      return '<div class="row"><b>' + (g ? g.title : id) + '</b><div class="acts"><span class="mini">' + plays[id] + ' لعب</span></div></div>';
    }).join('') : '<p class="note">لسه مفيش لعب متسجل على الجهاز ده.</p>';

    var bkeys = Object.keys(bests).filter(function (k) { return bests[k] > 0; }).sort(function (a, b) { return bests[b] - bests[a]; }).slice(0, 8);
    document.getElementById('bestList').innerHTML = bkeys.length ? bkeys.map(function (id) {
      var g = games.filter(function (x) { return x.id === id; })[0];
      return '<div class="row"><b>' + (g ? g.title : id) + '</b><div class="acts"><span class="mini">' + bests[id] + '</span></div></div>';
    }).join('') : '<p class="note">مفيش نتائج مسجلة بعد.</p>';
  }

  /* ---------------- games ---------------- */
  var admShown = 80;
  function renderGames(reset) {
    var games = allGames();
    var q = (document.getElementById('admSearch') || {}).value || '';
    q = q.trim().toLowerCase();
    if (q) games = games.filter(function (g) { return (g.title + ' ' + g.id).toLowerCase().indexOf(q) > -1; });
    if (reset !== false) admShown = 80;
    var hidden = config.hidden || [];
    var slice = games.slice(0, admShown);
    document.getElementById('gamesList').innerHTML = slice.map(function (g, i) {
      var isHidden = hidden.indexOf(g.id) > -1;
      var isFeat = config.featured === g.id;
      return '<div class="row" data-id="' + g.id + '">' +
        '<span class="th">' + g.thumb + '</span>' +
        '<span><b>' + g.title + '</b><small>' + g.cat + (g.custom ? ' • مضافة' : '') + '</small></span>' +
        '<span class="acts">' +
        '<button class="mini ' + (isFeat ? 'on' : '') + '" data-act="feat" title="اللعبة المميزة">★</button>' +
        '<button class="mini" data-act="up" title="فوق">↑</button>' +
        '<button class="mini" data-act="down" title="تحت">↓</button>' +
        '<button class="mini ' + (isHidden ? '' : 'on') + '" data-act="hide">' + (isHidden ? 'مخفية' : 'ظاهرة') + '</button>' +
        (g.custom ? '<button class="mini danger" data-act="del">حذف</button>' : '') +
        '</span></div>';
    }).join('');

    if (games.length > admShown) {
      var more = document.createElement('button');
      more.className = 'mini';
      more.style.cssText = 'margin-top:12px;width:100%;height:38px';
      more.textContent = 'عرض المزيد (' + (games.length - admShown) + ')';
      more.onclick = function () { admShown += 80; renderGames(false); };
      document.getElementById('gamesList').appendChild(more);
    }
    document.querySelectorAll('#gamesList .row').forEach(function (row) {
      row.querySelectorAll('[data-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = row.dataset.id, act = b.dataset.act;
          var order = allGames().map(function (g) { return g.id; });
          var hidden = (config.hidden || []).slice();
          if (act === 'feat') { save({ featured: id }); }
          if (act === 'hide') {
            var k = hidden.indexOf(id);
            if (k > -1) hidden.splice(k, 1); else hidden.push(id);
            save({ hidden: hidden });
          }
          if (act === 'up' || act === 'down') {
            var idx = order.indexOf(id);
            var to = act === 'up' ? idx - 1 : idx + 1;
            if (to >= 0 && to < order.length) {
              order.splice(idx, 1); order.splice(to, 0, id);
              save({ order: order });
            }
          }
          if (act === 'del') {
            save({ custom: (config.custom || []).filter(function (g) { return g.id !== id; }) });
          }
          renderGames(false); renderFeatOptions();
        });
      });
    });
  }

  /* ---------------- add custom game ---------------- */
  $('#addGame').addEventListener('click', function () {
    var title = $('#cgTitle').value.trim();
    var url = $('#cgUrl').value.trim();
    if (!title) return msg('addMsg', 'اكتب اسم اللعبة');
    if (!/^https:\/\//.test(url)) return msg('addMsg', 'اللينك لازم يبدأ بـ https://');
    var id = 'c' + Date.now().toString(36);
    var custom = (config.custom || []).slice();
    custom.push({ id: id, title: title, embed: url, cat: $('#cgCat').value, desc: $('#cgDesc').value.trim() });
    save({ custom: custom });
    $('#cgTitle').value = ''; $('#cgUrl').value = ''; $('#cgDesc').value = '';
    msg('addMsg', 'اتضافت. هتلاقيها في قسم الألعاب.', true);
    renderGames(false); renderFeatOptions();
  });

  /* ---------------- settings ---------------- */
  function renderFeatOptions() {
    var sel = $('#stFeat');
    sel.innerHTML = allGames().map(function (g) {
      return '<option value="' + g.id + '"' + (config.featured === g.id ? ' selected' : '') + '>' + g.title + '</option>';
    }).join('');
  }
  function renderSettings() {
    $('#stName').value = config.siteName || '';
    $('#stTag').value = config.tagline || '';
    $('#stAnn').value = config.announcement || '';
    renderFeatOptions();
    $('#accents').innerHTML = ACCENTS.map(function (c) {
      return '<button type="button" class="sw' + (config.accent === c ? ' on' : '') + '" data-c="' + c + '" style="background:' + (c || 'linear-gradient(135deg,#C9FF3D,#FF6FB5)') + '" aria-label="' + (c || 'افتراضي') + '"></button>';
    }).join('');
    document.querySelectorAll('#accents .sw').forEach(function (b) {
      b.addEventListener('click', function () {
        config.accent = b.dataset.c;
        save({ accent: config.accent });
        renderSettings();
      });
    });
    var s = config.sections || {};
    $('#secTrend').checked = s.trending !== false;
    $('#secFresh').checked = s.fresh !== false;
    $('#secFav').checked = s.favs !== false;
  }
  $('#saveSettings').addEventListener('click', function () {
    save({
      siteName: $('#stName').value.trim() || 'Stoper Games',
      tagline: $('#stTag').value.trim(),
      announcement: $('#stAnn').value.trim(),
      featured: $('#stFeat').value,
      sections: { trending: $('#secTrend').checked, fresh: $('#secFresh').checked, favs: $('#secFav').checked }
    });
    msg('stMsg', 'اتحفظت. افتح الموقع تشوف التغييرات.', true);
  });

  $('#savePw').addEventListener('click', function () {
    var a = $('#np1').value, b = $('#np2').value;
    if (a.length < 6) return msg('pwMsg', 'كلمة السر لازم ٦ حروف على الأقل');
    if (a !== b) return msg('pwMsg', 'كلمتين السر مش متطابقين');
    hash(a).then(function (h) {
      set('adminHash', h);
      $('#np1').value = ''; $('#np2').value = '';
      msg('pwMsg', 'اتغيرت. احفظها في مكان آمن.', true);
    });
  });

  /* ---------------- backup ---------------- */
  function payload() {
    return JSON.stringify({
      siteName: config.siteName, tagline: config.tagline, announcement: config.announcement,
      featured: config.featured, hidden: config.hidden || [], custom: config.custom || [],
      order: config.order || [], sections: config.sections, accent: config.accent || ''
    }, null, 2);
  }
  $('#exportBtn').addEventListener('click', function () {
    var blob = new Blob([payload()], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'site-config.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    msg('expMsg', 'اتنزل الملف. ارفعه في الريبو باسم site-config.json.', true);
  });
  $('#copyBtn').addEventListener('click', function () {
    navigator.clipboard && navigator.clipboard.writeText(payload());
    msg('expMsg', 'اتنسخ.', true);
  });
  $('#importBtn').addEventListener('click', function () {
    try {
      var obj = JSON.parse($('#impBox').value);
      save(obj);
      renderAll();
      msg('impMsg', 'اتستوردت الإعدادات.', true);
    } catch (e) { msg('impMsg', 'JSON غير صالح'); }
  });
  $('#resetBtn').addEventListener('click', function () {
    if (!confirm('تصفير كل إعدادات الموقع (الألعاب المخفية، الترتيب، الإعلان)؟')) return;
    config = Object.assign({}, DEFAULT_CONFIG);
    set('config', config);
    renderAll();
    msg('impMsg', 'اتصفّرت.', true);
  });

  function renderAll() {
    renderOverview(); renderGames(true); renderSettings();
  }
  var srch = document.getElementById('admSearch');
  if (srch) srch.addEventListener('input', function () { renderGames(true); });
})();
