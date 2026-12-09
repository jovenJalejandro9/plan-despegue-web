/* Catálogo de componentes del mapa (N): las piezas reales y los avisos que salen hoy.
   Los avisos de cada negocio se copian de n/n.js (MATERIAL, ANON, TARJ) y piezas.js (TIPOS, USOS). */
(() => {
const { pieza, avisoHTML, FR } = window.ESC;
const W = { movil: 150, ficha: 240, web: 230, atril: 150, tarjeta: 220, post: 210, marca: 230 };
const NOM = { flor: 'Floristería Verde', cuba: 'La Cuba 3C', argania: 'Argania', sabuesos: 'Socias y Sabuesos', dulce: 'Dulce Carolina', optica: 'Óptica Chacel', vet: 'Veterinaria 2000', auto: 'Autoescuela Tres Cantos', agua: 'Agua y Gas', arco: 'Arco Reflejo', bluebird: 'Bluebird & BlueMath', motor: 'Motorpasion', ovc: 'OVC Bikes' };
const USO = { navidad: 'Ofertas de Navidad', resena: 'Reseñas', carta: 'Carta', whatsapp: 'Pedidos por WhatsApp', cita: 'Citas', encargo: 'Encargos' };
const PIEZAS = [
  ['Web', 'web', '#3A5BFF', 'La web del negocio, en ordenador (13) y en móvil.', ['web', ...['sabuesos','cuba','argania','dulce','optica','vet','auto','agua','arco','bluebird','motor','ovc'].map(i => 'web:' + i), 'movil:flor', 'movil:sabuesos', 'movil:dulce', 'movil:optica', 'movil:vet']],
  ['Google', 'google', '#31D2BE', 'Su ficha de Google, con fotos y botones.', ['ficha:flor', 'ficha:cuba', 'ficha:argania', 'ficha:sabuesos', 'ficha:dulce', 'ficha:optica', 'ficha:vet', 'ficha:auto']],
  ['Local · carteles con QR', 'local', '#FF2E88', 'Atriles para el mostrador o el escaparate, cada uno con un uso.', ['atril:flor-navidad', 'atril:flor-resena', 'atril:cuba-carta', 'atril:argania-whatsapp', 'atril:sabuesos-cita', 'atril:dulce-encargo']],
  ['Local · tarjetas de visita', 'local', '#FF2E88', 'Solo la cara del logo.', ['flor', 'cuba', 'argania', 'sabuesos', 'dulce', 'optica', 'vet', 'auto', 'agua', 'arco', 'bluebird', 'motor', 'ovc'].map(i => 'tarjeta:' + i)],
  ['Redes', 'redes', '#FFC21A', 'Un post de Instagram con su marca.', ['post:flor']],
  ['Marca', 'marca', '#3A5BFF', 'Logo, colores y letras.', ['marca:flor']]
];
const nombrePieza = s => {
  const [t, id = 'flor'] = s.split(':'), [n, uso] = id.split('-');
  return { web: 'Web en ordenador', movil: 'Web en móvil', ficha: 'Ficha de Google', atril: 'Cartel con QR' + (uso ? ' · ' + USO[uso] : ''), tarjeta: 'Tarjeta de visita', post: 'Post de Instagram', marca: 'Lámina de marca' }[t] + ' — ' + (t === 'web' ? NOM[s.split(':')[1] || 'flor'] : NOM[n] || n);
};
const AVISOS = [
  ['Google', 'google', [
    ['Te han encontrado', 'Buscaban «floristería cerca de mí»', 'lupa'], ['Nueva reseña ★★★★★', '«El mejor pan del barrio»', 'estrella'],
    ['Llamada desde Google', 'Hace un momento', 'telefono'], ['Ficha de Google actualizada', 'Horario, fotos y teléfono al día', 'check'],
    ['Te han llamado', 'Desde tu tarjeta de visita', 'telefono']]],
  ['Web', 'web', [
    ['Tu web, publicada', 'Lista en el móvil y en el ordenador', 'check'], ['Han visitado tu web', 'Desde tu ficha de Google', 'web'],
    ['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa'], ['Cita reservada', 'Martes, 10:30, desde tu web', 'calendario'],
    ['Te han escrito por WhatsApp', '«¿Me lo preparas para hoy?»', 'mensaje'], ['Pedido por WhatsApp', '«Dos hogazas para mañana»', 'mensaje'],
    ['Tarta encargada', 'Para el sábado, 12 personas', 'bolsa'], ['Han escaneado tu tarjeta', 'El QR lleva a tu web', 'qr']]],
  ['Local', 'local', [
    ['Han escaneado tu QR', 'Desde el escaparate', 'qr'], ['Han visto tus ofertas de Navidad', 'Desde el QR del escaparate', 'qr'],
    ['Han abierto tu carta', 'Mesa 4, hace un momento', 'qr'], ['Tu atril con QR, listo', 'Para el mostrador del local', 'qr'],
    ['Tus tarjetas, listas', 'Anverso y reverso, con tu QR', 'tarjeta']]],
  ['Redes', 'redes', [['Te han escrito por Instagram', '«¿Hacéis envíos?»', 'mensaje'], ['Nuevo post en Instagram', 'Con tu marca, listo para publicar', 'foto']]],
  ['Marca', 'marca', [['Tu marca, lista', 'Logo, colores y letras para todo', 'pincel'], ['Tarjetas en el mostrador', 'Con tu marca y tu QR', 'tarjeta']]]
];
const CLAVE = 'pd-catalogo-mapa';
const sel = new Set(JSON.parse(localStorage.getItem(CLAVE) || '[]'));
const cat = document.getElementById('cat');
const item = (id, nombre, extra, vis) => {
  const lab = document.createElement('label'); lab.className = 'ct-it';
  lab.innerHTML = `<div class="ct-vis"></div><div class="ct-pie"><input type="checkbox" value="${id}"${sel.has(id) ? ' checked' : ''}><span><b>${nombre}</b>${extra ? `<small>${extra}</small>` : ''}</span></div>`;
  lab.querySelector('.ct-vis').append(vis);
  return lab;
};
PIEZAS.forEach(([t, f, c, d, L]) => {
  const s = document.createElement('section'); s.className = 'ct-sec'; s.style.setProperty('--c', c);
  s.innerHTML = `<h2><i></i>Piezas · ${t}</h2><p>${d}</p><div class="ct-grid"></div>`;
  const g = s.querySelector('.ct-grid');
  L.forEach((spec, i) => {
    let el;
    if (spec.startsWith('web')) { const wid = spec.split(':')[1] || 'flor'; el = document.createElement('figure'); el.className = 'pz pz-web'; el.innerHTML = `<div class="pz-obj nw-ven"><img src="../n/img/web-${wid}.webp" alt="" width="902" height="611" loading="lazy"></div>`; }
    else el = pieza(spec, i);
    el.classList.add('ve'); el.style.setProperty('--w', W[spec.split(':')[0]] + 'px');
    g.append(item('pieza:' + spec, nombrePieza(spec), '', el));
  });
  cat.append(s);
});
AVISOS.forEach(([t, f, L]) => {
  const s = document.createElement('section'); s.className = 'ct-sec'; s.style.setProperty('--c', FR[f][1]);
  s.innerHTML = `<h2><i></i>Avisos · ${t}</h2><p>Las notificaciones pequeñas que salen junto a las piezas o solas.</p><div class="ct-grid ct-av"></div>`;
  const g = s.querySelector('.ct-grid');
  L.forEach(a => { const d = document.createElement('div'); d.innerHTML = avisoHTML(a, f); g.append(item('aviso:' + a[0] + ' · ' + a[1], a[0], a[1], d.firstElementChild)); });
  cat.append(s);
});
const cuenta = () => document.getElementById('cuenta').textContent = sel.size === 1 ? '1 elegido' : sel.size + ' elegidos';
const guarda = () => { localStorage.setItem(CLAVE, JSON.stringify([...sel])); cuenta(); };
cat.addEventListener('change', e => { const i = e.target; if (i.type !== 'checkbox') return; i.checked ? sel.add(i.value) : sel.delete(i.value); guarda(); });
const todas = v => document.querySelectorAll('.ct-it input').forEach(i => { i.checked = v; v ? sel.add(i.value) : sel.delete(i.value); });
document.getElementById('todo').onclick = () => { todas(true); guarda(); };
document.getElementById('nada').onclick = () => { todas(false); guarda(); };
const ok = Object.assign(document.createElement('div'), { className: 'ct-ok' }); document.body.append(ok);
document.getElementById('copiar').onclick = async () => {
  const txt = 'Componentes elegidos para el mapa:\n' + [...sel].map(s => '- ' + s.replace(/^pieza:/, 'Pieza: ').replace(/^aviso:/, 'Aviso: ')).join('\n');
  try { await navigator.clipboard.writeText(txt); ok.textContent = 'Copiado: pégamelo en el chat'; } catch { ok.textContent = 'No se pudo copiar'; }
  ok.classList.add('ve'); setTimeout(() => ok.classList.remove('ve'), 2200);
};
cuenta();
})();
