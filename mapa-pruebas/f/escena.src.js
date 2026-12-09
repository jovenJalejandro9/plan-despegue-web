/* Opción F · Relieve a lo grande (de B).
   España como pieza física (extruida, cantos con el degradado de la marca) llena la portada, vista con una
   cámara baja que la inclina hacia el horizonte (como el globo de Shopify al encuadrar una ciudad).
   Las piezas NO son texturas: son las piezas HTML grandes del director común, ancladas a puntos de España
   (cada fotograma se proyecta su punto 3D y la pieza se posa ahí). Bajo cada pieza, un disco de contacto
   con el color de su frente que late cuando a la pieza le pasa algo. La cámara deriva unos grados. */
import * as THREE from 'three';

const { $, quieto } = window.MP;
const ESC = window.ESC;
const escena = $('.f-escena'), cv = $('.f-lienzo'), etiquetaCan = $('.f-can'), mapa = $('#mapa');
const esMovil = () => innerWidth < 900;

const G = await window.MP.geo();
const STOPS = [[0, '#31D2BE'], [.42, '#3A5BFF'], [.76, '#FF2E88'], [1, '#FFC21A']].map(([t, c]) => [t, new THREE.Color(c)]);
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1]; return a.clone().lerp(b, (t - t0) / (t1 - t0)); };

/* Canarias en su recuadro, al sureste y con aire respecto a la costa (no tapa el texto de la izquierda) */
const CB = [16, 587, 351, 706], KC = .42, CAN0 = [530, 512];
const enCan = ([x, y]) => [CAN0[0] + (x - CB[0]) * KC, CAN0[1] + (y - CB[1]) * KC];
const anillos = G.esp.filter(r => r.can || Math.min(...r.p.map(p => p[1])) < 540).map(r => ({ can: r.can, p: r.can ? r.p.map(enCan) : r.p }));
const BB = [54, 6, 750, CAN0[1] + (CB[3] - CB[1]) * KC]; // caja de todo lo que se ve
const CX = (BB[0] + BB[2]) / 2, CZ = (BB[1] + BB[3]) / 2;
const gx = x => grad(((x - BB[0]) / (BB[2] - BB[0])) * .92 + .04);

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch (e) { throw e; }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(22, 1, 10, 9000);

/* Luz limpia y un poco cálida: cielo + sol bajo desde el suroeste, que alarga las sombras */
scene.add(new THREE.HemisphereLight(0xffffff, 0xC8D2E4, 1.35));
const sol = new THREE.DirectionalLight(0xFFF4E8, 2.1);
sol.position.set(-420, 520, 520);
sol.castShadow = true;
sol.shadow.mapSize.set(esMovil() ? 1024 : 2048, esMovil() ? 1024 : 2048);
Object.assign(sol.shadow.camera, { left: -560, right: 560, top: 560, bottom: -560, near: 100, far: 2000 });
sol.shadow.radius = 8; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 1.4;
scene.add(sol);
const relleno = new THREE.DirectionalLight(0xE8EEFF, .5); relleno.position.set(500, 260, -300); scene.add(relleno);

const suelo = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), new THREE.ShadowMaterial({ opacity: .2 }));
suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; scene.add(suelo);

/* Superficie: blanco roto, rejilla fina de puntos teñida por el degradado y un velo de color */
const MW = BB[2] - BB[0] + 40, MH = BB[3] - BB[1] + 40, OX = BB[0] - 20, OY = BB[1] - 20;
const TEX_W = 2048, TEX_H = Math.round(TEX_W * MH / MW);
const tcv = document.createElement('canvas'); tcv.width = TEX_W; tcv.height = TEX_H;
{
  const c = tcv.getContext('2d'), k = TEX_W / MW;
  c.fillStyle = '#F6F8FC'; c.fillRect(0, 0, TEX_W, TEX_H);
  const lg = c.createLinearGradient(0, TEX_H, TEX_W, 0);
  lg.addColorStop(0, 'rgba(49,210,190,.30)'); lg.addColorStop(.42, 'rgba(58,91,255,.22)'); lg.addColorStop(.76, 'rgba(255,46,136,.20)'); lg.addColorStop(1, 'rgba(255,194,26,.30)');
  c.fillStyle = lg; c.fillRect(0, 0, TEX_W, TEX_H);
  const s = 7 * k;
  for (let j = 0, y = s / 2; y < TEX_H; j++, y += s * .866) for (let x = (j % 2) * s / 2; x < TEX_W; x += s) {
    const col = gx(OX + x / k); c.fillStyle = `rgba(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0},.62)`;
    c.beginPath(); c.arc(x, y, 1.2 * k, 0, 6.283); c.fill(); }
}
const texSup = new THREE.CanvasTexture(tcv);
texSup.colorSpace = THREE.SRGBColorSpace; texSup.anisotropy = 8;
// la geometría está en coordenadas del mundo (x - CX, -(y - CZ)): se lleva a 0..1 de la textura
texSup.repeat.set(1 / MW, 1 / MH); texSup.offset.set((CX - OX) / MW, 1 - (CZ - OY) / MH);
texSup.wrapS = texSup.wrapT = THREE.ClampToEdgeWrapping;

