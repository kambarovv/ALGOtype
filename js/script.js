/* ════════════════════════════════════════════════
   ALGO TYPING  —  app.js
   ════════════════════════════════════════════════ */

// ── WORD BANKS ────────────────────────────────────
const WORDS = {
  easy: ["the","be","to","of","and","a","in","that","have","it","for","on","are","with","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","people","into","year","your","good","some","could","them","see","other","than","then","now","look","only","come","its","over","think","also","back","after","use","two","how","our","work","first","well","way","even","new","want","any","these","give","day","most","us","between","need","large","hold","turn","end","does","set","put","big","both","old","too","same","tell","boy","follow","came","want","show","also","around","form","small","set","put","does","three","another","well","large","always","those","every","near","add","food","between","own","below","country","plant","last","school","father","keep","tree","never","start","city","earth","eyes","light","thought","head","under","story","saw","left","few","while","along","might","close","something","seem","next","hard","open","example","begin","life","always","those","both","paper","together","got","group","often","run","important","until","children","side","feet","car","mile","night","walk","white","sea","began","grow","took","river","four","carry","state","once","book","hear","stop","without","second","late","miss","idea","eat","face","watch","far","indian","real","almost","let","above","girl","sometimes","mountains","cut","young","talk","soon","list","song","leave","family","body"],
  medium: ["abandon","ability","absence","absolute","abstract","achieve","acquire","address","adequate","adjacent","admire","advance","advocate","affirm","agency","agenda","aggregate","agile","align","allocate","analyze","anchor","announce","approach","aspect","assess","assign","assume","attach","attempt","balance","barrier","benchmark","benefit","boundary","capacity","capture","category","challenge","channel","clarity","cluster","coherent","compete","complex","concept","context","contrast","convert","create","crucial","cycle","database","debate","decline","define","deploy","detail","develop","digital","direct","discuss","display","distinct","document","domain","dynamic","enhance","ensure","evolve","examine","execute","expand","explore","extract","feature","flexible","focus","format","formula","forward","framework","function","generate","global","handle","identify","impact","implement","improve","insight","integrate","iterate","justify","maintain","manage","method","migrate","monitor","network","neutral","observe","optimize","organize","outcome","overview","pattern","perform","platform","predict","prepare","primary","process","produce","project","provide","publish","reduce","reflect","release","resolve","resource","respond","retain","review","robust","scalar","secure","segment","sequence","signal","simulate","solution","source","support","system","target","technical","template","terminal","trigger","update","validate","version","workflow","achieve","precise","compose","explore","propose","confirm","convert","deliver","develop","display","enforce","examine","execute","expand","explain","express","extend","filter","gather","import","install","measure","modify","notify","operate","package","present","protect","receive","replace","require","restore","return","select","specify","submit","suggest","transfer","transform"],
  hard: ["abstraction","acknowledgment","accommodate","accumulation","acquaintance","administrative","ambiguity","ameliorate","anomalous","anthropomorphic","anticipation","approximation","archaeological","architectural","asynchronous","authentication","authorization","bibliographic","bureaucratic","characteristic","chronological","circumnavigate","classification","collaboration","commemoration","communication","computational","conceptualization","configuration","conglomerate","consciousness","consolidation","contemplation","controversial","crystallization","deliberation","denomination","deterioration","differentiation","disambiguation","discrimination","documentation","electromagnetic","entrepreneurial","environmental","epistemological","establishment","experimentation","extrapolation","falsification","fragmentation","functionality","generalization","globalization","hallucination","heterogeneous","hypothesis","identification","idiosyncratic","implementation","inconsistency","infrastructure","initialization","instantiation","interpretation","introspection","investigation","invulnerability","juxtaposition","justification","acknowledgment","lexicographical","manifestation","metamorphosis","methodology","microarchitecture","miscellaneous","misinterpretation","multiplication","nanotechnology","neutralization","nomenclature","normalization","onomatopoeia","optimization","orchestration","overestimation","paradigm","parallelization","parameterization","permutation","phenomenon","polymorphism","precipitation","prioritization","probabilistic","quantification","reconfiguration","reinterpretation","representation","responsibility","sophisticated","specification","stereotypical","superimposition","synchronization","telecommunication","transformation","transportation","unauthorized","uncharacteristic","underestimation","vulnerability"]
};

