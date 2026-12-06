(() => {
const D = window.PD, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const at = (k, v) => v ? ` ${k}="${esc(v)}"` : '';
const H = v => at('data-hueco', v), R = v => at('data-relleno', v);
const eur = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const abajo = (n, k) => Math.floor(n / k) * k;
const invitado = document.documentElement.classList.contains('invitado');
const q = new URLSearchParams(location.search);
const PUBLICADA = false;
const A = D.accion;

/* Volver a su propuesta */
/* Si llega desde su propuesta, se vuelve a ella; si no, atrás en el historial */
const ref = document.referrer && /\/propuesta\//.test(document.referrer) ? document.referrer : '';
const volver = ref || '#portada';
$$('[data-volver]').forEach(a => a.href = volver);
document.addEventListener('click', e => { const v = e.target.closest('[data-volver]'); if (v && !ref && history.length > 1) { e.preventDefault(); history.back(); } });

/* La D de colores (LETRAS.icon, sin tocar letras.js): un trazo por frente */
const CUT = [[93, 122], [22, 47.5], [47.5, 70], [70, 93]];
const icono = () => LETRAS.icon(C, CUT);
$$('[data-icono]').forEach(el => el.innerHTML = icono());
$('#indice-d').innerHTML = icono();

/* Piezas reales */
const movil = (id, alt, cls = '') => `<div class="movil ${cls}"><div class="movil-pant"><img src="img/trabajos/movil-${id}.webp" alt="${esc(alt)}" width="560" height="2872" loading="lazy" decoding="async"></div></div>`;
const ficha = (id, rotulo, cuerpo) => {
  const n = D.negocios[id];
  return `<figure class="ficha"><figcaption class="rotulo">${rotulo}</figcaption><div class="ficha-c">
    <img class="ficha-f" src="img/piezas/fotos-${id}.webp" alt="Fotos de ${esc(n.n)}, sacadas de su web" width="720" height="400" loading="lazy" decoding="async">
    <div class="ficha-t"><b>${esc(n.n)}</b><span>${esc(n.s)} · ${esc(n.l)}</span>${cuerpo}</div></div></figure>`;
};
const hecho = `<ul class="ficha-l"><li>Horario puesto</li><li>Servicios puestos</li><li>Enlace a tu web</li></ul>`;
const prueba = (src, alt, w, h, cls = '') => `<figure class="prueba ${cls}"><img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`;
const TAM = { tarjeta: [1024, 373], cartel: [608, 823], 'cartel-atril': [984, 682] };
const impresa = (id, tipo) => {
  const n = D.negocios[id], [w, h] = TAM[tipo];
  const alt = tipo === 'cartel' ? `Prueba de imprenta del cartel A3 de ${n.n}` : tipo === 'tarjeta' ? `Prueba de imprenta de la tarjeta de ${n.n}: anverso y reverso, 85 × 55 mm` : `Prueba de imprenta del cartel A3 y del atril con QR de ${n.n}`;
  return prueba(`img/piezas/${tipo}-${id}.webp`, alt, w, h, `prueba-${tipo}`);
};

/* Portada: la ficha que asoma junto al móvil */
$('#ficha-portada').innerHTML = ficha('flor', '', hecho).replace('<figcaption class="rotulo"></figcaption>', '');

/* 2 · Despegue 2026: un solo reloj para toda la página (fecha real de cierre) */
const CIERRE = new Date(D.accion.cierreISO).getTime();
const dos = n => String(n).padStart(2, '0');
const reloj = () => {
  const ms = Math.max(0, CIERRE - Date.now()), s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sg = s % 60;
  $$('[data-reloj="corto"]').forEach(el => el.textContent = ms ? `${d} d ${dos(h)} h ${dos(m)} min` : 'cerrado');
  $$('[data-reloj="dias"]').forEach(el => el.textContent = ms ? (d ? `${d} días` : `${h} horas`) : 'cerrado');
  $$('[data-reloj="grande"]').forEach(el => { const b = el.querySelectorAll('b'); [d, dos(h), dos(m), dos(sg)].forEach((v, i) => b[i].textContent = v); });
  return ms;
};
reloj(); const relojT = setInterval(() => { if (!reloj()) clearInterval(relojT); }, 1000);

/* 3 · Qué incluye el Plan */
const P = D.plan, F = Object.fromEntries(D.frentes.map(f => [f.id, f]));
const et = id => `<p class="frente-et"><i></i>${F[id].donde}</p>`;
$('#frentes').innerHTML = `
<article class="frente frente-web" id="f-web" style="--c:var(--azul);--t:var(--azul-t);--i:0">
  <div class="frente-txt">${et('web')}<h3>${P.web.titulo}</h3><p>${P.web.texto}</p>
</div>
  <div class="frente-pz"${R(D.negociosRelleno)}>${movil('flor', 'La web de Floristería Verde en un móvil', 'pasa-sola')}</div>
</article>
<article class="frente" id="f-google" style="--c:var(--agua);--t:var(--agua-t);--i:1">
  ${et('google')}<h3>${P.google.titulo}</h3><p>${P.google.texto}</p>
  <div class="frente-pz"${R(D.negociosRelleno)}>${ficha('flor', 'Así queda tu ficha en Google', hecho)}</div>
</article>
<article class="frente" id="f-local" style="--c:var(--rosa);--t:var(--rosa-t);--i:2">
  ${et('local')}<h3>${P.local.titulo}</h3><p>${P.local.texto}</p>
  <div class="frente-pz"${R(D.negociosRelleno)}>${impresa('flor', 'cartel-atril')}<p class="pie-pz">Cartel A3 y atril con QR · prueba de imprenta</p></div>
</article>
<article class="frente" id="f-mano" style="--c:var(--amar);--t:var(--amar-t);--i:3">
  ${et('mano')}<h3>${P.mano.titulo}</h3><p>${P.mano.texto}</p>
  <div class="frente-pz"${R(D.negociosRelleno)}>${impresa('flor', 'tarjeta')}<p class="pie-pz">Tarjeta de 85 × 55 mm · anverso y reverso</p></div>
</article>`;
$('#crece').innerHTML = `<p class="crece-t"><span class="crece-mas" aria-hidden="true">+</span><span><b>${D.crece.t}</b> ${D.crece.d}</span></p><ul class="crece-l"${R(D.crece.relleno)}>${D.crece.chips.map(c => `<li>${c}</li>`).join('')}</ul>`;
/* En móvil, las cuatro tarjetas van en carrusel: «1 de 4» y cuatro puntos que se pueden pulsar */
const fr = $('#frentes'), frs = $$('.frente');
fr.insertAdjacentHTML('afterend', `<div class="fr-ind" id="fr-ind"><span class="fr-n" aria-live="polite">Desliza · <b>1</b> de ${frs.length}</span><span class="fr-puntos">${frs.map((f, i) => `<button type="button" aria-label="Tarjeta ${i + 1}: ${esc(D.frentes[i].donde)}" style="--c:${D.frentes[i].color}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</span></div>`);
const frB = $$('#fr-ind button');
frB.forEach((b, i) => b.addEventListener('click', () => fr.scrollTo({ left: frs[i].offsetLeft - frs[0].offsetLeft, behavior: quieto ? 'auto' : 'smooth' })));
let frT; fr.addEventListener('scroll', () => { cancelAnimationFrame(frT); frT = requestAnimationFrame(() => {
  const k = Math.round(fr.scrollLeft / (frs[1].offsetLeft - frs[0].offsetLeft));
  frB.forEach((b, i) => i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  $('#fr-ind b').textContent = k + 1;
}); }, { passive: true });

/* 4 · Cómo funciona */
const PS = D.pasos;
const revisa = `<ul class="revisa"><li>Fotos</li><li>Horario</li><li>Reseñas</li><li>Web</li></ul>`;
$('#pasos').innerHTML = `
<div class="paso-pz pz1"${R(D.negociosRelleno)}>${ficha('argania', 'Lo que analizamos de tu ficha de Google', revisa)}</div>
<div class="paso-pz pz2"${R(D.negociosRelleno)}>${movil('argania', 'La web de Horno Argania en un móvil', 'movil-paso')}</div>
${PS.map((p, i) => `<div class="paso p${i + 1}"><span class="paso-n">0${i + 1}</span><h3>${p.n}</h3><p${H(p.hueco)}>${p.t}</p></div>`).join('')}`;

/* 5 · Así queda en cada negocio */
const tabs = $('#neg-tabs'), panel = $('#neg-panel');
$('#ambito').outerHTML = `<p class="ambito"${H(D.ambitoHueco)}>${D.ambito}</p>`;
tabs.innerHTML = D.sectores.map((s, i) => `<button role="tab" type="button" id="tab-${s.id}" aria-controls="neg-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${s.t}</button>`).join('');
let secAct = 0, negAct = 0, negT = null;
const escena = id => {
  const n = D.negocios[id];
  return `<div class="escena"${R(D.negociosRelleno)}>
    <div class="esc-movil" style="--i:0">${movil(id, `La web de ${n.n} en un móvil`)}</div>
    <div class="esc-ficha" style="--i:1">${ficha(id, 'Así queda su ficha en Google', hecho)}</div>
    <div class="esc-impresa esc-${n.pieza}" style="--i:2">${impresa(id, n.pieza)}<p class="pie-pz">${n.pieza === 'cartel' ? 'Cartel A3 · prueba de imprenta' : 'Tarjeta de 85 × 55 mm · anverso y reverso'}</p></div>
  </div>`;
};
const pieNeg = (s, k) => {
  const n = D.negocios[s.negocios[k]], tot = s.negocios.length;
  return `<div class="neg-pie"><p><b>${esc(n.n)}</b> · ${esc(n.s)} · ${esc(n.l)}</p>
    <a href="${esc(n.web)}" target="_blank" rel="noopener">Ver su web<span class="sr"> (se abre en otra pestaña)</span> <span aria-hidden="true">↗</span></a>
    ${tot > 1 ? `<div class="neg-pag"><button type="button" data-mueve="-1" aria-label="Negocio anterior">‹</button><span>${k + 1} de ${tot}</span><button type="button" data-mueve="1" aria-label="Negocio siguiente">›</button></div>` : ''}</div>`;
};
const ponNeg = (si, k, anim) => {
  const s = D.sectores[si];
  secAct = si; negAct = (k + s.negocios.length) % s.negocios.length;
  tabs.querySelectorAll('button').forEach(b => { const on = +b.dataset.i === si; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  panel.setAttribute('aria-labelledby', `tab-${s.id}`);
  const pon = () => {
    panel.innerHTML = escena(s.negocios[negAct]) + pieNeg(s, negAct);
    if (document.body.classList.contains('maqueta')) numera();
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('sale')));
  };
  if (!anim || quieto) return pon();
  panel.classList.add('sale'); clearTimeout(negT); negT = setTimeout(pon, 300);
};
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b && +b.dataset.i !== secAct) ponNeg(+b.dataset.i, 0, true); });
tabs.addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const n = (secAct + (e.key === 'ArrowRight' ? 1 : D.sectores.length - 1)) % D.sectores.length;
  tabs.querySelectorAll('button')[n].focus(); ponNeg(n, 0, true);
});
panel.addEventListener('click', e => { const b = e.target.closest('[data-mueve]'); if (b) ponNeg(secAct, negAct + +b.dataset.mueve, true); });