const FONDO = 18;
const shapes = rings => rings.map(r => new THREE.Shape(r.p.map(([x, y]) => new THREE.Vector2(x - CX, -(y - CZ)))));
function losa(rings, depth, top, side, colorea, xReal = x => x) {
  const geo = new THREE.ExtrudeGeometry(shapes(rings), { depth, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.2, bevelSegments: 3, curveSegments: 1 });
  if (colorea) {
    const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const c = gx(xReal(pos.getX(i) + CX)); const z = pos.getZ(i) / depth; c.lerp(new THREE.Color('#ffffff'), Math.max(0, z - .5) * .8); col.set([c.r, c.g, c.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  const m = new THREE.Mesh(geo, [top, side]);
  m.rotation.x = -Math.PI / 2; m.castShadow = true; m.receiveShadow = true;
  return m;
}
const matTop = new THREE.MeshStandardMaterial({ map: texSup, roughness: .9, metalness: 0 });
const matLado = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: 0, emissive: 0x0a1020, emissiveIntensity: .04 });
const espana = new THREE.Group(); scene.add(espana);
const tierra = losa(anillos.filter(r => !r.can), FONDO, matTop, matLado, true); espana.add(tierra);
const islas = losa(anillos.filter(r => r.can), FONDO * .8, matTop, matLado, true, x => (x - CAN0[0]) / KC + CB[0]); espana.add(islas);
const matPt = new THREE.MeshStandardMaterial({ color: 0xF2F4F8, roughness: 1 });
const pt = losa(G.prt, 2.5, matPt, matPt, false); pt.castShadow = false; espana.add(pt);

/* Recuadro de Canarias: cuatro esquinas sobre el suelo */
const CAN1 = [CAN0[0] + (CB[2] - CB[0]) * KC, CAN0[1] + (CB[3] - CB[1]) * KC];
{
  const [x0, y0] = [CAN0[0] - 14, CAN0[1] - 16], [x1, y1] = [CAN1[0] + 14, CAN1[1] + 12], L = 14, P = [];
  const X = x => x - CX, Z = y => y - CZ;
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) P.push(X(x + sx * L), .6, Z(y), X(x), .6, Z(y), X(x), .6, Z(y), X(x), .6, Z(y + sy * L));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  espana.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9AA6B8, transparent: true, opacity: .85 })));
}
const anclaCan = new THREE.Vector3(CAN0[0] - 20 - CX, 1, (CAN0[1] + CAN1[1]) / 2 - CZ);

/* ---------- Discos de contacto bajo cada pieza (con el color de su frente) ---------- */
const textura = (pinta, n = 256) => { const c = document.createElement('canvas'); c.width = c.height = n; pinta(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); return t; };
const texSombra = textura((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(16,34,58,.5)'); g.addColorStop(.5, 'rgba(16,34,58,.18)'); g.addColorStop(1, 'rgba(16,34,58,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); });
const texAro = textura((x, n) => { x.strokeStyle = '#fff'; x.lineWidth = n * .035; x.beginPath(); x.arc(n / 2, n / 2, n * .45, 0, 6.283); x.stroke(); });
const texBrillo = textura((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); });
const plano = (tex, s, op, aditivo) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: op, blending: aditivo ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false })); m.rotation.x = -Math.PI / 2; return m; };