// ── STATE ─────────────────────────────────────────
const S = {
  mode: 'word',       // 'word' | 'time'
  diff: 'easy',
  countIdx: 0,
  custom: null,
  wordCounts: [15, 25, 50],
  timeCounts: [15, 30, 60],

  words: [],
  chars: [],
  typed: [],
  pos: 0,

  started: false,
  done: false,
  startTime: null,
  timerInterval: null,
  timeLeft: 0,

  // settings
  refreshKey: 'Tab',
  shakeOnError: true,
  soundOnError: false,
  smoothScroll: true,
  currentTheme: 'default',
  bgImage: 'none',
  fontFamily: 'Fira Code',

  mistakes: {},
  rawKeys: 0,
  correctKeys: 0,
  lastWords: [],
};

// ── DOM REFS ──────────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ── FONT FAMILIES ─────────────────────────────────
const FONTS = [
  'Fira Code',
  'Source Code Pro',
  'IBM Plex Mono',
  'Space Mono',
  'Inconsolata',
  'Courier Prime',
  'monospace',
];

// ── THEME CONFIG ──────────────────────────────────
const THEMES = {
  default:  { bg1:'#020d0e', bg2:'#05282c', label:'Teal' },
  black:    { bg1:'#000000', bg2:'#0a0a0a', label:'Black' },
  white:    { bg1:'#f5f5f0', bg2:'#e8e8e0', label:'White' },
  darkblue: { bg1:'#020510', bg2:'#07123a', label:'Dark Blue' },
  green:    { bg1:'#020a04', bg2:'#061a0a', label:'Green' },
};

const SWATCHES = {
  default:  'linear-gradient(135deg,#020d0e,#05282c)',
  black:    'linear-gradient(135deg,#000,#1a1a1a)',
  white:    'linear-gradient(135deg,#f5f5f0,#d8d8d0)',
  darkblue: 'linear-gradient(135deg,#020510,#07123a)',
  green:    'linear-gradient(135deg,#020a04,#061a0a)',
};

// ── BACKGROUND IMAGES ─────────────────────────────
// We embed CSS gradient versions of the user's uploaded images as fallback.
// The user can also add their own via URL input.
const BG_OPTIONS = [
  { id:'none',      label:'None',       style:'background:var(--surface)' },
  { id:'space',     label:'Space',      style:'background:linear-gradient(160deg,#020d0e 0%,#05282c 100%)' },
  { id:'teal-grad', label:'Teal',       style:'background:linear-gradient(180deg,#020d0e 0%,#0a2a30 100%)' },
  { id:'midnight',  label:'Midnight',   style:'background:linear-gradient(160deg,#020510 0%,#07123a 100%)' },
  { id:'forest',    label:'Forest',     style:'background:linear-gradient(160deg,#020a04 0%,#0a2010 100%)' },
  { id:'coal',      label:'Coal',       style:'background:linear-gradient(160deg,#000 0%,#111 100%)' },
  { id:'custom',    label:'Custom URL', style:'background:repeating-linear-gradient(45deg,#222 0,#222 10px,#1a1a1a 0,#1a1a1a 20px)' },
];

// ── INIT ──────────────────────────────────────────
function init() {
  buildFontSelect();
  buildThemeSwatches();
  buildBgPicker();
  updateCountBtns();
  newTest();

  // Global keydown to focus typing
  document.addEventListener('keydown', globalKey);
}

