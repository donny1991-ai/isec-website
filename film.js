// The opening, drawn in one shader. Scroll drives a single forward move: eye, iris, through the pupil, into a lens that holds Kuala Lumpur out of focus, then through the glass into the city.
// Each frame shows a base picture and, inside a circle that belongs to the scene (the iris, the pupil, the lens), the next one.
(() => {
const $ = id => document.getElementById(id), still = document.querySelector('img.film'), hero = $('hero'), cv = $('film');
if (matchMedia('(prefers-reduced-motion:reduce)').matches) { $('say1').remove(); $('say2').remove(); cv.remove(); return; }
const gl = cv.getContext('webgl', { alpha: false, antialias: false });
if (!gl) { still.src = 'film/eye.jpg'; $('say1').remove(); $('say2').remove(); cv.remove(); hero.style.height = '100svh'; return; }
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0,1);}';
const FS = `precision highp float;varying vec2 v;uniform vec2 h;uniform sampler2D A,B,C;uniform vec4 a,b;uniform vec4 m;uniform vec4 k;uniform float lid;
// a,b: anchor in the picture (xy), zoom, shift down. m: circle radius, softness, opacity, glass strength. k: blur inside the circle, how far the glass has faded, mouse
vec2 at(vec2 q,vec4 s){return s.xy+vec2(q.x,(q.y-s.w)*1.7778)/s.z;}
vec3 soft(vec2 u,float w){vec3 c=texture2D(C,u).rgb;for(int i=1;i<24;i++){float f=float(i);c+=texture2D(C,u+vec2(cos(f*2.4),sin(f*2.4)*1.7778)*sqrt(f/24.)*w).rgb;}return c/24.;}
void main(){vec2 q=vec2(v.x,-v.y)*h+k.zw;vec2 ua=at(q,a);vec3 col=texture2D(A,ua).rgb;
 if(lid>0.)col=mix(col,texture2D(C,ua).rgb,lid);
 vec2 c=vec2(q.x,q.y-a.w);float r=length(c),e=smoothstep(m.x+m.y,m.x-m.y,r)*m.z;
 if(e>0.){float g=m.w*pow(clamp(r/max(m.x,.001),0.,1.),6.);vec2 d=q*(1.-g*.13);vec3 o=vec3(texture2D(B,at(d,b)).r,texture2D(B,at(d*(1.-g*.012),b)).g,texture2D(B,at(d*(1.-g*.024),b)).b);
  if(k.x>0.){vec3 z=soft(at(d,b),k.x*.010);o=mix(o,mix(z,vec3(1),.12*k.x),smoothstep(0.,.45,k.x));}
  o+=(col-.84)*.75*step(.001,m.w)*(1.-smoothstep(.0,1.,k.y));col=mix(col,o,e);}
 gl_FragColor=vec4(col,1);}`;
const pr = gl.createProgram(); for (const [ty, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(pr, o); }
gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
const U = Object.fromEntries(['h', 'A', 'B', 'C', 'a', 'b', 'm', 'k', 'lid'].map(n => [n, gl.getUniformLocation(pr, n)])); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.C, 2);
const T = {}, small = Math.max(innerWidth, innerHeight * 16 / 9) * Math.min(devicePixelRatio, 2) < 1500 || innerWidth < 760;
const load = n => new Promise(ok => { const im = new Image(); im.onload = () => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
  for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); T[n] = x; ok(); }; im.onerror = ok; im.src = `film/${n}${small ? '-m' : ''}.jpg`; });
// eye.mp4: the eye opens (0 to OPEN seconds), then a blink cut from the same footage. If it can't play, the closed still fades to the open one.
const OPEN = 85 / 24, vid = document.createElement('video'); vid.muted = vid.playsInline = true; vid.preload = 'auto'; vid.src = `film/eye${small ? '-m' : ''}.mp4`;
let vt = null, state = 'wait', next = 0, shown = false;
const grab = () => { if (vid.readyState < 2 || vid.seeking) return false; gl.activeTexture(gl.TEXTURE3); if (!vt) { vt = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, vt); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); }
  gl.bindTexture(gl.TEXTURE_2D, vt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid); return true; };