const ANCLAS = [];
const pulsos = [];
for (const el of escena.querySelectorAll('.pz-slot')) {
  const [ax, ay] = el.dataset.ancla.split(',').map(Number);
  const p = new THREE.Vector3(ax - CX, FONDO + 2.2, ay - CZ);
  const g = new THREE.Group(); g.position.copy(p); scene.add(g);
  const som = plano(texSombra, 110, .0); som.position.y = .1; g.add(som);
  const brillo = plano(texBrillo, 120, 0, false); brillo.material.color = new THREE.Color('#3A5BFF'); brillo.position.y = .2; g.add(brillo);
  const aro = plano(texAro, 54, .0); aro.material.color = new THREE.Color('#3A5BFF'); aro.position.y = .3; g.add(aro);
  ANCLAS.push({ el, p, g, som, brillo, aro, col: new THREE.Color('#3A5BFF'), activo: 0, fija: el.classList.contains('solo-m') });
}
const pulso = (a, color) => {
  a.col.set(color); a.brillo.material.color.copy(a.col); a.aro.material.color.copy(a.col);
  for (let k = 0; k < 2; k++) { const m = plano(texAro, 60, 0); m.material.color = a.col.clone(); m.position.copy(a.p); m.position.y += .4; scene.add(m); pulsos.push({ m, t: performance.now() + k * 260 }); }
  a.t = performance.now();
};

/* ---------- Cámara y encuadre ---------- */
let W = 0, H = 0, dist = 1500, offX = 0, offY = 0;
const objetivo = new THREE.Vector3(0, 0, 0);
const PITCH = innerWidth < 900 ? .92 : .7; // más baja que B (1.0): España se inclina hacia el horizonte
let yaw = 0, pitch = PITCH, yawObj = 0, pitchObj = PITCH, intro = 1;
const esquinas = [];
for (const x of [BB[0], BB[2]]) for (const z of [BB[1], BB[3]]) for (const y of [0, FONDO]) esquinas.push(new THREE.Vector3(x - CX, y, z - CZ));
// también el contorno real (las esquinas de la caja son vacías): los puntos extremos de la península
const v = new THREE.Vector3();
function situa(y = yaw, p = pitch, d = dist) {
  camera.position.set(objetivo.x + Math.sin(y) * Math.cos(p) * d, objetivo.y + Math.sin(p) * d, objetivo.z + Math.cos(y) * Math.cos(p) * d);
  camera.lookAt(objetivo); camera.updateMatrixWorld();
}
function caja2d() {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const e of esquinas) { v.copy(e).project(camera); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  return { x0: (x0 * .5 + .5) * W, x1: (x1 * .5 + .5) * W, y0: (-y1 * .5 + .5) * H, y1: (-y0 * .5 + .5) * H };
}
/* zona de la pantalla donde debe caber España: a la derecha del texto en escritorio, a todo el ancho en móvil */
const zona = () => esMovil() ? { l: W * .015, r: W * .985, t: H * .015, b: H * .44 } : { l: W * .22, r: W * .99, t: H * .23, b: H * .955 };
function encuadra() {
  const r = cv.getBoundingClientRect(); W = r.width; H = r.height; if (!W || !H) return false;
  renderer.setPixelRatio(Math.min(esMovil() ? 1.75 : 2, devicePixelRatio || 1));
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.clearViewOffset(); camera.updateProjectionMatrix();
  const Z = zona(), zw = Z.r - Z.l, zh = Z.b - Z.t;
  // búsqueda binaria de la distancia que hace caber la caja en la zona
  let lo = 300, hi = 9000;
  for (let i = 0; i < 26; i++) { dist = (lo + hi) / 2; situa(0, PITCH, dist); const b = caja2d(); (b.x1 - b.x0 <= zw && b.y1 - b.y0 <= zh) ? hi = dist : lo = dist; }
  dist = hi; situa(0, PITCH, dist);
  const b = caja2d();
  offX = ((b.x0 + b.x1) / 2) - (Z.l + Z.r) / 2; offY = ((b.y0 + b.y1) / 2) - (Z.t + Z.b) / 2;
  camera.setViewOffset(W, H, offX, offY, W, H); camera.updateProjectionMatrix();
  return true;
}
const proy = p => { v.copy(p).project(camera); return [(v.x * .5 + .5) * W, (-v.y * .5 + .5) * H]; };
function colocaPiezas() {
  for (const a of ANCLAS) { if (a.fija) continue; let [x, y] = proy(a.p);
    // que la pieza nunca se salga por los lados (en móvil, la ficha es casi tan ancha como medio mapa)
    const pz = a.el.querySelector('.pz:not(.sale)'), m = pz ? pz.offsetWidth / 2 + 12 : 0;
    if (m) x = Math.max(m, Math.min(W - m, x));
    a.el.style.left = x.toFixed(1) + 'px'; a.el.style.top = y.toFixed(1) + 'px'; }
  const [x, y] = proy(anclaCan); etiquetaCan.style.left = x + 'px'; etiquetaCan.style.top = y + 'px';
}

