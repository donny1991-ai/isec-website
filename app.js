(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = (n, t) => `https://wa.me/${n}?text=${encodeURIComponent(t)}`, telHref = t => 'tel:' + t.replace(/[^+\d]/g, '');

/* header */
const top = $('#top'), menu = $('#menu'), burger = $('.burger'); let py = 0;
const nav = on => { menu.classList.toggle('show', on); burger.setAttribute('aria-expanded', on); burger.textContent = t(on ? 'Close' : 'Menu'); };
burger.onclick = () => nav(!menu.classList.contains('show')); menu.onclick = () => nav(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('show')) { nav(false); burger.focus(); } });
document.addEventListener('click', e => { if (menu.classList.contains('show') && !top.contains(e.target)) nav(false); });
// the phone bar steps aside while the booking form is on screen
new IntersectionObserver(e => $('.dock').classList.toggle('away', e[0].isIntersecting), { threshold: .25 }).observe($('#bform'));

/* move: counts down in Malaysian time, then changes by itself */
const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kuala_Lumpur' })); today.setHours(0, 0, 0, 0);
const d = Math.round((new Date(2027, 0, 11) - today) / 864e5);
if (d > 0) $('#days').innerHTML = `<b>${d}</b> ${t(d == 1 ? 'day to go' : 'days to go')}`;
else { $('#moveTitle').textContent = t('Our Kuala Lumpur centre has moved.'); $('#moveBody').textContent = t('We’re no longer at Centrepoint South, Mid Valley. Message us for directions to the new centre.'); }

/* what people come in with, in their words. Used by the jump buttons and the booking form */
const ABOUT = { gen: 'I’m not sure, or a general check', cat: 'Cataract', ref: 'LASIK or laser vision correction', ret: 'Retina, floaters or diabetes', gla: 'Glaucoma', cor: 'Cornea or eye surface', ocu: 'Eyelids', pae: 'A child’s eyes', squ: 'Squint', uve: 'Uveitis' };

/* anatomy */
$('#eye').innerHTML = `<defs><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
<mask id="edge" maskUnits="userSpaceOnUse" x="-192" y="0" width="1244" height="700"><rect x="-150" y="38" width="1100" height="624" fill="#fff" filter="url(#soft)"/></mask>
<radialGradient id="spot" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100"><stop offset=".72" stop-color="#fff" stop-opacity="0"/><stop offset="1.0" stop-color="#fff" stop-opacity=".6"/></radialGradient></defs>
<image href="film/model.jpg" x="-192" y="0" width="1244" height="700" mask="url(#edge)"/>
<rect class="veil" x="-900" y="-900" width="3000" height="2600" fill="url(#spot)"/>
<g><path class="ray" d="M-700 322 L132 322 L268 332 L624 350"/><path class="ray" d="M-700 378 L132 378 L268 366 L624 350"/></g>
<g class="beam" stroke="#c4452a">${[-3,-2,-1,0,1,2,3].map(i => `<path d="M-700 ${350 + i * 9} L${116 + Math.abs(i) * 3} ${350 + i * 15}"/>`).join('')}</g><circle class="ring" r="90"/>`;
// centre and radius of each part on film/model.jpg, in drawing units
const PARTS = { lens: [272, 345, 84], cornea: [166, 350, 92], laser: [166, 350, 92], nerve: [742, 428, 96], macula: [627, 350, 46], vitreous: [440, 338, 196], uvea: [258, 350, 128], lids: [235, 138, 128], muscles: [690, 150, 136], whole: [430, 350, 460] };
$('#svc').innerHTML = SERVICES.map((s, i) => `<li data-i="${i}"><h3>${t(s.name)}</h3><p>${t(s.text)}</p><ul>${s.list.map(x => `<li>${t(x)}</li>`).join('')}</ul><p><a class="link" href="#doctors" data-focus="${s.k}">${t('See the doctors')}</a>${s.k === 'cat' ? ` &nbsp; <a class="link" href="cataract.html">${t('All about cataract surgery')}</a>` : ''}</p></li>`).join('');
const spot = $('#spot'), ring = $('#eye .ring'), svg = $('#eye'), rows = $$('#svc>li'); let act = -1, cam = [430, 350, 860, 90], want = cam;
function activate(i) { if (i === act) return; act = i; const s = SERVICES[i]; const q = PARTS[s.part], whole = s.part === 'whole'; want = [q[0], q[1], Math.max(430, whole ? 860 : q[2] * 4.4), q[2]]; $('#where').textContent = t(s.where);
  rows.forEach((r, j) => r.classList.toggle('on', j === i)); svg.querySelector('.beam').classList.toggle('on', s.part === 'laser');
  svg.querySelector('.veil').style.opacity = ring.style.opacity = whole ? 0 : 1; }