function lids(t) { // returns [picture, opacity] to lay over the open eye
  const c = vid.currentTime;
  if (state === 'wait') { if (vid.readyState >= 3) { state = 'open'; vid.play().catch(() => { state = 'fail'; next = t; }); } else if (t > 3) { state = 'fail'; next = t; } return ['closed', 1]; }
  if (state === 'fail') return ['closed', 1 - ss(0, .5, t - next)];
  if (state === 'open') { if (c > OPEN - .06) { vid.pause(); state = 'rest'; next = t + 4; return [null, 0]; } if (c > 0 && grab()) shown = true; return shown ? [vt, 1 - ss(OPEN - .5, OPEN - .08, c)] : ['closed', 1]; }
  if (state === 'rest') { if (t > next) { state = 'blink'; shown = false; vid.currentTime = OPEN + .02; vid.play().catch(() => { state = 'done'; }); } return [null, 0]; }
  if (state === 'blink') { if (vid.ended || c > vid.duration - .03) { state = 'rest'; next = t + 5 + Math.random() * 4; return [null, 0]; } if (c >= OPEN && grab()) shown = true; return shown ? [vt, Math.min(ss(OPEN, OPEN + .09, c), 1 - ss(vid.duration - .16, vid.duration - .04, c))] : [null, 0]; }
  return [null, 0];
}
let t0 = 0; Promise.all(['eye', 'closed'].map(load)).then(() => { t0 = performance.now(); cv.classList.add('on'); return Promise.all(['iris', 'lens', 'city', 'haze'].map(load)); });
const cl = x => Math.min(1, Math.max(0, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, x) => a + (b - a) * x, ez = (a, b, x) => a * Math.pow(b / a, cl(x));
let p = 0, last = 0, mx = 0, my = 0, tx = 0, ty = 0, W = 1, hx = .5, hy = .28;
const size = () => { const d = Math.min(devicePixelRatio, 1.75), w = cv.clientWidth, h = cv.clientHeight; W = Math.max(w, h * 16 / 9); hx = w / W / 2; hy = h / W / 2; cv.width = w * d; cv.height = h * d; gl.viewport(0, 0, cv.width, cv.height); };
addEventListener('resize', size); size();
addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
const say = (el, o, b) => { el.style.opacity = o; el.style.filter = b > .1 ? `blur(${b}px)` : 'none'; };
// where things sit in the pictures, as a share of picture width: iris radius in the eye, iris and pupil radius in the macro, lens radius
const EYE = .112, IRIS = .2437, PUPIL = .0600, BALL = .211;
function shot(p, t) {
  if (p < .36) {
    const z = 1.04 * Math.exp(3.02 * Math.pow(p / .36, 1.3)) * (1 + .010 * Math.sin(t * .7) * (1 - ss(0, .06, p))), s = z * EYE / IRIS, lift = (innerWidth < 760 ? -.07 : 0) * (1 - ss(0, .14, p));
    const eye = [.5025, .555, z, lift], iris = [.498, .5, s, lift];
    if (p < .23) return { A: 'eye', a: eye, B: 'iris', b: iris, m: [EYE * z * mix(.25, .95, ss(.08, .15, p)), EYE * z * mix(.25, .07, ss(.08, .15, p)), ss(.075, .10, p), 0], lid: 1 };
    return { A: 'iris', a: iris, B: 'lens', b: [.5, .475, mix(.62, 1.03, ss(.23, .36, p)), 0], m: [PUPIL * s * .97, PUPIL * s * .05, ss(.232, .275, p), 0] };
  }
  const cz = 1 + .45 * Math.pow(1 - cl((p - .37) / .33), 2);   // the city settles in one move, inside the lens and after it
  if (p < .60) { const z = p < .48 ? mix(1.03, 1.12, (p - .36) / .12) : ez(1.12, 3.3, Math.pow((p - .48) / .12, 1.5));
    return { A: 'lens', a: [.5, .475, z, 0], B: 'city', b: [.5, .5, cz, 0], m: [BALL * z * .94, BALL * z * .035, ss(.365, .43, p) * .94 + .06 * ss(.5, .56, p), 1 - ss(.55, .60, p)], blur: 1 - ss(.46, .55, p), clear: ss(.54, .595, p) }; }
  return { A: 'city', a: [.5, .5, cz, 0], B: 'city', b: [.5, .5, 1, 0], m: [0, .01, 0, 0] };
}
// how far down the opening you are -> where the film is. The film nearly stops between .42 and .475, so "It starts with a blur" can be read, and again from .665 for the line over the city
const PACE = [[0, 0], [.385, .36], [.443, .42], [.604, .475], [.725, .60], [.80, .665], [1, .70]];
const pace = p => { const i = Math.max(1, PACE.findIndex(q => p <= q[0])), [a, b] = PACE[i - 1], [c, d] = PACE[i]; return mix(b, d, (p - a) / (c - a)); };
(function frame(now) {
  requestAnimationFrame(frame);
  const r = hero.getBoundingClientRect(); if (r.bottom < 0 && last) return;
  const dt = Math.min(.05, (now - last) / 1000 || .016), t = t0 ? (now - t0) / 1000 : 0; last = now;
  p += (cl(-r.top / (r.height - innerHeight)) - p) * (1 - Math.exp(-dt * 6)); mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4;
  const u = pace(p);
  const o = $('open'), f = ss(.015, .07, u); o.style.opacity = 1 - f; o.style.transform = `translateY(${f * 40}px)`; o.style.visibility = f > .98 ? 'hidden' : ''; hero.style.setProperty('--veil', 1 - f);
  say($('say1'), ss(.385, .42, u) * (1 - ss(.475, .505, u)), (1 - ss(.385, .422, u)) * 22);
  say($('say2'), ss(.625, .66, u), (1 - ss(.625, .67, u)) * 20);
  if (!t0) return;
  const s = shot(u, t), have = T[s.A] ? s : { ...s, A: 'eye', m: [0, .01, 0, 0] };
  const [pic, on] = s.lid ? lids(t) : [null, 0], lid = on * (1 - ss(.004, .03, u)), C = pic === 'closed' ? T.closed : pic || (s.lid || !T.haze ? T.closed : T.haze);
  [T[have.A], T[s.B] || T.eye, C].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); });
  gl.uniform2f(U.h, hx, hy); gl.uniform4fv(U.a, s.a); gl.uniform4fv(U.b, s.b); gl.uniform4f(U.m, have.m[0], have.m[1], T[s.B] ? have.m[2] : 0, have.m[3]);
  gl.uniform4f(U.k, s.blur || 0, s.clear || 0, mx * .008, my * .006); gl.uniform1f(U.lid, lid); gl.drawArrays(gl.TRIANGLES, 0, 3);
})(0);
})();