/* 6 · Precios: todo sale de la tabla de piezas, con IVA */
const I = D.IVA, pz = D.piezas, nivelIdx = { pista: 0, vuelo: 1, altura: 2 };
const suma = hasta => pz.filter(p => nivelIdx[p.nivel] <= hasta).reduce((a, p) => a + p.mercado, 0) * I;
const vueloSep = suma(1);
const web = pz.find(p => p.id === 'web'), webDesde = abajo(web.mercado * I, 50), webHasta = abajo(web.hasta * I, 100);
const [NP, NV, NA] = D.niveles;
const fuentesA = `<span class="enlace-hueco"${H(D.fuentesHueco)}>Ver las fuentes, con su fecha</span>`;

/* Comparación sobria, después de los niveles: la web, la ficha y lo pequeño agrupado (tarjetas, logo y atril) */
const precioPz = p => p.hasta ? `desde ${eur(webDesde)} €` : `${eur(Math.floor(p.mercado * I))} €`;
const peq = pz.filter(p => p.grupo === 'mano'), peqT = Math.floor(peq.reduce((a, p) => a + p.mercado, 0) * I);
const filasC = [...pz.filter(p => nivelIdx[p.nivel] <= 1 && !p.grupo).map(p => ({ t: p.t, de: p.de, pr: precioPz(p), h: p.id === 'web' ? D.pistaHueco : '' })), { t: D.grupo.t, de: D.grupo.de, pr: `${eur(peqT)} €` }];
$('#compara').innerHTML = `<table class="t-compara">
  <caption>Cada pieza de Vuelo encargada por separado, con IVA</caption>
  <thead><tr><th scope="col">Pieza</th><th scope="col" class="tc-f">Tarifa de</th><th scope="col">Por separado</th></tr></thead>
  <tbody>${filasC.map(f => `<tr${H(f.h)}><th scope="row">${f.t}</th><td class="tc-f">${f.de}</td><td>${f.pr}</td></tr>`).join('')}</tbody>
  <tfoot><tr><th scope="row" colspan="2">Todo por separado</th><td>más de ${eur(abajo(vueloSep, 100))} €</td></tr>
  <tr class="tc-vuelo"${R(D.nivelesRelleno)}><th scope="row" colspan="2">En Vuelo, todo junto</th><td>${NV.precio} €</td></tr></tfoot>
</table>
<p class="t-fuentes">Todos los precios llevan el IVA: a las tarifas, publicadas sin IVA, les hemos sumado el 21 %. ${D.fuentesFecha} ${fuentesA}</p>`;
/* En escritorio se ve abierta; en móvil va plegada para no alargar la página */
$('#porque').outerHTML = `<p class="porque"${H(D.ritmoHueco)}>Cuesta menos porque preparamos muchos negocios a la vez con el mismo equipo y el mismo método: no hay reuniones ni visitas.</p>`;