activate(0);
$('#jump').innerHTML = [...new Set(SERVICES.map(s => s.k))].map(k => `<button data-k="${k}">${t(ABOUT[k])}</button>`).join('');
// the picture and the words hold still while you scroll, and change one topic at a time. Short screens and reduced motion keep the plain list
const atlas = $('.atlas'), deck = $('.deck'), N = rows.length; let turn = false;
const hold = () => { turn = !still && innerHeight >= 560; atlas.classList.toggle('turn', turn); }; hold(); addEventListener('resize', hold);
const topic = i => scrollTo({ top: scrollY + atlas.getBoundingClientRect().top + (atlas.offsetHeight - deck.offsetHeight) * (i + .4) / N });
$('#jump').onclick = e => { const i = SERVICES.findIndex(s => s.k === e.target.dataset.k); if (i < 0) return; const r = rows[i]; if (turn) topic(i); else r.scrollIntoView({ block: innerWidth > 760 ? 'center' : 'start' }); r.tabIndex = -1; r.focus({ preventScroll: true }); };
$('#svc').addEventListener('focusin', e => { const i = rows.indexOf(e.target.closest('#svc>li')); if (turn && e.target !== rows[i] && i !== act) topic(i); });

/* a real iris that dilates: the shader keeps the rim still and slides the fibres outwards as the pupil opens */
function iris(cv) {
  const gl = cv.getContext('webgl', { premultipliedAlpha: false }); if (!gl) return () => {};
  const pr = gl.createProgram(); [[gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D T;uniform float R;
void main(){vec2 q=vec2(v.x,-v.y)*1.03;float r=length(q),n=.25+(r-R)/(1.-R)*.75;vec2 d=q/max(r,.001)*n*.2437;vec3 c=texture2D(T,vec2(.498,.5)+d*vec2(1.,1.7778)).rgb;
c*=mix(.55,1.,smoothstep(R,R+.10,r));c=mix(c,vec3(.02,.02,.03),smoothstep(R+.012,R-.012,r));
c+=vec3(1.,.98,.95)*(.75*smoothstep(.15,.02,length((q-vec2(-.34,-.40))*vec2(1.,1.25)))+.16*smoothstep(.55,0.,length(q-vec2(.40,.52))));
gl_FragColor=vec4(c,smoothstep(1.,.975,r));}`]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(pr, o); });
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(pr, 'p'), u = gl.getUniformLocation(pr, 'R'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  let ok = false; const im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); cv.style.background = 'none'; ok = true; }; im.src = 'film/iris.jpg';
  return R => { if (!ok) return; const s = Math.round(cv.clientWidth * Math.min(devicePixelRatio, 2)); if (cv.width !== s) { cv.width = cv.height = s; gl.viewport(0, 0, s, s); } gl.uniform1f(u, R); gl.drawArrays(gl.TRIANGLES, 0, 3); };
}

/* one loop for everything tied to scroll */
const pup = iris($('#pup')), visit = $('#visit'), steps = $('.steps'), lines = $$('.steps h3, .steps p'), four = $$('.steps li'); let ps = .2, glow = 0;
if (!still) steps.classList.add('live');
function tick() {
  const vh = innerHeight, y = scrollY;
  if (Math.abs(y - py) > 6) { top.classList.toggle('up', y > py && y > 60 && !menu.classList.contains('show')); py = y; }
  const a = atlas.getBoundingClientRect();
  if (a.top < vh && a.bottom > 0) {
    if (turn) { const f = Math.min(1, Math.max(0, -a.top / (a.height - deck.offsetHeight))); atlas.style.setProperty('--go', f); if (Math.abs(f * N - act - .5) > .57) activate(Math.min(N - 1, Math.floor(f * N))); }
    else { const mid = innerWidth <= 760 ? vh * .7 : vh / 2; let b = 0, bd = 1e9;
    rows.forEach((r, i) => { const q = r.getBoundingClientRect(), k = Math.abs((q.top + q.bottom) / 2 - mid); if (k < bd) { bd = k; b = i; } }); activate(b); }
    const e = still ? 1 : .07; cam = cam.map((c, i) => c + (want[i] - c) * e);
    const ar = svg.clientHeight / svg.clientWidth, wide = innerWidth > 760, w = wide ? cam[2] * 1.75 : Math.max(cam[2], cam[2] * .8 / ar), h = w * ar;
    svg.setAttribute('viewBox', `${cam[0] - w * (wide ? .32 : .5)} ${cam[1] - h / 2} ${w} ${h}`); svg.style.strokeWidth = w / svg.clientWidth * 1.6;
    for (const o of [spot, ring]) { o.setAttribute('cx', cam[0]); o.setAttribute('cy', cam[1]); } ring.setAttribute('r', cam[3]); spot.setAttribute('r', cam[3] * 1.35);
  }
  const v = visit.getBoundingClientRect();
if (v.top < vh && v.bottom > 0) { // a light moves down the steps as you read, and the pupil follows the story: small for the sight test, opening with the drops, wide after the wait
    const s = steps.getBoundingClientRect(), to = Math.min(s.height + 100, Math.max(0, vh * (innerWidth > 760 ? .52 : .56) - s.top)); glow += (to - glow) * (still ? 1 : .12);
    const from = four[1].offsetTop, end = four[3].offsetTop, p = Math.min(1, Math.max(0, (glow - from) / (end - from))); ps += (.2 + .42 * p * p * (3 - 2 * p) - ps) * (still ? 1 : .12); pup(ps);
    if (!still) { steps.style.setProperty('--lit', Math.min(glow, s.height) + 'px'); lines.forEach(e => e.style.setProperty('--y', glow - e.offsetTop + 'px')); } }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* simulator: healthy sight on the left of the handle, the condition on the right */
const PHONE = '<g class="near" transform="translate(1326 640) rotate(-3)" text-anchor="middle" font-weight="700"><text y="-46" font-size="20" fill="#1f4c9c">' + t('Eye check') + '</text><text y="6" font-size="42" fill="#10254d">10:30</text><text y="34" font-size="18" fill="#4d6187">' + t('Tuesday') + '</text></g>';
$('#scene').innerHTML = `<svg viewBox="${innerWidth > 760 ? '0 0 1600 900' : '690 60 910 840'}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${t('A Kuala Lumpur street with a bus, a parent and child, and a hand holding a phone')}">
<defs><filter id="fe"><feGaussianBlur stdDeviation="2"/></filter><mask id="hand" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><path d="M1246 524 L1256 516 L1366 514 L1378 524 L1398 612 L1446 660 L1467 720 L1514 794 L1600 884 V900 H1450 L1400 790 L1290 782 L1250 750 L1240 690 Z" fill="#fff" filter="url(#fe)"/></mask></defs>
<image class="far" href="film/street.jpg" width="1600" height="900"/><g class="near" mask="url(#hand)"><image href="film/street.jpg" width="1600" height="900"/></g>
${PHONE}</svg>`;
$('#clean').innerHTML = `<svg viewBox="${$('#scene svg').getAttribute('viewBox')}" preserveAspectRatio="xMidYMax slice"><image href="film/street.jpg" width="1600" height="900"/>${PHONE}</svg>`;
const SIM = { cat: 'Colours fade and yellow, lights glare, and everything looks like it’s behind a steamed-up window.', gla: 'Side vision goes first and slowly, so many people don’t notice until it’s advanced.', amd: 'The centre goes, the edges stay. Faces and small print become hard. Straight lines may look wavy.', dia: 'Leaking blood vessels leave dark patches and blur. Early on there may be no symptoms at all.', myo: 'The phone in your hand is sharp. The bus across the street isn’t.' };
const view = $('#view'), simSet = c => { view.dataset.c = c; if (innerWidth <= 760) $$('#scene svg, #clean svg').forEach(v => v.setAttribute('viewBox', c === 'myo' ? '690 60 910 840' : '380 60 800 840')); $('#simtext').textContent = t(SIM[c]); $('#badtag').textContent = $(`#tabs [data-c=${c}]`).textContent; $$('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); }; simSet('cat');
$('#tabs').onclick = e => e.target.dataset.c && simSet(e.target.dataset.c);
$('#sev').oninput = e => view.style.setProperty('--s', e.target.value / 100);
let gx = 50, gy = 50, wx = 50, wy = 50, running = false;
const gaze = () => { gx += (wx - gx) * .12; gy += (wy - gy) * .12; view.style.setProperty('--gx', gx + '%'); view.style.setProperty('--gy', gy + '%'); if (Math.abs(wx - gx) + Math.abs(wy - gy) > .1) requestAnimationFrame(gaze); else running = false; };
const look = (x, y) => { wx = x; wy = y; if (!running) { running = true; requestAnimationFrame(gaze); } };
const cut = $('#cut'); let drag = null, touched = false;
const slide = (x, own) => { x = Math.min(100, Math.max(0, x)); if (own) touched = true; cut.value = x; view.style.setProperty('--cut', x + '%'); };
const at = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
const follow = () => look((+cut.value + 100) / 2, 50); // no pointer to follow: keep the problem in the middle of its own side
cut.oninput = () => { slide(+cut.value, true); follow(); };
view.onpointerdown = e => { if (e.button) return; drag = { x: e.clientX, on: e.pointerType === 'mouse' }; view.setPointerCapture(e.pointerId); if (drag.on) { slide(at(e)[0], true); e.preventDefault(); } };
view.onpointermove = e => { const [x, y] = at(e); if (drag) { if (!drag.on && Math.abs(e.clientX - drag.x) > 8) drag.on = true; if (drag.on) { slide(x, true); if (e.pointerType !== 'mouse') follow(); } } else if (e.pointerType === 'mouse') look(x, y); };
view.onpointerup = view.onpointercancel = () => drag = null;
wx = gx = 75; view.style.setProperty('--gx', '75%');
// the first time it comes into view the handle sweeps left, right and back to the middle, so people see that it moves
if (!still) { new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); const t0 = performance.now() + 300; requestAnimationFrame(function go(t) { if (touched) return; const p = Math.min(1, Math.max(0, (t - t0) / 2400)); slide(50 - 26 * Math.sin(2 * Math.PI * p) * (1 - p * .4)); if (p < 1) requestAnimationFrame(go); }); }, { threshold: .55 }).observe(view); }

