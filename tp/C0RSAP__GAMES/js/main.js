'use strict';
const GAMES = [
  ['billiards-3d', 'Бильярд 3D', 'Пул 8-ball · вид от кия', 'local ai', 'billiards3d', '#38bdf8', '1P / 2P'],
  ['billiards', 'Бильярд', 'Классический пул 8-ball', 'local ai', 'billiards', '#38bdf8', '1P / 2P'],
  ['chess', 'Шахматы', 'С роботом или вдвоём', 'logic local ai', 'chess', '#38bdf8', '1P / 2P'],
  ['checkers', 'Шашки', 'Русские шашки · робот / 2P', 'logic local ai', 'checkers', '#38bdf8', '1P / 2P'],
  ['airhockey', 'Аэрохоккей', 'Шайба с роботом или 2P', 'arcade local ai', 'airhockey', '#38bdf8', '1P / 2P'],
  ['battleship', 'Морской бой', 'С роботом или вдвоём', 'logic local ai', 'battleship', '#38bdf8', '1P / 2P'],
  ['pong', 'Понг+', 'С роботом или вдвоём', 'arcade local ai', 'pong', '#38bdf8', '1P / 2P'],
  ['sumo', 'Сумо', 'С роботами или 2–4 игрока', 'arcade local ai', 'sumo', '#38bdf8', '1–4P'],
  ['duel', 'Дуэль', 'С роботом или вдвоём', 'arcade local ai', 'duel', '#38bdf8', '1P / 2P'],
  ['hangman', 'Виселица', 'Угадай слово', 'logic local ai', 'hangmanLoop', '#38bdf8', '1P / 2P'],
  ['wordle', 'Wordle', 'Слова из 5–6 букв', 'logic', 'wordle', '#38bdf8', '1P'],
  ['race', 'Гонка', 'Скоростной раннер', 'arcade', 'race', '#38bdf8', '1P'],
  ['flappy', 'Флаппи', 'Прыгающий куб', 'arcade', 'flappy', '#38bdf8', '1P'],
  ['pacman', 'Пэкмен', 'Лабиринт с призраками', 'arcade', 'pacman', '#38bdf8', '1P'],
  ['mines', 'Сапёр', 'Минное поле', 'logic', 'mines', '#38bdf8', '1P'],
  ['slots', 'Слоты', 'Демо с игровыми монетами', 'arcade', 'slots', '#38bdf8', '1P'],
  ['tictactoe', 'Крестики-нолики', '3×3 или 5×5 · робот / 2P', 'logic local ai', 'tictactoe', '#38bdf8', '1P / 2P']
];
const GAME_MAP = new Map(GAMES.map(game => [game[0], game]));
const WORD_LISTS = ['words/words5.js', 'words/words6.js'];
const lobby = document.querySelector('#lobby');
const grid = document.querySelector('#game-grid');
const sound = document.querySelector('#sound');
const searchInput = document.querySelector('#search');
const emptySearch = document.querySelector('#empty-search');
const recentBar = document.querySelector('#recent-bar');
const recentList = document.querySelector('#recent-list');
const totalStats = document.querySelector('#total-stats');
const statusLine = document.querySelector('#load-status');
const filters = [...document.querySelectorAll('[data-filter]')];
const scripts = new Map();
let activeFilter = 'all';
let busy = false;
let currentGameId = null;

function loadScript(path) {
  if (scripts.has(path)) return scripts.get(path);
  const loaded = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${path}?v=8`;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error(path)); };
    document.head.append(script);
  }).catch(error => { scripts.delete(path); throw error; });
  scripts.set(path, loaded);
  return loaded;
}

function setGameHash(id) {
  const target = id ? `#${id}` : '';
  if (location.hash === target) return;
  try {
    if (id) history.pushState({ game: id }, '', target);
    else history.replaceState(null, '', location.pathname + location.search);
  } catch (_) {
    if (id) location.hash = target;
  }
}

