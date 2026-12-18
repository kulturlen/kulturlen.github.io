{
const D = window.KD, A = window.KA;
const app = document.getElementById('app');
const KEY = 'kulturlen.v1';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- yardımcılar ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n, r) => shuffle(a, r).slice(0, n);
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const seeded = str => { let h = 1779033703; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 3432918353); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const cat = id => D.kategoriler.find(c => c.id === id);
const $ = id => document.getElementById(id);
const LET = 'ABCD';
const RING = 2 * Math.PI * 24;

let toastT;
const toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800); };

/* ---------- kayıt ---------- */
const blank = () => ({ xp: 0, best: {}, badges: [], played: {}, daily: { last: '', streak: 0 }, mute: false });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const level = () => { let i = 0; D.seviyeler.forEach((l, k) => { if (S.xp >= l.xp) i = k; }); return i; };
const track = (ok, c) => { const t = S.st = S.st || { a: 0, o: 0, c: {} }; t.a++; if (ok) t.o++; if (c) { const x = t.c[c] = t.c[c] || [0, 0]; x[1]++; if (ok) x[0]++; } save(); };
const award = id => { if (!S.badges.includes(id)) { S.badges.push(id); const b = D.rozetler.find(x => x.id === id); setTimeout(() => { toast('Yeni rozet: ' + b.ad); sfx('badge'); }, 700); } };


/* ---------- tekrar önleme: son görülenler en sona ---------- */
const idOf = x => Array.isArray(x) ? x[0] : x.q || x.s || (Array.isArray(x.o) ? x.o[0] : x.o);
function fresh(key, pool, mark, cap = pool.length) {
  S.seen = S.seen || {};
  const seen = S.seen[key] || [], ids = pool.map(idOf);
  const unseen = shuffle(pool.filter((x, i) => !seen.includes(ids[i])));
  const old = seen.map(k => pool[ids.indexOf(k)]).filter(Boolean);
  const out = [...unseen, ...old];
  const used = out.slice(0, mark).map(idOf);
  S.seen[key] = [...seen.filter(k => !used.includes(k)), ...used].slice(-Math.max(1, Math.floor(cap * .8)));
  save();
  return out;
}

/* ---------- ses ---------- */
let AC;
function sfx(kind) {
  if (S.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { ok: [660, 880], bad: [220, 160], tap: [520], win: [523, 659, 784, 1047], badge: [784, 988, 1319], tick: [900] }[kind] || [440];
    notes.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * .09;
      o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(kind === 'tick' ? .04 : .12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + (kind === 'tick' ? .06 : .22));
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .25);
    });
  } catch {}
}

/* ---------- konfeti ---------- */
const fx = $('fx'), cx = fx.getContext('2d');
let parts = [], raf = 0;
function confetti(n = 120, x = .5, y = .35) {
  if (RM) return;
  const W = fx.width = innerWidth * devicePixelRatio, H = fx.height = innerHeight * devicePixelRatio;
  const cols = ['#c49a45', '#e2c27d', '#13233f', '#9b2c3a', '#1f6b6f', '#f6efe0'];
  for (let i = 0; i < n; i++) parts.push({ x: W * x, y: H * y, vx: (Math.random() - .5) * 26 * devicePixelRatio, vy: (-Math.random() * 22 - 6) * devicePixelRatio, s: (6 + Math.random() * 8) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length], life: 120 + Math.random() * 60 });
  if (!raf) raf = requestAnimationFrame(step);
}
function step() {
  cx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter(p => p.life-- > 0 && p.y < fx.height + 40);
  for (const p of parts) {
    p.vy += .55 * devicePixelRatio; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
  }
  raf = parts.length ? requestAnimationFrame(step) : 0;
  if (!raf) cx.clearRect(0, 0, fx.width, fx.height);
}

