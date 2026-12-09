/* Mapa-pruebas · ronda 4: España en puntos CON RELIEVE (WebGL, un dibujo para ~10.000 puntos).
   Cada punto es una pequeña esfera con luz y sombra en el suelo. Una onda no solo lo colorea: lo levanta
   como una ola (cresta que sube, valle que baja) y deja su sombra; además cada punto tiene un muelle propio
   (golpe y entrada rebotan). Un oleaje muy suave mantiene el mapa vivo sin ruido.

   OLAS.crea({
     canvas, geo, quieto,
     coloca(W, H) -> { paso (unidades del mapa entre puntos), radio (px), alto (px que sube un punto con h=1),
                       f(gx, gy, can) -> [sx, sy, k] }       // dónde va cada punto en pantalla (k = escala)
     vivo: true          // llama a f en cada fotograma (cámara que se mueve: la opción cambia su cierre)
     base: '#C9D2E0', tinte: .3     // color en reposo: gris mezclado con el degradado de la marca
     halo: .5, sombra: [.5, 1]       // halo de los puntos encendidos; dirección de la sombra en el suelo
     entrada: 1400, retraso(gx, gy, sx, sy, can) -> 0..1, colorIntro(gx, gy, sx, sy) -> [r, g, b] (0..1), introAlto: .8
     oleaje: { A: .1, l: 80, v: .0007 }   // altura, longitud (unidades del mapa) y velocidad del oleaje
     ambiente: { cada: 2600, R: 200, A: .7 }  // ondas sueltas
     olvido: 60000       // ms que tarda en olvidarse el color que deja una onda
     cimas: .25          // opcional: las crestas del oleaje brillan con el degradado de la marca (0 = nada)
     cada(now, dt)       // gancho por fotograma (estelas, cámara…)
   })
   api: monta(), corre(v), onda(x, y, color, {R, A, vel, deja, ancho}), golpe(x, y, fuerza, R), cerca(x, y), cursor(x, y, {R, A, luz}) opcional,
        puntoAlAzar(filtro), punto(i) -> [sx, sy, h], N, W, H */
(() => {
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => (v + (b[j] - v) * k) / 255); };
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const MARCA = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'].map(hex);

const VS = `attribute vec2 p;attribute vec3 c;attribute vec4 s;attribute vec3 ec;
uniform vec2 res;uniform float r;uniform float alto;uniform mediump float pase;uniform vec2 sombra;
varying vec3 vc;varying vec3 vec;varying vec3 vs;
void main(){
  if(s.x<.01){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=0.;return;}
  float h=s.y;float a=s.w;float hp=max(h,0.);
  vec2 q=p;
  if(pase<.5) q+=sombra*hp*alto*.55; else q.y-=h*alto;
  gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);
  float sz=r*s.x*(1.+.42*hp+.35*s.z)*(.25+.75*a);
  if(pase<.5) sz*=1.15+hp*.5;
  gl_PointSize=sz*4.;
  vc=c;vec=ec;vs=vec3(h,s.z,a);
}`;
const FS = `precision mediump float;
uniform float pase;uniform float halo;uniform float forma;
varying vec3 vc;varying vec3 vec;varying vec3 vs;
void main(){
  vec2 u=gl_PointCoord*2.-1.;
  float d=length(u)*2.;                 /* 1.0 = borde del punto (el sprite deja sitio al halo) */
  float h=vs.x,e=vs.y,a=vs.z;
  if(pase<.5){
    float k=clamp(h,0.,1.2);
    if(k<.01)discard;
    float al=(1.-smoothstep(.1,1.5,d))*k*.34*a;
    if(al<.003)discard;
    gl_FragColor=vec4(vec3(.06,.13,.23)*al,al);return;
  }
  float core;
  if(forma>1.5){
    vec2 b=abs(u)-vec2(.30);
    float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.17;
    core=1.-smoothstep(-.05,.05,sd);
  } else {
    core=1.-smoothstep(.76,1.,d);
  }
  vec3 lit=mix(vc,vec,clamp(e*1.15,0.,1.));
  vec3 col;
  if(forma>.5){
    col=mix(lit,vec3(1.),clamp(e*.18,0.,.18));
  } else {
    vec2 n2=u*2.;float z=sqrt(max(0.,1.-dot(n2,n2)));
    vec3 N=vec3(n2.x,n2.y,z);vec3 Lg=normalize(vec3(-.5,-.62,.6));
    float dif=clamp(dot(N,Lg),0.,1.);
    float vivo=clamp(max(h,0.)*1.6+e,0.,1.);
    float luz=mix(.84+.22*dif,.6+.6*dif,vivo);
    float brillo=pow(max(dot(reflect(-Lg,N),vec3(0.,0.,1.)),0.),10.)*(.12+.7*vivo);
    col=lit*luz+vec3(brillo);
  }
  float hl=e*halo*exp(-d*d*.42)*(1.-core);
  float al=(core+hl)*a;
  if(al<.004)discard;
  gl_FragColor=vec4(mix(lit,col,core)*al,al);
}`;

