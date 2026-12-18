/* Generado por nucleo/construir.py: no editar aquí */
(() => {
const MINIAPPS = {};
/* Núcleo de las MiniApps: utilidades que comparten todas. Se empaqueta junto a cada pinta.js en un solo ámbito
   (ver nucleo/construir.py), así que todo lo de aquí se usa directamente: esc, coma, mil, metros, icoOf, evento… */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const coma = (x, d = 1) => x.toFixed(d).replace('.', ',');
const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const metros = m => m >= 1000 ? `${(m / 1000).toFixed(1).replace('.0', '').replace('.', ',')} km` : `${Math.round(m)} m`;
const g1 = m => Math.floor(m * 10 + 0.5 + 1e-9) / 10;  // así redondea Google (41 de 41 fichas)
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DIAS_L = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const ico = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

/* Paleta para categorías (tipos de negocio…) y su tono oscuro, para texto blanco legible encima */
const COL = ['#3A5BFF', '#FF2E88', '#03A08E', '#E0A200', '#7A4DFF', '#FF7A1A'];
const COL_O = { '#3A5BFF': '#2440C9', '#FF2E88': '#C4106A', '#03A08E': '#03685C', '#E0A200': '#855800', '#7A4DFF': '#5B2FD6', '#FF7A1A': '#B04500' };  // mismo tono, oscuro: texto blanco legible
const anchoTexto = (() => { let c; return t => { c = c || document.createElement('canvas').getContext('2d'); c.font = '600 10.5px "Google Sans Flex", system-ui, sans-serif'; return c.measureText(t).width; }; })();

/* Icono reconocible de cada tipo de negocio (iconos.js, Lucide) */
const icoOf = (of, t = 16) => `<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONOS || {})[of] || (window.ICONOS || {})._ || ''}</svg>`;

/* Iconos de acción (Lucide), para botones y enlaces de contacto */
const ICO = {
  web: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  google: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  dir: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  tel: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>'
};
const icoA = (k, t = 18) => `<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
/* Teléfono español legible: 657 60 25 81 */
const telBonito = t => t.replace(/^\+34\s?/, '').replace(/\s/g, '').replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');

/* Medición: un nombre de evento por interacción («filtro:barberías», «ficha:Estilo Noor»).
   En los elementos tocables basta data-evento="…" (lo recoge medir.js al hacer clic); lo que no es un clic, con evento(). */
const evento = n => { try { window.pdEvento && window.pdEvento(n); } catch (e) { /* sin medidor (en local): nada */ } };


/* Logo de Plan Despegue con la P y la D de colores (mismo código que la brújula) */
function logo() {
  if (!window.LETRAS) return;
  const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], F = 'Google Sans Flex', W = 500;
  const pinta = () => document.querySelectorAll('[data-logo]').forEach(el => {
    el.innerHTML = `${LETRAS.paint('P', F, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 })}lan ${LETRAS.Dp(F, W, { c: C, top: 'no', ang: 70, chip: 'palo' })}espegue`;
  });
  document.fonts.load(`${W} 100px '${F}'`).then(pinta).catch(() => {});
}


/* ==== aliados ==== */
/* MiniApp «Mapa de aliados»: pinta el componente con los datos de un negocio (aliados/datos.py).
   Usa las utilidades del núcleo (nucleo/util.js), que se empaquetan en el mismo ámbito. */
/* Etiqueta corta de un oficio: se quita la palabra genérica y queda la que lo distingue
   («escuelas de artes marciales» → «artes marciales», «tiendas de ropa de hombre» → «ropa de hombre») */
const corta = p => {
  if (p.length <= 16) return p;
  const q = p.replace(/^(tiendas?|escuelas?|centros?|estudios?|clínicas?|academias?|salones?) de /i, '');
  return q.length <= 18 ? q : q.split(' ')[0];
};

const dondeMaps = a => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.nombre}, ${a.dir}, Tres Cantos`)}`;

MINIAPPS.aliados = {
  nombre: 'Mapa de aliados', formato: 'Mapa', color: 'agua',
  subtitulo: d => `Negocios bien valorados cerca de ti que atienden a tu mismo cliente: ${d.cliente}.`,
  icono: ico('<path d="M12 21s-6-5.5-6-11a6 6 0 1 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>'),
  fuente: d => `Negocios de Tres Cantos en Google · ${d.fecha} · distancias en línea recta`,
  leer: 'Solo salen negocios con 4★ o más en Google.',
  pinta(el, d) {
    const tipos = d.afines.filter(([k]) => d.aliados.some(a => a.of === k));
    const col = Object.fromEntries(tipos.map(([k], i) => [k, COL[i % COL.length]]));
    const R = d.radio, paso = R > 1000 ? 100 : 50, min = Math.min(R, 200);
    let filtro = null, sel = null, dist = R, fijo = false, ultVis = [];
    const pasos = [R / 4, R / 2, R * 3 / 4, R];
    /* Escala del mapa (Alex: «muchos puntos en el medio y los márgenes vacíos»):
       · se ajusta al más lejano que se ve (M), no a la distancia elegida;
       · raíz cuadrada: separa los de cerca, junta los de lejos; nadie pisa el «Tú» (r0);
       · óvalo: usa todo el ancho (RX) y el alto (RY). La dirección es la real y cada anillo marca su distancia real. */
    const og = document.body.classList.contains('og');
    const RX = og ? 196 : 166, RY = og ? 66 : 98, r0 = .16;  // en la vista previa: mapa a lo ancho, libre arriba (logo) y abajo (título)
    let M = R;
    const escala = v => { M = Math.max(100, Math.max(...v.map(a => a.m), 0) * 1.04); };
    // anillos en distancias redondas: la mayor que cabe, y las que quedan cerca de su mitad y su cuarto
    const REDONDAS = [50, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000];
    const anillosDe = () => { const top = REDONDAS.filter(r => r <= M).pop() || 50, cerca = x => REDONDAS.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a);
      return [...new Set([cerca(top / 4), cerca(top / 2), top])]; };
    // los rótulos de los anillos van en la diagonal con menos negocios
    const rincon = v => [[1, -1], [-1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => [sx, sy, v.filter(a => Math.sign(pos(a)[0]) === sx && Math.sign(pos(a)[1]) === sy).length]).sort((a, b) => a[2] - b[2])[0];
    const rad = m => r0 + (1 - r0) * Math.sqrt(Math.min(m, M) / M);
    const pos = a => { const h = Math.hypot(a.x, a.y) || 1, f = rad(a.m); return [a.x / h * f * RX, -a.y / h * f * RY]; };
    el.innerHTML = `<div class="al-barra"><label for="al-r">Hasta <b data-k="dist"></b></label><input type="range" id="al-r" min="${min}" max="${R}" step="${paso}" value="${R}" aria-label="Distancia máxima"></div>
      <div class="chips al-tipos" role="group" aria-label="Tipo de negocio" data-k="chips"></div>
      <div class="al-mapa"><svg viewBox="-176 -108 352 216" role="img" aria-label="Mapa de negocios aliados alrededor de tu puerta"><g data-k="svg"></g><g pointer-events="none" class="al-tu"><circle class="al-pulso" r="8" fill="#3A5BFF"/><circle class="al-pulso al-pulso2" r="8" fill="#3A5BFF"/><circle r="8" fill="#10223A" stroke="#fff" stroke-width="2.5"/><text y="-13" text-anchor="middle" font-size="12" font-weight="700" fill="#10223A" stroke="#fff" stroke-width="2.5" paint-order="stroke">Tú</text></g></svg></div>
      <div class="al-l" data-k="lista"></div>
      <div class="al-hoja" data-k="hoja" role="dialog" aria-label="Ficha del negocio" hidden></div>`;
    const draw = () => {
      const cerca = d.aliados.filter(a => a.m <= dist);
      if (filtro && !cerca.some(a => a.of === filtro)) filtro = null;
      if (sel !== null && d.aliados[sel].m > dist) sel = null;
      el.querySelector('[data-k="dist"]').textContent = metros(dist);
      el.querySelector('[data-k="chips"]').innerHTML = `<button type="button" class="chip al-tipo" data-t="" data-evento="filtro:todos" aria-pressed="${!filtro}"><i style="background:#10223A"></i>Todos<small>${cerca.length}</small></button>` +
        tipos.map(([k, p]) => { const n = cerca.filter(a => a.of === k).length; return `<button type="button" class="chip al-tipo" data-t="${esc(k)}" data-evento="${esc('filtro:' + corta(p))}" aria-pressed="${filtro === k}"${n ? '' : ' disabled'}><span class="al-ic" style="color:${col[k]}">${icoOf(k, 15)}</span>${esc(corta(p))}<small>${n}</small></button>`; }).join('');
      const vis = cerca.filter(a => !filtro || a.of === filtro); ultVis = vis;
      if ((sel === null || !vis.includes(d.aliados[sel])) && vis.length) sel = d.aliados.indexOf(vis.reduce((x, y) => y.m < x.m ? y : x));
      escala(vis);
      const anillos = anillosDe(), [sx, sy] = rincon(vis);
      if (og) el.querySelector('svg').setAttribute('viewBox', '-206 -108 412 216');
      el.querySelector('[data-k="svg"]').innerHTML =
        anillos.map(m => { const f = rad(m); return `<g pointer-events="none"><ellipse rx="${f * RX}" ry="${f * RY}" fill="none" stroke="#C9D3DE" stroke-dasharray="2 3" stroke-width=".6"/>${og ? '' : `<text x="${sx * (f * RX * .71 + 2)}" y="${sy * (f * RY * .71 + 2) + (sy > 0 ? 9 : 0)}" text-anchor="${sx > 0 ? 'start' : 'end'}" font-size="11" fill="#556579" stroke="#fff" stroke-width="3" paint-order="stroke">${metros(m)}</text>`}</g>`; }).join('') +
        vis.map(a => { const i = d.aliados.indexOf(a); return `<circle data-i="${i}" data-evento="${esc('ficha:' + a.nombre)}" cx="${pos(a)[0]}" cy="${pos(a)[1]}" r="${sel === i ? 8 : 6}" fill="${col[a.of]}" stroke="${sel === i ? '#10223A' : '#fff'}" stroke-width="1.4" style="cursor:pointer"><title>${esc(a.nombre)}</title></circle>`; }).join('') +
etiqueta();
      const clave = vis.map(a => d.aliados.indexOf(a)).join(','), L = el.querySelector('[data-k="lista"]');
      if (L.dataset.clave === clave) {  // mismos negocios: solo cambia el marcado, con transición suave
        L.querySelectorAll('.al-f').forEach(f => f.classList.toggle('on', +f.dataset.i === sel));
      } else {
        L.dataset.clave = clave;
        L.innerHTML = vis.length ? vis.map(a => { const i = d.aliados.indexOf(a); return `<button type="button" class="al-f${sel === i ? ' on' : ''}" data-i="${i}" data-evento="${esc('ficha:' + a.nombre)}"><span class="al-ic al-ic-f" style="color:${col[a.of]};background:${col[a.of]}1A">${icoOf(a.of, 16)}</span><span class="t"><b>${esc(a.nombre)}</b><small>${esc(a.oficio)}</small></span><span class="n">${coma(a.nota)}★<em>${metros(a.m)}</em></span></button>`; }).join('') : '<p class="vacio">Ninguno tan cerca. Amplía la distancia.</p>';
      }
      hoja();
    };
    function hoja() {  // ficha del negocio tocado: sube desde abajo
      const H = el.querySelector('[data-k="hoja"]');
      if (!fijo || sel === null) { H.classList.remove('on'); return; }
      const a = d.aliados[sel], andando = Math.max(1, Math.round(a.m * 1.3 / 80));
      H.innerHTML = `<button type="button" class="al-cerrar" data-cerrar data-evento="cerrar ficha" aria-label="Cerrar">×</button>
        <div class="al-h-cab"><span class="al-ic al-ic-f" style="color:${col[a.of]};background:${col[a.of]}1A">${icoOf(a.of, 20)}</span>
        <div><b>${esc(a.nombre)}</b><small>${esc(a.oficio)}</small></div></div>
        <div class="al-h-datos"><span><b>${coma(a.nota)}★</b> ${mil(a.resenas)} reseñas</span><span><b>${metros(a.m)}</b> · unos ${andando} min andando</span></div>
        <div class="al-h-con">
          ${a.dir ? `<a href="${esc(dondeMaps(a))}" target="_blank" rel="noopener" data-evento="${esc('direccion:' + a.nombre)}">${icoA('dir', 17)}<span>${esc(a.dir)}</span></a>` : ''}
          ${a.tel ? `<a href="tel:${esc(a.tel.replace(/\s/g, ''))}" data-evento="${esc('llamar:' + a.nombre)}">${icoA('tel', 17)}<span>${esc(telBonito(a.tel))}</span></a>` : ''}
          ${a.mail ? `<a href="mailto:${esc(a.mail)}" data-evento="${esc('correo:' + a.nombre)}">${icoA('mail', 17)}<span>${esc(a.mail)}</span></a>` : ''}
        </div>
        <div class="al-h-bot">${a.web ? `<a href="${esc(a.web)}" target="_blank" rel="noopener" data-evento="${esc('web:' + a.nombre)}">${icoA('web')}Su web</a>` : ''}<a href="${esc(a.maps)}" target="_blank" rel="noopener" data-evento="${esc('google:' + a.nombre)}">${icoA('google')}Ficha en Google</a></div>`;
      H.hidden = false; requestAnimationFrame(() => H.classList.add('on'));
    }
    function etiqueta() {
      if (sel === null || document.body.classList.contains('og')) return '';
      const a = d.aliados[sel], [x, y] = pos(a);
      const nom = a.nombre.length > 22 ? a.nombre.slice(0, 21) + '…' : a.nombre;
      const tw = anchoTexto(nom), w = tw + 32, lx = Math.max(-172, Math.min(172 - w, x - w / 2));
      let abajo = y > 0 ? y + 11 <= 88 : y - 28 < -106, ly = abajo ? y + 11 : y - 28;
      // el «Tú» (punto y palabra) ocupa x∈[-22,22], y∈[-28,10]: si la etiqueta lo pisa, se aparta hacia fuera
      if (lx < 22 && lx + w > -22 && ly < 10 && ly + 18 > -28) ly = abajo ? 13 : -49;  // la etiqueta va hacia fuera (lejos del «Tú»), salvo que se salga del mapa
      return `<g pointer-events="none" class="al-burbuja" style="transform-origin:${x}px ${y}px"><line x1="${x}" y1="${y}" x2="${Math.max(lx + 6, Math.min(lx + w - 6, x))}" y2="${ly + (abajo ? 0 : 18)}" stroke="${COL_O[col[a.of]] || col[a.of]}" stroke-width="1.2"/>
        <rect x="${lx}" y="${ly}" width="${w}" height="18" rx="9" fill="${COL_O[col[a.of]] || col[a.of]}"/>
        <g transform="translate(${lx + 7} ${ly + 3}) scale(.5)" color="#fff">${(window.ICONOS || {})[a.of] ? `<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICONOS[a.of]}</g>` : ""}</g><text x="${lx + 24}" y="${ly + 12.8}" text-anchor="start" font-size="10.5" font-weight="600" fill="#fff">${esc(nom)}</text>
        <circle cx="${x}" cy="${y}" r="8.5" fill="${col[a.of]}" stroke="#fff" stroke-width="2.5"/></g>`;
    }
    el.querySelector('#al-r').addEventListener('input', e => { dist = +e.target.value; draw(); });
    el.querySelector('#al-r').addEventListener('change', e => evento('distancia:' + metros(+e.target.value)));
    // con la ficha abierta, tocar fuera de ella la cierra (no solo la ×)
    document.addEventListener('click', e => {
      if (!fijo || e.target.closest('.al-hoja,[data-i],[data-t]')) return;
      fijo = false; draw();
    });
    el.addEventListener('click', e => {
      if (e.target.closest('[data-cerrar]')) { fijo = false; draw(); return; }
      const t = e.target.closest('[data-t]'); if (t) { filtro = t.dataset.t || null; sel = null; fijo = false; draw(); return; }
      const p = e.target.closest('[data-i]'); if (p) { sel = +p.dataset.i; fijo = true; draw(); el.querySelector(`.al-f[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
    draw();
    // El mapa se mueve solo: cada 2 s marca otro negocio al azar; al tocar uno, se queda fijo
    if (!document.body.classList.contains('og') && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      setInterval(() => {
        if (fijo || document.hidden || ultVis.length < 2) return;
        const otros = ultVis.filter(a => d.aliados.indexOf(a) !== sel);
        sel = d.aliados.indexOf(otros[Math.floor(Math.random() * otros.length)]); draw();
      }, 2000);
  }
};

window.MINIAPPS = MINIAPPS; window.MINI = { esc, logo };
})();