/* ---------- oyun listesi ---------- */
const OI = {
  yarisma: '<circle cx="50" cy="50" r="38"/><path d="M38 40a12 12 0 1 1 17 11c-4 2-5 5-5 9M50 72v1"/>',
  eslestir: '<rect x="12" y="16" width="32" height="40" rx="8"/><rect x="56" y="44" width="32" height="40" rx="8"/><path d="M44 36h12a8 8 0 0 1 8 8"/>',
  yil: '<path d="M28 12h44M28 88h44M32 12c0 22 18 26 18 38S32 66 32 88M68 12c0 22-18 26-18 38s18 16 18 38"/>',
  atasozu: '<path d="M14 20h56a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H40L24 86V72H14z"/><path d="M28 38h36M28 52h22"/>',
  kimbu: '<circle cx="42" cy="42" r="26"/><path d="M62 62l24 24M34 36a9 9 0 0 1 16 0c0 6-8 6-8 12"/>',
  hizli: '<path d="M56 8L22 56h24l-6 36 36-50H52z"/>',
  gunluk: '<rect x="14" y="22" width="72" height="66" rx="12"/><path d="M14 42h72M34 12v18M66 12v18M40 62l8 8 14-16"/>'
};
const oi = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${OI[id]}</svg>`;
const GAMES = [
  { id: 'yarisma', ad: 'Bilgi yarışması', a: '6 kategori, yüzlerce soru. Süreyle yarış, jokerlerini akıllı kullan.', c: '#9b2c3a' },
  { id: 'eslestir', ad: 'Eşleştir', a: 'Eser ve yazar, ülke ve para birimi, bilim insanı ve buluşu…', c: '#1f6b6f' },
  { id: 'yil', ad: 'Hangi yıl?', a: 'Olayın yılını zaman çizelgesinde tahmin et. Yakınsan puan senin.', c: '#9a7224' },
  { id: 'atasozu', ad: 'Atasözünü tamamla', a: 'Eksik kelimeyi bul, atasözü yerine otursun.', c: '#2f5f98' },
  { id: 'kimbu', ad: 'Kim bu?', a: 'İpuçları birer birer açılır. Erken bilen çok kazanır.', c: '#5b4a8b' },
  { id: 'hizli', ad: 'Hızlı tur', a: '30 saniyede olabildiğince çok doğru mu, yanlış mı?', c: '#4d6b3c' }
];
const DAILY = { id: 'gunluk', ad: 'Günün kültür turu', c: '#a04d2a' };
const MAX = { yarisma: 200, eslestir: 100, yil: 600, atasozu: 80, kimbu: 200, hizli: 150, gunluk: 50 };
const starsFor = (sc, mx) => !sc ? 0 : sc / mx >= .8 ? 3 : sc / mx >= .45 ? 2 : 1;

/* ---------- yönlendirme ---------- */
let G = null, tick = null;
const stop = () => { clearInterval(tick); tick = null; };
const VIEWS = { '': home, yarisma: quizMenu, eslestir: matchStart, yil: yearStart, atasozu: provStart, kimbu: whoStart, hizli: blitzStart, gunluk: dailyStart, profil: profile };
function nav() {
  const v = location.hash.slice(1);
  document.querySelectorAll('.top nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + v));
  $('navxp').innerHTML = `<span class="lbl">Profil</span> <span class="xpchip">${S.xp} XP</span>`;
  $('mute').innerHTML = S.mute
    ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg><span class="sr">Ses kapalı</span>'
    : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13"/></svg><span class="sr">Ses açık</span>';
}
function route() {
  stop(); G = null; app.className = '';
  (VIEWS[location.hash.slice(1)] || home)();
  nav(); window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
const go = h => { if (location.hash === '#' + h || (h === '' && !location.hash)) route(); else location.hash = h; };
$('mute').onclick = () => { S.mute = !S.mute; save(); nav(); if (!S.mute) sfx('tap'); };
document.querySelector('.logo').insertAdjacentHTML('afterbegin', A.logo);

function stage(g, inner) {
  const n = GAMES.indexOf(g);
  app.className = 'inplay';
  app.style.setProperty('--g', g.c);
  app.innerHTML = `<section class="band ghead"><div class="wrap">
      <span class="gi">${oi(g.id in OI ? g.id : 'gunluk')}</span>
      <div><button class="back" data-go="">← Tüm oyunlar</button><span class="gno">${n >= 0 ? 'Oyun · ' + ['I', 'II', 'III', 'IV', 'V', 'VI'][n] : 'Her gün yeni'}</span><h1>${esc(g.ad)}</h1></div>
    </div></section>
    <div class="stage">${inner}</div>`;
}
app.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
const hud = (left, right) => `<div class="hud"><span class="pill">${left}</span>${right}</div>`;
const prog = (i, n) => `<div class="prog"><i style="width:${i / n * 100}%"></i></div>`;
const floatPts = (pts) => { const q = app.querySelector('.qcard'); if (!q || !pts) return; q.insertAdjacentHTML('beforeend', `<span class="float">+${pts}</span>`); };
const ICON_OK = '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#19a15f"/><path d="M8 14l4 4 8-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_NO = '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#e23b2c"/><path d="M9 9l10 10M19 9L9 19" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
const FIRE = '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff5a3c"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-2 0 1 1 1 1 1 0-2 0-3 1-4z" fill="#ffd166"/></svg>';

/* ---------- ana sayfa ---------- */
function home() {
  const lv = D.seviyeler[level()];
  const doneToday = S.daily.last === today();
  const nq = D.sorular.length;
  const facts = shuffle(D.dy.filter(x => x.d).map(x => x.s)).slice(0, 14);
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div>
      <span class="eyebrow">Bil · Öğren · Oyna</span>
      <h1>Kültürünü oyunla <em>seviyele</em></h1>
      <p>Tarihten edebiyata, Anadolu mutfağından dünya sanatına. ${nq} soru, altı oyun ve her gün yeni bir tur.</p>
      <a class="cta" href="#yarisma"><svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>Hemen oyna</a>
      <div class="stats">
        <div class="stat"><b>${S.xp}</b><span>XP · ${esc(lv.ad)}</span></div>
        <div class="stat"><b>${S.badges.length}/${D.rozetler.length}</b><span>rozet</span></div>
        <div class="stat"><b>${S.daily.streak}</b><span>günlük seri</span></div>
      </div>
    </div>
    <div class="sealwrap">
      <svg class="orbit" viewBox="0 0 400 400" aria-hidden="true"><defs><path id="orb" d="M200 200m-188 0a188 188 0 1 1 376 0a188 188 0 1 1-376 0"/></defs><circle cx="200" cy="200" r="198" fill="none" stroke="#c49a45" stroke-opacity=".35"/><text><textPath href="#orb" textLength="1170" lengthAdjust="spacing">TARİH ✦ COĞRAFYA ✦ EDEBİYAT ✦ SANAT ✦ BİLİM ✦ GELENEK ✦ </textPath></text></svg>
      ${A.seal()}
    </div>
  </div></section>
  <div class="ticker" aria-label="Biliyor muydun?"><div>${[...facts, ...facts].map(f => `<span>${esc(f)}</span>`).join('')}</div></div>
  <section class="band daily"><div class="wrap"><div class="ticket">
    <div class="txt">${A.cal(new Date().getDate())}<div><span class="eyebrow" style="font-size:11px">Her gün yeni</span><h2 style="margin:6px 0 4px">Günün kültür turu</h2><p>${doneToday ? 'Bugünün turunu bitirdin. Yarın yeni sorular seni bekliyor.' : 'Herkese aynı 5 soru, günde bir kez. Seriyi bozma.'}</p></div></div>
    <a class="cta" href="#gunluk">${doneToday ? 'Sonucuma bak' : 'Turu başlat'}</a>
  </div></div></section>
  <section class="band"><div class="wrap">
    <div class="sec"><span class="eyebrow">Koleksiyon</span><h2>Oyunlar</h2><small>${nq} bilgi sorusu, eşleştirmeler, atasözleri ve fazlası</small></div>
    <div class="games">${GAMES.map((g, i) => {
      const b = S.best[g.id], st = starsFor(b, MAX[g.id]);
      return `<a class="game" href="#${g.id}" style="--c:${g.c};animation-delay:${i * 80}ms">
        <div class="gart"><span class="no">Oyun · ${['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span><span class="medal">${oi(g.id)}</span></div>
        <div class="gbody"><h3>${g.ad}</h3><p>${g.a}</p>
        <div class="gfoot"><span>${b != null ? `<span class="stars">${[1, 2, 3].map(k => A.star(k <= st)).join('')}</span> Rekor ${b}` : 'Henüz oynamadın'}</span><span class="play">Oyna <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg></span></div></div></a>`;
    }).join('')}</div>
  </div></section>`;
}

/* ---------- ortak bitiş ---------- */
function finish(id, score, max, line, again) {
  stop();
  const g = GAMES.find(x => x.id === id) || DAILY;
  const prevLv = level();
  const isBest = S.best[id] == null || score > S.best[id];
  if (isBest) S.best[id] = score;
  S.xp += score;
  S.played[id] = (S.played[id] || 0) + 1;
  S.days = S.days || {}; S.days[today()] = (S.days[today()] || 0) + 1;
  const dk = Object.keys(S.days).sort(); while (dk.length > 60) delete S.days[dk.shift()];
  award('ilk');
  if (GAMES.every(x => S.played[x.id])) award('kasif');
  save(); nav();
  const up = level() > prevLv, st = starsFor(score, max);
  stage(g, `<div class="qcard result">
    ${A.trophy()}
    <div class="bigstars">${[1, 2, 3].map(k => A.star(k <= st)).join('')}</div>
    <div class="score" id="sc">0</div>
    <p style="margin:4px 0 0">/ ${max} puan${isBest && score ? ' · <b>yeni rekor!</b>' : ''}</p>
    <p>${esc(line)}</p>
    <p><span class="pill fire">+${score} XP</span></p>
    ${up ? `<p><span class="lvlup">Seviye atladın: ${esc(D.seviyeler[level()].ad)}</span></p>` : ''}
    <div class="row">
      <button class="btn coral" id="again">Tekrar oyna</button>
      <button class="btn alt" id="share">Skoru kopyala</button>
      <button class="btn alt" data-go="">Diğer oyunlar</button>
    </div></div>`);
  const el = $('sc'), t0 = performance.now();
  const count = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(score * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(count); };
  RM ? el.textContent = score : requestAnimationFrame(count);
  if (st >= 2) { confetti(st === 3 ? 180 : 90); sfx('win'); } else sfx('tap');
  $('again').onclick = again;
  $('share').onclick = () => {
    const txt = `Kültürlen · ${g.ad}: ${score}/${max} puan ${'★'.repeat(st)}${'☆'.repeat(3 - st)} Sen kaç yaparsın?`;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast('Skor panoya kopyalandı'), () => toast(txt)); else toast(txt);
  };
}

