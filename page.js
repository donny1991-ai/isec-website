// Runs the treatment and doctor pages. The home page has its own script, app.js
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => innerWidth > 760;
const wa = (n, m) => `https://wa.me/${n}?text=${encodeURIComponent(m)}`, telHref = n => 'tel:' + n.replace(/[^+\d]/g, '');
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const cname = k => CENTRES.find(c => c.k === k), my = CENTRES.filter(c => c.k !== 'sg' && c.k !== 'mm');
const jobs = []; // everything tied to scroll: each job gets the window height

/* header, phone bar and footer */
const top = $('#top'), menu = $('#menu'), burger = $('.burger'); let py = 0;
const nav = on => { menu.classList.toggle('show', on); burger.setAttribute('aria-expanded', on); burger.textContent = t(on ? 'Close' : 'Menu'); };
burger.onclick = () => nav(!menu.classList.contains('show')); menu.onclick = () => nav(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('show')) { nav(false); burger.focus(); } });
document.addEventListener('click', e => { if (menu.classList.contains('show') && !top.contains(e.target)) nav(false); });
new IntersectionObserver(e => $('.dock').classList.toggle('away', e[0].isIntersecting), { threshold: .25 }).observe($('#bform') || $('footer'));
$('#fcities').innerHTML = CENTRES.map(c => `<a href="index.html#centres">${t(c.city)}</a>`).join('');
jobs.push(() => { const y = scrollY; if (Math.abs(y - py) > 6) { top.classList.toggle('up', y > py && y > 60 && !menu.classList.contains('show')); py = y; } });

/* cataract: the lens clears as you scroll, and the skyline comes into focus through it */
if ($('#lens')) {
  const sec = $('#clear'), stage = $('.clear .stage'), svg = $('#lens'), A = $('#sayA'), B = $('#sayB'), note = $('.clear .note');
  svg.innerHTML = `<defs><clipPath id="disc"><circle cx="1024" cy="553" r="374"/></clipPath>
<radialGradient id="fog"><stop offset="0" stop-color="#e6cf9a" stop-opacity=".92"/><stop offset=".65" stop-color="#eadbb6" stop-opacity=".84"/><stop offset="1" stop-color="#e9dfca" stop-opacity=".6"/></radialGradient>
<filter id="fe" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="55"/></filter><mask id="soft" maskUnits="userSpaceOnUse" x="-100" y="-100" width="2248" height="1352"><rect x="90" y="80" width="1868" height="992" fill="#fff" filter="url(#fe)"/></mask></defs>
<image href="film/lens.jpg" width="2048" height="1152" mask="url(#soft)"/>
<g clip-path="url(#disc)"><image href="film/city.jpg" x="250" y="118" width="1548" height="871"/><g class="fogged"><image href="film/haze.jpg" x="250" y="118" width="1548" height="871"/><circle cx="1024" cy="553" r="376" fill="url(#fog)"/></g><image class="glass" href="film/lens.jpg" width="2048" height="1152"/></g>`;
  const fit = () => { const W = stage.clientWidth, H = stage.clientHeight, side = W / H > 1.2 && wide(), R = side ? Math.min(H * .37, W * .235) : Math.min(W * .4, H * .23), cx = W * (side ? .715 : .5), cy = side ? H * .53 : 84 + R, s = R / 388;
    svg.setAttribute('viewBox', `${1024 - cx / s} ${554 - cy / s} ${W / s} ${H / s}`); stage.classList.toggle('side', side); stage.style.setProperty('--under', cy + R + 'px'); };
  fit(); addEventListener('resize', fit);
  const fog = svg.querySelector('.fogged'); let p = 0;
  if (still) sec.classList.add('flat'); else jobs.push(() => { const r = sec.getBoundingClientRect(); if (r.bottom < 0) return; p += (clamp(-r.top / (r.height - stage.offsetHeight)) - p) * .12;
    fog.style.opacity = 1 - ease((p - .12) / .6); const a = 1 - ease((p - .3) / .16), b = ease((p - .52) / .16); A.style.opacity = a; A.style.translate = `0 ${(a - 1) * 30}px`; A.style.visibility = a < .02 ? 'hidden' : ''; B.style.opacity = b; note.style.opacity = b; B.style.translate = `0 ${(1 - b) * 30}px`; });
}