$('#niv-sub').innerHTML = `IVA incluido. <span${H(D.pagoHueco)}>Un solo pago.</span>`;
$('#aviso-sel').innerHTML = `<p class="aviso-t">¿Estás en Despegue 2026? Tu web tiene su propio precio.</p>
  <a class="solo-i" href="${esc(volver)}" data-volver>Volver a mi web <span aria-hidden="true">→</span></a>`;
const waTxt = n => `Hola, estoy interesado en el plan ${n}.`;
const boton = (n, cls, txt) => D.contacto.whatsapp
  ? `<a class="${cls}" href="https://wa.me/${D.contacto.whatsapp}?text=${encodeURIComponent(waTxt(n))}" target="_blank" rel="noopener">${txt}</a>`
  : `<a class="${cls}" href="#contacto"${H(`${D.contacto.waHueco}: abrirá WhatsApp con «${waTxt(n)}»`)}>${txt}</a>`;
$('#lista-niveles').innerHTML = D.niveles.map(n => {
  const dest = !!n.destaca;
  const pedir = dest
    ? `${boton(n.nombre, 'btn', `Pedir ${n.nombre}`)}`
    : boton(n.nombre, 'btn-texto niv-pedir', `<span>Pedir ${n.nombre}</span><span aria-hidden="true">→</span>`);
  const cuerpo = `${n.previo ? `<p class="niv-previo">${n.previo}</p>` : ''}
    <ul class="niv-lista">${n.incluye.map((x, k) => `<li${n.huecoInc && k === n.incluye.length - 1 ? H(n.huecoInc) : ''}>${x}</li>`).join('')}</ul>`;
  return `<article class="nivel niv-${n.id}${dest ? ' niv-dest' : ''}"${R(D.nivelesRelleno)}>
    ${dest ? `<p class="niv-badge">${n.destaca}</p>` : ''}
    <div class="niv-cab"><h3>${n.nombre}</h3>
    <p class="niv-precio">${n.precio}<span> €</span></p>
    <p class="niv-iva">IVA incl. · <span${H(D.pagoHueco)}>pago único</span></p></div>
    <p class="niv-para">${n.para}</p>
    <div class="niv-cuerpo" id="cuerpo-${n.id}">${cuerpo}</div>
    ${dest ? pedir : `<div class="niv-acc"><button class="niv-ver" type="button" aria-expanded="false" aria-controls="cuerpo-${n.id}">Ver qué incluye</button>${pedir}</div>`}
  </article>`;
}).join('');
$('#lista-niveles').addEventListener('click', e => {
  const b = e.target.closest('.niv-ver'); if (!b) return;
  const ab = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', ab); b.closest('.nivel').classList.toggle('abierto', ab);
});
const ok = '<svg viewBox="0 0 20 20" aria-label="Incluido" role="img"><path d="M5 10.5l3.2 3L15 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('#tabla-env').innerHTML = `<table><caption class="sr">Qué incluye cada nivel</caption><thead><tr><th scope="col">Qué incluye cada nivel</th>${D.niveles.map(n => `<th scope="col">${n.nombre}</th>`).join('')}</tr></thead>
${D.tablaFrentes.map(g => `<tbody><tr class="t-grupo"><th scope="rowgroup" colspan="4">${g.frente}</th></tr>${g.filas.map(f => `<tr><th scope="row">${f[0]}</th>${f.slice(1).map(v => `<td>${v ? ok : '<span class="sr">No incluido</span><span aria-hidden="true">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}
<tfoot><tr><th scope="row">Precio, IVA incluido</th>${D.niveles.map(n => `<td><b>${n.precio} €</b></td>`).join('')}</tr></tfoot></table>`;
const K = D.contacto;
const tel = () => K.telefono ? `<a href="tel:${K.telefono}">${esc(K.telefono)}</a>` : `<span${H(K.telHueco)}>${K.telVisible}</span>`;
$('#letra').innerHTML = `<h3>Sin letra pequeña</h3><ul class="checks">${D.letraPequena.map(l => `<li${H(l.hueco)}>${l.t}</li>`).join('')}</ul>`;
/* Junto a los botones de los niveles: quién contesta y cuándo (Antonio y Carmen no llegan al final) */
const wa = '<svg class="wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.2-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.6c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.4.9 1.3 1.8 2.3 2.3l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.4c0 .4-.2.8-.6 1-1.5.7-4.4-.6-6-2.9-.9-1.3-1.1-2.7-.6-3.8z" fill="currentColor"/></svg>';
$('#niv-hablar').innerHTML = `${wa}<p>Los botones abren WhatsApp. ¿Prefieres llamar? ${tel()}.</p>`;
$('#nav-tel').innerHTML = `¿Prefieres hablarlo? ${tel()}`;

/* 7 · Quién hay detrás y la cita */
const E = D.equipo, Ct = D.cita;
const c300 = E.cifras[0];
$('#detras-in').innerHTML = `<div class="detras-txt"><p class="antetitulo">Quién hay detrás</p><h2 id="h-detras">Un equipo de agencia, para negocios de barrio.</h2>
  <p class="detras-p">${E.texto}</p>
  <p class="detras-p"${H(E.oficioHueco)}>${E.oficio}</p>
  <p class="firma"${H(E.firmaHueco)}>${E.firma}</p></div>
  <div class="comprueba">
    <p class="comprueba-t">Comprueba quiénes somos, fuera de esta web</p>
    <ul class="comprueba-l">${E.comprueba.map(c => `<li><span class="comprueba-a enlace-hueco"${H(c.hueco)}><span>${c.t}</span><span aria-hidden="true">↗</span></span></li>`).join('')}</ul>
    <p class="comprueba-legal"${H(E.legalHueco)}>${E.legal}</p>
    <p class="comprueba-300"${H(c300.hueco)}><b>${c300.n}</b> ${c300.t}</p>
  </div>`;
/* La banda de la cita solo sale con una cita real, con negocio, barrio y permiso */
if (Ct.real) $('#detras').insertAdjacentHTML('afterend', `<section class="sec sec-noche cita-banda" id="cita" aria-label="Lo que dice un cliente"><div class="env"><figure class="cita"><blockquote><p>«${Ct.t}»</p></blockquote><figcaption>${Ct.a}</figcaption></figure></div></section>`);

/* 8 · Preguntas */
const preg = (p, i) => `<details${p.soloV === true ? ' class="solo-v"' : p.soloI ? ' class="solo-i"' : ''}${p.abierta ? ' open' : ''}${H(p.hueco)}${R(p.relleno)}><summary><span>${p.q}</span></summary><div class="resp"><p>${p.a}${typeof p.soloV === 'string' ? `<span class="solo-v">${p.soloV}</span>` : ''}</p>${p.extra ? `<p class="resp-hueco"${H(p.extra)}>[Por qué tu web tiene un precio especial]</p>` : ''}</div></details>`;
/* Las cinco primeras a la vista; el resto, tras «Ver más preguntas» (la página no se alarga) */
const VIS = 4, resto = D.preguntas.length - VIS;
$('#lista-preg').innerHTML = D.preguntas.slice(0, VIS).map(preg).join('') +
  `<div class="preg-mas" id="preg-mas" hidden>${D.preguntas.slice(VIS).map(preg).join('')}</div>`;
$('#lista-preg').insertAdjacentHTML('afterend', `<button class="preg-ver" id="preg-ver" type="button" aria-expanded="false" aria-controls="preg-mas">Ver ${resto} preguntas más</button>`);
$('#preg-ver').addEventListener('click', e => { const m = $('#preg-mas'); m.hidden = false; e.currentTarget.remove(); m.querySelector('summary').focus(); if (document.body.classList.contains('maqueta')) numera(); });

/* 9 · Contacto y pie */
const bWa = K.whatsapp ? `<a class="btn" href="https://wa.me/${K.whatsapp}" target="_blank" rel="noopener">Escribir por WhatsApp</a>` : `<span class="btn"${H(K.waHueco)}>Escribir por WhatsApp</span>`;
const bTel = K.telefono ? `<a class="btn btn-borde" href="tel:${K.telefono}">Llamar</a>` : `<span class="btn btn-borde"${H(K.telHueco)}>Llamar</span>`;
$('#contacto-in').innerHTML = `<h2 id="h-cont">¿Prefieres hablarlo con alguien?</h2><p class="quien"${H(K.quienHueco)}>${K.quien}</p>
  <div class="acciones">${bWa}${bTel}</div><ul class="promesas">${K.promesas.map(p => `<li>${p}</li>`).join('')}</ul>
  <div class="cont-legal"><p${H(D.legal.hueco)}>${D.legal.texto}</p><p class="cont-claves">${K.claves}</p></div>`;
const L = D.legal;
$('#pie-in').innerHTML = `<div class="pie-a"><span class="logo pie-logo" data-logo="nombre">Plan Despegue</span>
  <p class="pie-frase">${D.marca.frase}</p><p class="copy">© 2026 Plan Despegue</p></div>
  <nav class="pie-nav" aria-label="Pie"><p class="pie-t">La página</p><ul><li><a href="#despegue">Despegue 2026</a></li><li><a href="despegue-2026/">Qué es Despegue 2026</a></li><li><a href="#plan">El Plan</a></li><li><a href="#precios">Precios</a></li><li><a href="#preguntas">Preguntas</a></li><li><a href="apuntes/">Apuntes del Plan</a></li><li><a href="aplicar/">Programa 50 %</a></li><li><a href="#contacto">Hablar con nosotros</a></li></ul></nav>
  <div class="pie-nav"><p class="pie-t">Datos y condiciones</p><ul>${L.enlaces.map(e => `<li><span class="enlace-hueco"${H(e.hueco)}>${e.t}</span></li>`).join('')}</ul></div>`;

/* Logo pintado con la letra real: la P y la D de colores */
const FONT = 'Google Sans Flex', W = 500;
const Dp = () => LETRAS.Dp(FONT, W, { c: C, top: 'no', ang: 70, chip: 'palo' });
const Pg = () => LETRAS.paint('P', FONT, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 });
const pintaLogos = () => $$('[data-logo]').forEach(el => { el.innerHTML = el.dataset.logo === 'd' ? Dp() : `${Pg()}lan ${Dp()}espegue`; });
document.fonts.load(`${W} 100px '${FONT}'`).then(pintaLogos).catch(() => {});

/* Huecos: numerados en rosa y en una lista. ?limpio no se abre mientras quede uno */
const numera = () => {
  const hs = $$('[data-hueco],[data-relleno]').filter(el => el.offsetParent !== null || el.closest('details'));
  $$('[data-n]').forEach(el => el.removeAttribute('data-n'));
  hs.forEach((el, i) => el.setAttribute('data-n', i + 1));
  let d = $('#huecos');
  if (!d) { d = document.createElement('details'); d.className = 'huecos'; d.id = 'huecos'; document.body.appendChild(d); }
  const bloq = q.has('limpio') ? ' · ?limpio bloqueado' : '';
  d.innerHTML = `<summary>Maqueta · ${hs.length} datos por confirmar${bloq}</summary><ol>${hs.map(el => `<li>${el.dataset.relleno ? '<small>Relleno</small> ' + esc(el.dataset.relleno) : esc(el.dataset.hueco)}</li>`).join('')}</ol>`;
};
const hayHuecos = $$('[data-hueco],[data-relleno]').length > 0;
if (!PUBLICADA && (!q.has('limpio') || hayHuecos)) { document.body.classList.add('maqueta'); numera(); }
ponNeg(0, 0, false);

/* Cabecera: línea al bajar y menú en móvil */
const cab = $('#cab');
addEventListener('scroll', () => cab.classList.toggle('con-linea', scrollY > 8), { passive: true });
const mb = $('#menu-btn'), nav = $('#nav');
const cierra = () => { mb.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-abierto'); };
mb.addEventListener('click', () => { const ab = mb.getAttribute('aria-expanded') !== 'true'; mb.setAttribute('aria-expanded', ab); document.body.classList.toggle('menu-abierto', ab); });
nav.addEventListener('click', e => { if (e.target.closest('a')) cierra(); });
addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); });

/* Movimiento: todo se para con reduced-motion o con el botón de pausa */
const vista = (el, fn, opt = { threshold: .3 }) => {
  if (!el) return;
  if (quieto || !('IntersectionObserver' in window)) return fn(el);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opt);
  io.observe(el);
};
const dentro = el => el.classList.add('dentro');
$$('.frente').forEach(el => vista(el, dentro, { threshold: .2 }));
vista($('.revisa'), dentro, { threshold: .8 });
$$('.crece').forEach(el => vista(el, dentro, { threshold: .6 }));
vista($('.frente-web .movil'), dentro, { threshold: .4 });