/* doctors */
const PROB = { '': 'anything', cat: 'cataract', cor: 'the cornea', gla: 'glaucoma', ref: 'LASIK or laser surgery', ret: 'the retina', ocu: 'eyelids', pae: 'a child’s eyes', squ: 'a squint', uve: 'uveitis' };
const opt = o => Object.entries(o).map(([k, v]) => `<option value="${k}">${t(v)}</option>`).join('');
const cname = k => CENTRES.find(c => c.k === k), my = CENTRES.filter(c => c.k !== 'sg' && c.k !== 'mm'), cities = Object.fromEntries(my.map(c => [c.k, c.city]));
$('#f1').innerHTML = opt(PROB); $('#f2').innerHTML = opt({ '': 'any city', ...cities }); $('#f3').innerHTML = opt({ '': 'any language', E: LANGS.E, B: LANGS.B, M: LANGS.M });
let all = false;
function docs() {
  const [a, b, c] = ['#f1', '#f2', '#f3'].map(s => $(s).value), m = DOCTORS.filter(x => (!a || x.focus.includes(a)) && (!b || x.centre.includes(b)) && (!c || x.langs.includes(c))), show = all ? m : m.slice(0, 8);
  $('#count').textContent = m.length ? t(m.length == 1 ? '{n} person' : '{n} people', { n: m.length }) : t('Nobody matches all three. Try any city or any language.');
  $('#docs').innerHTML = show.map((x, i) => { const ce = cname(b && x.centre.includes(b) ? b : x.centre[0]), msg = message('Hello ISEC, I’d like an appointment with {x} in {c}.', { x: x.name, c: ce.city }), zh = LANG === 'zh' && NAMES_ZH[x.name];
    return `<li style="animation-delay:${Math.min(i, 8) * 45}ms"><div class="ph"><img loading="lazy" src="${x.photo}" alt="${x.name}" onerror="this.parentNode.textContent='${x.name.replace(/^(Datin )?(Dr|Ms)\. /, '')[0]}'"></div><h3>${zh ? `${zh}<small>${x.name}</small>` : x.name}</h3><p>${t(x.role)}</p><p class="l">${list(x.centre.map(k => t(cname(k).city)))}${stop}${list(x.langs.map(l => t(LANGS[l])))}</p>${PAGES[x.name] ? `<a class="link" href="${PAGES[x.name]}">${t('View profile')}</a>` : ''}${ce.wa ? `<a class="link" href="${wa(ce.wa, msg)}">${t('Book on WhatsApp')}</a>` : `<a class="link" href="${telHref(ce.tel)}">${t('Call {n}', { n: ce.tel })}</a>`}</li>`; }).join('');
  $('#more').hidden = all || m.length <= 8; $('#more').textContent = t('Show all {n}', { n: m.length });
}
$('#find').onchange = () => { all = false; docs(); }; $('#more').onclick = () => { all = true; docs(); }; docs();
document.addEventListener('click', e => { const f = e.target.dataset?.focus; if (f) { $('#f1').value = f; all = false; docs(); } });

