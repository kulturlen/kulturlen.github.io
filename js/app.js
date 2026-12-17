{
const D = window.KD;
const app = document.getElementById('app');
const KEY = 'kulturlen.v1';

/* ---------- yardımcılar ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n, r) => shuffle(a, r).slice(0, n);
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const seeded = str => { let h = 1779033703; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 3432918353); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const cat = id => D.kategoriler.find(c => c.id === id);

let toastT;
const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); };

/* ---------- kayıt ---------- */
const blank = () => ({ xp: 0, best: {}, badges: [], played: {}, daily: { last: '', streak: 0 } });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const level = () => { let i = 0; D.seviyeler.forEach((l, k) => { if (S.xp >= l.xp) i = k; }); return i; };
const award = id => { if (!S.badges.includes(id)) { S.badges.push(id); const b = D.rozetler.find(x => x.id === id); setTimeout(() => toast('Yeni rozet: ' + b.ad), 600); } };

/* ---------- oyun listesi ---------- */
const ICON = {
  yarisma: '<circle cx="16" cy="16" r="12"/><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3M16 22.5v.5"/>',
  eslestir: '<rect x="4" y="5" width="9" height="9" rx="2"/><rect x="19" y="18" width="9" height="9" rx="2"/><path d="M13 9.5h4a3 3 0 0 1 3 3V18"/>',
  yil: '<rect x="4" y="7" width="24" height="21" rx="3"/><path d="M4 13h24M10 4v6M22 4v6M11 19h4v5"/>',
  atasozu: '<path d="M5 7h22v14H13l-6 5v-5H5z"/><path d="M10 13h12M10 17h7"/>',
  kimbu: '<circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M11 12a3 3 0 0 1 6 0c0 2-3 2-3 4"/>',
  hizli: '<path d="M18 3L6 18h9l-2 11 12-15h-9z"/>'
};
const GAMES = [
  { id: 'yarisma', ad: 'Bilgi yarışması', a: 'Kategori seç, 10 soruda süreyle yarış. Yarı yarıya ve pas jokerlerin var.', c: '#e0452e' },
  { id: 'eslestir', ad: 'Eşleştir', a: 'Eserleri yazarlarıyla, ülkeleri başkentleriyle, şehirleri lezzetleriyle buluştur.', c: '#1fa39a' },
  { id: 'yil', ad: 'Hangi yıl?', a: 'Olayın yılını zaman çizelgesinde tahmin et. Ne kadar yakınsan o kadar puan.', c: '#2b7bd8' },
  { id: 'atasozu', ad: 'Atasözünü tamamla', a: 'Eksik kelimeyi bul, atasözü yerine otursun.', c: '#e39a1c' },
  { id: 'kimbu', ad: 'Kim bu?', a: 'İpuçları birer birer açılır. Ne kadar erken bilirsen o kadar çok puan.', c: '#7a4fc4' },
  { id: 'hizli', ad: 'Hızlı tur', a: '60 saniyede olabildiğince çok "doğru mu, yanlış mı?" cevapla.', c: '#c2336b' }
];
const ic = g => `<span class="ic" style="background:${g.c}"><svg viewBox="0 0 32 32">${ICON[g.id]}</svg></span>`;

/* ---------- yönlendirme ---------- */
let G = null; // aktif oyunun durumu
let tick = null;
const stop = () => { clearInterval(tick); tick = null; };
const VIEWS = { '': home, yarisma: quizMenu, eslestir: matchStart, yil: yearStart, atasozu: provStart, kimbu: whoStart, hizli: blitzStart, gunluk: dailyStart, profil: profile };
function route() {
  stop(); G = null;
  const v = location.hash.slice(1);
  (VIEWS[v] || home)();
  document.querySelectorAll('.top nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + v || (v === '' && a.getAttribute('href') === '#')));
  document.getElementById('navxp').textContent = `Profil · ${S.xp} XP`;
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
const go = h => { if (location.hash === '#' + h || (h === '' && !location.hash)) route(); else location.hash = h; };

const stage = (title, inner) => {
  app.innerHTML = `<section class="band"><div class="stage">
    <div class="bar"><button class="back" data-go="">← Oyunlar</button><span>${esc(title)}</span></div>${inner}</div></section>`;
};
app.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });

/* ---------- ana sayfa ---------- */
function heroArt() {
  return `<svg class="art" viewBox="0 0 400 400" role="img" aria-label="İznik çinisi deseninde lale">
  <defs><linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a4d"/><stop offset="1" stop-color="#c8321d"/></linearGradient>
  <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36c4b8"/><stop offset="1" stop-color="#137a73"/></linearGradient></defs>
  <rect x="18" y="26" width="364" height="364" rx="26" fill="#0d2263" opacity=".55"/>
  <rect x="10" y="10" width="364" height="364" rx="26" fill="#f6f8ff"/>
  <rect x="26" y="26" width="332" height="332" rx="16" fill="none" stroke="#1d3fa0" stroke-width="6"/>
  <rect x="38" y="38" width="308" height="308" rx="10" fill="none" stroke="#1fa39a" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>
  ${[[26,26,0],[358,26,90],[358,358,180],[26,358,270]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0h54a54 54 0 0 1-54 54z" fill="#1d3fa0"/><path d="M0 0h34a34 34 0 0 1-34 34z" fill="#1fa39a"/><circle cx="12" cy="12" r="6" fill="#e0452e"/></g>`).join('')}
  <path d="M192 330C190 270 196 220 192 160" stroke="#137a73" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M192 285C150 270 120 230 112 190c40 10 70 40 80 95z" fill="url(#lf)"/>
  <path d="M192 260c40-10 72-46 84-92-44 12-74 46-84 92z" fill="url(#lf)"/>
  <path d="M120 194c26 14 50 40 66 80" stroke="#0e5f59" stroke-width="2" fill="none"/>
  <path d="M268 172c-24 16-46 42-70 82" stroke="#0e5f59" stroke-width="2" fill="none"/>
  <path d="M192 168c-40 0-58-36-52-84 14 18 30 26 40 26-4-24 2-46 12-62 10 16 16 38 12 62 10 0 26-8 40-26 6 48-12 84-52 84z" fill="url(#tl)"/>
  <path d="M192 166c-10-20-12-42-8-62M192 166c10-20 12-42 8-62" stroke="#f6f8ff" stroke-width="2.5" fill="none" opacity=".7"/>
  <circle cx="98" cy="110" r="16" fill="#1d3fa0"/><circle cx="98" cy="110" r="6" fill="#f6f8ff"/>
  <circle cx="288" cy="110" r="16" fill="#1d3fa0"/><circle cx="288" cy="110" r="6" fill="#f6f8ff"/>
  ${[0,1,2,3,4,5,6,7].map(i=>`<ellipse cx="98" cy="88" rx="5" ry="9" fill="#1fa39a" transform="rotate(${i*45} 98 110)"/><ellipse cx="288" cy="88" rx="5" ry="9" fill="#1fa39a" transform="rotate(${i*45} 288 110)"/>`).join('')}
  <path d="M60 340c30-34 70-34 100 0M226 340c30-34 70-34 100 0" stroke="#1d3fa0" stroke-width="5" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function home() {
  const lv = D.seviyeler[level()];
  const doneToday = S.daily.last === today();
  app.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div>
      <h1>Kültürünü oyunla tazele</h1>
      <p>Tarihten edebiyata, Anadolu mutfağından dünya sanatına; altı farklı oyunla bilgini sına, XP topla, rozetleri aç.</p>
      <div class="stats">
        <div class="stat"><b>${S.xp}</b><span>XP · ${esc(lv.ad)}</span></div>
        <div class="stat"><b>${S.badges.length}/${D.rozetler.length}</b><span>rozet</span></div>
        <div class="stat"><b>${S.daily.streak}</b><span>günlük seri</span></div>
      </div>
      <a class="cta" href="#yarisma">Hemen oyna</a>
    </div>
    ${heroArt()}
  </div></section>
  <section class="band daily"><div class="wrap">
    <div><h2>Günün kültür turu</h2><p>${doneToday ? 'Bugünün turunu bitirdin. Yarın yeni sorular seni bekliyor.' : 'Herkese aynı 5 soru, günde bir kez. Seriyi bozma.'}</p></div>
    <a class="cta" href="#gunluk">${doneToday ? 'Tekrar bak' : 'Turu başlat'}</a>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>Oyunlar</h2>
    <div class="games">${GAMES.map(g => `<a class="game" href="#${g.id}">${ic(g)}<h3>${g.ad}</h3><p>${g.a}</p><small>${S.best[g.id] != null ? 'En iyi skorun: ' + S.best[g.id] : 'Henüz oynamadın'}</small></a>`).join('')}</div>
  </div></section>`;
}

/* ---------- ortak bitiş ---------- */
function finish(id, score, max, line, again) {
  stop();
  const g = GAMES.find(x => x.id === id) || { ad: 'Günün kültür turu' };
  const prevLv = level();
  const isBest = S.best[id] == null || score > S.best[id];
  if (isBest) S.best[id] = score;
  S.xp += score;
  S.played[id] = (S.played[id] || 0) + 1;
  award('ilk');
  if (GAMES.every(x => S.played[x.id])) award('kasif');
  save();
  const up = level() > prevLv;
  stage(g.ad, `<div class="qcard result">
    <p>${esc(line)}</p>
    <div class="score">${score}</div>
    <p>/ ${max} puan ${isBest ? '· yeni rekor' : ''}</p>
    <p><b>+${score} XP</b>${up ? ` · Seviye atladın: <b>${esc(D.seviyeler[level()].ad)}</b>` : ''}</p>
    <div class="row">
      <button class="btn coral" id="again">Tekrar oyna</button>
      <button class="btn alt" id="share">Skoru kopyala</button>
      <button class="btn alt" data-go="">Diğer oyunlar</button>
    </div></div>`);
  document.getElementById('again').onclick = again;
  document.getElementById('share').onclick = () => {
    const txt = `Kültürlen · ${g.ad}: ${score}/${max} puan! Sen kaç yaparsın?`;
    navigator.clipboard?.writeText(txt).then(() => toast('Skor panoya kopyalandı'), () => toast(txt));
    if (!navigator.clipboard) toast(txt);
  };
}

/* ---------- 1) bilgi yarışması ---------- */
function quizMenu() {
  const count = k => D.sorular.filter(q => !k || q.k === k).length;
  stage('Bilgi yarışması', `<h1>Kategori seç</h1><p>Her soru için 20 saniyen var. Hızlı cevap bonus puan getirir.</p>
    <div class="cats">
      <button class="cat" style="background:var(--cobalt)" data-k="">Karışık<small>${count()} soru</small></button>
      ${D.kategoriler.map(c => `<button class="cat" style="background:${c.renk}" data-k="${c.id}">${esc(c.ad)}<small>${count(c.id)} soru</small></button>`).join('')}
    </div>`);
  app.querySelectorAll('.cat').forEach(b => b.onclick = () => {
    const pool = D.sorular.filter(q => !b.dataset.k || q.k === b.dataset.k);
    const list = shuffle(pool);
    quizPlay({ id: 'yarisma', title: 'Bilgi yarışması', list: list.slice(0, 10), spare: list.slice(10), timed: true, jokers: true, again: () => b.click() });
  });
}
function quizPlay(cfg) {
  G = { ...cfg, i: 0, score: 0, right: 0, half: cfg.jokers, pass: cfg.jokers };
  quizQ();
}
function quizQ() {
  stop();
  const g = G, q = g.list[g.i], c = cat(q.k);
  g.opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 })));
  g.left = 20; g.locked = false;
  stage(g.title, `
    <div class="prog"><i style="width:${g.i / g.list.length * 100}%"></i></div>
    ${g.timed ? '<div class="timer"><i id="tm" style="width:100%"></i></div>' : ''}
    <div class="qcard">
      <div class="bar" style="margin:0"><span class="tag" style="background:${c.renk}">${esc(c.ad)}</span><span>Soru ${g.i + 1}/${g.list.length} · ${g.score} puan</span></div>
      <p class="q">${esc(q.q)}</p>
      <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}">${esc(o.t)}</button>`).join('')}</div>
      <div id="after"></div>
      ${g.jokers ? `<div class="row"><button class="joker" id="j50" ${g.half ? '' : 'disabled'}>Yarı yarıya</button><button class="joker" id="jpas" ${g.pass && g.spare.length ? '' : 'disabled'}>Pas geç</button></div>` : ''}
    </div>`);
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => quizAnswer(+b.dataset.i));
  if (g.jokers) {
    document.getElementById('j50').onclick = () => {
      if (!g.half || g.locked) return; g.half = false;
      const wrong = shuffle(g.opts.map((o, k) => o.ok ? -1 : k).filter(k => k >= 0)).slice(0, 2);
      wrong.forEach(k => app.querySelector(`.opt[data-i="${k}"]`).classList.add('gone'));
      document.getElementById('j50').disabled = true;
    };
    document.getElementById('jpas').onclick = () => {
      if (!g.pass || g.locked || !g.spare.length) return; g.pass = false;
      g.list[g.i] = g.spare.shift(); quizQ();
    };
  }
  if (g.timed) tick = setInterval(() => {
    g.left -= 0.1;
    const tm = document.getElementById('tm'); if (tm) tm.style.width = Math.max(0, g.left / 20 * 100) + '%';
    if (g.left <= 0) quizAnswer(-1);
  }, 100);
}
function quizAnswer(k) {
  const g = G; if (!g || g.locked) return;
  g.locked = true; stop();
  const q = g.list[g.i], ok = k >= 0 && g.opts[k].ok;
  const pts = ok ? 10 + (g.timed ? Math.round(Math.max(0, g.left) / 2) : 0) : 0;
  g.score += pts; if (ok) g.right++;
  app.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (g.opts[j].ok) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
  const last = g.i === g.list.length - 1;
  document.getElementById('after').innerHTML = `<div class="note"><b>${ok ? `Doğru! +${pts}` : k < 0 ? 'Süre doldu.' : 'Yanlış.'}</b> ${esc(q.n || '')}</div>
    <div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki soru'}</button></div>`;
  const nx = document.getElementById('next'); nx.focus();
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
  const set = D.eslestir[si];
  const pairs = pick(set.ciftler, 5);
  G = { set, si, pairs, left: shuffle(pairs.map((p, i) => i)), right: shuffle(pairs.map((p, i) => i)), done: [], sel: null, miss: 0, t0: Date.now() };
  stage('Eşleştir', `<h1>${esc(set.ad)}</h1>
    <div class="bar"><span>Önce soldan, sonra sağdan seç.</span><span id="mstat">0/5 · 0 hata</span></div>
    <div class="match">
      <div class="col"><h3>${esc(set.sol)}</h3>${G.left.map(i => `<button class="tile" data-s="L" data-i="${i}">${esc(pairs[i][0])}</button>`).join('')}</div>
      <div class="col"><h3>${esc(set.sag)}</h3>${G.right.map(i => `<button class="tile" data-s="R" data-i="${i}">${esc(pairs[i][1])}</button>`).join('')}</div>
    </div>
    <div class="row"><span>Başka set:</span>${D.eslestir.map((s, k) => `<button class="btn alt" data-set="${k}" ${k === si ? 'disabled' : ''}>${esc(s.ad)}</button>`).join('')}</div>`);
  app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => matchStart(+b.dataset.set));
  app.querySelectorAll('.tile').forEach(b => b.onclick = () => matchTap(b));
}
function matchTap(b) {
  const g = G, i = +b.dataset.i, side = b.dataset.s;
  if (g.done.includes(i) && b.classList.contains('done')) return;
  if (!g.sel || g.sel.side === side) {
    app.querySelectorAll('.tile.sel').forEach(x => x.classList.remove('sel'));
    g.sel = { side, i, el: b }; b.classList.add('sel'); return;
  }
  const a = g.sel; g.sel = null; a.el.classList.remove('sel');
  if (a.i === i) {
    g.done.push(i);
    [a.el, b].forEach(x => { x.classList.add('done'); x.disabled = true; });
  } else {
    g.miss++;
    [a.el, b].forEach(x => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); });
  }
  document.getElementById('mstat').textContent = `${g.done.length}/5 · ${g.miss} hata`;
  if (g.done.length === 5) {
    const sec = Math.round((Date.now() - g.t0) / 1000);
    const score = Math.max(10, 100 - g.miss * 10 - Math.max(0, sec - 20));
    if (!g.miss) award('hatasiz');
    const si = g.si;
    setTimeout(() => finish('eslestir', score, 100, `${sec} saniyede, ${g.miss} hatayla bitirdin.`, () => matchStart(si)), 500);
  }
}