const pausa = $('#pausa');
pausa.addEventListener('click', () => { const p = document.body.classList.toggle('parado'); pausa.setAttribute('aria-pressed', p); });

/* Portada: la captura larga entra después de cargar y baja sola, despacio */
const imgP = $('#img-portada');
addEventListener('load', () => {
  if (quieto) return;
  const largo = new Image(); largo.decoding = 'async'; largo.src = imgP.dataset.largo;
  largo.decode().then(() => { imgP.height = 2872; imgP.src = largo.src; imgP.closest('.movil').classList.add('pasa-sola', 'dentro'); }).catch(() => {});
});

/* «Ya tengo mi propuesta»: para quien la tiene pero no llega desde ella */
const ya = $('#ya-tengo'), yaTxt = $('#ya-txt');
if (ya) { const ponYa = ab => { ya.setAttribute('aria-expanded', ab); yaTxt.hidden = !ab; };
  ya.addEventListener('click', () => ponYa(ya.getAttribute('aria-expanded') !== 'true'));
  $$('[data-ya]').forEach(a => a.addEventListener('click', () => ponYa(true))); }

/* La captura de la portada solo corre mientras se ve (y empieza arriba del todo) */
if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => imgP.closest('.movil').classList.toggle('fuera', !e.isIntersecting))).observe($('.escaparate'));