/* centres: a map that flies to the city you pick */
const X = lon => (lon - 99) * 100, Y = lat => (8 - lat) * 100;
const coast = s => { const n = s.split(' ').map(Number), p = []; for (let i = 0; i < n.length; i += 2) p.push([X(n[i]), Y(n[i + 1])]); const q = i => p[(i + p.length) % p.length];
  return 'M' + p[0] + p.map((_, i) => { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)], k = .14; return `C${b[0] + (c[0] - a[0]) * k} ${b[1] + (c[1] - a[1]) * k} ${c[0] - (e[0] - b[0]) * k} ${c[1] - (e[1] - b[1]) * k} ${c}`; }).join('') + 'Z'; };
const map = $('#map'), land = $('#land'), shape = Object.values(LAND).map(coast).join('');
land.innerHTML = `<defs><path id="isle" d="${shape}"/><linearGradient id="ground" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="760"><stop stop-color="#fff"/><stop offset="1" stop-color="#f6efe2"/></linearGradient></defs>
<g fill="none" stroke="#fff" stroke-linejoin="round">${[120, 84, 52, 26].map((w, i) => `<use class="tide" style="animation-delay:${-i * 1.1}s" href="#isle" stroke-width="${w}" stroke-opacity=".2"/>`).join('')}</g>
<g stroke="#5f8fc4" stroke-linejoin="round" fill="#5f8fc4" transform="translate(5 11)">${[14, 9, 4].map(w => `<use href="#isle" stroke-width="${w}" opacity=".10"/>`).join('')}</g>
<use href="#isle" y="5" fill="#cfae74"/><use href="#isle" y="2.5" fill="#e6cfa3"/><use href="#isle" fill="url(#ground)" stroke="#fff" stroke-width="1"/>
<path id="trail" fill="none" stroke="var(--gold)" stroke-linecap="round"/><circle id="flyer" fill="var(--red)" stroke="#fff" opacity="0"/><path id="route" fill="none" stroke="var(--gold)" stroke-linecap="round"/><circle id="spark" fill="#fff" stroke="var(--gold)" opacity="0"/>`;
const people = k => DOCTORS.filter(x => x.centre.includes(k)), clinic = k => people(k).filter(x => /^(Datin )?Dr/.test(x.name) && !/anaesth/i.test(x.role));
$('#pins').innerHTML = Object.entries(PLACE).map(([k, p]) => `<button tabindex="-1" class="pin ${p[2]}" data-k="${k}"><i></i><span>${t(cname(k).city)}</span></button>`).join('');
$('#cities').innerHTML = CENTRES.map(c => `<button data-k="${c.k}" aria-pressed="false">${t(c.city)}</button>`).join('') + '<button data-k="" class="whole" aria-pressed="true">' + t('Whole map') + '</button>';
const pins = $$('.pin'), route = $('#route'), spark = $('#spark'); let blocks = [], view0 = null, flight = null, picked = '', mw = 1, mh = 1, trip = null;
const phone = () => innerWidth <= 760, home = () => phone() ? { x: X(102.35), y: Y(3.85), w: Math.max(730, 640 * mw / mh) } : { x: X(109.4), y: Y(2.9), w: 2260 };
const goal = k => { if (!PLACE[k]) return home(); const [lo, la] = PLACE[k]; return { x: X(lo), y: Y(la), w: phone() ? 330 : 780 }; };
function paint(v) { // v: point to look at, and how many map units fit across. The point sits left of the card on wide screens
  const s = mw / v.w, wide = !phone(), focus = wide ? mix2(.5, .36, Math.min(1, Math.max(0, (2260 - v.w) / 1480))) : .5, fy = wide ? .46 : .5, vx = v.x - v.w * focus, vh = mh / s, vy = v.y - vh * fy;
  land.setAttribute('viewBox', `${vx} ${vy} ${v.w} ${vh}`); route.style.strokeWidth = 2.4 / s; spark.setAttribute('r', 5 / s); spark.style.strokeWidth = 2 / s;
  const boxes = [...blocks]; [...pins].sort((a, b) => (b.dataset.k === picked) - (a.dataset.k === picked) || (b.dataset.k === 'kl') - (a.dataset.k === 'kl')).forEach(b => { const [lo, la, side] = PLACE[b.dataset.k], x = (X(lo) - vx) * s, y = (Y(la) - vy) * s, w = b.w || (b.w = b.lastChild.offsetWidth), gap = b.dataset.k === picked ? 24 : 14, l = side === 'l' ? x - w - gap : x + gap, r = [l, y - 14, l + w, y + 14];
    b.style.transform = `translate(${x}px,${y}px)`; const clash = r[0] < 4 || r[2] > mw - 4 || r[1] < 60 || boxes.some(o => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]); b.classList.toggle('quiet', clash); if (!clash) boxes.push(r); boxes.push([x - 9, y - 9, x + 9, y + 9]); }); }