/* ---------- 1) bilgi yarışması ---------- */
const CAT_ICON = {
  tarih: '<path d="M20 80h56M26 80V44M40 80V44M56 80V44M70 80V44M18 44h60L48 22z"/>',
  cografya: '<circle cx="48" cy="48" r="30"/><path d="M18 48h60M48 18c-14 16-14 44 0 60M48 18c14 16 14 44 0 60"/>',
  edebiyat: '<path d="M48 30c-10-6-22-6-30-2v48c8-4 20-4 30 2 10-6 22-6 30-2V28c-8-4-20-4-30 2zM48 30v48"/>',
  sanat: '<path d="M48 18c-18 0-30 14-30 30 0 14 10 28 26 28 6 0 6-6 4-10-2-6 2-10 8-10h8c8 0 14-6 14-14 0-14-14-24-30-24z"/><circle cx="34" cy="44" r="4"/><circle cx="46" cy="32" r="4"/><circle cx="62" cy="36" r="4"/>',
  bilim: '<path d="M40 18v24L22 74c-2 4 0 6 4 6h44c4 0 6-2 4-6L56 42V18M36 18h24M30 62h36"/>',
  gelenek: '<path d="M26 44h44v8c0 14-10 24-22 24S26 66 26 52zM70 48h6a6 6 0 0 1 0 12h-8M36 34c0-6 4-6 4-12M48 34c0-6 4-6 4-12"/>',
  '': '<path d="M48 18l8 20 20 2-15 14 5 20-18-11-18 11 5-20-15-14 20-2z"/>'
};
function quizMenu() {
  const g = GAMES[0];
  const count = k => D.sorular.filter(q => !k || q.k === k).length;
    stage(g, `<div class="qcard"><h2>Bir kategori seç</h2><p style="color:var(--soft);margin-top:-4px">Her soru için 20 saniyen var. Hızlı cevap bonus getirir, üst üste doğrular seri yapar.</p>
    <div class="cats">
      <button class="cat" style="--c:var(--navy)" data-k=""><svg viewBox="0 0 96 96">${CAT_ICON['']}</svg>Karışık<small>${count()} soru</small></button>
      ${D.kategoriler.map(c => `<button class="cat" style="--c:${c.renk}" data-k="${c.id}"><svg viewBox="0 0 96 96">${CAT_ICON[c.id] || ''}</svg>${esc(c.ad)}<small>${count(c.id)} soru</small></button>`).join('')}
    </div></div>`);
  app.querySelectorAll('.cat').forEach(b => b.onclick = () => {
    sfx('tap');
    const list = fresh('sorular', D.sorular.filter(q => !b.dataset.k || q.k === b.dataset.k), 10, D.sorular.length);
    quizPlay({ g, id: 'yarisma', list: list.slice(0, 10), spare: list.slice(10), timed: true, jokers: true, again: () => { route(); setTimeout(() => app.querySelector(`.cat[data-k="${b.dataset.k}"]`)?.click()); } });
  });
}
function quizPlay(cfg) { G = { ...cfg, i: 0, score: 0, right: 0, streak: 0, half: cfg.jokers, pass: cfg.jokers }; quizQ(); }
function quizQ() {
  stop();
  const g = G, q = g.list[g.i], c = cat(q.k);
  g.opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 })));
  g.left = 20; g.locked = false;
  stage(g.g, `
    ${hud(`Soru ${g.i + 1}/${g.list.length}`, `<span style="display:flex;gap:8px">${g.streak >= 2 ? `<span class="pill fire">${FIRE} ${g.streak} seri</span>` : ''}<span class="pill">${g.score} puan</span></span>`)}
    ${prog(g.i, g.list.length)}
    <div class="qcard">
      <div class="qtop"><span class="tag" style="--c:${c.renk}">${esc(c.ad)}</span>
        ${g.timed ? `<div class="ring" id="ring"><svg viewBox="0 0 58 58"><circle cx="29" cy="29" r="24" fill="none" stroke="#e8dfcd" stroke-width="5"/><circle id="rc" cx="29" cy="29" r="24" fill="none" stroke="#1f6b6f" stroke-width="5" stroke-linecap="round" stroke-dasharray="${RING}" stroke-dashoffset="0"/></svg><b id="rt">20</b></div>` : ''}</div>
      <p class="q">${esc(q.q)}</p>
      <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}"><i>${LET[k]}</i>${esc(o.t)}</button>`).join('')}</div>
      <div id="after"></div>
      ${g.jokers ? `<div class="row"><button class="joker" id="j50" ${g.half ? '' : 'disabled'}><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><path d="M10 2v16"/></svg>Yarı yarıya</button><button class="joker" id="jpas" ${g.pass && g.spare.length ? '' : 'disabled'}><svg viewBox="0 0 20 20"><path d="M3 10h12M11 5l5 5-5 5"/></svg>Pas geç</button></div>` : ''}
    </div>`);
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => quizAnswer(+b.dataset.i));
  if (g.jokers) {
    $('j50').onclick = () => {
      if (!g.half || g.locked) return; g.half = false; sfx('tap');
      shuffle(g.opts.map((o, k) => o.ok ? -1 : k).filter(k => k >= 0)).slice(0, 2).forEach(k => app.querySelector(`.opt[data-i="${k}"]`).classList.add('gone'));
      $('j50').disabled = true;
    };
    $('jpas').onclick = () => { if (!g.pass || g.locked || !g.spare.length) return; g.pass = false; sfx('tap'); g.list[g.i] = g.spare.shift(); quizQ(); };
  }
  if (g.timed) tick = setInterval(() => {
    g.left -= .1;
    const rc = $('rc'), rt = $('rt');
    if (rc) { rc.setAttribute('stroke-dashoffset', RING * (1 - Math.max(0, g.left) / 20)); rc.setAttribute('stroke', g.left < 6 ? '#b23a3a' : g.left < 11 ? '#c49a45' : '#1f6b6f'); }
    if (rt) { const n = Math.ceil(Math.max(0, g.left)); if (rt.textContent != n) { rt.textContent = n; if (n <= 5 && n > 0) sfx('tick'); } $('ring').classList.toggle('low', g.left < 6); }
    if (g.left <= 0) quizAnswer(-1);
  }, 100);
}
function quizAnswer(k) {
  const g = G; if (!g || g.locked) return;
  g.locked = true; stop();
  const q = g.list[g.i], ok = k >= 0 && g.opts[k].ok;
  g.streak = ok ? g.streak + 1 : 0;
  const pts = ok ? 10 + (g.timed ? Math.round(Math.max(0, g.left) / 2) : 0) : 0;
  g.score += pts; if (ok) g.right++;
  track(ok, q.k);
  app.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (g.opts[j].ok) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
  sfx(ok ? 'ok' : 'bad'); floatPts(pts);
  if (ok && g.streak >= 3) confetti(40, .5, .45);
  const last = g.i === g.list.length - 1;
  $('after').innerHTML = `<div class="note ${ok ? '' : 'no'}">${ok ? ICON_OK : ICON_NO}<div><b>${ok ? (g.streak >= 3 ? `Harika, ${g.streak} seri! +${pts}` : `Doğru! +${pts}`) : k < 0 ? 'Süre doldu.' : 'Olmadı.'}</b> ${esc(q.n || '')}</div></div>
    <div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki soru →'}</button></div>`;
  const nx = $('next'); nx.focus({ preventScroll: true });
  nx.onclick = () => {
    if (!last) { g.i++; return quizQ(); }
    if (g.id === 'yarisma' && g.right === g.list.length) award('tam');
    if (g.onEnd) g.onEnd(g);
    finish(g.id, g.score, g.list.length * (g.timed ? 20 : 10), `${g.list.length} sorudan ${g.right} doğru.`, g.again);
  };
}