/* the eye model, used by both pages. A camera is centre x, centre y, width and ring size */
const PARTS = { lens: [272, 345, 430, 84], vitreous: [440, 338, 862, 196] };
let cam, want, paintEye;
if ($('#eye')) {
  const svg = $('#eye'), op = !!$('#svc');
  svg.innerHTML = `<defs><filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter><filter id="tiny"><feGaussianBlur stdDeviation="1.6"/></filter>
<mask id="edge" maskUnits="userSpaceOnUse" x="-192" y="0" width="1244" height="700"><rect x="-150" y="38" width="1100" height="624" fill="#fff" filter="url(#soft2)"/></mask>
<radialGradient id="cloud"><stop offset="0" stop-color="#d9bd80"/><stop offset=".7" stop-color="#e8d9b2" stop-opacity=".95"/><stop offset="1" stop-color="#efe6cf" stop-opacity=".75"/></radialGradient><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#f6f9fd"/><stop offset=".5" stop-color="#9fb2cc"/><stop offset="1" stop-color="#5f7698"/></linearGradient><linearGradient id="iol"><stop stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#bfe0ff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient></defs>
<image href="film/model.jpg" x="-192" y="0" width="1244" height="700" mask="url(#edge)"/>` + (op ? `
<g class="cloud"><ellipse cx="271" cy="348" rx="36" ry="86" fill="url(#cloud)" filter="url(#tiny)"/></g>
<g class="see"><path class="ray" d="M-700 322 L132 322 L268 332 L624 350"/><path class="ray" d="M-700 378 L132 378 L268 366 L624 350"/></g>
<g class="bits">${[[262, 300, 9], [282, 322, 7], [268, 352, 10], [284, 378, 8], [262, 398, 7], [275, 280, 6]].map(([x, y, r], i) => `<path d="M${x - r} ${y} l${r} ${-r * .9} l${r} ${r * .7} l${-r * .5} ${r}Z" style="--dx:${252 - x}px;--dy:${330 - y}px;animation-delay:${-i * .37}s"/>`).join('')}</g>
<g class="probe"><path d="M-520 82 L-40 243 L-34 226 L-514 50Z" fill="url(#steel)"/><path d="M-42 236 L250 326 L252 321 L-38 229Z" fill="url(#steel)"/>${[10, 19, 28].map((r, i) => `<circle cx="252" cy="324" r="${r}" style="animation-delay:${i * .22}s"/>`).join('')}</g>
<g class="cutmark"><circle cx="128" cy="287" r="15"/><path d="M125 281 L131 293"/></g>
<g class="iol"><path d="M271 290 C258 268 262 252 276 246 M271 406 C284 428 280 444 266 450"/><ellipse cx="271" cy="348" rx="17" ry="60"/></g>
<g class="drip">${[0, 1, 2].map(i => `<path d="M96 222 C104 236 107 241 107 247 A11 11 0 1 1 85 247 C85 241 88 236 96 222Z" style="animation-delay:${i * .8}s"/>`).join('')}</g>` : '<circle class="ring" r="90"/>');
  const ring = svg.querySelector('.ring');
  paintEye = () => { cam = cam.map((c, i) => c + (want[i] - c) * (still ? 1 : .07)); const ar = svg.clientHeight / svg.clientWidth, side = op && wide(), w = side ? cam[2] * 1.75 : Math.max(cam[2], cam[2] * .8 / ar), h = w * ar;
    svg.setAttribute('viewBox', `${cam[0] - w * (side ? .32 : .5)} ${cam[1] - h / 2} ${w} ${h}`); svg.style.strokeWidth = w / svg.clientWidth * 1.6;
    if (ring) { ring.setAttribute('cx', cam[0]); ring.setAttribute('cy', cam[1]); ring.setAttribute('r', cam[3]); } };
}