const mix2 = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
// labels keep clear of the buttons and the card
const clear = () => { const m = land.getBoundingClientRect(); blocks = phone() ? [] : [...$$('#cities button'), $('#place')].map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [r.left - m.left - 8, r.top - m.top - 8, r.right - m.left + 8, r.bottom - m.top + 8]); };
function fly(to) { clear(); const from = view0 || to, dist = Math.hypot(to.x - from.x, to.y - from.y), hop = Math.max(0, Math.log(dist * 1.5 / Math.max(from.w, to.w))), ms = still ? 0 : 1100 + Math.min(1100, dist * 1.1), t0 = performance.now(), me = flight = {};
  (function step(now) { if (flight !== me) return; const t = ms ? Math.min(1, Math.max(0, (now - t0) / ms)) : 1, e = ease(t); view0 = { x: mix2(from.x, to.x, e), y: mix2(from.y, to.y, e), w: Math.exp(mix2(Math.log(from.w), Math.log(to.w), e) + hop * Math.sin(Math.PI * e)) };
    if (trip) { route.style.strokeDashoffset = trip * (1 - e); const q = route.getPointAtLength(trip * e); spark.setAttribute('cx', q.x); spark.setAttribute('cy', q.y); spark.setAttribute('opacity', t < 1 ? 1 : 0); }
    paint(view0); if (t < 1) requestAnimationFrame(step); })(t0); }