/* ---------- Director: las piezas HTML grandes, ancladas ---------- */
/* el aviso sale por arriba de la pieza; si choca con el texto, se desplaza hacia la derecha, nunca encima de la otra pieza */
const posAviso = (p, aw, ah, W, H) => { const cx = (p.l + p.r) / 2, so = Math.min(26, p.h * .12);
  const g = 10; return [[cx - aw / 2, p.t - ah - g, '50%', '100%'], [p.l, p.t - ah - g, '15%', '100%'], [p.r - aw, p.t - ah - g, '85%', '100%'],
    [p.r + g, p.t + p.h * .12, '0%', '50%'], [p.l - aw - g, p.t + p.h * .12, '100%', '50%'], [cx - aw / 2, p.b + g, '50%', '0%'], [p.l, p.b + g, '15%', '0%']]; };
const D = ESC.director({ escena, evita: [$('.mp-txt')], compas: 3300, posAviso,
  pulso: (x, y, c, s) => { const a = ANCLAS.find(a => a.el === s.el); if (a && !a.fija) pulso(a, c); } });

const ease = t => 1 - Math.pow(1 - t, 3);
let corre = false, raf = 0, t0 = 0, pausadoEn = 0;
function frame(now) {
  if (!t0) t0 = now;
  const t = now - t0;
  intro = Math.min(1, t / 1600);
  // deriva lenta de cámara (unos grados) + lo que pida el ratón
  const deriva = Math.sin(t / 9000) * .07;
  yaw += ((yawObj + deriva) - yaw) * .05; pitch += (pitchObj - pitch) * .05;
  situa(yaw, pitch + (1 - ease(intro)) * .32, dist * (1 + (1 - ease(intro)) * .06));
  tierra.scale.z = islas.scale.z = .15 + .85 * ease(Math.min(1, t / 1300));
  for (const a of ANCLAS) {
    const vis = a.el.getClientRects().length > 0;
    a.g.visible = vis && !a.fija && !!a.el.querySelector('.pz.ve'); // sin pieza, sin disco
    const k = a.t ? Math.min(1, (now - a.t) / 1800) : 1;
    a.som.material.opacity = vis ? .9 * ease(Math.min(1, t / 900)) : 0;
    a.brillo.material.opacity = (1 - k) * .55;
    a.aro.material.opacity = .22 + (1 - k) * .5;
  }
  for (let i = pulsos.length - 1; i >= 0; i--) { const o = pulsos[i], k = (now - o.t) / 1500; if (k < 0) continue; if (k >= 1) { scene.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); pulsos.splice(i, 1); continue; }
    o.m.scale.setScalar(1 + 2.6 * ease(k)); o.m.material.opacity = .6 * (1 - k); }
  colocaPiezas();
  renderer.render(scene, camera);
}
const bucle = now => { raf = requestAnimationFrame(bucle); frame(now); };

/* Ratón: la cámara acompaña un poco (paralaje de verdad: las piezas siguen a su punto) */
if (!quieto && matchMedia('(hover:hover) and (pointer:fine)').matches)
  escena.closest('.mp').addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); yawObj = ((e.clientX - r.left) / r.width - .5) * .12; pitchObj = PITCH - ((e.clientY - r.top) / r.height - .5) * .05; }, { passive: true });

const pintaQuieto = () => { situa(yaw, pitch, dist); tierra.scale.z = islas.scale.z = 1; for (const a of ANCLAS) { a.g.visible = a.el.getClientRects().length > 0 && !a.fija; a.som.material.opacity = .9; a.aro.material.opacity = .3; } colocaPiezas(); renderer.render(scene, camera); };
new ResizeObserver(() => { if (encuadra() && !corre) pintaQuieto(); }).observe(cv);

encuadra();
if (quieto) { intro = 1; pintaQuieto(); }
else { situa(0, PITCH + .32, dist * 1.06); colocaPiezas(); renderer.render(scene, camera); }
requestAnimationFrame(() => {
  escena.classList.add('f-listo');
  D.monta();
  if (quieto) return;
  window.MP.vigila(mapa, on => {
    corre = on; D.corre(on);
    if (on) { if (pausadoEn) t0 += performance.now() - pausadoEn; raf = requestAnimationFrame(bucle); }
    else { cancelAnimationFrame(raf); pausadoEn = performance.now(); }
  });
});