async function startGame(game, trigger, fromHash = false) {
  if (busy || !game) return;
  busy = true;
  const [id, title, , , entry] = game;
  currentGameId = id;
  statusLine.hidden = false;
  statusLine.textContent = `Загрузка: ${title}…`;
  try {
    if (id === 'wordle' || id === 'hangman') {
      await Promise.all(WORD_LISTS.map(loadScript));
      await loadScript('words/loader.js');
    }
    if (id === 'billiards-3d') await loadScript('js/billiards.js');
    await loadScript(`js/${id}.js`);
    statusLine.hidden = true;
    lobby.hidden = true;
    stage.hidden = false;
    document.body.classList.add('playing');
    document.querySelector('#play-title').textContent = title;
    document.querySelector('#open-pool').hidden = id !== 'billiards-3d';
    if (!fromHash) setGameHash(id);
    document.querySelector('#back').focus({ preventScroll: true });
    await runGame(window[entry], id);
  } catch (error) {
    console.error(error);
    statusLine.hidden = false;
    statusLine.textContent = `Не удалось запустить «${title}». Попробуй ещё раз.`;
  } finally {
    stage.hidden = true;
    lobby.hidden = false;
    document.body.classList.remove('playing');
    currentGameId = null;
    busy = false;
    if (location.hash && GAME_MAP.has(location.hash.slice(1))) {
      setGameHash(null);
    }
    refreshCatalogStats();
    (trigger && document.contains(trigger) ? trigger : cards[0])?.focus({ preventScroll: true });
    if (!statusLine.hidden) statusLine.scrollIntoView({ block: 'nearest' });
  }
}

drawFeatureArt(document.querySelector('#feature-art'), false);

// Витрина «Рекомендуем»: игра меняется каждый день.
const SPOT_IDS = ['chess', 'battleship', 'airhockey', 'pacman', 'wordle', 'checkers', 'sumo'];
const spotGame = GAME_MAP.get(SPOT_IDS[Math.floor(Date.now() / 86400000) % SPOT_IDS.length]);
const spotCard = document.querySelector('#spot-card');
if (spotCard && spotGame) {
  const [, spotTitle, spotDesc, , , spotColor] = spotGame;
  document.querySelector('#spot-title').textContent = spotTitle;
  document.querySelector('#spot-sub').textContent = spotDesc;
  spotCard.style.setProperty('--card-accent', spotColor);
  drawGameArt(document.querySelector('#spot-art'), spotGame[0], spotColor, 110);
  spotCard.addEventListener('click', () => startGame(spotGame, spotCard));
}

const cards = GAMES.map(game => {
  const [id, title, description, , , color, modeLabel] = game;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'game-card';
  button.style.setProperty('--card-accent', color);

  const media = document.createElement('span');
  media.className = 'card-media';
  const art = document.createElement('canvas');
  art.width = 540;
  art.height = 240;
  art.setAttribute('aria-hidden', 'true');
  drawGameArt(art, id, color, 120);
  const play = document.createElement('span');
  play.className = 'card-play';
  play.setAttribute('aria-hidden', 'true');
  play.textContent = '▶';
  media.append(art, play);

  const info = document.createElement('span');
  info.className = 'card-info';
  const name = document.createElement('span');
  name.className = 'card-name';
  name.textContent = title;
  const desc = document.createElement('span');
  desc.className = 'card-description';
  desc.textContent = description;

  const badges = document.createElement('span');
  badges.className = 'card-badges';
  const modeBadge = document.createElement('span');
  modeBadge.className = 'card-badge';
  modeBadge.textContent = modeLabel;
  const recordBadge = document.createElement('span');
  recordBadge.className = 'card-badge card-record';
  recordBadge.hidden = true;
  badges.append(modeBadge, recordBadge);

  info.append(name, desc, badges);
  button.append(media, info);
  button.addEventListener('click', () => startGame(game, button));
  grid.append(button);
  return button;
});

function refreshCatalogStats() {
  const stats = loadStats();
  let playsTotal = 0;
  let winsTotal = 0;
  cards.forEach((card, i) => {
    const [id] = GAMES[i];
    const entry = stats.games[id];
    const recordBadge = card.querySelector('.card-record');
    if (entry) {
      playsTotal += entry.plays || 0;
      winsTotal += entry.wins || 0;
    }
    if (entry?.best !== undefined) {
      recordBadge.hidden = false;
      recordBadge.textContent = `Рекорд: ${entry.bestLabel || entry.best}`;
    } else if (entry?.wins > 0) {
      recordBadge.hidden = false;
      recordBadge.textContent = `Побед: ${entry.wins}`;
    } else {
      recordBadge.hidden = true;
    }
  });
  if (playsTotal > 0) {
    totalStats.hidden = false;
    totalStats.textContent = winsTotal > 0
      ? `Игр: ${playsTotal} · Побед: ${winsTotal}`
      : `Сыграно: ${playsTotal}`;
  } else {
    totalStats.hidden = true;
  }
  const recentGames = stats.recent.map(id => GAME_MAP.get(id)).filter(Boolean);
  recentList.innerHTML = '';
  recentBar.hidden = recentGames.length === 0;
  for (const game of recentGames) {
    const [, title, , , , color] = game;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'recent-chip';
    const dot = document.createElement('span');
    dot.className = 'recent-dot';
    dot.style.background = color;
    chip.append(dot, document.createTextNode(title));
    chip.addEventListener('click', () => startGame(game, chip));
    recentList.append(chip);
  }
}