/* ---------- 3) hangi yıl ---------- */
const YMIN = 1000, YMAX = 2025;
function yearStart() { G = { list: pick(D.yillar, 6), i: 0, score: 0 }; yearQ(); }
function yearQ() {
  const g = G, e = g.list[g.i];
  g.guess = 1700;
  stage('Hangi yıl?', `
    <div class="prog"><i style="width:${g.i / g.list.length * 100}%"></i></div>
    <div class="qcard">
      <div class="bar" style="margin:0"><span>Olay ${g.i + 1}/${g.list.length}</span><span>${g.score} puan</span></div>
      <p class="q">${esc(e.o)}</p>
      <div class="year" id="yv">${g.guess}</div>
      <label for="yr" class="scale"><span>${YMIN}</span><span>Yılı seç</span><span>${YMAX}</span></label>
      <input type="range" id="yr" min="${YMIN}" max="${YMAX}" value="${g.guess}">
      <div class="nudge">${[-10, -1, 1, 10].map(n => `<button class="btn alt" data-n="${n}">${n > 0 ? '+' : ''}${n}</button>`).join('')}</div>
      <div id="after"><div class="row"><button class="btn coral" id="ok">Tahminim bu</button></div></div>
    </div>`);
  const r = document.getElementById('yr'), yv = document.getElementById('yv');
  const set = v => { g.guess = Math.min(YMAX, Math.max(YMIN, v)); r.value = g.guess; yv.textContent = g.guess; };
  r.oninput = () => set(+r.value);
  app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => set(g.guess + +b.dataset.n));
  document.getElementById('ok').onclick = () => {
    const diff = Math.abs(g.guess - e.y);
    const pts = diff === 0 ? 100 : Math.max(0, 90 - diff * 2);
    g.score += pts; if (!diff) award('tarihci');
    r.disabled = true; app.querySelectorAll('[data-n]').forEach(b => b.disabled = true);
    const pos = y => (y - YMIN) / (YMAX - YMIN) * 100;
    const last = g.i === g.list.length - 1;
    document.getElementById('after').innerHTML = `
      <div class="line"><span style="left:${pos(g.guess)}%;background:var(--coral)"></span><em style="left:${Math.min(88, Math.max(12, pos(g.guess)))}%;top:${g.guess > e.y ? 12 : 30}px;color:var(--coral)">Sen: ${g.guess}</em>
      <span style="left:${pos(e.y)}%;background:var(--ok)"></span><em style="left:${Math.min(88, Math.max(12, pos(e.y)))}%;top:${g.guess > e.y ? 30 : 12}px;color:var(--ok)">Doğru: ${e.y}</em></div>
      <div class="note" style="margin-top:34px"><b>${diff === 0 ? 'Tam isabet! +100' : `${diff} yıl fark. +${pts}`}</b></div>
      <div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki olay'}</button></div>`;
    document.getElementById('next').onclick = () => last ? finish('yil', g.score, g.list.length * 100, `${g.list.length} olayın yılını tahmin ettin.`, yearStart) : (g.i++, yearQ());
  };
}