/* ---------- 2) eşleştir ---------- */
function matchStart(setIdx) {
  const si = typeof setIdx === 'number' ? setIdx : Math.floor(Math.random() * D.eslestir.length);
  const set = D.eslestir[si], pairs = shuffle(fresh('es-' + set.ad, set.ciftler, 5).slice(0, 5));
  G = { set, si, pairs, done: [], sel: null, miss: 0, t0: Date.now() };
  const L = shuffle(pairs.map((p, i) => i)), R = shuffle(pairs.map((p, i) => i));
  stage(GAMES[1], `
    ${hud(`<span id="mstat">0/5 eşleşme · 0 hata</span>`, `<span class="pill" id="mtime">0 sn</span>`)}
    <div class="qcard">
      <h2 style="margin-bottom:4px">${esc(set.ad)}</h2>
      <p style="color:var(--soft);margin-top:0">Bir karta dokun, sonra karşı sütundaki eşine dokun.</p>
      <div class="match">
        <div class="col"><h3>${esc(set.sol)}</h3>${L.map(i => `<button class="tile" data-s="L" data-i="${i}">${esc(pairs[i][0])}</button>`).join('')}</div>
        <div class="col"><h3>${esc(set.sag)}</h3>${R.map(i => `<button class="tile" data-s="R" data-i="${i}">${esc(pairs[i][1])}</button>`).join('')}</div>
      </div>
      <h3 style="margin-top:26px;font:800 15px Manrope,sans-serif;color:var(--soft)">Başka bir set seç</h3>
      <div class="chips">${D.eslestir.map((s, k) => `<button data-set="${k}" ${k === si ? 'disabled' : ''}>${esc(s.ad)}</button>`).join('')}</div>
    </div>`);
  app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => matchStart(+b.dataset.set));
  app.querySelectorAll('.tile').forEach(b => b.onclick = () => matchTap(b));
  tick = setInterval(() => { const t = $('mtime'); if (t) t.textContent = Math.round((Date.now() - G.t0) / 1000) + ' sn'; }, 500);
}
function matchTap(b) {
  const g = G, i = +b.dataset.i, side = b.dataset.s;
  if (b.classList.contains('done')) return;
  if (!g.sel || g.sel.side === side) {
    app.querySelectorAll('.tile.sel').forEach(x => x.classList.remove('sel'));
    g.sel = { side, i, el: b }; b.classList.add('sel'); sfx('tap'); return;
  }
  const a = g.sel; g.sel = null; a.el.classList.remove('sel');
  if (a.i === i) {
    g.done.push(i); sfx('ok');
    [a.el, b].forEach(x => { x.classList.add('done'); x.disabled = true; });
  } else {
    g.miss++; sfx('bad');
    [a.el, b].forEach(x => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); });
  }
  $('mstat').textContent = `${g.done.length}/5 eşleşme · ${g.miss} hata`;
  if (g.done.length === 5) {
    stop();
    const sec = Math.round((Date.now() - g.t0) / 1000);
    const score = Math.max(10, 100 - g.miss * 10 - Math.max(0, sec - 20));
    if (!g.miss) award('hatasiz');
    const si = g.si;
    setTimeout(() => G === g && finish('eslestir', score, 100, `${sec} saniyede, ${g.miss} hatayla bitirdin.`, () => matchStart(si)), 600);
  }
}