function card(k) { const c = cname(k), moved = k === 'kl' && d <= 0, n = clinic(k), local = cities[k], el = $('#place'); map.classList.toggle('shown', !!c); if (!c) { el.innerHTML = ''; return; }
  el.innerHTML = `<h3>${t(c.city)}</h3><p class="nm">${c.name}</p><p>${moved ? t('This centre moved on 11 January 2027. Message us for directions to the new address.') : c.k === 'sg' ? t(c.addr) : c.addr}</p>${c.note && !moved ? `<p class="note">${t(c.note)}</p>` : ''}${c.hrs ? `<p>${hours(c.hrs)}</p>` : ''}
${n.length ? `<button class="faces" data-docs="${k}"><span>${n.slice(0, 5).map(x => `<img src="${x.photo}" alt="" loading="lazy" onerror="this.remove()">`).join('')}</span><b>${n.length === 1 ? t('See the doctor') : n.length === 2 ? t('See both doctors') : t('See all {n} doctors', { n: n.length })}</b></button>` : ''}
<p class="acts">${local ? `<a class="btn" href="#book" data-book="${k}">${t('Book here')}</a>` : c.web ? `<a class="btn" href="${c.web}">${t('Visit website')}</a>` : ''}${c.tel ? `<a class="link" href="${telHref(c.tel)}">${c.tel}</a>` : ''}</p>
${c.wa || (local && !moved) ? `<p class="more">${c.wa ? `<a class="link" href="${wa(c.wa, message('Hello ISEC'))}">WhatsApp</a>` : ''}${local && !moved ? `<a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name + ', ' + c.addr)}">${t('Directions')}</a>` : ''}</p>` : ''}`;
  el.style.animation = 'none'; el.offsetWidth; el.style.animation = ''; }
function select(k, quiet) { picked = k; $$('#cities button').forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-pressed', on); if (on && !quiet) { const r = b.parentNode; r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' }); } }); pins.forEach(b => b.classList.toggle('on', b.dataset.k === k)); card(k); }
const arc = (a, b) => { const [ax, ay, bx, by] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])]; return `M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 - Math.hypot(bx - ax, by - ay) * .28} ${bx} ${by}`; };
function pick(k, quiet) { const was = PLACE[picked] || PLACE.kl; select(k, quiet);
  const p = PLACE[k]; trip = null; route.removeAttribute('d'); spark.setAttribute('opacity', 0);
  if (p && p !== was) { route.setAttribute('d', arc(was, p)); trip = route.getTotalLength(); route.style.strokeDasharray = trip; }
  fly(goal(k)); }
/* the tour: the section holds still while you scroll, and scrolling flies the map from north to south, then across to Borneo */
const STOPS = ['', 'penang', 'ipoh', 'kl', 'klang', 'seremban', 'melaka', 'johor', 'sg', 'kuching', 'sibu', 'mm'], centres = $('#centres'), STEP = .36; // STEP: screens of scrolling per centre
let touring = false, leg = -1, sat = 0, sy = -1, parked = null;
function plan() { touring = !still && !phone() && innerHeight >= 560; // phones scroll straight past the map
  centres.classList.toggle('tour', touring); centres.style.height = touring ? `calc(100svh + ${(STOPS.length - 1) * STEP * 100}svh)` : ''; mw = land.clientWidth; mh = land.clientHeight; }