/* ---------- 4) atasözü ---------- */
function provStart() {
  const list = pick(D.atasozleri, 8);
  G = { list, i: 0, score: 0, right: 0 }; provQ();
}
function provQ() {
  const g = G, p = g.list[g.i];
  const others = pick(D.atasozleri.filter(x => x.c !== p.c).map(x => x.c), 3);
  g.opts = shuffle([p.c, ...others]); g.locked = false;
  const [a, b] = p.s.split('___');
  stage('Atasözünü tamamla', `
    <div class="prog"><i style="width:${g.i / g.list.length * 100}%"></i></div>
    <div class="qcard">
      <div class="bar" style="margin:0"><span>Atasözü ${g.i + 1}/${g.list.length}</span><span>${g.score} puan</span></div>
      <p class="q">${esc(a)}<span id="gap" style="border-bottom:3px solid var(--coral);padding:0 .6em">&nbsp;</span>${esc(b)}</p>
      <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}">${esc(o)}</button>`).join('')}</div>
      <div id="after"></div>
    </div>`);
  app.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
    if (g.locked) return; g.locked = true;
    const k = +btn.dataset.i, ok = g.opts[k] === p.c;
    if (ok) { g.score += 10; g.right++; }
    app.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (g.opts[j] === p.c) x.classList.add('ok'); else if (j === k) x.classList.add('bad'); });
    const gap = document.getElementById('gap'); gap.textContent = p.c; gap.style.color = 'var(--ok)';
    const last = g.i === g.list.length - 1;
    document.getElementById('after').innerHTML = `<div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki'}</button></div>`;
    document.getElementById('next').onclick = () => last ? finish('atasozu', g.score, g.list.length * 10, `${g.list.length} atasözünden ${g.right} tanesini tamamladın.`, provStart) : (g.i++, provQ());
  });
}