/* ---------- 3) hangi yıl ---------- */
const YMIN = 1000, YMAX = 2025;
function yearStart() { G = { list: fresh('yil', D.yillar, 6).slice(0, 6), i: 0, score: 0 }; yearQ(); }
function yearQ() {
  const g = G, e = g.list[g.i];
  g.guess = 1700;
  stage(GAMES[2], `
    ${hud(`Olay ${g.i + 1}/${g.list.length}`, `<span class="pill">${g.score} puan</span>`)}
    ${prog(g.i, g.list.length)}
    <div class="qcard">
      <p class="q" style="text-align:center">${esc(e.o)}</p>
      <div class="year" id="yv">${g.guess}</div>
      <input type="range" id="yr" min="${YMIN}" max="${YMAX}" value="${g.guess}" aria-label="Yıl">
      <div class="scale"><span>${YMIN}</span><span>${Math.round((YMIN + YMAX) / 2)}</span><span>${YMAX}</span></div>
      <div class="nudge">${[-10, -1, 1, 10].map(n => `<button class="btn alt" data-n="${n}">${n > 0 ? '+' : '−'}${Math.abs(n)}</button>`).join('')}</div>
      <div id="after"><div class="row" style="justify-content:center"><button class="btn coral" id="ok">Tahminim bu</button></div></div>
    </div>`);
  const r = $('yr'), yv = $('yv');
  const set = v => { g.guess = Math.min(YMAX, Math.max(YMIN, v)); r.value = g.guess; yv.textContent = g.guess; };
  r.oninput = () => set(+r.value);
  app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { set(g.guess + +b.dataset.n); sfx('tick'); });
  $('ok').onclick = () => {
    const diff = Math.abs(g.guess - e.y);
    const pts = diff === 0 ? 100 : Math.max(0, 90 - diff * 2);
    g.score += pts;
    if (!diff) { award('tarihci'); confetti(80); }
    sfx(pts >= 50 ? 'ok' : 'bad'); floatPts(pts);
    r.disabled = true; app.querySelectorAll('[data-n]').forEach(b => b.disabled = true);
    const pos = y => (y - YMIN) / (YMAX - YMIN) * 100, cl = p => Math.min(86, Math.max(14, p));
    const last = g.i === g.list.length - 1, hi = g.guess > e.y;
    const msg = diff === 0 ? 'Tam isabet!' : diff <= 10 ? 'Çok yakın!' : diff <= 30 ? 'Fena değil.' : 'Biraz uzak kaldı.';
    $('after').innerHTML = `
      <div class="line"><span style="left:${pos(g.guess)}%;background:var(--coral)"></span><em style="left:${cl(pos(g.guess))}%;top:${hi ? 14 : 36}px;color:var(--coral)">Sen: ${g.guess}</em>
      <span style="left:${pos(e.y)}%;background:var(--ok)"></span><em style="left:${cl(pos(e.y))}%;top:${hi ? 36 : 14}px;color:var(--ok)">Doğru: ${e.y}</em></div>
      <div class="note ${pts >= 50 ? '' : 'no'}">${pts >= 50 ? ICON_OK : ICON_NO}<div><b>${msg} ${diff ? diff + ' yıl fark.' : ''} +${pts}</b></div></div>
      <div class="row" style="justify-content:center"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki olay →'}</button></div>`;
    $('next').onclick = () => last ? finish('yil', g.score, g.list.length * 100, `${g.list.length} olayın yılını tahmin ettin.`, yearStart) : (g.i++, yearQ());
  };
}

/* ---------- 4) atasözü ---------- */
function provStart() { G = { list: fresh('ata', D.atasozleri, 8).slice(0, 8), i: 0, score: 0, right: 0 }; provQ(); }
function provQ() {
  const g = G, p = g.list[g.i];
  g.opts = shuffle([p.c, ...pick(D.atasozleri.filter(x => x.c !== p.c).map(x => x.c), 3)]); g.locked = false;
  const [a, b] = p.s.split('___');
  stage(GAMES[3], `
    ${hud(`Atasözü ${g.i + 1}/${g.list.length}`, `<span class="pill">${g.score} puan</span>`)}
    ${prog(g.i, g.list.length)}
    <div class="qcard">
      <p class="q" style="text-align:center;font-size:clamp(26px,4.4vw,38px)">“${esc(a)}<span id="gap" style="display:inline-block;min-width:3.5em;border-bottom:4px solid var(--coral);color:transparent">.</span>${esc(b)}”</p>
      <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}"><i>${LET[k]}</i>${esc(o)}</button>`).join('')}</div>
      <div id="after"></div>
    </div>`);
  app.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
    if (g.locked) return; g.locked = true;
    const k = +btn.dataset.i, ok = g.opts[k] === p.c;
    track(ok);
    if (ok) { g.score += 10; g.right++; }
    sfx(ok ? 'ok' : 'bad'); floatPts(ok ? 10 : 0);
    app.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (g.opts[j] === p.c) x.classList.add('ok'); else if (j === k) x.classList.add('bad'); });
    const gap = $('gap'); gap.textContent = p.c; gap.style.color = 'var(--ok)'; gap.style.borderColor = 'var(--ok)';
    const last = g.i === g.list.length - 1;
    $('after').innerHTML = `<div class="row" style="justify-content:center"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki →'}</button></div>`;
    $('next').onclick = () => last ? finish('atasozu', g.score, g.list.length * 10, `${g.list.length} atasözünden ${g.right} tanesini tamamladın.`, provStart) : (g.i++, provQ());
  });
}

