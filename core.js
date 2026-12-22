/* Stoper Games — core: storage, catalog, home, game shell, helpers */
(function () {
  'use strict';

  var SG = window.SG = {};
  var DATA = window.SG_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- storage ---------------- */
  var K = 'stoper.';
  function get(key, def) {
    try { var v = localStorage.getItem(K + key); return v == null ? def : JSON.parse(v); }
    catch (e) { return def; }
  }
  function set(key, val) {
    try { localStorage.setItem(K + key, JSON.stringify(val)); } catch (e) {}
  }
  SG.store = { get: get, set: set };

  /* ---------------- config ---------------- */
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
  var config = Object.assign({}, DEFAULT_CONFIG, get('config', {}));
  // (site-config.json is merged over the defaults at boot, see boot)
  SG.config = config;
  SG.saveConfig = function (patch) {
    Object.assign(config, patch || {});
    set('config', config);
  };
  function applyConfig() {
    if (config.accent) {
      document.documentElement.style.setProperty('--accent', config.accent);
      document.documentElement.style.setProperty('--accent-soft', hexA(config.accent, .13));
      document.documentElement.style.setProperty('--accent-ink', contrastInk(config.accent));
    }
    document.title = config.siteName + ' | ألعاب مجانية في المتصفح';
    var nm = $('#siteName'); if (nm) nm.textContent = config.siteName.replace(/\s*Games$/i, '');
  }
  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function contrastInk(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#0A0F00' : '#FFFFFF';
  }

  /* ---------------- registry ---------------- */
  var engines = {};
  SG.register = function (def) { engines[def.id] = def; };
  SG.engines = engines;

  /* thumbs for imported games are built on demand, which keeps tp-games.js small */
  var TP_ICON = {
    '\u0623\u0631\u0643\u064a\u062f': '<path d="M6 12h4M8 10v4M15 11h.01M17.5 13h.01"/><rect x="2.5" y="7" width="19" height="10" rx="4"/>',
    '\u0623\u0644\u063a\u0627\u0632': '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    '\u0630\u0643\u0627\u0621': '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    '\u0643\u0644\u0645\u0627\u062a': '<path d="M4 19 11 5l7 14M6.5 14h9"/>',
    '\u0633\u0631\u0639\u0629': '<path d="M13 2 4 13.5h6L10 22l9-11.5h-6L13 2Z"/>'
  };
  function tpThumb(g) {
    var c0 = g.c0 || '#4F8BFF', c1 = g.c1 || '#0A1F4D', id = 't-' + g.id;
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c0 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs>' +
      '<rect width="320" height="200" fill="url(#' + id + ')"/>' +
      '<g opacity=".14" stroke="#fff" stroke-width="1.5"><path d="M-40 60h400M-40 120h400M-40 180h400"/></g>' +
      '<g transform="translate(104 52) scale(4.6)" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity=".95">' +
      (TP_ICON[g.cat] || TP_ICON['\u0623\u0631\u0643\u064a\u062f']) + '</g></svg>';
  }

  function allGames() {
    var base = DATA.games.slice();
    if (window.SG_TP && window.SG_TP.length) {
      window.SG_TP.forEach(function (g) {
        if (!g.search) g.search = (g.title + ' ' + (g.en || '') + ' ' + g.cat + ' ' + (g.desc || '')).toLowerCase();
        if (!g.thumb) g.thumb = tpThumb(g);
        base.push(g);
      });
    }
    (config.custom || []).forEach(function (g) {
      base.push({
        id: g.id, title: g.title, en: g.en || 'Custom', cat: g.cat || 'أركيد',
        desc: g.desc || '', how: g.how || '', tags: ['مخصص'],
        thumb: '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cg-' + g.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B4256"/><stop offset="1" stop-color="#12141C"/></linearGradient></defs><rect width="320" height="200" fill="url(#cg-' + g.id + ')"/><g transform="translate(112 52) scale(4)" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"><path d="M3 12h4l3-7 4 14 3-7h4"/></g></svg>',
        search: (g.title + ' ' + (g.desc || '')).toLowerCase(), custom: true, embed: g.embed
      });
    });
    var hidden = config.hidden || [];
    base = base.filter(function (g) { return hidden.indexOf(g.id) === -1; });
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
  SG.allGames = allGames;
  SG.game = function (id) {
    var list = allGames();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  };

  /* ---------------- player state ---------------- */
  var favs = new Set(get('favs', []));
  var bests = get('bests', {});
  var plays = get('plays', {});
  var recent = get('recent', []);
  var soundOn = get('sound', true);
  var theme = get('theme', 'dark');

  SG.favs = favs; SG.bests = bests; SG.plays = plays;
  SG.toggleFav = function (id) {
    if (favs.has(id)) favs.delete(id); else favs.add(id);
    set('favs', Array.from(favs));
    return favs.has(id);
  };
  SG.isFav = function (id) { return favs.has(id); };
  SG.best = function (id) { return bests[id] || 0; };
  SG.setBest = function (id, v) {
    if (v > (bests[id] || 0)) { bests[id] = v; set('bests', bests); return true; }
    return false;
  };
  function recordPlay(id) {
    plays[id] = (plays[id] || 0) + 1;
    set('plays', plays);
    recent = [id].concat(recent.filter(function (x) { return x !== id; })).slice(0, 12);
    set('recent', recent);
    var s = get('stats', { sessions: 0, total: 0, first: Date.now() });
    s.total++; s.last = Date.now();
    set('stats', s);
  }
  SG.recent = function () { return recent; };
  SG.stats = function () { return get('stats', { sessions: 0, total: 0 }); };

  /* ---------------- theme / sound ---------------- */
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#08080C');
  }
  SG.cycleTheme = function () {
    var order = ['dark', 'light', 'neon', 'gold'];
    theme = order[(order.indexOf(theme) + 1) % order.length];
    set('theme', theme); applyTheme();
    SG.toast(theme === 'dark' ? 'الوضع الداكن' : theme === 'light' ? 'الوضع الفاتح' : theme === 'neon' ? 'وضع نيون' : 'وضع ذهبي');
  };
  SG.soundOn = function () { return soundOn; };
  SG.toggleSound = function () {
    soundOn = !soundOn; set('sound', soundOn);
    SG.toast(soundOn ? 'الصوت مفتوح' : 'الصوت مقفول');
    return soundOn;
  };

  /* ---------------- audio ---------------- */
  var actx = null;
  function ac() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  SG.beep = function (freq, dur, type) {
    if (!soundOn) return;
    var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq || 600;
    g.gain.value = 0.0001;
    o.connect(g); g.connect(c.destination);
    var t = c.currentTime;
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.09));
    o.start(t); o.stop(t + (dur || 0.09) + 0.02);
  };
  var SND = {
    click: function () { SG.beep(520, .05, 'triangle'); },
    ok: function () { SG.beep(720, .07, 'triangle'); setTimeout(function () { SG.beep(960, .07, 'triangle'); }, 60); },
    bad: function () { SG.beep(180, .16, 'sawtooth'); },
    win: function () { [660, 880, 1180].forEach(function (f, i) { setTimeout(function () { SG.beep(f, .12, 'triangle'); }, i * 90); }); },
    pop: function () { SG.beep(900, .04, 'square'); }
  };
  SG.sfx = SND;

  /* ---------------- helpers ---------------- */
  SG.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  SG.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  SG.shuffle = function (arr, R) {
    R = R || Math.random;
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  };
  SG.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  SG.fmt = function (n) { return (Math.round(n) || 0).toLocaleString('en-US'); };

  var toastEl = null, toastT = null;
  SG.toast = function (msg) {
    if (!toastEl) { toastEl = SG.el('div', 'toast'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = '<div>' + msg + '</div>';
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.innerHTML = ''; }, 2400);
  };

  /* ---------------- scoped resources + master ticker ---------------- */
  var scope = null;
  SG.scope = function (s) { scope = s; };
  function track(fn) { if (scope) scope.push(fn); }
  SG.on = function (target, ev, fn, opts) {
    target.addEventListener(ev, fn, opts);
    track(function () { target.removeEventListener(ev, fn, opts); });
    return fn;
  };
  var ticks = [];
  var paused = false;
  var rafId = null, lastT = 0;
  function frame(t) {
    var dt = Math.min(64, t - (lastT || t));
    lastT = t;
    if (!paused && !document.hidden && SG.view === 'game') {
      for (var i = ticks.length - 1; i >= 0; i--) {
        if (ticks[i]) { try { ticks[i].fn(dt); } catch (e) { console.error(e); } }
      }
    }
    rafId = ticks.length ? requestAnimationFrame(frame) : null;
  }
  SG.tick = function (fn) {
    var o = { fn: fn };
    ticks.push(o);
    if (rafId == null) { lastT = 0; rafId = requestAnimationFrame(frame); }
    track(function () { var i = ticks.indexOf(o); if (i > -1) ticks.splice(i, 1); });
    return o;
  };
  SG.after = function (ms, fn) {
    var o = { left: ms, fn: function (dt) { o.left -= dt; if (o.left <= 0) { kill(); fn(); } } };
    function kill() { var i = ticks.indexOf(o); if (i > -1) ticks.splice(i, 1); }
    ticks.push(o);
    track(kill);
  };
  SG.every = function (ms, fn) {
    var acc = 0;
    SG.tick(function (dt) { acc += dt; while (acc >= ms) { acc -= ms; fn(); } });
  };
  SG.isPaused = function () { return paused; };

  SG.keys = function (map) {
    SG.on(document, 'keydown', function (e) {
      var k = e.key;
      var h = map[k] || map[k.toLowerCase()];
      if (!h) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].indexOf(k) > -1) e.preventDefault();
      if (h.call) h.call(); else if (h.down) h.down();
    });
    SG.on(document, 'keyup', function (e) {
      var h = map[e.key] || map[e.key.toLowerCase()];
      if (h && h.up) h.up();
    });
  };
  SG.canvas = function (stage, w, h, opts) {
    opts = opts || {};
    var cv = SG.el('canvas', 'cv');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = '100%';
    cv.style.maxWidth = Math.min(opts.maxWidth || w, w) + 'px';
    cv.style.aspectRatio = w + ' / ' + h;
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    cv._w = w; cv._h = h;
    stage.appendChild(cv);
    return { cv: cv, ctx: ctx, W: w, H: h };
  };
  SG.pointer = function (cv, handlers) {
    function pos(e) {
      var r = cv.getBoundingClientRect();
      var t = e.touches ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
      return { x: (t.clientX - r.left) / r.width * (cv._w || r.width), y: (t.clientY - r.top) / r.height * (cv._h || r.height) };
    }
    if (handlers.down) SG.on(cv, 'pointerdown', function (e) { e.preventDefault(); handlers.down(pos(e), e); });
    if (handlers.move) SG.on(cv, 'pointermove', function (e) { handlers.move(pos(e), e); });
    if (handlers.up) SG.on(cv, 'pointerup', function (e) { handlers.up(pos(e), e); });
    return pos;
  };
  SG.swipe = function (el, fn) {
    var sx = 0, sy = 0, on = false;
    SG.on(el, 'touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; on = true; }, { passive: true });
    SG.on(el, 'touchend', function (e) {
      if (!on) return; on = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return;
      fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    }, { passive: true });
    SG.on(el, 'pointerdown', function (e) { if (e.pointerType === 'mouse') { sx = e.clientX; sy = e.clientY; on = true; } });
    SG.on(el, 'pointerup', function (e) {
      if (e.pointerType !== 'mouse' || !on) return; on = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) < 26 && Math.abs(dy) < 26) return;
      fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    });
  };
  SG.pad = function (stage) { var d = SG.el('div'); d.hidden = true; stage.appendChild(d); return d; };

  /* ---------------- confetti ---------------- */
  SG.confetti = function (n) {
    n = n || 70;
    var cv = SG.el('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:300';
    cv.width = innerWidth; cv.height = innerHeight;
    document.body.appendChild(cv);
    var c = cv.getContext('2d');
    var cols = ['#C9FF3D', '#38E1FF', '#FF6FB5', '#FFB020', '#3DDC97', '#fff'];
    var ps = [];
    for (var i = 0; i < n; i++) ps.push({ x: innerWidth / 2 + (Math.random() - .5) * 220, y: innerHeight * .34, vx: (Math.random() - .5) * 11, vy: -Math.random() * 11 - 3, s: 4 + Math.random() * 6, r: Math.random() * 6, c: cols[i % cols.length], life: 90 + Math.random() * 40 });
    (function run() {
      c.clearRect(0, 0, cv.width, cv.height);
      var alive = 0;
      ps.forEach(function (p) {
        p.vy += .32; p.x += p.vx; p.y += p.vy; p.vx *= .995; p.r += .16; p.life--;
        if (p.life > 0 && p.y < innerHeight + 40) {
          alive++;
          c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.c;
          c.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); c.restore();
        }
      });
      if (alive) requestAnimationFrame(run); else cv.remove();
    })();
  };

  /* ---------------- cards ---------------- */
  function card(g, i) {
    var a = SG.el('a', 'card');
    a.href = '#/g/' + g.id;
    a.style.animationDelay = Math.min(i * 28, 400) + 'ms';
    a.dataset.id = g.id;
    var isNew = (g.tags || []).indexOf('جديد') > -1 || g.isNew;
    var fav = favs.has(g.id);
    a.innerHTML =
      '<div class="thumb">' + g.thumb +
      (isNew ? '<span class="badge-new">جديد</span>' : '') +
      '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></div>' +
      '<div class="c-body"><div class="c-top"><b>' + g.title + '</b>' +
      '<button class="fav' + (fav ? ' on' : '') + '" type="button" aria-label="المفضلة" aria-pressed="' + fav + '">' +
      '<svg viewBox="0 0 24 24" fill="' + (fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><path d="M12 3l2.9 6.3 6.6.7-4.9 4.5 1.4 6.6L12 17.8 5.9 21.1l1.4-6.6L2.5 10l6.6-.7L12 3z"/></svg></button></div>' +
      '<div class="c-meta"><span>' + g.cat + '</span><span class="dot"></span><span>' + (plays[g.id] ? SG.fmt(plays[g.id]) + ' لعب' : 'لعبة جديدة') + '</span></div>' +
      '</div>';
    a.querySelector('.fav').addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var on = SG.toggleFav(g.id);
      this.classList.toggle('on', on);
      this.setAttribute('aria-pressed', on);
      this.querySelector('svg').setAttribute('fill', on ? 'currentColor' : 'none');
      SND.click();
      if (on) SG.toast('أُضيفت للمفضلة');
      renderFavRail();
    });
    return a;
  }
  SG.card = card;

  /* ---------------- home render ---------------- */
  var state = { cat: 'الكل', q: '' };

  function featuredGame() {
    var g = SG.game(config.featured);
    if (g) return g;
    var list = allGames();
    for (var i = 0; i < list.length; i++) if (list[i].feat) return list[i];
    return list[0];
  }

  function syncCounts() {
    var n = allGames().length;
    var d = document.querySelector('meta[name="description"]'), og = document.querySelector('meta[property="og:description"]');
    var txt = 'Stoper Games — ' + n + ' لعبة مجانية تلعبها في المتصفح بدون تحميل أو تسجيل.';
    if (d) d.setAttribute('content', txt);
    if (og) og.setAttribute('content', txt);
    var el = $('#gameCount');
    if (el) el.textContent = n;
  }

  function renderHero() {
    var host = $('#hero');
    if (!host) return;
    var g = featuredGame();
    if (!g) { host.innerHTML = ''; return; }
    var list = allGames();
    host.innerHTML =
      '<div class="hero"><div class="hero-in">' +
      '<div><span class="hero-tag"><i></i>لعبة اليوم</span>' +
      '<h1>' + (config.siteName || 'Stoper Games') + ' — <em>' + g.title + '</em></h1>' +
      '<p>' + g.desc + '</p>' +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/g/' + g.id + '">العب الآن' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></a>' +
      '<a class="btn btn-ghost" href="#all">تصفّح كل الألعاب</a></div>' +
      '<div class="hero-stats"><div><b>' + list.length + '</b><span>لعبة</span></div>' +
      '<div><b>' + (DATA.cats.length - 1) + '</b><span>تصنيف</span></div>' +
      '<div><b>0</b><span>تحميل أو تسجيل</span></div></div></div>' +
      '<a class="hero-card" href="#/g/' + g.id + '"><div class="thumb">' + g.thumb + '</div>' +
      '<div class="hc-body"><div><b>' + g.title + '</b><small>' + g.cat + ' • ' + g.how.split('•')[0].trim() + '</small></div>' +
      '<span class="btn btn-primary btn-sm">العب</span></div></a>' +
      '</div></div>';
  }

  function renderAnnounce() {
    var host = $('#announce');
    if (!host) return;
    if (!config.announcement) { host.innerHTML = ''; return; }
    var dismissed = get('ann-dismissed', '') === config.announcement;
    if (dismissed) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="announce"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg><span>' + config.announcement + '</span>' +
      '<button class="x" aria-label="إغلاق"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    host.querySelector('.x').onclick = function () {
      set('ann-dismissed', config.announcement);
      host.innerHTML = '';
    };
  }

  function railSection(id, title, games, moreHref) {
    if (!games.length) return '';
    return '<section class="sec" id="' + id + '"><div class="sec-head"><h2>' + title + '</h2>' +
      '<span class="cnt">' + games.length + '</span>' +
      (moreHref ? '<a class="more" href="' + moreHref + '">الكل <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M14 6l-6 6 6 6"/></svg></a>' : '') +
      '</div><div class="rail"></div></section>';
  }

  function fillRail(sel, games) {
    var rail = $(sel + ' .rail');
    if (!rail) return;
    games.forEach(function (g, i) { rail.appendChild(card(g, i)); });
  }

  function renderFavRail() {
    var host = $('#fav-rail-host');
    if (!host) return;
    var favGames = allGames().filter(function (g) { return favs.has(g.id); });
    if (!favGames.length || !config.sections.favs) { host.innerHTML = ''; return; }
    host.innerHTML = railSection('favs', 'المفضلة عندك', favGames);
    fillRail('#favs', favGames.slice(0, 12));
  }

  function renderHome() {
    renderHero();
    syncCounts();
    renderAnnounce();
    var list = allGames();
    var byPlays = list.slice().sort(function (a, b) { return (plays[b.id] || 0) - (plays[a.id] || 0); })
      .filter(function (g) { return plays[g.id]; });
    var fresh = list.filter(function (g) { return g.feat || (g.tags || []).indexOf('جديد') > -1; }).slice(0, 10);

    var host = $('#rails');
    host.innerHTML =
      (config.sections.trending ? railSection('trending', byPlays.length ? 'الأكثر لعبًا عندك' : 'ابدأ من هنا', byPlays.length ? byPlays.slice(0, 10) : list.slice(0, 10)) : '') +
      '<div id="fav-rail-host"></div>' +
      (config.sections.fresh ? railSection('fresh', 'مختارة لك', fresh.length ? fresh : list.slice(0, 8)) : '');
    if (config.sections.trending) fillRail('#trending', (byPlays.length ? byPlays : list).slice(0, 10));
    if (config.sections.fresh) fillRail('#fresh', (fresh.length ? fresh : list).slice(0, 10));
    renderFavRail();

    // chips
    var chips = $('#chips');
    chips.innerHTML = DATA.cats.map(function (c) {
      var n = c === 'الكل' ? list.length : list.filter(function (g) { return g.cat === c; }).length;
      return '<button class="chip' + (state.cat === c ? ' on' : '') + '" data-cat="' + c + '">' + c + '<span class="n">' + n + '</span></button>';
    }).join('');
    chips.querySelectorAll('.chip').forEach(function (b) {
      b.onclick = function () {
        state.cat = b.dataset.cat;
        chips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === b); });
        SND.click();
        renderGrid(true);
        var all = $('#all');
        if (all && all.getBoundingClientRect().top < 0) all.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    renderGrid();
    $('#countAll').textContent = list.length;
  }

  function matches(g) {
    if (state.cat !== 'الكل' && g.cat !== state.cat) return false;
    if (state.q && (g.search || '').indexOf(state.q) === -1) return false;
    return true;
  }

  var PAGE = 60, shownCount = PAGE, lazyObs = null;
  function renderGrid(reset) {
    var grid = $('#grid');
    var list = allGames().filter(matches);
    if (reset !== false) shownCount = PAGE;
    if (!list.length) {
      grid.innerHTML = '';
      $('#empty').hidden = false;
      var m0 = $('#loadMore'); if (m0) m0.hidden = true;
      return;
    }
    $('#empty').hidden = true;
    grid.className = 'grid stagger view-enter';
    grid.innerHTML = '';
    list.slice(0, shownCount).forEach(function (g, i) { grid.appendChild(card(g, i)); });
    var old = $('#loadMore'); if (old) old.remove();
    if (list.length > shownCount) {
      var btn = SG.el('button', 'btn btn-ghost', 'عرض المزيد (' + (list.length - shownCount) + ')');
      btn.id = 'loadMore';
      btn.type = 'button';
      btn.style.cssText = 'margin:22px auto 0;display:block';
      btn.onclick = function () { shownCount += PAGE; renderGrid(false); };
      grid.parentNode.insertBefore(btn, grid.nextSibling);
      if (lazyObs) lazyObs.disconnect();
      if ('IntersectionObserver' in window) {
        lazyObs = new IntersectionObserver(function (ents) {
          if (ents[0].isIntersecting && shownCount < list.length) { shownCount += PAGE; renderGrid(false); }
        }, { rootMargin: '600px' });
        lazyObs.observe(btn);
      }
    }
  }

  /* ---------------- search ---------------- */
  function initSearch() {
    var input = $('#q'), box = $('#sugg');
    if (!input) return;
    var sel = -1, results = [];
    function close() { box.hidden = true; box.innerHTML = ''; sel = -1; }
    function draw() {
      var q = input.value.trim().toLowerCase();
      state.q = q;
      renderGrid(true);
      if (!q) return close();
      results = allGames().filter(function (g) { return (g.search || '').indexOf(q) > -1; }).slice(0, 6);
      if (!results.length) { box.innerHTML = '<div style="padding:12px;color:var(--muted);font-size:13px">مفيش نتائج لـ «' + input.value + '»</div>'; box.hidden = false; return; }
      box.innerHTML = results.map(function (g, i) {
        return '<button data-i="' + i + '" class="' + (i === sel ? 'sel' : '') + '"><span class="si-th">' + g.thumb + '</span>' +
          '<span><b>' + g.title + '</b><small>' + g.cat + '</small></span></button>';
      }).join('');
      box.hidden = false;
      box.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () { openGame(results[+b.dataset.i].id); input.blur(); close(); };
      });
    }
    var dTimer = null;
    input.addEventListener('input', function () {
      clearTimeout(dTimer);
      var q0 = input.value.trim();
      if (!q0) { draw(); return; }
      dTimer = setTimeout(draw, 90);
    });
    input.addEventListener('focus', function () { if (input.value.trim()) draw(); });
    input.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, results.length - 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      else if (e.key === 'Enter') { if (results[sel >= 0 ? sel : 0]) { openGame(results[sel >= 0 ? sel : 0].id); input.blur(); close(); } }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });
    document.addEventListener('click', function (e) {
      if (!box.hidden && !box.contains(e.target) && e.target !== input) close();
    });
  }

  /* ---------------- game view ---------------- */
  var api = null, currentGame = null, overlayEl = null, pausedByUser = false;

  function buildApi(g) {
    var score = 0;
    var a = {
      score: function (v) {
        if (v === undefined) return score;
        score = Math.max(0, Math.round(v || 0));
        var el = $('#statScore b'); if (el) el.textContent = SG.fmt(score);
        return score;
      },
      hud: function (o) {
        if (o.label && $('#statScore span')) $('#statScore span').textContent = o.label;
        if (o.best !== false) {
          var b = $('#statBest b');
          if (b) b.textContent = SG.fmt(o.best != null ? o.best : Math.max(SG.best(g.id), score));
        }
        if (o.extra) {
          var e = $('#statExtra');
          if (e) { e.hidden = false; e.querySelector('span').textContent = o.extraLabel || 'المستوى'; e.querySelector('b').textContent = o.extra; }
        }
      },
      hint: function (t) { var h = $('#gvHint'); if (h) h.innerHTML = t; },
      sound: function (name) { (SND[name] || SND.click)(); },
      beep: SG.beep,
      paused: function () { return paused; },
      done: function (finalScore, opts) {
        opts = opts || {};
        finalScore = Math.max(0, Math.round(finalScore != null ? finalScore : score));
        var isBest = SG.setBest(g.id, finalScore);
        showOverlay({
          title: opts.win ? 'أحسنت! 🎉' : 'انتهت الجولة',
          big: SG.fmt(finalScore),
          text: (opts.msg ? opts.msg + ' — ' : '') + 'أفضل نتيجة لك: ' + SG.fmt(SG.best(g.id)),
          best: isBest && finalScore > 0
        });
        if (isBest && finalScore > 0) { SG.confetti(90); SND.win(); } else SND.bad();
      },
      fail: function (msg, finalScore) { a.done(finalScore, { msg: msg }); },
      stage: $('#stage')
    };
    return a;
  }

  function showOverlay(o) {
    var host = $('#overlay');
    host.hidden = false;
    host.innerHTML = '<div class="sheet"><h3>' + o.title + '</h3>' +
      (o.best ? '<div style="font-size:12px;font-weight:900;color:var(--accent);letter-spacing:.08em;margin-bottom:6px">رقم قياسي جديد</div>' : '') +
      '<div class="big">' + o.big + '</div><p>' + o.text + '</p>' +
      '<div class="row"><button class="btn btn-primary" id="ovAgain">العب تاني</button>' +
      '<button class="btn btn-ghost" id="ovBack">كل الألعاب</button></div></div>';
    $('#ovAgain').onclick = function () { closeOverlay(); openGame(g_cur.id, true); };
    $('#ovBack').onclick = function () { location.hash = '#/'; };
  }
  var g_cur = null;

  function closeOverlay() { var h = $('#overlay'); if (h) { h.hidden = true; h.innerHTML = ''; } }

  function pauseGame(on) {
    paused = !!on;
    var h = $('#pauseOverlay');
    if (!h) return;
    if (on) {
      h.hidden = false;
      h.innerHTML = '<div class="sheet"><h3>وقفة</h3><p>اللعبة متوقفة. كمّل لما تكون جاهز.</p>' +
        '<div class="row"><button class="btn btn-primary" id="pResume">كمّل</button>' +
        '<button class="btn btn-ghost" id="pRestart">من الأول</button>' +
        '<button class="btn btn-ghost" id="pExit">خروج</button></div></div>';
      $('#pResume').onclick = function () { pauseGame(false); };
      $('#pRestart').onclick = function () { pauseGame(false); openGame(g_cur.id, true); };
      $('#pExit').onclick = function () { location.hash = '#/'; };
    } else { h.hidden = true; h.innerHTML = ''; }
  }
  SG.pauseGame = pauseGame;

  function openGame(id, isRestart) {
    var g = SG.game(id);
    if (!g) { SG.toast('اللعبة غير موجودة'); location.hash = '#/'; return; }
    var eng = engines[id];

    // teardown previous
    if (scope) { scope.forEach(function (f) { try { f(); } catch (e) {} }); }
    scope = []; SG.scope(scope);
    ticks.length = 0;
    paused = false;

    g_cur = g; currentGame = g;
    SG.view = 'game';
    recordPlay(id);

    var gv = $('#gv');
    gv.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#gvTitle').textContent = g.title;
    $('#gvSub').textContent = g.cat + ' • ' + (g.custom ? 'لعبة مضافة' : 'Stoper Games');
    $('#statScore span').textContent = 'النقاط';
    $('#statScore b').textContent = '0';
    $('#statBest b').textContent = SG.fmt(SG.best(id));
    $('#statExtra').hidden = true;
    $('#gvHint').innerHTML = g.how || '';
    $('#stage').innerHTML = '';
    $('#stage').className = 'stage' + (['mines', 'sudoku', 'match3', 'ttt', 'connect4', 'memory', 'sliding', 'maze', 'hanoi', 'g2048', 'word', 'color', 'simon'].indexOf(id) > -1 ? ' wide' : '');
    closeOverlay();
    $('#pauseOverlay').hidden = true;

    api = buildApi(g);
    document.title = g.title + ' • ' + config.siteName;

    if (!isRestart && location.hash !== '#/g/' + id) history.pushState(null, '', '#/g/' + id);

    var padTarget = null;
    if (eng && eng.mount) {
      try { eng.mount($('#stage'), api); padTarget = document; }
      catch (e) { console.error(e); $('#stage').innerHTML = '<div class="empty"><b>تعذّر تشغيل اللعبة</b>حاول تحدّث الصفحة.</div>'; }
    } else if (g.src || g.embed) {
      var f = SG.el('iframe');
      f.src = g.src || g.embed;
      f.style.cssText = 'width:100%;height:min(72vh,640px);border:0;border-radius:14px;background:#000;display:block';
      f.setAttribute('allowfullscreen', 'true');
      f.setAttribute('allow', 'autoplay; fullscreen');
      $('#stage').appendChild(f);
      $('#stage').classList.add('tp');
      padTarget = f;
    } else {
      $('#stage').innerHTML = '<div class="empty"><b>اللعبة مش متاحة دلوقتي</b>جرّب لعبة تانية.</div>';
    }
    buildGamepad(g, padTarget);
    renderCredit(g);
    api.hud({});
  }

  function closeGame() {
    if (scope) scope.forEach(function (f) { try { f(); } catch (e) {} });
    scope = null; SG.scope(null);
    ticks.length = 0;
    paused = false;
    SG.view = 'home';
    var gv = $('#gv'); if (gv) gv.hidden = true;
    document.body.style.overflow = '';
    document.title = config.siteName + ' | ألعاب مجانية في المتصفح';
    renderHome();
    window.scrollTo(0, 0);
  }

  /* ---------------- on-screen gamepad ---------------- */
  function emitKey(target, type, key, code, keyCode) {
    var doc, win;
    try { doc = target && target.contentDocument ? target.contentDocument : document; win = target && target.contentWindow ? target.contentWindow : window; }
    catch (e) { doc = document; win = window; }
    if (!doc) return;
    var ev;
    try {
      ev = new win.KeyboardEvent(type, { key: key, code: code, keyCode: keyCode, which: keyCode, bubbles: true, cancelable: true });
      try { Object.defineProperty(ev, 'keyCode', { get: function () { return keyCode; } }); } catch (e2) {}
      try { Object.defineProperty(ev, 'which', { get: function () { return keyCode; } }); } catch (e2) {}
    } catch (e) { ev = doc.createEvent('Event'); ev.initEvent(type, true, true); }
    (doc.body || doc).dispatchEvent(ev);
  }
  var KEYMAP = {
    ArrowUp: ['ArrowUp', 'ArrowUp', 38], ArrowDown: ['ArrowDown', 'ArrowDown', 40],
    ArrowLeft: ['ArrowLeft', 'ArrowLeft', 37], ArrowRight: ['ArrowRight', 'ArrowRight', 39],
    Space: [' ', 'Space', 32], Enter: ['Enter', 'Enter', 13]
  };
  var PADS = {
    snake: 'dpad', tetris: 'dpad+a', breakout: 'dpad', pong: 'dpad', dodge: 'dpad',
    maze: 'dpad', g2048: 'dpad', sliding: 'dpad', mines: 'dpad+a', connect4: 'dpad+a',
    ttt: 'dpad+a', hanoi: 'dpad+a', flappy: 'a', stack: 'a'
  };
  function buildGamepad(g, target) {
    var spec = g.pad || PADS[g.id] || (g.src ? 'dpad+a' : 'tap');
    if (spec === 'tap') return;
    Array.prototype.forEach.call(document.querySelectorAll('.padwrap'), function (n) { n.remove(); });
    var wrap = SG.el('div', 'padwrap');
    var dpad = spec.indexOf('dpad') === 0;
    var hasA = spec.indexOf('a') > -1;
    var html = dpad
      ? '<div class="pad-cluster dpad">' +
        '<button class="pk up" data-k="ArrowUp" aria-label="فوق">▲</button>' +
        '<button class="pk left" data-k="ArrowLeft" aria-label="شمال">◀</button>' +
        '<button class="pk right" data-k="ArrowRight" aria-label="يمين">▶</button>' +
        '<button class="pk down" data-k="ArrowDown" aria-label="تحت">▼</button>' +
        '</div>'
      : '<div></div>';
    html += hasA
      ? '<div class="pad-cluster acts"><button class="ab" data-k="Space" aria-label="زر الإجراء">A</button></div>'
      : '<div></div>';
    wrap.innerHTML = html;
    $('#gvBody').appendChild(wrap);
    var held = {};
    Array.prototype.forEach.call(wrap.querySelectorAll('[data-k]'), function (btn) {
      var k = btn.dataset.k, timer = null;
      function down(e) {
        e.preventDefault();
        if (held[k]) return;
        held[k] = 1; btn.classList.add('down');
        var m = KEYMAP[k];
        emitKey(target, 'keydown', m[0], m[1], m[2]);
        if (k.indexOf('Arrow') === 0) {
          timer = setInterval(function () { emitKey(target, 'keydown', m[0], m[1], m[2]); }, 110);
        }
      }
      function up(e) {
        if (!held[k]) return;
        if (e) e.preventDefault();
        held[k] = 0; btn.classList.remove('down');
        clearInterval(timer);
        var m = KEYMAP[k];
        emitKey(target, 'keyup', m[0], m[1], m[2]);
      }
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });
    SG.on(document, 'visibilitychange', function () {
      Object.keys(held).forEach(function (k) {
        if (held[k]) { var m = KEYMAP[k]; emitKey(target, 'keyup', m[0], m[1], m[2]); held[k] = 0; }
      });
    });
  }

  function renderCredit(g) {
    var host = $('#gvCredit');
    if (!host) return;
    if (g.license || g.author) {
      host.innerHTML = 'لعبة ' + (g.author ? '<b>' + g.author + '</b>' : '') + ' • رخصة <b>' + (g.license || '') + '</b>' +
        (g.source ? ' • <a href="' + g.source + '" target="_blank" rel="noopener">المصدر</a>' : '') +
        ' • <a href="credits.html" target="_blank" rel="noopener">كل الحقوق</a>';
      host.hidden = false;
    } else { host.hidden = true; host.innerHTML = ''; }
  }

  /* ---------------- router ---------------- */
  function route() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/g\/([\w-]+)$/);
    if (m) openGame(m[1]);
    else if (h === '#all') { $('#all') && $('#all').scrollIntoView({ behavior: 'smooth' }); if (SG.view === 'game') closeGame(); }
    else if (SG.view === 'game') closeGame();
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyTheme();
    applyConfig();
    var s = get('stats', { sessions: 0, total: 0 });
    s.sessions = (s.sessions || 0) + 1; s.last = Date.now();
    set('stats', s);

    // header buttons
    var tb = $('#themeBtn'); if (tb) tb.onclick = SG.cycleTheme;
    var sb = $('#soundBtn');
    function paintSound() {
      if (!sb) return;
      sb.innerHTML = soundOn
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>';
      sb.setAttribute('aria-label', soundOn ? 'كتم الصوت' : 'تشغيل الصوت');
    }
    if (sb) { sb.onclick = function () { SG.toggleSound(); paintSound(); }; paintSound(); }

    var pb = $('#pauseBtn'); if (pb) pb.onclick = function () { pauseGame(true); };
    var rb = $('#restartBtn'); if (rb) rb.onclick = function () { if (g_cur) openGame(g_cur.id, true); };
    var fs = $('#fsBtn');
    if (fs) fs.onclick = function () {
      if (!document.fullscreenElement) (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
      else document.exitFullscreen();
    };
    var back = $('#backBtn'); if (back) back.onclick = function () { location.hash = '#/'; };
    var share = $('#shareBtn');
    if (share) share.onclick = function () {
      var url = location.href;
      if (navigator.share) navigator.share({ title: g_cur ? g_cur.title : config.siteName, url: url }).catch(function () {});
      else { navigator.clipboard && navigator.clipboard.writeText(url); SG.toast('اتنسخ اللينك'); }
    };

    SG.keys({
      Escape: function () {
        if (!$('#overlay').hidden) { closeOverlay(); return; }
        if (SG.view === 'game') { if (!paused) pauseGame(true); else pauseGame(false); }
      },
      p: function () { if (SG.view === 'game') pauseGame(!paused); }
    });

    initSearch();
    SG.keys({ '/': function () { var q = $('#q'); if (q && SG.view !== 'game') { q.focus(); q.select(); } } });
    function start() { renderHome(); route(); }
    // published config (owner exports it from the admin dashboard) then local overrides
    // paint the catalogue first, then apply published config when it arrives
    start();
    try {
      fetch('site-config.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (j && typeof j === 'object') {
            config = Object.assign({}, DEFAULT_CONFIG, j, get('config', {})); SG.config = config; applyConfig();
          }
        }).catch(function () {});
    } catch (e) {}
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);

    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }

  SG.openGame = openGame;
  SG.view = 'home';
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