/* Botón fijo en móvil: aparece al pasar la portada; se esconde en Precios y en Contacto,
   y también cuando un título de sección o el final de un bloque pasa por su franja (abajo) */
const fijos = [$('#fijo'), $('#fijo-i')];
const zonas = { portada: true, despegue: false, precios: false, contacto: false, cierre: false };
const enBanda = new Set();
const ponFijo = () => fijos.forEach(f => f.classList.toggle('ver', !zonas.portada && !zonas.despegue && !zonas.precios && !zonas.contacto && !zonas.cierre && !enBanda.size));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { es.forEach(e => zonas[e.target.id] = e.isIntersecting); ponFijo(); });
  ['portada', 'despegue', 'precios', 'contacto', 'cierre'].forEach(id => io.observe(document.getElementById(id)));
  $$('main>section').forEach(sec => { const f = document.createElement('i'); f.className = 'fin'; f.setAttribute('aria-hidden', 'true'); sec.appendChild(f); });
  const vigila = $$('main h2, main .antetitulo, .cita figcaption, .fin, main .btn, main .btn-texto, main .ya-btn');
  let bio = null;
  const banda = () => {
    if (bio) bio.disconnect(); enBanda.clear();
    bio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? enBanda.add(e.target) : enBanda.delete(e.target)); ponFijo(); },
      { rootMargin: `-${Math.max(0, innerHeight - 90)}px 0px 0px 0px` });
    vigila.forEach(el => bio.observe(el));
  };
  banda();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(banda, 200); }, { passive: true });
}
})();