const stopAt = k => { const r = centres.getBoundingClientRect(); return scrollY + r.top + (r.height - $('.hold').offsetHeight) * STOPS.indexOf(k) / (STOPS.length - 1); };
function between(a, b, f) { const from = goal(a), to = goal(b), hop = Math.max(0, Math.log(Math.hypot(to.x - from.x, to.y - from.y) * 1.5 / Math.max(from.w, to.w))), e = f * .35 + f * f * (3 - 2 * f) * .65; return { e, x: mix2(from.x, to.x, e), y: mix2(from.y, to.y, e), w: Math.exp(mix2(Math.log(from.w), Math.log(to.w), e) + hop * Math.sin(Math.PI * e)) }; }
// before anyone touches it, a line keeps drawing the whole journey and each pin lights up as it passes
const trail = $('#trail'), flyer = $('#flyer'), sites = STOPS.filter(k => PLACE[k]); trail.setAttribute('d', sites.slice(1).map((k, i) => { const c = arc(PLACE[sites[i]], PLACE[k]); return i ? c.replace(/^M[^Q]*/, '') : c; }).join(''));
const far = trail.getTotalLength(); trail.style.strokeDasharray = far; trail.style.strokeDashoffset = far; let lit = true, began = 0;
function invite(now, on) { if (!on) { if (lit) { lit = false; began = 0; trail.style.opacity = 0; flyer.setAttribute('opacity', 0); pins.forEach(b => b.classList.remove('hit')); } return; }
  lit = true; began ||= now; const c = (now - began) % 8200, u = Math.min(1, c / 6400), fade = Math.min(1, (8200 - c) / 700), q = trail.getPointAtLength(far * u), s = mw / view0.w;
  trail.style.opacity = fade; trail.style.strokeWidth = 2.6 / s; trail.style.strokeDashoffset = far * (1 - u); flyer.setAttribute('cx', q.x); flyer.setAttribute('cy', q.y); flyer.setAttribute('r', 7 / s); flyer.style.strokeWidth = 3 / s; flyer.setAttribute('opacity', u < 1 ? 1 : 0);
  pins.forEach(b => { const p = PLACE[b.dataset.k]; b.classList.toggle('hit', u < 1 && Math.hypot(X(p[0]) - q.x, Y(p[1]) - q.y) < 34); }); }
function tour(now) { requestAnimationFrame(tour); if (!touring) return;
  const r = centres.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; invite(now, !picked && leg <= 0);
  if (scrollY !== sy) { sy = scrollY; sat = now; if (parked !== null && Math.abs(sy - parked) > 6) { parked = null; flight = null; leg = -1; } }
  if (parked !== null) return; // a city was picked by hand: that flight has the map until the next scroll
  const n = STOPS.length - 1, p = Math.min(1, Math.max(0, -r.top / (r.height - $('.hold').offsetHeight))) * n, i = Math.min(n - 1, Math.floor(p)), near = Math.round(p);
  if (STOPS[near] !== picked) select(STOPS[near]), clear();
  const f = now - sat > 260 ? near - i : p - i, to = between(STOPS[i], STOPS[i + 1], f), enter = Math.max(0, r.top / innerHeight); to.w *= 1 + enter * .7; to.y -= enter * 160; // paused halfway: settle on the nearest centre
  if (leg !== i) { leg = i; const a = PLACE[STOPS[i]], b = PLACE[STOPS[i + 1]]; trip = null; route.removeAttribute('d'); if (a && b) { route.setAttribute('d', arc(a, b)); trip = route.getTotalLength(); route.style.strokeDasharray = trip; } sat2 = to.e; }
  const v = view0, k = .14, d = Math.abs(to.x - v.x) + Math.abs(to.y - v.y) + Math.abs(to.w - v.w) + Math.abs(to.e - sat2) * 100; if (d < .3) return;
  sat2 += (to.e - sat2) * k; view0 = { x: mix2(v.x, to.x, k), y: mix2(v.y, to.y, k), w: mix2(v.w, to.w, k) };
  if (trip) { route.style.strokeDashoffset = trip * (1 - sat2); const q = route.getPointAtLength(trip * sat2); spark.setAttribute('cx', q.x); spark.setAttribute('cy', q.y); spark.setAttribute('opacity', Math.min(1, 8 * sat2 * (1 - sat2))); } else spark.setAttribute('opacity', 0);
  paint(view0); }
