/* Mapa-pruebas · ronda 2: España en puntos con WebGL (un solo dibujo para ~10.000 puntos).
   Cada opción decide dónde va cada punto (plano, tumbado en perspectiva…) y lanza ondas de color.
   Rejilla hexagonal en coordenadas del mapa, solo en tierra (como el globo de Stripe). */
(() => {
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => (v + (b[j] - v) * k) / 255); };
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

const VS = `attribute vec2 p;attribute vec3 c;attribute vec2 ko;attribute vec2 fe;attribute vec3 ec;
uniform vec2 res;uniform float r;uniform float rev;
varying vec3 vc;varying vec3 vec;varying vec2 vfe;varying float va;
void main(){
  float a=clamp(rev*1.7-ko.y,0.,1.);a=a*a*(3.-2.*a);va=a;
  vc=c;vec=ec;vfe=fe;
  gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);
  gl_PointSize=r*ko.x*(1.+fe.y*.7)*(.5+.5*a)*4.;
}`;
const FS = `precision mediump float;
uniform vec3 base;uniform float halo;
varying vec3 vc;varying vec3 vec;varying vec2 vfe;varying float va;
void main(){
  float d=length(gl_PointCoord-.5)*4.;           /* 1.0 = borde del punto */
  float core=1.-smoothstep(.78,1.,d);
  float e=vfe.y;
  float h=e*halo*exp(-d*d*.55)*(1.-core);
  vec3 lit=mix(vc,vec,clamp(e*1.2,0.,1.));
  vec3 col=mix(base,lit,clamp(vfe.x+e,0.,1.));
  float a=(core+h)*va;
  if(a<.004)discard;
  gl_FragColor=vec4(col*a,a);
}`;