/* cataract: the operation, one step at a time */
if ($('#svc')) {
  const SHOTS = [[180, 335, 430, 0], [165, 318, 330, 0], [225, 335, 400, 0], [250, 345, 340, 0], [430, 350, 860, 0]];
  const atlas = $('.atlas'), deck = $('.deck'), rows = $$('#svc>li'), N = rows.length, svg = $('#eye'); let act = -1, turn;
  const step = i => { if (i === act) return; act = i; want = SHOTS[i]; svg.dataset.step = i; $('#where').textContent = t(rows[i].dataset.where); rows.forEach((r, j) => r.classList.toggle('on', j === i)); };
  step(0); cam = want;
  const hold = () => { turn = !still && innerHeight >= 560; atlas.classList.toggle('turn', turn); }; hold(); addEventListener('resize', hold);
  jobs.push(vh => { const a = atlas.getBoundingClientRect(); if (a.top > vh || a.bottom < 0) return;
    if (turn) { const f = clamp(-a.top / (a.height - deck.offsetHeight)); atlas.style.setProperty('--go', f); if (Math.abs(f * N - act - .5) > .57) step(Math.min(N - 1, Math.floor(f * N))); }
    else { const mid = vh * (wide() ? .5 : .7); step(rows.map((r, i) => { const q = r.getBoundingClientRect(); return [Math.abs((q.top + q.bottom) / 2 - mid), i]; }).sort((x, y) => x[0] - y[0])[0][1]); }
    paintEye(); });
}

/* cataract: what each kind of lens does for near and far */
if ($('#kinds')) {
  const near = '<g class="near" transform="translate(1326 640) rotate(-3)" text-anchor="middle" font-weight="700"><text y="-46" font-size="20" fill="#1f4c9c">' + t('Eye check') + '</text><text y="6" font-size="42" fill="#10254d">10:30</text><text y="34" font-size="18" fill="#4d6187">' + t('Tuesday') + '</text></g>';
  $('#scene').innerHTML = `<svg viewBox="${wide() ? '0 0 1600 900' : '690 60 910 840'}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${t('A Kuala Lumpur street with a bus, a parent and child, and a hand holding a phone')}"><defs><filter id="fe2"><feGaussianBlur stdDeviation="2"/></filter><mask id="hand" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><path d="M1246 524 L1256 516 L1366 514 L1378 524 L1398 612 L1446 660 L1467 720 L1514 794 L1600 884 V900 H1450 L1400 790 L1290 782 L1250 750 L1240 690 Z" fill="#fff" filter="url(#fe2)"/></mask></defs><image class="far" href="film/street.jpg" width="1600" height="900"/><g class="near" mask="url(#hand)"><image href="film/street.jpg" width="1600" height="900"/></g>${near}</svg>`;
  const KIND = { mono: ['Near: reading glasses', 'Set for one distance, usually far. Most people still wear reading glasses.'], multi: ['Near: clear', 'Works for far, near and the distances between, so you may rely on glasses less. Some people see glare or halos around lights at night.'], toric: ['Near: depends on the lens', 'Also corrects astigmatism, where the cornea is curved unevenly. The VERION system guides the surgeon in lining it up.'] };
  const set = c => { $('#view').dataset.c = c; $('#near').textContent = t(KIND[c][0]); $('#simtext').textContent = t(KIND[c][1]); $$('#kinds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); };
  set('mono'); $('#kinds').onclick = e => e.target.dataset.c && set(e.target.dataset.c);
}

/* doctor: pick a specialty and the eye shows where it is */
if ($('.pick')) {
  want = PARTS.vitreous; cam = want; $('#where').textContent = t('The retina and vitreous'); const plate = $('.treats .plate');
  $('.pick').onclick = e => { const b = e.target.closest('button'); if (!b) return; want = PARTS[b.dataset.part]; $('#where').textContent = t(b.dataset.where); $$('.pick li').forEach(l => { const on = l.contains(b); l.classList.toggle('on', on); l.querySelector('button').setAttribute('aria-pressed', on); }); };
  jobs.push(vh => { const r = plate.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) paintEye(); });
  const me = DOCTORS.find(x => x.name === $('#bform').dataset.doc); $('#langs').textContent = list(me.langs.map(l => t(LANGS[l])));
  if (LANG === 'zh' && NAMES_ZH[me.name]) $('#docname').innerHTML = `${NAMES_ZH[me.name]}<small>${me.name}</small>`;
  
}

if (new Date() >= new Date('2027-01-11T00:00+08:00')) $('#moving')?.remove();
/* the gold line and amber light that move down a list as you read */
$$('.steps').forEach(s => { if (still) return; s.classList.add('live'); let glow = 0; const words = [...s.querySelectorAll('h3,p,b')];
  jobs.push(vh => { const r = s.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return; glow += (Math.min(r.height + 100, Math.max(0, vh * .56 - r.top)) - glow) * .12; s.style.setProperty('--lit', Math.min(glow, r.height) + 'px');
    for (const e of words) e.style.setProperty('--y', glow - (e.getBoundingClientRect().top - r.top) + 'px'); }); });

/* doctors */
if ($('#docs')) {
  const box = $('#docs'), d = box.dataset, sel = $('#f2'); let all = false;
  const mine = DOCTORS.filter(x => x.focus.includes(d.focusList) && x.name !== d.not && (!d.centre || x.centre.includes(d.centre)));
  if (sel) sel.innerHTML = `<option value="">${t('any city')}</option>` + my.filter(c => mine.some(x => x.centre.includes(c.k))).map(c => `<option value="${c.k}">${t(c.city)}</option>`).join('');
  const draw = () => { const b = sel?.value, m = mine.filter(x => !b || x.centre.includes(b)), show = all ? m : m.slice(0, sel ? 8 : 4);
    if (sel) { $('#count').textContent = t(m.length === 1 ? '{n} doctor' : '{n} doctors', { n: m.length }); $('#more').hidden = all || m.length <= 8; $('#more').textContent = t('Show all {n}', { n: m.length }); }
    box.innerHTML = show.map((x, i) => { const c = cname(b || d.centre || x.centre[0]), zh = LANG === 'zh' && NAMES_ZH[x.name], nm = zh ? `${zh}<small>${x.name}</small>` : x.name, pg = PAGES[x.name], ph = `<div class="ph"><img loading="lazy" src="${x.photo}" alt="${x.name}" onerror="this.parentNode.textContent='${x.name.replace(/^(Datin )?(Dr|Ms)\. /, '')[0]}'"></div>`;
      return `<li style="animation-delay:${i * 45}ms">${ph}<h3>${nm}</h3><p>${t(x.role)}</p><p class="l">${list(x.centre.map(k => t(cname(k).city)))}${stop}${list(x.langs.map(l => t(LANGS[l])))}</p><p class="go">${pg ? `<a class="link" href="${pg}">${t('View profile')}</a>` : ''}${c.wa ? `<a class="link" href="${wa(c.wa, message('Hello ISEC, I’d like an appointment with {x} in {c}.', { x: x.name, c: c.city }))}">${t('Book on WhatsApp')}</a>` : `<a class="link" href="${telHref(c.tel)}">${t('Call {n}', { n: c.tel })}</a>`}</p></li>`; }).join(''); };
  if (sel) { sel.onchange = () => { all = false; draw(); }; $('#more').onclick = () => { all = true; draw(); }; } draw();
}

/* first visit: the hour fills up and the pupil opens as you read */
if ($('.dial')) { const s = $('.hour .steps'), run = $('.dial .run'), pu = $('.dial .pu'); let p = still ? 1 : 0; const show = () => { run.style.setProperty('--t', p); pu.setAttribute('r', 40 + 40 * ease((p - .2) / .55)); }; show();
  if (!still) jobs.push(vh => { const r = s.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return; p += (clamp((vh * .56 - r.top) / r.height) - p) * .1; show(); }); }
/* wide pictures drift a little slower than the page */
if (!still) $$('.wideshot').forEach(w => { const i = w.querySelector('img'); jobs.push(vh => { const r = w.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) i.style.setProperty('--py', ((r.top + r.height / 2) / vh - .5) * -r.height * .12 + 'px'); }); });