/* ---------- 5) kim bu ---------- */
function whoStart() { G = { list: fresh('kim', D.kimbu, 5).slice(0, 5), i: 0, score: 0 }; whoQ(); }
function whoQ() {
  const g = G, w = g.list[g.i];
  g.shown = 1; g.locked = false; g.opts = shuffle(w.o.map((t, k) => ({ t, ok: k === 0 })));
  const draw = () => {
    const pts = [40, 30, 20, 10][g.shown - 1];
    stage(GAMES[4], `
      ${hud(`Kişi ${g.i + 1}/${g.list.length}`, `<span class="pill">${g.score} puan</span>`)}
      ${prog(g.i, g.list.length)}
      <div class="qcard">
        <div class="who">${A.avatar()}
          <ul class="clues">${w.c.map((c, k) => k < g.shown ? `<li>${esc(c)}</li>` : `<li class="hid">İpucu ${k + 1} gizli</li>`).join('')}</ul></div>
        <p class="worth" id="worth">Şimdi bilirsen ${pts} puan</p>
        <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}"><i>${LET[k]}</i>${esc(o.t)}</button>`).join('')}</div>
        <div id="after"><div class="row"><button class="btn alt" id="more" ${g.shown >= 4 ? 'disabled' : ''}>Bir ipucu daha aç (−10)</button></div></div>
      </div>`);
    $('more').onclick = () => { g.shown++; sfx('tap'); draw(); };
    app.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
      if (g.locked) return; g.locked = true;
      const k = +btn.dataset.i, ok = g.opts[k].ok;
      track(ok);
      if (ok) { g.score += pts; if (g.shown === 1) { award('dedektif'); confetti(60); } }
      sfx(ok ? 'ok' : 'bad'); floatPts(ok ? pts : 0);
      app.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (g.opts[j].ok) x.classList.add('ok'); else if (j === k) x.classList.add('bad'); });
      app.querySelectorAll('.clues li').forEach((li, j) => { li.textContent = w.c[j]; li.className = ''; });
      $('worth').hidden = true;
      const last = g.i === g.list.length - 1;
      $('after').innerHTML = `<div class="note ${ok ? '' : 'no'}">${ok ? ICON_OK : ICON_NO}<div><b>${ok ? `Bildin! +${pts}` : 'Olmadı.'}</b> Cevap: ${esc(w.o[0])}</div></div>
        <div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki kişi →'}</button></div>`;
      $('next').onclick = () => last ? finish('kimbu', g.score, g.list.length * 40, `${g.list.length} gizemli kişiyi çözmeye çalıştın.`, whoStart) : (g.i++, whoQ());
    });
  };
  draw();
}

/* ---------- 6) hızlı tur ---------- */
function blitzStart() {
  G = { list: fresh('dy', D.dy, 15), i: 0, right: 0, wrong: 0, left: 30, on: false };
  stage(GAMES[5], `
    ${hud(`<span id="bst">0 doğru · 0 yanlış</span>`, `<span class="clock" id="clk">30</span>`)}
    <div class="qcard">
      <div class="blitz-intro" id="intro"><div class="rules"><span>30 saniye</span><span>Doğru +10</span><span>Yanlış −5</span></div></div>
      <p class="big" id="st">İfadeler doğru mu yanlış mı? Ne kadar hızlı karar verirsen o kadar çok puan.</p>
      <div class="tf" id="tf" hidden><button class="n" data-v="0"><svg viewBox="0 0 30 30"><path d="M8 8l14 14M22 8L8 22"/></svg>Yanlış</button><button class="y" data-v="1"><svg viewBox="0 0 30 30"><path d="M6 15l6 6 12-13"/></svg>Doğru</button></div>
      <div class="row" id="go" style="justify-content:center"><button class="btn coral" id="start" style="font-size:20px;padding:14px 40px">Başla</button></div>
      <p class="keys">Klavyede <kbd>→</kbd> ya da <kbd>D</kbd> doğru · <kbd>←</kbd> ya da <kbd>Y</kbd> yanlış</p>
    </div>`);
  const g = G, st = $('st');
  const show = () => { st.textContent = g.list[g.i % g.list.length].s; st.classList.remove('pulse'); void st.offsetWidth; st.classList.add('pulse'); };
  const ans = v => {
    if (!g.on) return;
    const ok = g.list[g.i % g.list.length].d === v;
    track(ok);
    ok ? g.right++ : g.wrong++; sfx(ok ? 'ok' : 'bad');
    const card = app.querySelector('.qcard'); card.classList.remove('flash-ok', 'flash-bad'); void card.offsetWidth; card.classList.add(ok ? 'flash-ok' : 'flash-bad');
    $('bst').textContent = `${g.right} doğru · ${g.wrong} yanlış`;
    g.i++; show();
  };
  app.querySelectorAll('#tf button').forEach(b => b.onclick = () => ans(b.dataset.v === '1'));
  g.key = e => { if (!g.on) return; const k = e.key.toLowerCase(); if (k === 'd' || k === 'arrowright') ans(true); if (k === 'y' || k === 'arrowleft') ans(false); };
  $('start').onclick = () => {
    g.on = true; $('go').hidden = true; $('intro').hidden = true; $('tf').hidden = false; show(); sfx('tap');
    const t0 = Date.now();
    tick = setInterval(() => {
      const l = 30 - Math.floor((Date.now() - t0) / 1000);
      if (l !== g.left) { g.left = l; const c = $('clk'); if (c) c.textContent = Math.max(0, l); if (l <= 5 && l > 0) sfx('tick'); }
      if (l <= 0) {
        g.on = false;
        if (g.right >= 10) award('hizli');
        finish('hizli', Math.max(0, g.right * 10 - g.wrong * 5), 150, `30 saniyede ${g.right} doğru, ${g.wrong} yanlış.`, blitzStart);
      }
    }, 200);
  };
}
addEventListener('keydown', e => { if (G && G.key) G.key(e); });