/* ---------- 5) kim bu ---------- */
function whoStart() { G = { list: pick(D.kimbu, 5), i: 0, score: 0 }; whoQ(); }
function whoQ() {
  const g = G, w = g.list[g.i];
  g.shown = 1; g.locked = false; g.opts = shuffle(w.o.map((t, k) => ({ t, ok: k === 0 })));
  const draw = () => {
    const pts = [40, 30, 20, 10][g.shown - 1];
    stage('Kim bu?', `
      <div class="prog"><i style="width:${g.i / g.list.length * 100}%"></i></div>
      <div class="qcard">
        <div class="bar" style="margin:0"><span>Kişi ${g.i + 1}/${g.list.length}</span><span>${g.score} puan</span></div>
        <ul class="clues">${w.c.map((c, k) => k < g.shown ? `<li>${esc(c)}</li>` : `<li class="hid">İpucu ${k + 1} gizli</li>`).join('')}</ul>
        <p><b>Şimdi bilirsen: ${pts} puan</b></p>
        <div class="opts">${g.opts.map((o, k) => `<button class="opt" data-i="${k}">${esc(o.t)}</button>`).join('')}</div>
        <div id="after"><div class="row"><button class="btn alt" id="more" ${g.shown >= 4 ? 'disabled' : ''}>Bir ipucu daha aç</button></div></div>
      </div>`);
    document.getElementById('more').onclick = () => { g.shown++; draw(); };
    app.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
      if (g.locked) return; g.locked = true;
      const k = +btn.dataset.i, ok = g.opts[k].ok;
      if (ok) { g.score += pts; if (g.shown === 1) award('dedektif'); }
      app.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (g.opts[j].ok) x.classList.add('ok'); else if (j === k) x.classList.add('bad'); });
      app.querySelectorAll('.clues li').forEach((li, j) => { li.textContent = w.c[j]; li.className = ''; });
      const last = g.i === g.list.length - 1;
      document.getElementById('after').innerHTML = `<div class="note"><b>${ok ? `Bildin! +${pts}` : 'Olmadı.'}</b> Cevap: ${esc(w.o[0])}</div>
        <div class="row"><button class="btn" id="next">${last ? 'Sonucu gör' : 'Sonraki kişi'}</button></div>`;
      document.getElementById('next').onclick = () => last ? finish('kimbu', g.score, g.list.length * 40, `${g.list.length} gizemli kişiyi çözmeye çalıştın.`, whoStart) : (g.i++, whoQ());
    });
  };
  draw();
}