/* booking */
if (!$('#bform')) $('.dock a:last-child').href = 'index.html#book'; else {
const form = $('#bform'), where = $('#b2'); if (where) where.innerHTML = my.map(c => `<option value="${c.k}">${t(c.city)}</option>`).join('');
const book = () => { const c = cname(where?.value || 'kl'), w = $('#b3').value, b = $('#bgo'), { about, doc } = form.dataset;
  const m = doc ? message('Hello ISEC, I’d like an appointment with {x} in {c}.\nWhen: {w}', { x: doc, c: c.city, w }) : message('Hello ISEC, I’d like to book a visit in {c}.\nAbout: {p}\nWhen: {w}', { c: c.city, p: about, w });
  b.href = c.wa ? wa(c.wa, m) : telHref(c.tel); b.textContent = c.wa ? t('Send on WhatsApp') : t('Call {n}', { n: c.tel });
  $('#bnote').textContent = c.wa ? t('Opens WhatsApp with your message ready. You can edit it before you send.') : t('{n} takes bookings by phone. {h}.', { n: c.name, h: hours(c.hrs) }); };
form.onchange = book; book(); }

(function tick() { const vh = innerHeight; for (const j of jobs) j(vh); requestAnimationFrame(tick); })();
countUp($$('.count1 b'));
})();
