// Kültürlen görselleri: tüm çizimler SVG olarak burada üretilir.
window.KA = (() => {
  // İstanbul silüeti için cami şekli
  const mosque = (x, w, h, base) => {
    const bh = h * .32, by = base - bh, r = w * .3, top = by - r * .95;
    let d = `M${x - w / 2} ${base}V${by}H${x + w / 2}V${base}Z`;
    d += `M${x - r} ${by}A${r} ${r * .95} 0 0 1 ${x + r} ${by}Z`;
    d += `M${x - 1.2} ${top}h2.4v-${h * .12}h-2.4Z`;
    [-1, 1].forEach(s => {
      const cx = x + s * w * .36, rr = w * .14;
      d += `M${cx - rr} ${by}A${rr} ${rr * .9} 0 0 1 ${cx + rr} ${by}Z`;
      const mx = x + s * w * .62, mw = Math.max(3, w * .045), mt = base - h * 1.35;
      d += `M${mx - mw / 2} ${base}V${mt}H${mx + mw / 2}V${base}Z`;
      d += `M${mx - mw} ${mt + h * .35}h${mw * 2}v4h-${mw * 2}Z`;
      d += `M${mx - mw / 2 - 1} ${mt}L${mx} ${mt - h * .28}L${mx + mw / 2 + 1} ${mt}Z`;
    });
    return d;
  };
  const tower = (x, w, h, base) => `M${x - w / 2} ${base}V${base - h}H${x + w / 2}V${base}Z M${x - w / 2 - 4} ${base - h}L${x} ${base - h - w * 1.3}L${x + w / 2 + 4} ${base - h}Z M${x - w / 2 - 3} ${base - h * .82}h${w + 6}v5h-${w + 6}Z`;
  const houses = (x0, x1, base, hmin, hmax, seed) => {
    let d = '', x = x0, s = seed;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    while (x < x1) { const w = 18 + rnd() * 30, h = hmin + rnd() * (hmax - hmin); d += `M${x} ${base}V${base - h}l${w / 2} -${8 + rnd() * 8}l${w / 2} ${8 + rnd() * 8}V${base}Z`; x += w + 1; }
    return d;
  };

  const city = () => {
    const B = 200;
    const far = houses(0, 1440, B, 20, 50, 7) + mosque(260, 140, 70, B - 10) + mosque(1120, 120, 64, B - 12) + tower(720, 16, 60, B - 20);
    const near = houses(0, 1440, B + 8, 14, 34, 3) + mosque(470, 220, 110, B + 6) + mosque(930, 190, 96, B + 6) + tower(1290, 26, 92, B + 4) + mosque(80, 110, 60, B + 6);
    return `<svg class="city" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" style="height:clamp(150px,18vw,260px)" aria-hidden="true">
      <defs><linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a78"/><stop offset="1" stop-color="#0a1440"/></linearGradient></defs>
      <path d="${far}" fill="#8a64d0" opacity=".75"/>
      <path d="${near}" fill="#1a1f63"/>
      <rect y="206" width="1440" height="60" fill="url(#wat)"/>
      ${[[120, 222, 160], [540, 230, 220], [980, 218, 180], [1260, 236, 120], [330, 244, 90], [760, 250, 140]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="#ffb347" opacity=".45"/>`).join('')}
      <g transform="translate(1040 214)"><path d="M0 10h70l-10 12H8z" fill="#0a1440"/><path d="M34 10V-30l22 34z" fill="#f6f8ff"/><path d="M30 10V-22l-18 28z" fill="#d9e1ff"/></g>
    </svg>`;
  };

  const sky = () => {
    let s = 11; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const stars = Array.from({ length: 46 }, () => `<circle class="star" cx="${(r() * 100).toFixed(1)}%" cy="${(r() * 48).toFixed(1)}%" r="${(r() * 1.6 + .6).toFixed(1)}" fill="#fff" style="animation-delay:${(r() * 3).toFixed(2)}s"/>`).join('');
    return `<svg class="sky" aria-hidden="true">${stars}
      <g class="moon"><circle cx="53%" cy="13%" r="56" fill="#fff6dc" opacity=".1"/><circle cx="53%" cy="13%" r="38" fill="#fff6dc" opacity=".16"/><circle cx="53%" cy="13%" r="24" fill="#fff6dc"/></g>
    </svg>`;
  };

  // İznik çinisi kart
  const tile = () => `<svg viewBox="0 0 400 400" role="img" aria-label="İznik çinisi deseninde lale">
  <defs><linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a5c"/><stop offset="1" stop-color="#d8321d"/></linearGradient>
  <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36d0c2"/><stop offset="1" stop-color="#0e7a72"/></linearGradient>
  <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ecff"/></linearGradient></defs>
  <rect x="10" y="10" width="380" height="380" rx="30" fill="url(#tb)"/>
  <rect x="26" y="26" width="348" height="348" rx="18" fill="none" stroke="#2342b8" stroke-width="7"/>
  <rect x="40" y="40" width="320" height="320" rx="10" fill="none" stroke="#14b0a4" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>
  ${[[26, 26, 0], [374, 26, 90], [374, 374, 180], [26, 374, 270]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0h62a62 62 0 0 1-62 62z" fill="#2342b8"/><path d="M0 0h40a40 40 0 0 1-40 40z" fill="#14b0a4"/><circle cx="13" cy="13" r="7" fill="#ff5a3c"/></g>`).join('')}
  <path d="M200 340C198 280 204 228 200 168" stroke="#0e7a72" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M200 295C156 280 124 238 116 196c42 10 74 42 84 99z" fill="url(#lf)"/>
  <path d="M200 268c42-10 76-48 88-96-46 12-78 48-88 96z" fill="url(#lf)"/>
  <path d="M124 200c28 14 52 42 70 84M280 176c-26 16-48 44-74 86" stroke="#0a5d57" stroke-width="2" fill="none"/>
  <path d="M200 176c-42 0-60-38-54-88 14 18 30 28 42 28-4-26 2-48 12-64 10 16 16 38 12 64 12 0 28-10 42-28 6 50-12 88-54 88z" fill="url(#tl)"/>
  <path d="M200 174c-10-20-12-44-8-64M200 174c10-20 12-44 8-64" stroke="#fff" stroke-width="2.5" fill="none" opacity=".75"/>
  ${[[100, 112], [300, 112]].map(([cx, cy]) => `<g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse cx="${cx}" cy="${cy - 22}" rx="6" ry="11" fill="#14b0a4" transform="rotate(${i * 45} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="15" fill="#2342b8"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/></g>`).join('')}
  <path d="M64 352c32-38 74-38 106 0M230 352c32-38 74-38 106 0" stroke="#2342b8" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="200" cy="356" r="8" fill="#ff5a3c"/>
  </svg>`;

  // Oyun illüstrasyonları (120x120)
  const G = {
    yarisma: `<svg viewBox="0 0 120 120"><path d="M60 12c-22 0-38 16-38 36 0 13 7 22 14 29 4 4 6 9 6 14h36c0-5 2-10 6-14 7-7 14-16 14-29 0-20-16-36-38-36z" fill="#ffd166"/><path d="M60 12c-22 0-38 16-38 36 0 6 2 11 4 15 2-22 18-38 40-40-2 0-4-11-6-11z" fill="#fff3c4"/><rect x="42" y="92" width="36" height="9" rx="4" fill="#fff"/><rect x="45" y="103" width="30" height="8" rx="4" fill="#e6ecff"/><path d="M50 46a10 10 0 1 1 15 9c-3 2-5 4-5 8M60 72v1" stroke="#b5451f" stroke-width="6" fill="none" stroke-linecap="round"/>${[[10, 40, 2, 40], [110, 40, 118, 40], [22, 12, 16, 6], [98, 12, 104, 6]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}</svg>`,
    eslestir: `<svg viewBox="0 0 120 120"><rect x="10" y="18" width="50" height="62" rx="10" fill="#fff" transform="rotate(-8 35 49)"/><rect x="60" y="40" width="50" height="62" rx="10" fill="#ffd166" transform="rotate(8 85 71)"/><circle cx="34" cy="44" r="12" fill="#ff5a3c"/><path d="M76 62l10 10 16-18" stroke="#0e7a72" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 82c8 14 18 18 28 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/></svg>`,
    yil: `<svg viewBox="0 0 120 120"><rect x="28" y="10" width="64" height="10" rx="5" fill="#fff"/><rect x="28" y="100" width="64" height="10" rx="5" fill="#fff"/><path d="M36 20h48c0 22-18 28-18 40s18 18 18 40H36c0-22 18-28 18-40S36 42 36 20z" fill="#d9f2ff" opacity=".9"/><path d="M44 30h32c-2 10-12 16-16 22-4-6-14-12-16-22z" fill="#ffd166"/><path d="M60 60v26" stroke="#ffd166" stroke-width="3" stroke-dasharray="2 4"/><path d="M40 100c4-10 12-14 20-14s16 4 20 14z" fill="#ffd166"/></svg>`,
    atasozu: `<svg viewBox="0 0 120 120"><path d="M18 22h70c8 0 12 6 12 12v62c0 6-4 10-10 10H30c-8 0-12-6-12-12z" fill="#fff"/><path d="M18 22c-8 0-10 8-10 12s4 10 10 10z" fill="#ffd166"/><path d="M30 106c6 0 10-4 10-10H24c0 6 2 10 6 10z" fill="#ffd166"/><path d="M34 44h50M34 58h50M34 72h28" stroke="#b5bfe6" stroke-width="5" stroke-linecap="round"/><rect x="66" y="66" width="22" height="12" rx="4" fill="#ff5a3c"/></svg>`,
    kimbu: `<svg viewBox="0 0 120 120"><circle cx="46" cy="38" r="18" fill="#2a1c66" opacity=".55"/><path d="M14 96c0-22 14-36 32-36s32 14 32 36z" fill="#2a1c66" opacity=".55"/><circle cx="72" cy="56" r="26" fill="#d9f2ff" opacity=".75" stroke="#fff" stroke-width="8"/><path d="M90 76l20 22" stroke="#ffd166" stroke-width="12" stroke-linecap="round"/><path d="M62 46a12 12 0 0 1 12-6" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
    hizli: `<svg viewBox="0 0 120 120"><circle cx="60" cy="66" r="44" fill="#fff"/><circle cx="60" cy="66" r="36" fill="#ffe1ea"/><rect x="52" y="8" width="16" height="12" rx="4" fill="#fff"/><path d="M66 30L42 72h16l-6 30 26-44H62z" fill="#ffd166" stroke="#b5451f" stroke-width="3" stroke-linejoin="round"/></svg>`
  };

  const cal = (d) => `<svg class="cal" viewBox="0 0 84 92" aria-hidden="true"><rect x="2" y="10" width="80" height="80" rx="14" fill="#fff"/><path d="M2 24a14 14 0 0 1 14-14h52a14 14 0 0 1 14 14v8H2z" fill="#ff5a3c"/><rect x="18" y="2" width="8" height="18" rx="4" fill="#0b5f59"/><rect x="58" y="2" width="8" height="18" rx="4" fill="#0b5f59"/><text x="42" y="72" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="36" fill="#0b5f59">${d}</text></svg>`;

  const star = (on, c = '#ffc93c') => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="${on ? c : 'none'}" stroke="${on ? '#0e0c10' : 'currentColor'}" stroke-width="1.6" stroke-linejoin="round" opacity="${on ? 1 : .35}"/></svg>`;

  const trophy = () => `<svg class="trophy" viewBox="0 0 150 150" aria-hidden="true"><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe07a"/><stop offset="1" stop-color="#f09a1a"/></linearGradient></defs>
    <path d="M42 30h66v22c0 24-14 40-33 40S42 76 42 52z" fill="url(#gold)"/><path d="M42 38H24c0 20 10 30 22 32M108 38h18c0 20-10 30-22 32" stroke="#f0a92a" stroke-width="7" fill="none"/>
    <rect x="66" y="90" width="18" height="18" fill="#f0a92a"/><rect x="48" y="106" width="54" height="16" rx="5" fill="#2342b8"/><rect x="40" y="120" width="70" height="14" rx="5" fill="#111d5e"/>
    <path d="M75 42l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#fff" opacity=".9"/><path d="M52 36c0 18 4 30 12 38" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/></svg>`;

  const avatar = () => `<svg viewBox="0 0 120 140" aria-hidden="true"><rect x="4" y="4" width="112" height="132" rx="20" fill="#2a1c66"/><circle cx="60" cy="56" r="24" fill="#7a5bd6"/><path d="M20 130c0-26 18-42 40-42s40 16 40 42z" fill="#7a5bd6"/><text x="60" y="66" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="30" fill="#fff">?</text></svg>`;

  const emblem = (lv) => `<svg class="emb" viewBox="0 0 110 110" aria-hidden="true"><path d="M55 4l13 16 20-4 2 20 18 9-10 18 10 18-18 9-2 20-20-4-13 16-13-16-20 4-2-20-18-9 10-18L2 45l18-9 2-20 20 4z" fill="#ffb347"/><circle cx="55" cy="55" r="34" fill="#ff5a3c"/><circle cx="55" cy="55" r="28" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 5"/><text x="55" y="68" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="36" fill="#fff">${lv}</text></svg>`;

  const badge = (i, on) => {
    const cs = ['#ff5a3c', '#2342b8', '#14b0a4', '#7a5bd6', '#e39a1c', '#c2336b', '#19a15f', '#2b7bd8'];
    const c = cs[i % cs.length];
    return `<svg viewBox="0 0 58 58" aria-hidden="true"><path d="M29 2l7 6 9-1 3 9 8 5-3 9 3 9-8 5-3 9-9-1-7 6-7-6-9 1-3-9-8-5 3-9-3-9 8-5 3-9 9 1z" fill="${c}"/><circle cx="29" cy="29" r="16" fill="#fff" opacity="${on ? .95 : .5}"/><path d="M29 19l3 6.5 7 .8-5.2 4.8 1.4 7L29 34.6l-6.2 3.5 1.4-7L19 26.3l7-.8z" fill="${c}"/></svg>`;
  };

  const logo = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="5" width="58" height="56" rx="15" fill="#0e0c10"/><rect x="3" y="3" width="56" height="56" rx="15" fill="#ffc93c" stroke="#0e0c10" stroke-width="3"/><circle cx="24" cy="13" r="3.6" fill="#0e0c10"/><circle cx="38" cy="13" r="3.6" fill="#0e0c10"/><path d="M31 49v7" stroke="#0e0c10" stroke-width="3.5" stroke-linecap="round"/><path d="M31 50c-10 0-14-10-13-21 5 4 8 5 10 5-1-7 1-12 3-15 2 3 4 8 3 15 2 0 5-1 10-5 1 11-3 21-13 21z" fill="#ff5a36" stroke="#0e0c10" stroke-width="3" stroke-linejoin="round"/><path d="M31 50c-3-5-4-10-3-16" stroke="#0e0c10" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;

  return { city, sky, tile, G, cal, star, trophy, avatar, emblem, badge, logo };
})();
