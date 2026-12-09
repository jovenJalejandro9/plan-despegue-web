/* Opción K · «España suena»: copia de comun/olas.js convertida en un ecualizador.
   Cada punto es una COLUMNA: una barra fina de su color que nace en el suelo y una esfera con luz arriba.
   Se dibujan todas en un solo dibujo instanciado (una caja por punto), ordenadas de fondo a delante para que
   las de delante tapen a las de detrás. La altura de cada columna crece con la perspectiva (k).
   Diferencias con comun/olas.js:
   - columnas (tallo + esfera) y sombra en el suelo como una raya, no un borrón;
   - oleaje con pulso: crestas que recorren el país al ritmo de un compás (o.pulso = { ms, A, l, v });
   - la altura nunca baja del suelo (los valles encogen la columna);
   - o.reposo: altura mínima (todas las columnas tienen un pelo de tallo).
   api igual que OLAS: monta, corre, onda, golpe, cerca, puntoAlAzar, punto, proyecta, N, W, H, L */
(() => {
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => (v + (b[j] - v) * k) / 255); };
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const MARCA = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'].map(hex);

const VS = `attribute vec2 q;attribute vec2 p;attribute vec3 c;attribute vec4 s;attribute vec3 ec;
uniform vec2 res;uniform float r;uniform float alto;uniform mediump float pase;uniform mediump vec2 sombra;
varying vec3 vc;varying vec3 vec;varying vec3 vs;varying vec2 lp;varying float vL;
void main(){
  float k=s.x,h=s.y,e=s.z,a=s.w,hp=max(h,0.);
  float rad=r*k*(1.+.22*min(hp,2.)+.3*e)*(.25+.75*a);
  float L=hp*alto*k;
  vec2 pos;
  if(pase<.5){
    vec2 a1=p+sombra*L;vec2 mn=min(p,a1)-rad*1.8,mx=max(p,a1)+rad*1.8;
    pos=mix(mn,mx,q*.5+.5);lp=(pos-p)/rad;
  }else{
    float top=p.y-L;
    pos=vec2(p.x+q.x*rad*2.,q.y<0.?top-rad*2.2:p.y+rad*.7);
    lp=vec2((pos.x-p.x)/rad,(pos.y-top)/rad);
  }
  vL=L/rad;
  gl_Position=vec4(pos.x/res.x*2.-1.,1.-pos.y/res.y*2.,0.,1.);
  vc=c;vec=ec;vs=vec3(h,e,a);
}`;
const FS = `precision mediump float;
uniform float pase;uniform float halo;uniform vec2 sombra;
varying vec3 vc;varying vec3 vec;varying vec3 vs;varying vec2 lp;varying float vL;
void main(){
  float h=vs.x,e=vs.y,a=vs.z,hp=max(h,0.);
  if(pase<.5){
    vec2 b=sombra*vL;float t=clamp(dot(lp,b)/max(dot(b,b),.0001),0.,1.);float d=length(lp-b*t);
    float k=clamp(hp*.9,0.,1.);
    float al=(1.-smoothstep(.15,1.7,d))*k*.2*a*(1.-.6*t);
    if(al<.003)discard;
    gl_FragColor=vec4(vec3(.06,.13,.23)*al,al);return;
  }
  float d=length(lp);
  float vivo=clamp(hp*1.3+e,0.,1.);
  vec3 lit=mix(vc,vec,clamp(e*1.2,0.,1.));
  /* tallo: cilindro fino desde la esfera hasta el suelo */
  float sw=.36+.1*vivo;
  float sx=(1.-smoothstep(sw-.16,sw,abs(lp.x)))*step(0.,lp.y)*(1.-smoothstep(vL-.05,vL+.25,lp.y));
  float sa=sx*smoothstep(.15,.9,vL)*(.5+.5*vivo);
  float cyl=lp.x/sw;
  vec3 stc=lit*(.92+.22*(1.-(cyl+1.)*.5))*(1.-.18*clamp(lp.y/max(vL,.01),0.,1.))+vec3(.08)*(1.-abs(cyl));
  /* esfera */
  float core=1.-smoothstep(.8,1.,d);
  vec2 n2=lp;float z=sqrt(max(0.,1.-dot(n2,n2)));
  vec3 N=vec3(n2.x,n2.y,z);vec3 Lg=normalize(vec3(-.5,-.62,.6));
  float dif=clamp(dot(N,Lg),0.,1.);
  float luz=mix(.84+.22*dif,.6+.6*dif,vivo);
  float brillo=pow(max(dot(reflect(-Lg,N),vec3(0.,0.,1.)),0.),10.)*(.12+.7*vivo);
  vec3 col=lit*luz+vec3(brillo);
  float hl=e*halo*exp(-d*d*.42)*(1.-core);
  vec3 C=col*core+stc*sa*(1.-core)+lit*hl*(1.-sa)*(1.-core);
  float al=core+(1.-core)*clamp(sa+hl*(1.-sa),0.,1.);
  al*=a;C*=a;
  if(al<.004)discard;
  gl_FragColor=vec4(C,al);
}`;