function crea(o) {
  const cv = o.canvas;
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const L_ = n => gl.getAttribLocation(pr, n), U = n => gl.getUniformLocation(pr, n);
  const aP = L_('p'), aC = L_('c'), aS = L_('s'), aEC = L_('ec');
  const bP = gl.createBuffer(), bC = gl.createBuffer(), bS = gl.createBuffer(), bEC = gl.createBuffer();
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const baseCol = hex(o.base || '#C9D2E0'), tinte = o.tinte ?? .3;
  const G = o.geo;
  const api = { W: 0, H: 0, N: 0 };

  let W = 0, H = 0, dpr = 1, N = 0, L = null;
  let GX, GY, CAN, X, Y, P, S, EC, EC0, FT, Z, V, DL, AP, SC, CB, PH, raf = 0, ultimo = 0, t0 = 0, sigAmb = 0, ondas = [], golpes = [];

  /* rejilla hexagonal en coordenadas del mapa, solo en tierra */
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
    return (cache[paso] = out);
  }

  const sube = (b, d, a, n, u) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, u); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, 0, 0); };
  function situa() { for (let i = 0; i < N; i++) { const [sx, sy, k] = L.f(GX[i], GY[i], CAN[i]); X[i] = sx; Y[i] = sy; P[i * 2] = sx; P[i * 2 + 1] = sy; S[i * 4] = (k ?? 1) * (SC ? SC[i] : 1); } }

  function pintaColores() {
    if (!N) return;
    const baseC = hex(o.base || '#C9D2E0'), tin = o.tinte ?? .3;
    const ang = o.angulo ?? -.42, ca = Math.cos(ang), sa = Math.sin(ang);
    let mn = Infinity, mx = -Infinity;
    const prj = new Float32Array(N);
    for (let i = 0; i < N; i++) { const v = GX[i] * ca + GY[i] * sa; prj[i] = v; if (v < mn) mn = v; if (v > mx) mx = v; }
    for (let i = 0; i < N; i++) {
      const t = (prj[i] - mn) / (mx - mn || 1);
      if (o.colorBase) {
        const res = o.colorBase(GX[i], GY[i], X[i], Y[i], CAN[i], i, t);
        CB[i * 3] = res[0]; CB[i * 3 + 1] = res[1]; CB[i * 3 + 2] = res[2];
        SC[i] = res[3] ?? 1;
        PH[i] = res[4] ?? 0;
        const tc = res[5];
        if (tc) { EC0[i * 3] = tc[0]; EC0[i * 3 + 1] = tc[1]; EC0[i * 3 + 2] = tc[2]; }
        else { EC0[i * 3] = res[0]; EC0[i * 3 + 1] = res[1]; EC0[i * 3 + 2] = res[2]; }
      } else {
        const g = grad(t * .96 + .02);
        for (let j = 0; j < 3; j++) { CB[i * 3 + j] = baseC[j] + (g[j] - baseC[j]) * tin; EC0[i * 3 + j] = g[j]; }
        SC[i] = 1; PH[i] = 0;
      }
      if (PH[i] > 0) { EC[i * 3] = EC0[i * 3]; EC[i * 3 + 1] = EC0[i * 3 + 1]; EC[i * 3 + 2] = EC0[i * 3 + 2]; }
    }
    situa();
    sube(bC, CB, aC, 3, gl.STATIC_DRAW);
    gl.uniform1f(U('halo'), o.halo ?? .5);
    gl.uniform1f(U('forma'), o.forma ?? 0);
  }

  function monta() {
    const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false;
    dpr = Math.min(o.dprMax || 2, devicePixelRatio || 1); W = r.width; H = r.height; api.W = W; api.H = H;   // dprMax: opcional (2 por defecto)
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    L = o.coloca(W, H); api.L = L;
    const pts = rejilla(L.paso), viejoFT = FT, viejoN = N;
    N = api.N = pts.length;
    GX = new Float32Array(N); GY = new Float32Array(N); CAN = new Uint8Array(N); X = new Float32Array(N); Y = new Float32Array(N);
    P = new Float32Array(N * 2); S = new Float32Array(N * 4); EC = new Float32Array(N * 3); EC0 = new Float32Array(N * 3); FT = new Float32Array(N); Z = new Float32Array(N); V = new Float32Array(N);
    DL = new Float32Array(N); AP = new Uint8Array(N); SC = new Float32Array(N); CB = new Float32Array(N * 3); PH = new Float32Array(N);
    SC.fill(1);
    const ang = o.angulo ?? -.42, ca = Math.cos(ang), sa = Math.sin(ang);
    const prj = pts.map(([x, y]) => x * ca + y * sa); let mn = Infinity, mx = -Infinity; prj.forEach(v => { mn = Math.min(mn, v); mx = Math.max(mx, v); });
    pts.forEach(([gx, gy, can], i) => { GX[i] = gx; GY[i] = gy; CAN[i] = can ? 1 : 0; });
    situa();
    const yaEntro = t0 && performance.now() - t0 > (o.entrada || 1400) * 1.3;
    for (let i = 0; i < N; i++) {
      const t = (prj[i] - mn) / (mx - mn);
      DL[i] = o.retraso ? o.retraso(GX[i], GY[i], X[i], Y[i], CAN[i]) : t * .8 + Math.random() * .2;
      FT[i] = viejoFT && viejoN ? viejoFT[Math.floor(i / N * viejoN)] || 0 : 0;
      if (o.quieto || yaEntro) { S[i * 4 + 3] = 1; AP[i] = 1; }
      if (o.quieto && o.lleno) FT[i] = Math.random() < o.lleno ? .35 + .4 * Math.random() : 0;
      S[i * 4 + 2] = FT[i];
      if (FT[i]) { const g2 = grad(t); EC.set(g2, i * 3); }
    }
    pintaColores();
    if (o.quieto) quietos();
    sube(bP, P, aP, 2, o.vivo ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); sube(bS, S, aS, 4, gl.DYNAMIC_DRAW); sube(bEC, EC, aEC, 3, gl.DYNAMIC_DRAW);
    gl.uniform2f(U('res'), W, H); gl.uniform1f(U('halo'), o.halo ?? .5); gl.uniform1f(U('forma'), o.forma ?? 0);
    const sb = o.sombra || [.5, 1]; gl.uniform2f(U('sombra'), sb[0], sb[1]);
    pinta();
    return true;
  }
  /* versión quieta: una ola congelada para que se lea el relieve */
  function quietos() {
    const q = o.quietas || [];
    for (const w of q) { const c = hex(w.color || '#3A5BFF'); for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - w.x, Y[i] - w.y), u = d - w.r, sg = w.ancho || 22, env = Math.exp(-((u / sg) ** 2));
      S[i * 4 + 1] += (w.A || 1) * env * Math.cos(u / sg * 1.8); if (env > .3) { S[i * 4 + 2] = Math.max(S[i * 4 + 2], env); EC.set(c, i * 3); } } }
  }
  function pinta() {
    if (!N || !L) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, bS); gl.bufferSubData(gl.ARRAY_BUFFER, 0, S);
    gl.bindBuffer(gl.ARRAY_BUFFER, bEC); gl.bufferSubData(gl.ARRAY_BUFFER, 0, EC);
    if (o.vivo) { gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, P); }
    gl.uniform1f(U('r'), L.radio * dpr); gl.uniform1f(U('alto'), (L.alto ?? L.radio * 5));
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U('pase'), 0); gl.drawArrays(gl.POINTS, 0, N);
    gl.uniform1f(U('pase'), 1); gl.drawArrays(gl.POINTS, 0, N);
  }

  /* onda que levanta los puntos (px de la escena) */
  api.onda = (x, y, color, w = {}) => { const R = w.R || 240; ondas.push({ x, y, c: hex(color || '#3A5BFF'), R, A: w.A ?? 1, vel: w.vel || .3, sg: w.ancho || Math.max(12, R * .085), deja: w.deja ?? .25, nivel: w.nivel, t: performance.now(), v: new Uint8Array(N) }); };
  /* foco limpio sin olas: enciende los puntos cercanos con un pulso suave de color */
  api.foco = (x, y, color, w = {}) => {
    const R = w.R || 56, e0 = w.e ?? .9, deja = w.deja ?? .45, c = hex(color || '#3A5BFF');
    for (let i = 0; i < N; i++) {
      const dx = X[i] - x, dy = Y[i] - y; if (dx > R || dx < -R || dy > R || dy < -R) continue;
      const d = Math.hypot(dx, dy); if (d >= R) continue;
      const k = (1 - d / R) ** 1.4;
      if (e0 * k > S[i * 4 + 2]) { S[i * 4 + 2] = Math.min(1, e0 * k); EC.set(c, i * 3); }
      if (deja) { const nv = deja * k; if (nv > FT[i]) { FT[i] = nv; EC.set(c, i * 3); } }
    }
  };
  /* golpe seco: los puntos de alrededor saltan con su muelle (impacto de una estela, entrada de una pieza) */
  api.golpe = (x, y, fuerza = 1, R = 60) => { for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - x, Y[i] - y); if (d < R) V[i] += fuerza * 9 * (1 - d / R) ** 1.5; } };
  /* opcional: unos pocos puntos se levantan y se encienden bajo el cursor (con su muelle). cursor(null) lo quita */
  let cur = null, CH = null, vivosC = 0;
  api.cursor = (x, y, w = {}) => { if (!CH || CH.length !== N) CH = new Float32Array(N); cur = x == null ? null : { x, y, R: w.R || 40, A: w.A ?? .4, luz: w.luz ?? 0 }; };
  api.cerca = (x, y) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = (X[i] - x) ** 2 + (Y[i] - y) ** 2; if (d < bd) { bd = d; b = i; } } return [X[b], Y[b], b]; };
  api.puntoAlAzar = (filtro = () => true) => { if (!N) return [0, 0, 0]; for (let k = 0; k < 60; k++) { const i = Math.floor(Math.random() * N); if (!CAN[i] && filtro(X[i], Y[i])) return [X[i], Y[i], i]; } const i = Math.floor(Math.random() * N); return [X[i], Y[i], i]; };
  api.punto = i => [X[i], Y[i] - S[i * 4 + 1] * (L.alto ?? L.radio * 5), S[i * 4 + 1]];
  api.proyecta = (gx, gy, can) => L.f(gx, gy, can);

  function paso(now) {
    raf = requestAnimationFrame(paso);
    if (!N) { monta(); if (!N) return; }
    const dt = Math.min(48, now - (ultimo || now)); ultimo = now; const ds = dt / 1000;
    if (!t0) t0 = now;
    if (o.vivo) situa();
    const ent = o.entrada || 1400, te = (now - t0) / ent, kickIn = o.introAlto ?? .8;
    if (o.ambiente && te > 1.2 && now > sigAmb) { const [x, y] = api.puntoAlAzar(); api.onda(x, y, o.ambiente.color || null, { R: o.ambiente.R * (.7 + Math.random() * .6), A: o.ambiente.A ?? .7, deja: o.ambiente.deja ?? .15 }); sigAmb = now + o.ambiente.cada * (.7 + Math.random() * .6); }
    const dec = Math.exp(-dt / 700), olv = o.olvido ? Math.exp(-dt / o.olvido) : 1;
    const ol = o.oleaje || { A: .1, l: 80, v: .0007 }, kw = 6.283 / (ol.l || 80), tw = now * (ol.v || 0);
    const kk = 110, dd = 9;  // muelle: rígido y amortiguado (rebota 2 o 3 veces)
    if (CH && CH.length !== N) CH = new Float32Array(N);
    vivosC = 0;
    const ef = o.efecto || '';
    const brisaPos = ef === 'brisa' ? ((now * .000135) % 1.65) - .32 : 0;
    const bordeT = ef === 'borde' ? now * .00055 : 0;
    for (let i = 0; i < N; i++) {
      const j = i * 4;
      if (!AP[i] && te >= DL[i]) { AP[i] = 1; if (kickIn) V[i] += kickIn * 9; if (o.colorIntro) { EC.set(o.colorIntro(GX[i], GY[i], X[i], Y[i]), i * 3); S[j + 2] = 1; } }
      if (AP[i] && S[j + 3] < 1) S[j + 3] = Math.min(1, S[j + 3] + dt / 320);
      V[i] += (-kk * Z[i] - dd * V[i]) * ds; Z[i] += V[i] * ds;
      if (CH) {   // cursor: los puntos cercanos suben suave y/o se iluminan
        let g = 0, c0 = 0;
        if (cur) { const dx = X[i] - cur.x, dy = (Y[i] - cur.y) * 1.25; if (dx < cur.R && dx > -cur.R && dy < cur.R && dy > -cur.R) { const d = Math.sqrt(dx * dx + dy * dy); if (d < cur.R) { const c = .5 + .5 * Math.cos(Math.PI * d / cur.R); c0 = c * c; g = cur.A * c0; } } }
        if (g || CH[i]) { CH[i] += (g - CH[i]) * Math.min(1, dt / (g > CH[i] ? 260 : 900)); if (CH[i] < .002 && !g) CH[i] = 0; else vivosC++; }
        if (CH[i] && o.vivo) P[i * 2 + 1] -= CH[i] * (L.alto ?? L.radio * 5);
        if (cur && cur.luz && c0) { const e = c0 * cur.luz; if (e > S[j + 2]) { S[j + 2] = e; EC.set(grad(X[i] / W), i * 3); } }
      }
      const sw = ol.A ? ol.A * (Math.sin(GX[i] * kw + tw) * Math.sin(GY[i] * kw * .8 - tw * .7) + .5 * Math.sin((GX[i] + GY[i]) * kw * .5 + tw * 1.3)) : 0;
      S[j + 1] = Z[i] + sw;
      if (o.cimas && sw > .11) { const e = Math.min(1, (sw - .11) * 7) * o.cimas; if (e > S[j + 2]) { S[j + 2] = e; EC.set(grad(X[i] / W), i * 3); } }
      let amb = 0;
      if (ef === 'brisa') {
        const d = (PH[i] - brisaPos) / .18;
        amb = .34 * Math.exp(-d * d);
      } else if (ef === 'borde' && PH[i] > .01) {
        const aD = Math.atan2(GY[i] - 300, GX[i] - 360);
        amb = PH[i] * (.10 + .28 * (.5 + .5 * Math.sin(aD * 2 - bordeT)));
      } else if (ef === 'chispas' && PH[i] > .5) {
        const w = Math.sin(now * (.00062 + (i % 7) * .00011) + i * 2.39996);
        amb = w > 0 ? Math.pow(w, 2.2) * .78 : 0;
      } else if (PH && PH[i] && !ef) {
        amb = PH[i] * (.68 + .32 * Math.sin(now * .0022 + i * 1.73));
      }
      const curE = Math.max(S[j + 2] * dec, FT[i]);
      if (amb > curE) {
        S[j + 2] = amb;
        EC[i * 3] = EC0[i * 3]; EC[i * 3 + 1] = EC0[i * 3 + 1]; EC[i * 3 + 2] = EC0[i * 3 + 2];
      } else {
        S[j + 2] = curE;
      }
      FT[i] *= olv;
    }
    for (let k = ondas.length - 1; k >= 0; k--) {
      const w = ondas[k], rr = (now - w.t) * w.vel;
      if (rr > w.R + w.sg * 3) { ondas.splice(k, 1); continue; }
      const fade = Math.max(0, 1 - rr / w.R) ** 1.3 * Math.min(1, rr / (w.sg * 3));  // nace como anillo, nunca como cúpula
      const lo = rr - w.sg * 3, hi = rr + w.sg * 2.2;
      for (let i = 0; i < N; i++) {
        const dx = X[i] - w.x; if (dx > hi || dx < -hi) continue; const dy = Y[i] - w.y; if (dy > hi || dy < -hi) continue;
        const d = Math.sqrt(dx * dx + dy * dy); if (d < lo || d > hi) continue;
        const u = d - rr, env = Math.exp(-((u / w.sg) ** 2));
        S[i * 4 + 1] += w.A * fade * env * Math.cos(u / w.sg * 1.8) * 1.1;
        const e = fade * env * w.A;
        if (e > S[i * 4 + 2]) { S[i * 4 + 2] = e; EC.set(w.c, i * 3); }
        if (!w.v[i] && u < 0) { w.v[i] = 1; if (Math.random() < w.deja * (1 - d / w.R)) FT[i] = w.nivel ? Math.min(w.nivel * 1.6, FT[i] + w.nivel * (.5 + .5 * (1 - d / w.R))) : Math.max(FT[i], .3 + .4 * (1 - d / w.R)); }   // nivel: halo suave que se acumula
      }
    }
    o.cada && o.cada(now, dt);
    pinta();
  }
  api.monta = monta;
  api.corre = v => { cancelAnimationFrame(raf); if (v && !o.quieto) { ultimo = 0; raf = requestAnimationFrame(paso); } };
  api.pinta = pinta;
  api.limpia = () => { ondas = []; golpes = []; if (FT) { FT.fill(0); V.fill(0); Z.fill(0); } };
  api.reestilo = cfg => {
    Object.assign(o, cfg);
    ondas = []; golpes = [];
    if (FT) { FT.fill(0); V.fill(0); Z.fill(0); }
    for (let i = 0; i < N; i++) { S[i * 4 + 1] = 0; S[i * 4 + 2] = 0; }
    pintaColores();
    pinta();
  };
  api.reinicia = () => { t0 = 0; AP.fill(0); for (let i = 0; i < N; i++) S[i * 4 + 3] = 0; };
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { monta(); o.alCambiar && o.alCambiar(); }, 120); }).observe(cv);
  return api;
}
window.OLAS = { crea, grad, hex, MARCA };
})();