function applyFilters(immediateReveal = false) {
  const query = (searchInput?.value || '').trim().toLowerCase();
  let visibleCount = 0;
  cards.forEach((card, i) => {
    const [, title, description, tags] = GAMES[i];
    const matchesTag = activeFilter === 'all' || tags.split(' ').includes(activeFilter);
    const matchesSearch = !query || title.toLowerCase().includes(query) || description.toLowerCase().includes(query);
    const show = matchesTag && matchesSearch;
    card.hidden = !show;
    if (show) {
      visibleCount++;
      if (immediateReveal) card.classList.add('is-visible');
    }
  });
  document.querySelector('#game-count').textContent = visibleCount;
  if (emptySearch) emptySearch.hidden = visibleCount > 0;
}

function filterGames(filter, immediateReveal = true) {
  activeFilter = filter.dataset.filter;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
  applyFilters(immediateReveal);
}
filters.forEach(filter => filter.addEventListener('click', () => filterGames(filter, true)));
searchInput?.addEventListener('input', () => applyFilters(true));
filterGames(filters[0], false);

// Плавное появление элементов при прокрутке (без мерцания и задержки ввода)
const revealTargets = [
  document.querySelector('.bento-hero'),
  document.querySelector('.catalog-head'),
  ...cards
].filter(Boolean);
revealTargets.forEach((el, idx) => {
  el.classList.add('reveal');
  if (idx >= 2) el.style.setProperty('--reveal-delay', `${Math.min(3, (idx - 2) % 4) * 45}ms`);
});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -28px 0px', threshold: 0.04 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}
refreshCatalogStats();
window.addEventListener('arcada:stats', refreshCatalogStats);

document.querySelector('#featured').addEventListener('click', event => startGame(GAMES[0], event.currentTarget));
document.querySelector('#random-game')?.addEventListener('click', event => {
  const visibleGames = GAMES.filter((_, i) => !cards[i].hidden);
  const pool = visibleGames.length ? visibleGames : GAMES;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  startGame(chosen, event.currentTarget);
});
document.querySelector('#fullscreen')?.addEventListener('click', toggleFull);
sound.addEventListener('click', toggleSound);

addEventListener('keydown', event => {
  if (busy || event.ctrlKey || event.metaKey || event.altKey) return;
  if (document.activeElement === searchInput) {
    if (event.code === 'Escape') {
      if (searchInput.value) { searchInput.value = ''; applyFilters(); }
      else searchInput.blur();
    } else if (event.code === 'Enter') {
      const first = cards.find(card => !card.hidden);
      if (first) first.click();
    }
    return;
  }
  if (event.key === '/' && searchInput) {
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }
  if (event.code === 'Enter' && document.activeElement === document.body) {
    cards.find(card => !card.hidden)?.click();
  }
  const visible = cards.filter(card => !card.hidden);
  const index = visible.indexOf(document.activeElement);
  const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const step = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1, ArrowUp: -columns, KeyW: -columns, ArrowDown: columns, KeyS: columns }[event.code];
  if (!step || !visible.length) return;
  event.preventDefault();
  const next = index < 0 ? 0 : (index + step + visible.length) % visible.length;
  visible[next].focus();
});

function syncFromHash() {
  const hashId = location.hash.slice(1);
  if (busy) {
    if (hashId !== currentGameId) {
      if (paused) closePause(true);
      else document.querySelector('#back')?.click();
    }
    return;
  }
  const hashedGame = GAME_MAP.get(hashId);
  if (hashedGame) startGame(hashedGame, cards[GAMES.indexOf(hashedGame)], true);
}
window.addEventListener('hashchange', syncFromHash);
syncFromHash();

if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
  navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => { });
}