function crea(o) {
  const cv = o.canvas;
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const L = n => gl.getAttribLocation(pr, n), U = n => gl.getUniformLocation(pr, n);
  const aP = L('p'), aC = L('c'), aKO = L('ko'), aFE = L('fe'), aEC = L('ec');
  const bP = gl.createBuffer(), bC = gl.createBuffer(), bKO = gl.createBuffer(), bFE = gl.createBuffer(), bEC = gl.createBuffer();
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const baseCol = hex(o.base || '#CBD4E1');
  const G = o.geo;

  let W = 0, H = 0, dpr = 1, N = 0, X, Y, KO, FE, EC, FT, rad = 2, ondas = [], t0 = 0, raf = 0, ultimo = 0, rev = o.quieto ? 1 : 0, sigAmb = 0;
  const api = { W: 0, H: 0 };

  /* puntos en coordenadas del mapa (se calculan una vez por paso de rejilla) */
  const ctx = document.createElement('canvas').getContext('2d');
  const anillos = G.esp.map(r => { const p = new Path2D(); r.p.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return { p, can: r.can, pts: r.p }; });
  let cache = {};
  function rejilla(paso) {
    if (cache[paso]) return cache[paso];
    const out = [];
    for (const A of anillos) {
      const xs = A.pts.map(p => p[0]), ys = A.pts.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      let n = 0;
      const j0 = Math.floor(y0 / (paso * .866)), j1 = Math.ceil(y1 / (paso * .866));
      for (let j = j0; j <= j1; j++) { const y = j * paso * .866; const off = (j & 1) * paso / 2;
        for (let x = Math.floor(x0 / paso) * paso + off; x <= x1; x += paso) if (ctx.isPointInPath(A.p, x, y)) { out.push([x, y, A.can]); n++; } }
      if (!n) out.push([(x0 + x1) / 2, (y0 + y1) / 2, A.can]); // las islas pequeñas también tienen su punto
    }
    return (cache[paso] = out);
  }

  function monta() {
    const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false;
    dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; api.W = W; api.H = H;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
    const L = o.coloca(W, H); // { paso (en unidades del mapa), radio (px), f(x, y, can) -> [sx, sy, k] }
    rad = L.radio;
    const pts = rejilla(L.paso);
    const viejo = FT;
    N = pts.length; X = new Float32Array(N); Y = new Float32Array(N); KO = new Float32Array(N * 2); FE = new Float32Array(N * 2); EC = new Float32Array(N * 3); FT = new Float32Array(N);
    const P = new Float32Array(N * 2), C = new Float32Array(N * 3);
    const ang = o.angulo ?? -.42, ca = Math.cos(ang), sa = Math.sin(ang);
    let mn = Infinity, mx = -Infinity; const prj = pts.map(([x, y]) => x * ca + y * sa); prj.forEach(v => { mn = Math.min(mn, v); mx = Math.max(mx, v); });
    pts.forEach(([gx, gy, can], i) => {
      const [sx, sy, k] = L.f(gx, gy, can);
      X[i] = sx; Y[i] = sy; P[i * 2] = sx; P[i * 2 + 1] = sy;
      const t = (prj[i] - mn) / (mx - mn); C.set(grad(t * .96 + .02), i * 3);
      KO[i * 2] = k ?? 1; KO[i * 2 + 1] = t * .7 + Math.random() * .12;
      FT[i] = viejo && viejo.length ? viejo[Math.floor(i / N * viejo.length)] || 0 : 0;
      if (o.quieto) FT[i] = Math.random() < (o.lleno ?? .5) ? .55 + .45 * Math.random() : 0;
      FE[i * 2] = FT[i];
    });
    const up = (b, d, a, n, u = gl.STATIC_DRAW) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, u); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, 0, 0); };
    up(bP, P, aP, 2); up(bC, C, aC, 3); up(bKO, KO, aKO, 2); up(bFE, FE, aFE, 2, gl.DYNAMIC_DRAW); up(bEC, EC, aEC, 3, gl.DYNAMIC_DRAW);
    gl.uniform2f(U('res'), W, H); gl.uniform3f(U('base'), ...baseCol); gl.uniform1f(U('halo'), o.halo ?? .5);
    pinta();
    return true;
  }
  function pinta() {
    gl.bindBuffer(gl.ARRAY_BUFFER, bFE); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FE);
    gl.bindBuffer(gl.ARRAY_BUFFER, bEC); gl.bufferSubData(gl.ARRAY_BUFFER, 0, EC);
    gl.uniform1f(U('r'), rad * dpr); gl.uniform1f(U('rev'), rev);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  /* onda: x, y en px de la escena; color hex; R radio en px; deja = cuánto color se queda */
  api.onda = (x, y, color, R = 160, deja = .35, fuerza = 1) => { ondas.push({ x, y, c: hex(color || '#3A5BFF'), R, deja, fuerza, t: performance.now(), v: new Uint8Array(N) }); };
  api.puntoAlAzar = () => { const i = Math.floor(Math.random() * N); return [X[i], Y[i]]; };
  api.cerca = (x, y) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i += 3) { const d = (X[i] - x) ** 2 + (Y[i] - y) ** 2; if (d < bd) { bd = d; b = i; } } return [X[b], Y[b]]; };

  function paso(now) {
    raf = requestAnimationFrame(paso);
    const dt = Math.min(64, now - (ultimo || now)); ultimo = now;
    if (!t0) t0 = now; rev = Math.min(1, (now - t0) / (o.entrada || 1600));
    if (o.ambiente && now > sigAmb && rev >= 1) { const [x, y] = api.puntoAlAzar(); api.onda(x, y, null, o.ambiente.R * (.6 + Math.random() * .8), o.ambiente.deja, .55); sigAmb = now + o.ambiente.cada * (.7 + Math.random() * .6); }
    const dec = Math.exp(-dt / 600), olvido = o.olvido ? Math.exp(-dt / o.olvido) : 1;
    for (let i = 0; i < N; i++) { const j = i * 2; FE[j + 1] *= dec; if (FE[j] < FT[i]) FE[j] += Math.min(FT[i] - FE[j], dt / 700); else FE[j] = FT[i]; FT[i] *= olvido; }
    for (let k = ondas.length - 1; k >= 0; k--) {
      const w = ondas[k], rr = (now - w.t) * (o.velocidad || .3), ancho = Math.max(10, w.R * .1);
      if (rr > w.R + ancho) { ondas.splice(k, 1); continue; }
      for (let i = 0; i < N; i++) { if (w.v[i]) continue; const dx = X[i] - w.x, dy = Y[i] - w.y; const d = Math.sqrt(dx * dx + dy * dy);
        if (d < rr && d < w.R) { w.v[i] = 1; const f = (1 - d / w.R); const e = (.35 + .65 * f) * w.fuerza;
          if (e > FE[i * 2 + 1]) { FE[i * 2 + 1] = e; EC.set(w.c, i * 3); }
          if (Math.random() < w.deja * (.25 + f)) FT[i] = Math.max(FT[i], .5 + .5 * f); } }
    }
    o.cada && o.cada(now);
    pinta();
  }
  api.monta = monta;
  api.corre = v => { cancelAnimationFrame(raf); if (v && !o.quieto) { ultimo = 0; raf = requestAnimationFrame(paso); } };
  api.pinta = pinta;
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { monta(); o.alCambiar && o.alCambiar(); }, 120); }).observe(cv);
  return api;
}
window.PUNTOS = { crea, grad, hex };
})();