/* ---------- günün turu ---------- */
function dailyStart() {
  const d = today(), r = seeded('kulturlen-' + d);
  quizPlay({
    g: { ...DAILY, ad: 'Günün turu · ' + d.split('-').reverse().join('.') }, id: 'gunluk', list: pick(D.sorular, 5, r), spare: [], timed: false, jokers: false, again: dailyStart,
    onEnd: () => {
      if (S.daily.last === d) return;
      const y = new Date(); y.setDate(y.getDate() - 1);
      S.daily.streak = S.daily.last === today(y) ? S.daily.streak + 1 : 1;
      S.daily.last = d;
      if (S.daily.streak >= 3) award('gunluk3');
    }
  });
}

/* ---------- profil ---------- */
const PICONS = {
  bilge: '<path d="M30 70V38l20-12 20 12v32M24 70h52M42 70V50h16v20"/>',
  kalem: '<path d="M28 72l6-18 30-30 12 12-30 30zM58 30l12 12"/>',
  pusula: '<circle cx="50" cy="50" r="26"/><path d="M58 42l-6 14-14 6 6-14z"/>',
  lale: '<path d="M50 74V50M50 50c-12 0-18-10-16-24 6 4 10 6 16 0 6 6 10 4 16 0 2 14-4 24-16 24zM50 64c-8 0-12-6-14-10M50 64c8 0 12-6 14-10"/>',
  yildiz: '<path d="M50 24l8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z"/>',
  kitap: '<path d="M26 30c8-4 16-4 24 2 8-6 16-6 24-2v40c-8-4-16-4-24 2-8-6-16-6-24-2zM50 32v40"/>',
  nota: '<path d="M42 66V30l26-6v36"/><circle cx="36" cy="66" r="7"/><circle cx="62" cy="60" r="7"/>',
  ay: '<path d="M60 26a24 24 0 1 0 14 40 20 20 0 0 1-14-40z"/>'
};
const PCOLS = ['#9b2c3a', '#1f6b6f', '#9a7224', '#2f5f98', '#5b4a8b', '#4d6b3c', '#a04d2a', '#13233f'];
const pIcon = k => `<svg viewBox="0 0 100 100" aria-hidden="true">${PICONS[k] || PICONS.yildiz}</svg>`;
const pBg = c => `radial-gradient(circle at 50% 30%, color-mix(in srgb, ${c} 72%, #fff), ${c})`;
const prof = () => { S.prof = Object.assign({ ad: 'Oyuncu', av: 'yildiz', renk: '#2f5f98', since: today() }, S.prof || {}); return S.prof; };
const KEEP = ['xp', 'best', 'badges', 'played', 'daily', 'st', 'days', 'prof'];
const pCode = () => { const o = {}; KEEP.forEach(k => { if (S[k] != null) o[k] = S[k]; }); return 'KLT-' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, ''); };
const pRead = c => {
  const o = JSON.parse(decodeURIComponent(escape(atob(c.trim().replace(/^KLT-/i, '')))));
  if (typeof o.xp !== 'number' || !o.best) throw 0;
  const num = v => Math.max(0, Math.floor(+v || 0)), obj = (x, f) => { const r = {}; for (const k in (x || {})) if (/^[\w-]{1,20}$/.test(k)) r[k] = f(x[k]); return r; };
  const ids = D.rozetler.map(b => b.id), pr = o.prof || {};
  return {
    xp: num(o.xp), best: obj(o.best, num), played: obj(o.played, num),
    badges: (o.badges || []).filter(b => ids.includes(b)),
    daily: { last: /^\d{4}-\d{2}-\d{2}$/.test((o.daily || {}).last) ? o.daily.last : '', streak: num((o.daily || {}).streak) },
    st: { a: num((o.st || {}).a), o: num((o.st || {}).o), c: obj((o.st || {}).c, x => [num(x && x[0]), num(x && x[1])]) },
    days: obj(o.days, num),
    prof: { ad: String(pr.ad || 'Oyuncu').slice(0, 24), av: PICONS[pr.av] ? pr.av : 'yildiz', renk: PCOLS.includes(pr.renk) ? pr.renk : '#2f5f98', since: /^\d{4}-\d{2}-\d{2}$/.test(pr.since) ? pr.since : today() }
  };
};

