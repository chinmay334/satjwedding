/* Living paintings: the picture itself stays exactly as painted; a WebGL layer over it lets the
   bells, garlands, leaves, peacocks, water and flames move. Without WebGL the still picture shows. */
(() => {
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const VS = `attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D uP,uM;uniform float uT,uX,uD;uniform vec2 uS,uG;uniform vec4 uK[4];uniform float uO,uC;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*57.);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float swing(float p){return .72*sin(uT*1.25+p)+.3*sin(uT*.71+p*1.7);}
void main(){
 if(uO>.5){ /* the door: one little bell in each niche, turning about its own hook */
  vec2 g=v*uG,c=floor(g),q=g-c;float low=step(.5,q.y);
  vec2 o=vec2(.465,low>.5?.525:.04),u=vec2(213.,436.),d=(q-o)*u;
  float y0=low>.5?.533:.036,y1=low>.5?.96:.457;
  float m=smoothstep(.07,.16,q.x)*smoothstep(.93,.82,q.x)*smoothstep(y0,y0+.02,q.y)*smoothstep(y1,y1-.035,q.y);
  vec2 id=c+vec2(low*.37,low*.5);float a=.13*swing(h(id+3.)*6.28);
  for(int i=0;i<4;i++){vec2 e=(id-uK[i].xy);a+=uK[i].w*.4*step(dot(e,e),.01);}
  a*=m;float s=sin(a),k=cos(a);vec2 r=vec2(k*d.x-s*d.y,s*d.x+k*d.y)/u+o;
  vec3 D=texture2D(uP,r).rgb;gl_FragColor=D.r+D.g+D.b<.012?vec4(0.):vec4(D,1.);return;}
 vec2 w=vec2(v.x*uX,v.y);if(uC>.5){float m=mod(.5+(v.x-.5)*uX+4.,2.);w.x=1.-abs(1.-m);}else w.x=fract(w.x);vec2 p=w*uS;
 float mx=clamp(w.x*.5,.0008,.4992);
 vec3 A=texture2D(uM,vec2(mx,w.y)).rgb,B=texture2D(uM,vec2(mx+.5,w.y)).rgb;
 float ph=A.g*6.28*1.6,o=swing(ph-p.y*.004);
 for(int i=0;i<4;i++){vec2 d=(p-uK[i].xy)/(uK[i].z*vec2(1.5,3.));o+=uK[i].w*exp(-dot(d,d));}
 float sw=A.r*16.*clamp(o,-1.35,1.35);
 vec2 off=vec2(sw,-abs(sw)*.06);
 float t=uT;vec2 br=vec2(sin(p.x*.071+p.y*.043+t*1.31)+.6*sin(p.y*.097-p.x*.031+t*2.03),.55*sin(p.x*.083-p.y*.057+t*1.63));
 off+=A.b*4.*br*(.75+.35*sin(t*.43+p.x*.006));
 float f=B.g;off.x+=f*(1.1*sin(t*7.3+p.x*.4+p.y*.22)+.7*sin(t*11.9+p.y*.35));off.y+=f*1.1*sin(t*5.7+p.x*.3);
 float wa=B.r;off.x+=wa*.9*sin(p.y*.35-t*7.);
 vec2 q=(p-off)/uS;vec4 c=texture2D(uP,vec2(uC>.5?q.x:fract(q.x),q.y));
 if(c.r+c.g+c.b<.012){gl_FragColor=vec4(0.);return;} /* a phone short of memory hands back black: let the still picture show instead */
 if(wa>.02){float s=n(vec2(p.x*.55,p.y*.075-t*2.6)),s2=n(vec2(p.x*1.1+9.,p.y*.16-t*4.3));
  c.rgb+=wa*(vec3(.62,.68,.7)*smoothstep(.5,.85,s*.6+s2*.45)-vec3(.13,.1,.08)*smoothstep(.5,.2,s));}
 float fl=.5+.5*sin(t*6.1+p.x*.13)*sin(t*3.7+p.y*.11);
 c.rgb+=f*vec3(.34,.19,.05)*(fl-.35)*c.a;
 float lum=dot(c.rgb,vec3(.3,.59,.11));
 c.rgb+=B.b*vec3(1.,.82,.5)*(.13*sin(t*1.9+p.x*.05)+.3*pow(n(p*.16+t*.8),5.))*smoothstep(.35,.95,lum)*c.a;
 gl_FragColor=c;}`;
const BELLS = {"home":[[73,231,26],[301,96,24],[530,124,19],[716,173,15],[86,805,12],[117,805,12],[146,805,12],[580,805,12],[609,805,12],[639,805,12],[86,836,12],[117,836,12],[146,836,12],[580,836,12],[609,836,12],[639,836,12],[86,867,12],[117,867,12],[146,867,12],[580,867,12],[609,867,12],[639,867,12],[86,899,12],[117,899,12],[146,899,12],[580,899,12],[609,899,12],[639,899,12],[117,933,12],[146,933,12],[580,933,12],[609,933,12]],"mandap":[[70,316,20],[655,316,21]],"dayro":[[160,121,16],[278,110,15],[448,108,17],[566,120,17]],"bhajan":[[122,206,34],[178,170,40],[318,222,22],[212,298,25],[262,234,17],[282,251,14],[250,272,15],[231,259,14],[105,479,20],[46,388,18],[122,576,17],[90,618,12],[131,538,10],[190,365,8],[145,461,10],[338,201,10],[600,208,35],[546,156,30],[363,171,34],[408,234,20],[515,299,24],[469,234,16],[446,250,14],[424,260,11],[480,274,13],[496,260,11],[362,220,11],[387,213,10],[623,465,20],[680,390,18],[596,542,13],[640,610,15],[578,452,12],[607,519,14]],"utsav":[]};
const load = src => new Promise((ok, no) => {const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src});
const live = new Set();
let slow = 1, half = false;
class Live {
 constructor(el) {this.el = el; this.kind = el.dataset.live; this.k = []; this.on = false}
 async start() {
  if (this.on || this.dead) return; this.on = true; const my = this.turn = (this.turn || 0) + 1;
  try {
   const img = this.el.querySelector('img'), door = this.kind == 'door', pel = this.kind == 'pelmet';
   const src = door ? 'img/bells.webp' : pel ? 'img/toran.webp' : null;
   const pic = src ? await load(src) : (img.loading = 'eager', await img.decode(), img);
   const map = door ? null : await load(`img/live-${this.kind}.png`);
   if (!this.on || my != this.turn) return;
   const c = this.c = document.createElement('canvas'); c.className = 'live'; c.setAttribute('aria-hidden', 'true');
   const gl = this.gl = c.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power'});
   if (!gl) throw 0;
   c.addEventListener('webglcontextlost', e => {e.preventDefault(); if (this.c == c) this.stop()});
   const sh = (t, s) => {const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o};
   const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
   gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
   const tex = (u, im, mul) => {gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, mul);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, mul ? gl.BROWSER_DEFAULT_WEBGL : gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, mul && !pel ? gl.RGB : gl.RGBA, mul && !pel ? gl.RGB : gl.RGBA, gl.UNSIGNED_BYTE, im);
    for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w)};
   tex(0, pic, true); if (map) tex(1, map, false);
   if (gl.getError() || gl.isContextLost()) throw Error('no room for the picture');
   const U = this.U = n => gl.getUniformLocation(pr, n);
   gl.uniform1i(U('uP'), 0); gl.uniform1i(U('uM'), 1); gl.uniform1f(U('uO'), door ? 1 : 0); gl.uniform1f(U('uC'), door || pel ? 0 : 1);
   gl.uniform2f(U('uS'), pel ? 1452 : 726, pel ? 236 : 1122);
   this.uT = U('uT'); this.uK = U('uK[0]'); this.uX = U('uX'); this.uG = U('uG');
   this.size(); this.el.append(c); this.draw(performance.now()); live.add(this); if (pel) this.el.style.backgroundImage = 'none'; go(); // the strip is see-through: only one copy may show
  } catch (e) {if (my != this.turn) return; this.dead = true; this.stop(); console.info('still picture kept:', this.kind, String(e.message || e))}
 }
 size() {
  const w = this.el.offsetWidth, h = this.el.offsetHeight; if (!w || !h) return;
  this.w = w; this.h = h; const c = this.c, W = Math.round(Math.min(w * (devicePixelRatio || 1), 2048) * slow);
  c.width = W; c.height = Math.round(W * h / w); this.gl.viewport(0, 0, c.width, c.height);
  const im = this.el.querySelector('img'); this.x = this.kind == 'pelmet' ? (innerWidth < 760 ? .5 : innerWidth < 1150 ? 1 : 1.5) : im ? w / im.offsetWidth : 1; this.gl.uniform1f(this.uX, this.x);
  if (this.kind == 'door') {const cw = w / Math.max(2, Math.round(w / 96)); this.g = [w / cw, h / (cw * 436 / 213)]; this.gl.uniform2f(this.uG, ...this.g)}
 }
 draw(now) {
  const r = this.el.getBoundingClientRect(), gl = this.gl, H = innerHeight; if (r.bottom < 0 || r.top > H || !this.w) return;
  if (Math.abs(this.w - this.el.offsetWidth) > 1 || Math.abs(this.h - this.el.offsetHeight) > 1) this.size();
  if (gl.isContextLost()) {this.stop(); return}
  gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  if (this.kind != 'door' && this.kind != 'pelmet') { /* only the band on screen, with room for a scroll */
   const s = this.c.height / r.height, a = Math.max(0, -r.top - 260), b = Math.min(r.height, H - r.top + 260);
   gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.floor((r.height - b) * s), this.c.width, Math.ceil((b - a) * s))}
  gl.uniform1f(this.uT, now / 1000 % 3600);
  const K = new Float32Array(16); this.k = this.k.filter(k => now - k.t < 6000);
  this.k.forEach((k, i) => {const s = (now - k.t) / 1000; K.set([k.x, k.y, k.r, 1.5 * Math.sin(s * 5.2) * Math.exp(-s * .75)], i * 4)});
  gl.uniform4fv(this.uK, K); gl.drawArrays(gl.TRIANGLES, 0, 3);
 }
 stop() {this.on = false; live.delete(this); if (this.kind == 'pelmet') this.el.style.backgroundImage = ''; this.c?.remove(); try {this.gl?.getExtension('WEBGL_lose_context')?.loseContext()} catch {} this.c = this.gl = null}
 /* which bell is under this point? */
 hit(cx, cy) {
  const r = this.el.getBoundingClientRect(), pw = this.el.querySelector('img').offsetWidth, X = 1 - Math.abs(1 - ((cx - r.left - r.width / 2) / pw + 4.5) % 2), Y = (cy - r.top) / r.height;
  const x = X * 726, y = Y * 1122, pad = 20 * 726 / pw; let best, bd = 1e9;
  for (const [bx, by, br] of BELLS[this.kind] || []) {const d = Math.hypot(x - bx, y - by) - br; if (d < Math.min(pad, br * .7 + 6) && d < bd) {bd = d; best = {x: bx, y: by, r: br}}}
  return best;
 }
 ring(b) {this.k.push({...b, t: performance.now()}); if (this.k.length > 4) this.k.shift()}
}
let run = false, prev = 0, sum = 0, cnt = 0, flip = 0;
const frame = t => {
 if (!live.size) {run = false; return} requestAnimationFrame(frame); if (document.hidden) {prev = t; return}
 const dt = t - prev; prev = t; if (dt < 200) {sum += dt; cnt++}
 if (cnt == 60) {const m = sum / cnt; sum = cnt = 0; if (m > 26 && slow > .5) {slow *= .75; live.forEach(l => l.size())} else if (m > 26) half = true}
 if (half && (flip ^= 1)) return;
 const shut = document.documentElement.classList.contains("shut"); live.forEach(l => {if (!shut || l.el.closest("#gate")) l.draw(t)});
};
const go = () => {if (!run) {run = true; prev = performance.now(); requestAnimationFrame(frame)}};
const all = [...document.querySelectorAll('[data-live]')].map(e => e._live = new Live(e));
if (!calm) {
 const io = new IntersectionObserver(l => l.forEach(e => {const v = e.target._live; e.isIntersecting ? v.start() : v.stop()}), {rootMargin: '20% 0px'});
 all.forEach(v => io.observe(v.el));
}
/* tap a painted bell and it rings */
document.addEventListener('click', e => {
 const s = e.target.closest?.('.stage'), v = s?.querySelector('[data-live]')?._live, b = v?.hit(e.clientX, e.clientY);
 if (!b || e.target.closest('a,button,input,label,select,textarea,canvas:not(.live),form')) return;
 v.ring(b); dispatchEvent(new CustomEvent('bell', {detail: b.r}));
});
document.addEventListener('pointermove', e => {if (e.pointerType != 'mouse') return; const s = e.target.closest?.('.stage'); if (s) s.style.cursor = s.querySelector('[data-live]')?._live.hit(e.clientX, e.clientY) ? 'pointer' : ''}, {passive: true});
self.liveStop = el => {const v = el._live; if (v) v.stop()}; self.liveStart = el => {if (!calm) el._live?.start()};
})();