function crea(o) {
  const cv = o.canvas;
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const X_ = gl.getExtension('ANGLE_instanced_arrays'); if (!X_) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const L_ = n => gl.getAttribLocation(pr, n), U = n => gl.getUniformLocation(pr, n);
  const aQ = L_('q'), aP = L_('p'), aC = L_('c'), aS = L_('s'), aEC = L_('ec');
  const bQ = gl.createBuffer(), bP = gl.createBuffer(), bC = gl.createBuffer(), bS = gl.createBuffer(), bEC = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bQ); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(aQ); gl.vertexAttribPointer(aQ, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const baseCol = hex(o.base || '#C9D2E0'), tinte = o.tinte ?? .3;
  const G = o.geo;
  const api = { W: 0, H: 0, N: 0 };

  let W = 0, H = 0, dpr = 1, N = 0, L = null;
  let GX, GY, CAN, X, Y, P, S, EC, FT, Z, V, DL, AP, raf = 0, ultimo = 0, t0 = 0, sigAmb = 0, ondas = [];

  const ctx = document.createElement('canvas').getContext('2d');
  const anillos = G.esp.map(r => { const p = new Path2D(); r.p.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return { p, can: r.can, pts: r.p }; });
  const cache = {};
  function rejilla(paso) {
    if (cache[paso]) return cache[paso];
    const out = [];
    for (const A of anillos) {
      const xs = A.pts.map(p => p[0]), ys = A.pts.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      let n = 0;
      const j0 = Math.floor(y0 / (paso * .866)), j1 = Math.ceil(y1 / (paso * .866));
      for (let j = j0; j <= j1; j++) { const y = j * paso * .866, off = (j & 1) * paso / 2;
        for (let x = Math.floor(x0 / paso) * paso + off; x <= x1; x += paso) if (ctx.isPointInPath(A.p, x, y)) { out.push([x, y, A.can]); n++; } }
      if (!n) out.push([(x0 + x1) / 2, (y0 + y1) / 2, A.can]);
    }
    // de fondo a delante: primero el norte, Canarias (en su recuadro, delante) al final
    out.sort((a, b) => (a[2] ? 1 : 0) - (b[2] ? 1 : 0) || a[1] - b[1]);
    return (cache[paso] = out);
  }

  const sube = (b, d, a, n, u) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, u); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, 0, 0); X_.vertexAttribDivisorANGLE(a, 1); };
  function situa() { for (let i = 0; i < N; i++) { const [sx, sy, k] = L.f(GX[i], GY[i], CAN[i]); X[i] = sx; Y[i] = sy; P[i * 2] = sx; P[i * 2 + 1] = sy; S[i * 4] = k ?? 1; } }

  function monta() {
    const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false;
    dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; api.W = W; api.H = H;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    L = o.coloca(W, H); api.L = L;
    const pts = rejilla(L.paso), viejoFT = FT, viejoN = N;
    N = api.N = pts.length;
    GX = new Float32Array(N); GY = new Float32Array(N); CAN = new Uint8Array(N); X = new Float32Array(N); Y = new Float32Array(N);
    P = new Float32Array(N * 2); S = new Float32Array(N * 4); EC = new Float32Array(N * 3); FT = new Float32Array(N); Z = new Float32Array(N); V = new Float32Array(N);
    DL = new Float32Array(N); AP = new Uint8Array(N);
    const C = new Float32Array(N * 3);
    const ang = o.angulo ?? -.42, ca = Math.cos(ang), sa = Math.sin(ang);
    const prj = pts.map(([x, y]) => x * ca + y * sa); let mn = Infinity, mx = -Infinity; prj.forEach(v => { mn = Math.min(mn, v); mx = Math.max(mx, v); });
    pts.forEach(([gx, gy, can], i) => { GX[i] = gx; GY[i] = gy; CAN[i] = can ? 1 : 0; });
    situa();
    const yaEntro = t0 && performance.now() - t0 > (o.entrada || 1400) * 1.3;
    for (let i = 0; i < N; i++) {
      const t = (prj[i] - mn) / (mx - mn), g = grad(t * .96 + .02);
      for (let j = 0; j < 3; j++) C[i * 3 + j] = baseCol[j] + (g[j] - baseCol[j]) * tinte;
      DL[i] = o.retraso ? o.retraso(GX[i], GY[i], X[i], Y[i], CAN[i]) : t * .8 + Math.random() * .2;
      FT[i] = viejoFT && viejoN ? viejoFT[Math.floor(i / N * viejoN)] || 0 : 0;
      if (o.quieto || yaEntro) { S[i * 4 + 3] = 1; AP[i] = 1; }
      S[i * 4 + 2] = FT[i];
      if (FT[i]) { const g2 = grad(t); EC.set(g2, i * 3); }
    }
    if (o.quieto) quietos();
    sube(bP, P, aP, 2, gl.DYNAMIC_DRAW); sube(bC, C, aC, 3, gl.STATIC_DRAW); sube(bS, S, aS, 4, gl.DYNAMIC_DRAW); sube(bEC, EC, aEC, 3, gl.DYNAMIC_DRAW);
    gl.uniform2f(U('res'), W, H); gl.uniform1f(U('halo'), o.halo ?? .5);
    const sb = o.sombra || [.55, .35]; gl.uniform2f(U('sombra'), sb[0], sb[1]);
    pinta();
    return true;
  }
  /* versión quieta: un compás congelado (crestas del ecualizador) y las ondas que se pidan */
  function quietos() {
    const q = o.quietas || [];
    if (o.quietoAlto) for (let i = 0; i < N; i++) S[i * 4 + 1] = o.quietoAlto(GX[i], GY[i], X[i], Y[i], CAN[i]);
    for (const w of q) { const c = hex(w.color || '#3A5BFF'); for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - w.x, Y[i] - w.y), u = d - w.r, sg = w.ancho || 22, env = Math.exp(-((u / sg) ** 2));
      S[i * 4 + 1] += (w.A || 1) * env * Math.max(0, Math.cos(u / sg * 1.8)); if (env > .3) { S[i * 4 + 2] = Math.max(S[i * 4 + 2], env); EC.set(c, i * 3); } } }
  }
  function pinta() {
    if (!N || !L) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, S);
    gl.bindBuffer(gl.ARRAY_BUFFER, bEC); gl.bufferSubData(gl.ARRAY_BUFFER, 0, EC);
    gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, P);
    gl.uniform1f(U('r'), L.radio); gl.uniform1f(U('alto'), L.alto ?? L.radio * 5);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U('pase'), 0); X_.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, N);
    gl.uniform1f(U('pase'), 1); X_.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, N);
  }

  api.onda = (x, y, color, w = {}) => { const R = w.R || 240; ondas.push({ x, y, c: hex(color || '#3A5BFF'), R, A: w.A ?? 1, vel: w.vel || .3, sg: w.ancho || Math.max(12, R * .085), deja: w.deja ?? .25, t: performance.now(), v: new Uint8Array(N) }); };
  api.golpe = (x, y, fuerza = 1, R = 60, color) => { const c = color && hex(color);
    for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - x, Y[i] - y); if (d < R) { const f = (1 - d / R) ** 1.2; V[i] += fuerza * 9 * f * (.75 + Math.random() * .5); if (c && f > .2) { EC.set(c, i * 3); S[i * 4 + 2] = Math.max(S[i * 4 + 2], f); } } } };
  api.cerca = (x, y) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = (X[i] - x) ** 2 + (Y[i] - y) ** 2; if (d < bd) { bd = d; b = i; } } return [X[b], Y[b], b]; };
  api.puntoAlAzar = (filtro = () => true) => { if (!N) return [0, 0, 0]; for (let k = 0; k < 200; k++) { const i = Math.floor(Math.random() * N); if (!CAN[i] && filtro(X[i], Y[i], GX[i], GY[i])) return [X[i], Y[i], i]; } const i = Math.floor(Math.random() * N); return [X[i], Y[i], i]; };
  api.punto = i => [X[i], Y[i] - Math.max(0, S[i * 4 + 1]) * (L.alto ?? L.radio * 5) * S[i * 4], S[i * 4 + 1]];
  api.suelo = i => [X[i], Y[i]];
  /* el punto de tierra más al sur (más delante) cerca de una x de pantalla: la costa vista desde la cámara */
  api.costa = (x, tol = 8) => { let b = -1, by = -Infinity; for (let i = 0; i < N; i++) if (!CAN[i] && Math.abs(X[i] - x) < tol && Y[i] > by) { by = Y[i]; b = i; } return b < 0 ? null : [X[b], Y[b], b]; };
  api.proyecta = (gx, gy, can) => L.f(gx, gy, can);
  api.esCan = i => !!CAN[i];

  function paso(now) {
    raf = requestAnimationFrame(paso);
    if (!N) { monta(); if (!N) return; }
    const dt = Math.min(48, now - (ultimo || now)); ultimo = now; const ds = dt / 1000;
    if (!t0) t0 = now;
    o.antes && o.antes(now, dt);
    if (o.vivo) situa();
    const ent = o.entrada || 1400, te = (now - t0) / ent, kickIn = o.introAlto ?? .8;
    if (o.ambiente && te > 1.2 && now > sigAmb) { const [x, y] = api.puntoAlAzar(); api.onda(x, y, o.ambiente.color || null, { R: o.ambiente.R * (.7 + Math.random() * .6), A: o.ambiente.A ?? .7, deja: o.ambiente.deja ?? .15 }); sigAmb = now + o.ambiente.cada * (.7 + Math.random() * .6); }
    const dec = Math.exp(-dt / 900), olv = o.olvido ? Math.exp(-dt / o.olvido) : 1;
    /* pulso: crestas que recorren el país al compás (sube rápido en el golpe y cae despacio) */
    const pu = o.pulso || { ms: 640, A: .4, l: 150, v: .00028 }, kw = 6.283 / pu.l, tw = now * pu.v;
    const fase = ((now - t0) % pu.ms) / pu.ms, bt = .45 + .55 * Math.exp(-fase * 4.5) * Math.min(1, fase * 14 + .2);
    const reposo = o.reposo ?? 0;
    const kk = 120, dd = 8.5;
    for (let i = 0; i < N; i++) {
      const j = i * 4;
      if (!AP[i] && te >= DL[i]) { AP[i] = 1; V[i] += kickIn * 9 * (.8 + Math.random() * .4); if (o.colorIntro) { EC.set(o.colorIntro(GX[i], GY[i], X[i], Y[i], CAN[i]), i * 3); S[j + 2] = 1; } }
      if (AP[i] && S[j + 3] < 1) S[j + 3] = Math.min(1, S[j + 3] + dt / 260);
      V[i] += (-kk * Z[i] - dd * V[i]) * ds; Z[i] += V[i] * ds;
      let sw = 0;
      if (pu.A && te > .9) { const w = .5 + .5 * Math.sin(GX[i] * kw - tw + 1.3 * Math.sin(GY[i] * kw * .55 + tw * .4)); sw = pu.A * Math.min(1, te - .9) * bt * w * w * w * (.7 + .3 * Math.sin(i * 12.9898)); }
      S[j + 1] = reposo + Z[i] + sw;
      S[j + 2] = Math.max(S[j + 2] * dec, FT[i]); FT[i] *= olv;
    }
    for (let k = ondas.length - 1; k >= 0; k--) {
      const w = ondas[k], rr = (now - w.t) * w.vel;
      if (rr > w.R + w.sg * 3) { ondas.splice(k, 1); continue; }
      const fade = Math.max(0, 1 - rr / w.R) ** 1.3;
      const lo = rr - w.sg * 3, hi = rr + w.sg * 2.2;
      for (let i = 0; i < N; i++) {
        const dx = X[i] - w.x; if (dx > hi || dx < -hi) continue; const dy = Y[i] - w.y; if (dy > hi || dy < -hi) continue;
        const d = Math.sqrt(dx * dx + dy * dy); if (d < lo || d > hi) continue;
        const u = d - rr, env = Math.exp(-((u / w.sg) ** 2));
        S[i * 4 + 1] += w.A * fade * env * Math.cos(u / w.sg * 1.8) * 1.1;
        const e = fade * env * w.A;
        if (e > S[i * 4 + 2]) { S[i * 4 + 2] = Math.min(1, e); EC.set(w.c, i * 3); }
        if (!w.v[i] && u < 0) { w.v[i] = 1; if (Math.random() < w.deja * (1 - d / w.R)) FT[i] = Math.max(FT[i], .3 + .4 * (1 - d / w.R)); }
      }
    }
    o.cada && o.cada(now, dt);
    pinta();
  }
  api.monta = monta;
  api.quietas = q => { o.quietas = q; monta(); };
  api.corre = v => { cancelAnimationFrame(raf); if (v && !o.quieto) { ultimo = 0; raf = requestAnimationFrame(paso); } };
  api.pinta = pinta;
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { monta(); o.alCambiar && o.alCambiar(); }, 120); }).observe(cv);
  return api;
}
window.KOLAS = { crea, grad, hex, MARCA };
})();