/* ---------- 6) hızlı tur ---------- */
function blitzStart() {
  G = { list: shuffle(D.dy), i: 0, right: 0, wrong: 0, left: 60, on: false };
  stage('Hızlı tur', `<div class="qcard">
      <div class="bar" style="margin:0"><span class="clock" id="clk">60</span><span id="bst">0 doğru · 0 yanlış</span></div>
      <p class="big" id="st">60 saniyen var. Hazır olduğunda başla; ifadeler doğru mu yanlış mı, hemen karar ver.</p>
      <div class="tf" id="tf" hidden><button style="background:var(--ok)" data-v="1">Doğru</button><button style="background:var(--bad)" data-v="0">Yanlış</button></div>
      <div class="row" id="go"><button class="btn coral" id="start">Başla</button></div>
      <p style="color:var(--soft);font-size:14px">Klavyeden D ya da sağ ok: doğru, Y ya da sol ok: yanlış.</p>
    </div>`);
  const g = G, st = document.getElementById('st');
  const show = () => { st.textContent = g.list[g.i % g.list.length].s; };
  const ans = v => {
    if (!g.on) return;
    const ok = g.list[g.i % g.list.length].d === v;
    ok ? g.right++ : g.wrong++;
    const card = app.querySelector('.qcard'); card.classList.remove('flash-ok', 'flash-bad'); void card.offsetWidth; card.classList.add(ok ? 'flash-ok' : 'flash-bad');
    document.getElementById('bst').textContent = `${g.right} doğru · ${g.wrong} yanlış`;
    g.i++; show();
  };
  app.querySelectorAll('#tf button').forEach(b => b.onclick = () => ans(b.dataset.v === '1'));
  g.key = e => { if (!g.on) return; const k = e.key.toLowerCase(); if (k === 'd' || k === 'arrowright') ans(true); if (k === 'y' || k === 'arrowleft') ans(false); };
  document.getElementById('start').onclick = () => {
    g.on = true; document.getElementById('go').hidden = true; document.getElementById('tf').hidden = false; show();
    const t0 = Date.now();
    tick = setInterval(() => {
      g.left = 60 - Math.floor((Date.now() - t0) / 1000);
      const c = document.getElementById('clk'); if (c) c.textContent = Math.max(0, g.left);
      if (g.left <= 0) {
        g.on = false;
        if (g.right >= 15) award('hizli');
        const score = Math.max(0, g.right * 10 - g.wrong * 5);
        finish('hizli', score, 300, `60 saniyede ${g.right} doğru, ${g.wrong} yanlış.`, blitzStart);
      }
    }, 200);
  };
}
addEventListener('keydown', e => { if (G && G.key) G.key(e); });