let sat2 = 0; // how far along the current leg the line is drawn
// picking a city by hand flies straight there, and lines the scroll up with it so the tour carries on from that city
function go(k) { if (!touring) return pick(k); parked = Math.round(stopAt(k)); scrollTo({ top: parked, behavior: 'instant' }); sy = scrollY; pick(k); }
if (still) $('#centres .head p').textContent = t('Pick a city to fly there. All Malaysian centres close on Sundays and public holidays.');
const fit = () => { mw = land.clientWidth; mh = land.clientHeight; pins.forEach(b => b.w = 0); flight = null; view0 = goal(picked); plan(); clear(); paint(view0); }; addEventListener('resize', fit); document.fonts?.ready.then(fit); fit();
map.onclick = e => { const b = e.target.closest('[data-k]'); if (b) return go(b.dataset.k); const g = e.target.closest('[data-docs]'); if (g) { $('#f2').value = g.dataset.docs; $('#f1').value = $('#f3').value = ''; all = false; docs(); $('#doctors').scrollIntoView(); } const o = e.target.closest('[data-book]'); if (o) { $('#b2').value = o.dataset.book; book(); } };
$('#fcities').innerHTML = CENTRES.map(c => `<a href="#centres" data-city="${c.k}">${t(c.city)}</a>`).join('');
$('#fcities').onclick = e => { const k = e.target.dataset.city; if (!k) return; if (touring) { e.preventDefault(); scrollTo({ top: stopAt(k) }); } else pick(k, true); };
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); map.classList.add('in'); if (!touring) pick('kl', true); } }, { threshold: .12 }).observe(map);
requestAnimationFrame(tour);

/* insurance: a wall of logos you can search */
const wall = $('#wall'), q = $('#q'), reply = $('#reply'); let kind = 'ins', chosen = '';
const plain = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), ALL = [...PANEL.ins, ...PANEL.emp];
wall.innerHTML = ALL.map((p, i) => `<button class="tile${i < 4 ? ' big' : ''}" data-p="${p.k}" aria-label="${p.name}" aria-pressed="false"><img src="logos/${p.k}.webp" alt=""></button>`).join('');
const tiles = $$('.tile'); q.placeholder = t(q.placeholder);
// wide logos and square ones get the same visual weight
tiles.forEach(b => { const m = b.firstChild, size = () => m.style.width = Math.min(76, (b.matches('.big') ? 30 : 40) * Math.sqrt(m.naturalWidth / m.naturalHeight)) + '%'; m.complete && m.naturalWidth ? size() : m.onload = size; });
function choose(k) { chosen = k; const p = ALL.find(x => x.k === k); tiles.forEach(b => b.setAttribute('aria-pressed', b.dataset.p === k));
  const none = !p && plain(q.value) && !tiles.some(b => !b.hidden); reply.classList.toggle('show', !!p || none);
  if (p || none) reply.innerHTML = `${p ? `<img src="logos/${p.k}.webp" alt="">` : ''}<p><b>${p ? t(p.via ? '{n} is on our panel list, through {m}.' : '{n} is on our panel list.', { n: p.name, m: p.via }) : t('That name isn’t on our list.')}</b> ${p ? t('You may not need to pay for surgery up front. Our counsellors can check your cover.') : t('You can usually pay and claim back. Our counsellors can tell you how.')}</p><a class="btn" href="tel:+60322835080">${t('Call {n}', { n: '+603-2283 5080' })}</a>`; }
function sift() { const s = plain(q.value); wall.dataset.g = s ? 'all' : kind; let n = 0;
  tiles.forEach((b, i) => { const p = ALL[i]; b.hidden = s ? ![p.name, ...p.also.split(','), p.via].some(x => plain(x).includes(s)) : PANEL[kind].indexOf(p) < 0; b.style.setProperty('--i', b.hidden ? 0 : n++); });
  $$('#kinds button').forEach(b => b.setAttribute('aria-pressed', !s && b.dataset.g === kind)); const left = tiles.filter(b => !b.hidden); choose(s && left.length === 1 ? left[0].dataset.p : ''); }
q.oninput = sift; $('#kinds').onclick = e => { const g = e.target.dataset.g; if (g) { kind = g; q.value = ''; sift(); } };
wall.onclick = e => { const b = e.target.closest('.tile'); if (b) choose(b.dataset.p === chosen ? '' : b.dataset.p); }; sift();
wall.onpointermove = e => tiles.forEach(b => { if (b.hidden) return; const r = b.getBoundingClientRect(); b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px'); });
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); wall.classList.add('in'); } }, { threshold: .12 }).observe(wall);

/* booking: writes the message for you, stores nothing */
$('#b1').innerHTML = opt(ABOUT);
$('#b2').innerHTML = opt(cities);
function book() { const c = cname($('#b2').value), p = ABOUT[$('#b1').value], w = $('#b3').value, b = $('#bgo');
  b.href = c.wa ? wa(c.wa, message('Hello ISEC, I’d like to book a visit in {c}.\nAbout: {p}\nWhen: {w}', { c: c.city, p, w })) : telHref(c.tel); b.textContent = c.wa ? t('Send on WhatsApp') : t('Call {n}', { n: c.tel });
  $('#bnote').textContent = c.wa ? t('Opens WhatsApp with your message ready. You can edit it before you send.') : t('{n} takes bookings by phone. {h}.', { n: c.name, h: hours(c.hrs) }); }
$('#bform').onchange = book; book();
countUp($$('dl dd'));
})();