// ── FONT ──────────────────────────────────────────
function buildFontSelect() {
  const sel = $('fontSelect');
  if (!sel) return;
  sel.innerHTML = '';
  FONTS.forEach(f => {
    const o = document.createElement('option');
    o.value = f;
    o.textContent = f;
    o.style.fontFamily = f;
    sel.appendChild(o);
  });
  sel.value = S.fontFamily;
  sel.addEventListener('change', () => setFont(sel.value));
}

function setFont(f) {
  S.fontFamily = f;
  document.documentElement.style.setProperty('--font-mono', `'${f}', monospace`);
  toast('Font: ' + f);
}

// ── THEME ─────────────────────────────────────────
function buildThemeSwatches() {
  const wrap = $('themeSwatches');
  if (!wrap) return;
  wrap.innerHTML = '';
  Object.entries(SWATCHES).forEach(([key, grad]) => {
    const d = document.createElement('div');
    d.className = 'swatch' + (key === S.currentTheme ? ' active' : '');
    d.style.cssText = grad;
    d.title = THEMES[key].label;
    d.dataset.key = key;
    d.addEventListener('click', () => applyTheme(key));
    wrap.appendChild(d);
  });
}

function applyTheme(key) {
  S.currentTheme = key;
  document.documentElement.setAttribute('data-theme', key === 'default' ? '' : key);
  $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.key === key));
  toast('Theme: ' + (THEMES[key]?.label || key));
}