/* ---------- günün turu ---------- */
function dailyStart() {
  const d = today(), r = seeded('kulturlen-' + d);
  const list = pick(D.sorular, 5, r);
  quizPlay({
    id: 'gunluk', title: 'Günün kültür turu · ' + d.split('-').reverse().join('.'), list, spare: [], timed: false, jokers: false, again: dailyStart,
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
const BADGE = on => `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 3l5 12 13 1-10 8 3 13-11-7-11 7 3-13L4 16l13-1z" fill="${on ? '#e0452e' : 'none'}" stroke="${on ? '#e0452e' : 'currentColor'}" stroke-width="2"/></svg>`;
function profile() {
  const li = level(), lv = D.seviyeler[li], nx = D.seviyeler[li + 1];
  const pct = nx ? (S.xp - lv.xp) / (nx.xp - lv.xp) * 100 : 100;
  app.innerHTML = `<section class="band"><div class="wrap">
    <div class="lvl"><h1 style="margin:0">${esc(lv.ad)}</h1>
      <div>${S.xp} XP ${nx ? `· ${esc(nx.ad)} seviyesine ${nx.xp - S.xp} XP kaldı` : '· en yüksek seviye'}</div>
      <div class="meter"><i style="width:${pct}%"></i></div></div>
    <h2 style="margin-top:32px">En iyi skorlar</h2>
    <div class="bests">${[...GAMES, { id: 'gunluk', ad: 'Günün turu' }].map(g => `<div><span>${g.ad}</span><b>${S.best[g.id] ?? '–'}</b></div>`).join('')}</div>
    <h2 style="margin-top:32px">Rozetler</h2>
    <div class="badges">${D.rozetler.map(b => { const on = S.badges.includes(b.id); return `<div class="badge ${on ? '' : 'off'}">${BADGE(on)}<div><b>${esc(b.ad)}</b><span>${esc(b.a)}</span></div></div>`; }).join('')}</div>
    <div class="row" style="margin-top:32px"><button class="btn alt" id="reset">İlerlemeyi sıfırla</button><span id="rs"></span></div>
  </div></section>`;
  const rb = document.getElementById('reset');
  rb.onclick = () => {
    if (rb.dataset.sure) { S = blank(); save(); route(); toast('İlerleme sıfırlandı'); return; }
    rb.dataset.sure = 1; rb.textContent = 'Emin misin? Tekrar bas'; rb.classList.add('coral');
  };
}

route();
}