function profile() {
  const P = prof(); save();
  const li = level(), lv = D.seviyeler[li], nx = D.seviyeler[li + 1];
  const pct = nx ? (S.xp - lv.xp) / (nx.xp - lv.xp) * 100 : 100;
  const st = S.st || { a: 0, o: 0, c: {} };
  const games = Object.values(S.played).reduce((a, b) => a + b, 0);
  const days = S.days || {};
  const cal = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); const n = days[today(d)] || 0;
    return `<i class="${n >= 4 ? 'c' : n >= 2 ? 'b' : n ? 'a' : ''}" title="${today(d).split('-').reverse().join('.')}: ${n} oyun"></i>`; }).join('');
  app.innerHTML = `<section class="pf-top"><div class="wrap">
      <div class="pf-hero">
        <button class="pf-av" id="pav" style="background:${pBg(P.renk)}" aria-label="Avatarı değiştir">${pIcon(P.av)}<span class="ed">✎</span></button>
        <div class="pf-who">
          <div class="caps">Oyuncu profili</div>
          <input id="pnm" class="pf-name" maxlength="24" value="${esc(P.ad)}" aria-label="Oyuncu adın">
          <div class="pf-since">Katılım: ${new Date(P.since).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
          <div class="pf-lvl">${A.emblem(li + 1)}<div><b>${esc(lv.ad)}</b><small>${S.xp} XP${nx ? ` · ${esc(nx.ad)} seviyesine ${nx.xp - S.xp} XP kaldı` : ' · en yüksek seviye'}</small><div class="pf-meter"><i style="width:${pct}%"></i></div></div></div>
        </div>
      </div>
      <div class="pf-pick" id="ppick" hidden><p>Avatarını ve rengini seç:</p><div id="prow"></div></div>
    </div></section>
    <section class="pf-main"><div class="wrap">
      <div class="pf-stats">
        <div><b>${games}</b><span>oyun oynandı</span></div>
        <div><b>${st.a ? '%' + Math.round(st.o / st.a * 100) : '–'}</b><span>doğru cevap oranı</span></div>
        <div><b>${S.daily.streak} gün</b><span>günlük seri</span></div>
        <div><b>${S.badges.length}/${D.rozetler.length}</b><span>rozet</span></div>
      </div>
      <div class="pf-two">
        <div class="pf-card"><h2>Kategorilerde başarın</h2><div class="pf-cats">${D.kategoriler.map(c => { const x = st.c[c.id], v = x && x[1] ? Math.round(x[0] / x[1] * 100) : null;
          return `<div><span>${esc(c.ad)}</span><span class="bar"><i style="width:${v || 0}%;background:${c.renk}"></i></span><em>${v == null ? '–' : '%' + v}</em></div>`; }).join('')}</div>
          ${Object.keys(st.c).length ? '' : '<p class="pf-note">Bilgi yarışması ve Günün turu oynadıkça burası dolacak.</p>'}</div>
        <div class="pf-card"><h2>En iyi skorlar</h2><div class="pf-best">${[...GAMES, DAILY].map(g => { const b = S.best[g.id], s3 = starsFor(b, MAX[g.id]);
          return `<div style="background:${pBg(g.c)}"><span>${g.id === 'gunluk' ? 'Günün turu' : esc(g.ad)}</span><b>${b ?? '–'}</b><em>${[1, 2, 3].map(k => k <= s3 ? '★' : '☆').join('')}</em></div>`; }).join('')}</div></div>
      </div>
      <div class="pf-card"><h2>Son 4 hafta <small>her kare bir gün, koyulaştıkça daha çok oyun</small></h2><div class="pf-cal">${cal}</div></div>
      <div class="pf-card"><h2>Rozetler <small>${S.badges.length}/${D.rozetler.length}</small></h2>
        <div class="pf-badges">${D.rozetler.map((b, i) => { const on = S.badges.includes(b.id); return `<div class="${on ? '' : 'off'}">${A.badge(i, on)}<b>${esc(b.ad)}</b><span>${esc(b.a)}</span></div>`; }).join('')}</div></div>
      <div class="pf-card"><h2>Profil kodu <small>başka cihaza taşımak için</small></h2>
        <div class="pf-code">
          <div><p>Bu kodu kopyalayıp başka bir telefona ya da bilgisayara yapıştırırsan aynı profille devam edersin. Üyelik ya da şifre gerekmez.</p>
            <div class="box" id="pcode">${pCode()}</div><button class="btn" id="pcopy">Kodu kopyala</button><div class="pf-msg" id="pcm"></div></div>
          <div><p>Başka bir cihazdaki kodu buraya yapıştır. Bu cihazdaki ilerlemenin yerine geçer.</p>
            <textarea id="pin" placeholder="KLT-..."></textarea><button class="btn alt" id="pload">Profili yükle</button><div class="pf-msg" id="plm"></div></div>
        </div></div>
      <div class="row" style="margin-top:34px"><button class="btn alt" id="reset">İlerlemeyi sıfırla</button></div>
    </div></section>`;
  const drawPick = () => { $('prow').innerHTML = Object.keys(PICONS).map(k => `<button data-k="${k}" class="${k === P.av ? 'sel' : ''}" style="background:${pBg(P.renk)}" aria-label="Avatar">${pIcon(k)}</button>`).join('')
    + '<span class="br"></span>' + PCOLS.map(c => `<button data-c="${c}" class="sm ${c === P.renk ? 'sel' : ''}" style="background:${pBg(c)}" aria-label="Renk"></button>`).join(''); };
  drawPick();
  $('pav').onclick = () => { $('ppick').hidden = !$('ppick').hidden; sfx('tap'); };
  $('prow').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) P.av = b.dataset.k; if (b.dataset.c) P.renk = b.dataset.c;
    save(); sfx('tap'); $('pav').style.background = pBg(P.renk); $('pav').innerHTML = pIcon(P.av) + '<span class="ed">✎</span>'; drawPick(); $('pcode').textContent = pCode(); };
  $('pnm').oninput = e => { P.ad = e.target.value.trim() || 'Oyuncu'; save(); $('pcode').textContent = pCode(); };
  $('pcopy').onclick = () => { const t = $('pcode').textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { $('pcm').textContent = 'Kopyalandı.'; }, () => { $('pcm').textContent = 'Kopyalanamadı, kodu elle seçip kopyala.'; }); };
  const pl = $('pload');
  pl.onclick = () => {
    let o; try { o = pRead($('pin').value); } catch { $('plm').textContent = 'Kod okunamadı. Tamamını yapıştırdığından emin ol.'; $('plm').className = 'pf-msg no'; return; }
    if (!pl.dataset.sure) { pl.dataset.sure = 1; pl.textContent = 'Emin misin? Tekrar bas'; pl.classList.add('coral'); $('plm').className = 'pf-msg'; $('plm').textContent = `${o.prof && o.prof.ad ? o.prof.ad : 'Bu profil'} · ${o.xp} XP yüklenecek.`; return; }
    KEEP.forEach(k => { if (o[k] != null) S[k] = o[k]; }); save(); nav(); route(); toast('Profil yüklendi');
  };
  const rb = $('reset');
  rb.onclick = () => {
    if (rb.dataset.sure) { const m = S.mute; S = blank(); S.mute = m; save(); route(); toast('İlerleme sıfırlandı'); return; }
    rb.dataset.sure = 1; rb.textContent = 'Emin misin? Tekrar bas'; rb.classList.add('coral');
  };
}

route();
}