// ── BACKGROUND ────────────────────────────────────
function buildBgPicker() {
  const wrap = $('bgPicker');
  if (!wrap) return;
  wrap.innerHTML = '';
  BG_OPTIONS.forEach(opt => {
    if (opt.id === 'custom') {
      // URL input option
      const d = document.createElement('div');
      d.className = 'bg-opt' + (S.bgImage === 'custom' ? ' active' : '');
      d.style.cssText = opt.style + ';display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:6px';
      d.dataset.id = 'custom';
      d.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="var(--text2)" stroke-width="1.5" width="18" height="18"><path d="M12 5v14M5 12h14"/></svg><span style="font-size:8px;color:var(--text2);letter-spacing:0.5px;font-family:var(--font-mono)">Custom</span>`;
      d.addEventListener('click', () => promptCustomBg());
      wrap.appendChild(d);
      return;
    }
    const d = document.createElement('div');
    d.className = 'bg-opt' + (S.bgImage === opt.id ? ' active' : '');
    d.style.cssText = opt.style;
    d.dataset.id = opt.id;
    const sp = document.createElement('span');
    sp.textContent = opt.label;
    d.appendChild(sp);
    d.addEventListener('click', () => applyBg(opt.id, null));
    wrap.appendChild(d);
  });
}

function applyBg(id, url) {
  S.bgImage = id;
  const root = document.documentElement;
  if (id === 'none') {
    root.style.setProperty('--bg-image', 'none');
    root.style.setProperty('--bg-opacity', '0');
  } else if (url) {
    root.style.setProperty('--bg-image', `url('${url}')`);
    root.style.setProperty('--bg-opacity', '0.25');
  } else {
    root.style.setProperty('--bg-image', 'none');
    root.style.setProperty('--bg-opacity', '0');
  }
  $$('.bg-opt').forEach(el => el.classList.toggle('active', el.dataset.id === id));
  toast('Background: ' + id);
}

function promptCustomBg() {
  const url = prompt('Enter image URL:');
  if (url && url.startsWith('http')) {
    applyBg('custom', url);
    $$('.bg-opt[data-id="custom"]').forEach(el => el.classList.add('active'));
  }
}

// ── CONTROLS ─────────────────────────────────────
function setMode(m) {
  S.mode = m;
  $('modeWord').classList.toggle('active', m === 'word');
  $('modeTime').classList.toggle('active', m === 'time');
  updateCountBtns();
  newTest();
}

function setCount(idx) {
  S.countIdx = idx;
  S.custom = null;
  $('customInput').value = '';
  updateCountBtns();
  newTest();
}

function onCustomInput(v) {
  const n = parseInt(v);
  if (!isNaN(n) && n >= 3) {
    S.custom = n;
    S.countIdx = -1;
    [0,1,2].forEach(i => $('cnt'+i).classList.remove('active'));
    newTest();
  }
}

function updateCountBtns() {
  const arr = S.mode === 'word' ? S.wordCounts : S.timeCounts;
  [0,1,2].forEach(i => {
    const b = $('cnt'+i);
    b.textContent = arr[i];
    b.classList.toggle('active', S.countIdx === i && !S.custom);
  });
}

function setDiff(d) {
  S.diff = d;
  ['easy','medium','hard'].forEach(x => $('diff-'+x).classList.toggle('active', x === d));
  newTest();
}

function getCount() {
  if (S.custom) return S.custom;
  const arr = S.mode === 'word' ? S.wordCounts : S.timeCounts;
  return arr[Math.max(0, S.countIdx)];
}

// ── GENERATE & BUILD ─────────────────────────────
function genWords(n) {
  const bank = WORDS[S.diff];
  return Array.from({length: n}, () => bank[Math.floor(Math.random() * bank.length)]);
}

function buildDisplay() {
  const disp = $('wordDisplay');
  disp.innerHTML = '';
  disp.style.transform = 'translateY(0)';
  S.chars = [];
  let ci = 0;

  S.words.forEach((word, wi) => {
    const wSpan = document.createElement('span');
    wSpan.className = 'word';
    wSpan.id = 'w' + wi;

    for (let li = 0; li < word.length; li++) {
      const c = document.createElement('span');
      c.className = 'ch';
      c.id = 'c' + ci;
      c.textContent = word[li];
      wSpan.appendChild(c);
      S.chars.push({ch: word[li], wi, type:'letter'});
      ci++;
    }

    if (wi < S.words.length - 1) {
      const sp = document.createElement('span');
      sp.className = 'ch sp';
      sp.id = 'c' + ci;
      sp.textContent = ' ';
      wSpan.appendChild(sp);
      S.chars.push({ch:' ', wi, type:'space'});
      ci++;
    }

    disp.appendChild(wSpan);
  });

  S.typed = new Array(S.chars.length).fill(null);
  placeCursor(0);
}

function placeCursor(pos) {
  $$('.cur').forEach(e => e.classList.remove('cur'));
  const el = $('c' + pos);
  if (el) el.classList.add('cur');
  if (S.smoothScroll) doScroll(pos);
}

function doScroll(pos) {
  const el = $('c' + pos);
  const disp = $('wordDisplay');
  if (!el || !disp) return;
  const lineH = 39;
  const lineNum = Math.floor(el.offsetTop / lineH);
  if (lineNum > 1) {
    disp.style.transform = `translateY(-${(lineNum - 1) * lineH}px)`;
  } else {
    disp.style.transform = 'translateY(0)';
  }
}

// ── NEW TEST ──────────────────────────────────────
function newTest() {
  clearInterval(S.timerInterval);
  S.started = false;
  S.done = false;
  S.pos = 0;
  S.startTime = null;
  S.mistakes = {};
  S.rawKeys = 0;
  S.correctKeys = 0;
  S.lastWords = [];

  const count = getCount();
  if (S.mode === 'word') {
    S.words = genWords(count);
    $('timerDisplay').textContent = '—';
    $('timerDisplay').classList.remove('urgent');
  } else {
    S.words = genWords(300);
    S.timeLeft = count;
    $('timerDisplay').textContent = count;
    $('timerDisplay').classList.remove('urgent');
  }

  buildDisplay();
  $('progressFill').style.width = '0%';
  $('results').classList.remove('show');
  $('typingZone').style.display = '';
  $('progressTrack').style.display = '';
  $('focusHint').classList.remove('hide');
  $('typingZone').classList.remove('active');
  $('hiddenInput').value = '';
}

function retryTest() {
  clearInterval(S.timerInterval);
  S.started = false;
  S.done = false;
  S.pos = 0;
  S.startTime = null;
  S.mistakes = {};
  S.rawKeys = 0;
  S.correctKeys = 0;

  if (S.mode === 'time') {
    S.timeLeft = getCount();
    $('timerDisplay').textContent = S.timeLeft;
    $('timerDisplay').classList.remove('urgent');
  } else {
    $('timerDisplay').textContent = '—';
  }

  buildDisplay();
  $('progressFill').style.width = '0%';
  $('results').classList.remove('show');
  $('typingZone').style.display = '';
  $('progressTrack').style.display = '';
  $('focusHint').classList.remove('hide');
  $('typingZone').classList.remove('active');
  $('hiddenInput').value = '';
}

// ── FOCUS ─────────────────────────────────────────
function focusInput() {
  if (S.done) return;
  $('hiddenInput').focus();
}

function onFocus() {
  $('focusHint').classList.add('hide');
  $('typingZone').classList.add('active');
}

function onBlur() {
  if (!S.started || S.done) {
    $('typingZone').classList.remove('active');
    if (!S.started) $('focusHint').classList.remove('hide');
  }
}

// ── START TEST ────────────────────────────────────
function startTest() {
  S.started = true;
  S.startTime = Date.now();

  if (S.mode === 'time') {
    S.timerInterval = setInterval(() => {
      S.timeLeft--;
      const td = $('timerDisplay');
      td.textContent = S.timeLeft;
      if (S.timeLeft <= 5) td.classList.add('urgent');
      if (S.timeLeft <= 0) { clearInterval(S.timerInterval); finishTest(); }
    }, 1000);
  } else {
    S.timerInterval = setInterval(() => {
      const el = (Date.now() - S.startTime) / 1000;
      $('timerDisplay').textContent = el.toFixed(1) + 's';
    }, 100);
  }
}

// ── INPUT HANDLING ────────────────────────────────
function onKeydown(e) {
  if (S.done) return;

  if (S.refreshKey !== 'off' && e.key === S.refreshKey) {
    e.preventDefault();
    newTest();
    setTimeout(focusInput, 50);
    return;
  }

  if (e.key === 'Backspace') {
    e.preventDefault();
    if (S.pos > 0) {
      S.pos--;
      S.typed[S.pos] = null;
      const el = $('c' + S.pos);
      if (el) el.className = el.classList.contains('sp') ? 'ch sp' : 'ch';
      placeCursor(S.pos);
    }
    $('hiddenInput').value = '';
  }
}

function onInput(e) {
  if (S.done) return;

  const inp = $('hiddenInput');
  const val = inp.value;
  if (!val.length) return;
  const ch = val[val.length - 1];
  inp.value = '';

  if (!S.started) startTest();
  if (S.pos >= S.chars.length) return;

  S.rawKeys++;

  const expected = S.chars[S.pos].ch;
  const el = $('c' + S.pos);
  const correct = ch === expected;

  if (el) {
    el.classList.remove('cur');
    el.classList.add(correct ? 'ok' : 'bad');
  }

  S.typed[S.pos] = ch;

  if (!correct) {
    const dispKey = expected === ' ' ? '⎵' : expected;
    S.mistakes[dispKey] = (S.mistakes[dispKey] || 0) + 1;
    if (S.shakeOnError) {
      const zone = $('typingZone');
      zone.classList.remove('do-shake');
      void zone.offsetWidth;
      zone.classList.add('do-shake');
      setTimeout(() => zone.classList.remove('do-shake'), 200);
    }
    if (S.soundOnError) playErrorTone();
  } else {
    S.correctKeys++;
  }

  S.pos++;
  if (S.pos < S.chars.length) placeCursor(S.pos);

  if (S.mode === 'word') {
    $('progressFill').style.width = (S.pos / S.chars.length * 100) + '%';
    if (S.pos >= S.chars.length) finishTest();
  }
}

// ── GLOBAL KEY ────────────────────────────────────
function globalKey(e) {
  if ($('hiddenInput') === document.activeElement) return;
  if (document.querySelector('.overlay.open')) return;
  if (['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;

  if (S.refreshKey !== 'off' && e.key === S.refreshKey) {
    e.preventDefault();
    newTest();
    setTimeout(focusInput, 50);
    return;
  }

  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    focusInput();
  }
}

// ── ERROR SOUND ───────────────────────────────────
function playErrorTone() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 180;
    g.gain.setValueAtTime(0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    o.start(); o.stop(ctx.currentTime + 0.12);
  } catch(_){}
}

// ── FINISH TEST ───────────────────────────────────
function finishTest() {
  clearInterval(S.timerInterval);
  S.done = true;
  const elapsed = (Date.now() - S.startTime) / 1000;

  const wpm     = Math.round((S.correctKeys / 5) / (elapsed / 60));
  const rawWpm  = Math.round((S.rawKeys / 5) / (elapsed / 60));
  const acc     = S.rawKeys > 0 ? Math.round(S.correctKeys / S.rawKeys * 100) : 0;

  $('resWpm').textContent  = wpm;
  $('resRaw').textContent  = rawWpm;
  $('resAcc').textContent  = acc + '%';
  $('resTime').textContent = elapsed.toFixed(1) + 's';

  // Mistakes
  const mg = $('mistakeList');
  mg.innerHTML = '';
  const entries = Object.entries(S.mistakes).sort((a,b)=>b[1]-a[1]);
  if (!entries.length) {
    mg.innerHTML = '<span class="m-none">✓ Perfect — zero mistakes</span>';
  } else {
    entries.forEach(([k,v]) => {
      const d = document.createElement('div');
      d.className = 'm-chip';
      d.innerHTML = `<span class="m-key">${k}</span><span class="m-cnt">×${v}</span>`;
      mg.appendChild(d);
    });
  }

  // Replay
  const rw = $('replayText');
  rw.innerHTML = '';
  S.chars.forEach((c, i) => {
    const sp = document.createElement('span');
    const t = S.typed[i];
    sp.className = (t === null || t === c.ch) ? 'rc' : 'ri';
    sp.textContent = c.ch;
    rw.appendChild(sp);
  });

  setTimeout(() => {
    $('typingZone').style.display = 'none';
    $('progressTrack').style.display = 'none';
    $('results').classList.add('show');
  }, 250);
}

// ── SETTINGS HELPERS ─────────────────────────────
function setRefreshKey(key) {
  S.refreshKey = key;
  $$('#refreshKeyBtns .opt-btn').forEach(b => {
    b.classList.toggle('on', b.dataset.key === key);
  });
  toast('Refresh: ' + key);
}

function toggleShake() {
  S.shakeOnError = !S.shakeOnError;
  const btn = $('shakeBtn');
  btn.textContent = S.shakeOnError ? 'On' : 'Off';
  btn.classList.toggle('on', S.shakeOnError);
}

function toggleSound() {
  S.soundOnError = !S.soundOnError;
  const btn = $('soundBtn');
  btn.textContent = S.soundOnError ? 'On' : 'Off';
  btn.classList.toggle('on', S.soundOnError);
}

function toggleScroll() {
  S.smoothScroll = !S.smoothScroll;
  const btn = $('scrollBtn');
  btn.textContent = S.smoothScroll ? 'On' : 'Off';
  btn.classList.toggle('on', S.smoothScroll);
}

// ── MODAL CONTROLS ────────────────────────────────
function openModal(id) {
  $(id + 'Modal').classList.add('open');
}

function closeModal(id) {
  $(id + 'Modal').classList.remove('open');
}

function closeModalOutside(e, id) {
  if (e.target.id === id + 'Modal') closeModal(id);
}

// ── TOAST ─────────────────────────────────────────
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2000);
}

// ── BOOT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);