(() => {
const D = window.PD, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const at = (k, v) => v ? ` ${k}="${esc(v)}"` : '';
const H = v => at('data-hueco', v), R = v => at('data-relleno', v);
const eur = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const invitado = document.documentElement.classList.contains('invitado');
const q = new URLSearchParams(location.search);
const PUBLICADA = true;
const A = D.accion;

/* Volver a su propuesta */
/* Si llega desde su propuesta, se vuelve a ella; si no, atrás en el historial */
const ref = document.referrer && /\/propuesta\//.test(document.referrer) ? document.referrer : '';
const volver = ref || '#portada';
$$('[data-volver]').forEach(a => a.href = volver);
document.addEventListener('click', e => { const v = e.target.closest('[data-volver]'); if (v && !ref && history.length > 1) { e.preventDefault(); history.back(); } });

/* La D de colores (LETRAS.icon, sin tocar letras.js): un trazo por frente */
const CUT = [[93, 122], [22, 47.5], [47.5, 70], [70, 93]];
/* 8-dic: la D de todas las pastillas es la D del logo (decidida), no el icono */
const icono = () => LETRAS.Dp('Google Sans Flex', 500, { c: C, top: 'no', ang: 70, chip: 'palo' });
const pintaIconos = () => { $$('[data-icono]').forEach(el => el.innerHTML = icono()); const i = $('#indice-d'); if (i) i.innerHTML = icono(); };
document.fonts.load("500 100px 'Google Sans Flex'").then(pintaIconos).catch(pintaIconos);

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
/* La tarjeta como objeto: anverso y, al segundo, se da la vuelta sola (tocándola vuelve a girar) */
const naipe = id => {
  const n = D.negocios[id];
  return `<figure class="naipe"><button class="naipe-c" type="button" aria-pressed="false" aria-label="Tarjeta de ${esc(n.n)}: dar la vuelta">
    <img class="na" src="img/piezas/tarjeta-${id}-a.webp" alt="Anverso de la tarjeta de ${esc(n.n)}" width="880" height="570" decoding="async">
    <img class="nr" src="img/piezas/tarjeta-${id}-r.webp" alt="Reverso de la tarjeta de ${esc(n.n)}" width="880" height="570" decoding="async">
  </button></figure>`;
};


/* 2 · Despegue Negocio Local: un solo reloj para toda la página (fecha real de cierre) */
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

/* 3 · Qué incluye el Plan: rejilla de tarjetas al estilo de Stripe (reglas en estudio/stripe-bento/NOTAS.md).
   Fila 1: web (2) + Google (1) · fila 2: redes, marca y mostrador · fila 3: el estudio (3).
   Se mueven tres, cada una a su manera: los avisos de la ficha (bucle lento), las barras del estudio (al entrar, una vez)
   y el vídeo del atril. El resto, quietas. Todo se para fuera de pantalla y con reduced-motion. */
const P = D.plan, F = Object.fromEntries(D.frentes.map(f => [f.id, f])), AV = D.avisosPlan, EM = D.estudioMuestra;
const et = (id, t) => `<p class="bc-et"><i></i>${t || F[id].donde}</p>`;
const bcTxt = (id, extra = '', t) => `<div class="bc-txt">${et(id, t)}<h3>${P[id].titulo}</h3>${extra}</div>`;
const IC = {
  lupa: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l5 5"/>',
  web: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  mensaje: '<path d="M4 5.5h16v10H9l-5 4z"/>'
};
const aviso = ([t, d, i], cls = '') => `<div class="bc-av ${cls}"><span class="bc-av-i"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg></span><span class="bc-av-t"><b>${t}</b><small>${d}</small></span></div>`;
const n = D.ejemplo;
const IG = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M4 5.5h16v10H9l-5 4z"/></svg><svg viewBox="0 0 24 24"><path d="M20 4L3 11l7 2 2 7z"/></svg>';
const MES = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const maxT = EM.terminos[0][1], maxM = Math.max(...EM.meses);
const miles = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
$('#frentes').innerHTML = `
<article class="bc bc-2 bc-web" id="f-web" style="--c:var(--azul);--t:var(--azul-t)">
  ${bcTxt('web', `<a class="btn-texto bc-abrir" href="${n.web}">Abrir la web de ejemplo <span aria-hidden="true">→</span></a>`)}
  <div class="bc-vis">${D.piezasImg.web}</div>
</article>
<article class="bc bc-google" id="f-google" style="--c:var(--agua);--t:var(--agua-t)">
  ${bcTxt('google')}
  <div class="bc-vis">
    <div class="bc-avisos" aria-hidden="true">${AV.google.map((a, i) => aviso(a, i ? '' : 'es')).join('')}</div>
    <figure class="bc-ficha"><img src="img/olivo/fotos-olivo.webp" alt="Fotos de ${esc(n.n)}: su fachada con el rótulo, el salón por dentro y un balayage" width="720" height="400" loading="lazy" decoding="async">
      <figcaption><b>${esc(n.n)}</b><span>${n.nota} <span class="bc-est" role="img" aria-label="${n.nota} de 5 estrellas">★★★★★</span> (${n.resenas}) · ${esc(n.s)}</span><span>${esc(n.l)}</span>
      <span class="bc-bts" aria-hidden="true"><i>Llamar</i><i>Cómo llegar</i><i>Web</i></span></figcaption></figure>
  </div>
</article>
<article class="bc bc-redes" id="f-redes" style="--c:var(--amar);--t:var(--amar-t)">
  ${bcTxt('redes')}
  <div class="bc-vis"${R(P.redes.relleno)}>
    <figure class="bc-post"><div class="ig-c"><img src="img/olivo/avatar-olivo.webp" alt="" width="160" height="160" loading="lazy" decoding="async"><b>${n.ig}</b></div>
      <img class="ig-img" src="img/olivo/post-olivo-600.webp" alt="Post de Instagram de ${esc(n.n)}: una clienta de perfil con su melena cobriza, con el sello de la peluquería" width="600" height="600" loading="lazy" decoding="async">
      <div class="ig-a" aria-hidden="true">${IG}</div><p class="ig-p"><b>${n.ig}</b> ${AV.post}</p></figure>
    ${aviso(AV.redes, 'bc-av-redes')}
  </div>
</article>
<article class="bc bc-marca" id="f-mano" style="--c:var(--tinta);--t:var(--gris)">
  ${bcTxt('mano')}
  <div class="bc-vis"><img class="bc-lamina" src="img/olivo/marca-olivo.webp" alt="Lámina de marca de ${esc(n.n)}: logotipo, versión en negativo, símbolo de hoja y peine, sus cuatro colores con sus códigos, sus dos letras y el rótulo de la fachada" width="780" height="1240" loading="lazy" decoding="async"></div>
</article>
<article class="bc bc-local" id="f-local" style="--c:var(--rosa);--t:var(--rosa-t)">
  ${bcTxt('local')}
  <div class="bc-vis atril"><div class="atril-v">
    ${quieto ? '' : `<video muted loop playsinline preload="none" poster="img/atril-olivo/poster.webp" aria-label="Un móvil escanea el atril de ${esc(n.n)} y abre, por turnos, la página para dejar una reseña, sus trabajos y un WhatsApp con la cita ya escrita"><source src="img/atril-olivo/atril.webm" type="video/webm"><source src="img/atril-olivo/atril.mp4" type="video/mp4"></video>`}
    <img class="atril-quieta" src="img/atril-olivo/atril-mesa.webp" alt="El atril de ${esc(n.n)} sobre el mostrador de la peluquería, con su QR" width="1024" height="1223" loading="lazy" decoding="async">
  </div></div>
</article>
<article class="bc bc-3 bc-estudio" id="f-estudio" style="--c:var(--tinta);--t:var(--gris)">
  ${bcTxt('estudio', `<a class="btn-texto" href="estudio-muestra/">Ver un estudio de muestra <span aria-hidden="true">→</span></a>`, 'Tu estudio')}
  <div class="bc-vis">
    <div class="em-hoja" data-em>
      <div class="em-tabs" role="tablist" aria-label="Vistas del estudio">
        <button type="button" role="tab" aria-selected="true" data-em-t="0"><i>01</i> Mercado</button>
        <button type="button" role="tab" aria-selected="false" data-em-t="1"><i>02</i> Competencia</button>
        <button type="button" role="tab" aria-selected="false" data-em-t="2"><i>03</i> Diseño</button>
      </div>
      <div class="em-panes">
        <div class="em-pane es" data-em-p="0">
          <div class="em-g">
            <div class="em-t"><p class="em-et">Búsquedas al mes</p><p class="em-n">${EM.total}</p>
              <ul class="em-b">${EM.terminos.map(([t, v], i) => `<li style="--d:${[0, 60, 110, 150, 180][i]}ms"><span>«${t}»</span><b>${miles(v)}</b><i><s style="--v:${(v / maxT).toFixed(3)}"></s></i></li>`).join('')}</ul></div>
            <div class="em-t em-tm"><p class="em-et">Picos de demanda</p>
              <div class="em-m">${EM.meses.map((v, i) => `<span class="${EM.picos[i] ? 'pico' : ''}" style="--h:${(v / maxM).toFixed(3)};--d:${Math.round(240 + 420 * Math.sqrt(i / 11))}ms"><i></i><small>${MES[i]}</small>${EM.picos[i] ? `<b>${EM.picos[i]}</b>` : ''}</span>`).join('')}</div></div>
          </div>
        </div>
        <div class="em-pane" data-em-p="1">
          <div class="em-comp">
            <div class="em-comp-top"><p class="em-et">En tu zona</p><p class="em-n">${EM.competencia.total}</p></div>
            <ul class="em-rk">${EM.competencia.lista.map(([nom, nota, res, tu]) => `<li class="${tu ? 'tu' : ''}"><span><b>${nom}</b>${tu ? '<em>Tú</em>' : ''}</span><span class="em-rk-m">★ ${nota} · ${res}</span><i><s style="--v:${(res / 212).toFixed(3)}"></s></i></li>`).join('')}</ul>
            <p class="em-gap"><span>Oportunidad</span>${EM.competencia.brecha}</p>
          </div>
        </div>
        <div class="em-pane" data-em-p="2">
          <div class="em-g em-dis">
            <div class="em-t"><p class="em-et">Colores sacados de tu local</p>
              <ul class="em-col">${EM.diseno.paleta.map(([nom, hex, de, img]) => `<li><span class="em-col-f"><img src="img/olivo/color-${img}.webp" alt="" width="88" height="88" loading="lazy" decoding="async"><i style="background:${hex}"></i></span><b>${nom}</b><small>${de}</small></li>`).join('')}</ul>
              <figure class="em-web"><img src="img/olivo/web-pc-poster.webp" alt="La portada de la web de ${esc(n.n)} con esos colores y esas letras" width="768" height="480" loading="lazy" decoding="async"><figcaption>Así quedan en tu web</figcaption></figure></div>
            <div class="em-t"><p class="em-et">Letras con un porqué</p>
              <ul class="em-let">${EM.diseno.letras.map(([fam, cls, muestra, por]) => `<li><p class="${cls}">${muestra}</p><small><b>${fam}</b> · ${por}</small></li>`).join('')}</ul></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</article>`;
/* Estudio: alterna suavemente entre Mercado, Competencia y Diseño cuando está en pantalla (y responde a clic) */
{ const em = $('[data-em]');
  if (em) {
    const tbs = [...em.querySelectorAll('[data-em-t]')], pns = [...em.querySelectorAll('[data-em-p]')];
    let k = 0, t = 0, tocado = false;
    const pon = i => {
      k = i % tbs.length;
      tbs.forEach((b, j) => b.setAttribute('aria-selected', j === k));
      pns.forEach((p, j) => p.classList.toggle('es', j === k));
    };
    tbs.forEach((b, i) => b.addEventListener('click', () => { tocado = true; clearInterval(t); t = 0; pon(i); }));
    const on = () => { if (!tocado && !t) t = setInterval(() => { if (!document.hidden) pon(k + 1); }, 4800); };
    const off = () => { clearInterval(t); t = 0; };
    if (!quieto && 'IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on() : off()), { threshold: .35 }).observe(em);
  }
}
/* Lo que se mueve solo corre mientras se ve (y nunca con reduced-motion) */
const enVista = (el, on, off) => { if (!el || quieto || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on() : off()), { threshold: .25 }).observe(el); };
/* Portada: palabra rotatoria (dinero · tiempo · esfuerzo), pausada si se para el movimiento o sale de pantalla */
{ const g = $('[data-gira]');
  if (g) {
    const ws = [...g.querySelectorAll('b')]; let k = 0, t = 0;
    const paso = () => {
      if (document.hidden || document.body.classList.contains('parado')) return;
      const a = ws[k]; a.classList.remove('es'); a.classList.add('sale');
      setTimeout(() => a.classList.remove('sale'), 340);
      k = (k + 1) % ws.length; ws[k].classList.add('es');
    };
    enVista($('#portada'), () => { if (!t) t = setInterval(paso, 2400); }, () => { clearInterval(t); t = 0; });
  }
}
/* Ficha: los dos avisos se relevan cada 4,5 s */
{ const avs = $$('#f-google .bc-av'); let k = 0, t = 0;
  const paso = () => { if (document.hidden) return; const a = avs[k]; a.classList.remove('es'); a.classList.add('sale'); setTimeout(() => a.classList.remove('sale'), 700); k = (k + 1) % avs.length; avs[k].classList.add('es'); };
  enVista($('#f-google'), () => { if (!t) t = setInterval(paso, 4500); }, () => { clearInterval(t); t = 0; }); }
/* Atril y web en PC + móvil: los vídeos solo corren mientras se ven (y nunca con reduced-motion) */
{ const v = $('#f-local video'); if (v) enVista(v, () => v.play().catch(() => {}), () => v.pause()); }
{ const vs = $$('#f-web video');
  if (vs.length) {
    if (quieto) vs.forEach(v => v.remove());
    else enVista($('#f-web'), () => vs.forEach(v => v.play().catch(() => {})), () => vs.forEach(v => v.pause()));
  }
}

/* 4 · Cómo funciona */
const PS = D.pasos;
/* una ilustración por paso (img/como/paso-N, decorativas); estilos y animación sutil en como.css */
const ilu = n => `<figure class="paso-ilu"><img src="img/como/paso-${n}.webp" srcset="img/como/paso-${n}.webp 1x, img/como/paso-${n}@2x.webp 2x" width="480" height="320" alt="" loading="lazy" decoding="async"></figure>`;
$('#pasos').innerHTML = PS.map((p, i) => `<div class="paso p${i + 1}">${ilu(i + 1)}<span class="paso-n">0${i + 1}</span><h3>${p.n}</h3><p${H(p.hueco)}>${p.t}</p></div>`).join('');
{ const cm = $('#como');
  if (cm && !quieto && 'IntersectionObserver' in window) {
    cm.classList.add('anim-listo');
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) cm.classList.add('dentro'); }), { threshold: .18 }).observe(cm);
  }
}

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
    <div class="esc-impresa esc-${n.pieza}" style="--i:2">${n.pieza === 'tarjeta' ? naipe(id) : impresa(id, n.pieza)}<p class="pie-pz">${n.pieza === 'cartel' ? 'Cartel A3 · prueba de imprenta' : 'Su tarjeta, diseñada y lista para imprimir · tócala para darle la vuelta'}</p></div>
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
    const c = panel.querySelector('.naipe-c');
    if (c) {
      c.addEventListener('click', () => c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'));
      if (!quieto) setTimeout(() => { if (c.isConnected && c.getAttribute('aria-pressed') === 'false') c.setAttribute('aria-pressed', 'true'); }, 1400);
    }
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

/* 6 · Precios: todo sale de la tabla de piezas, importes sin IVA */
/* Solo comparamos el diseño que se entrega. Las tarifas de imprenta y los
   soportes físicos se conservan en las fuentes, fuera de esta suma. */
const referencias = D.niveles.map((nivel, i) => {
  const incluidos = D.niveles.slice(0, i + 1).map(n => n.id);
  const piezas = D.piezas.filter(p => incluidos.includes(p.nivel) && (p.soloDiseno ?? p.mercado) > 0);
  const total = piezas.reduce((suma, p) => suma + (p.soloDiseno ?? p.mercado), 0);
  return { nivel, piezas, importe: eur(total) + ' €' };
});
const desglose = $('#contraste-det');
const selectorPlan = $('.cd-planes');
selectorPlan.innerHTML = D.niveles.map(n => `<button type="button" data-plan="${n.id}" aria-controls="compara">${n.nombre}</button>`).join('');
function compararPlan(id) {
  const { nivel, piezas, importe } = referencias.find(r => r.nivel.id === id);
  for (const b of selectorPlan.children) b.setAttribute('aria-pressed', b.dataset.plan === id);
  $('#comparacion-plan').textContent = `Unos ${importe} por separado. Con Plan Despegue, ${nivel.precio} €.`;
  $('#compara').innerHTML = `<table class="t-compara">
    <caption>Tarifas de referencia para ${nivel.nombre}, sin IVA</caption>
    <thead><tr><th scope="col">Pieza</th><th scope="col" class="tc-f">Tarifa de</th><th scope="col">Precio</th></tr></thead>
    <tbody>${piezas.map(p => `<tr${p.id === 'web' ? H(D.pistaHueco) : ''}>
      <th scope="row">${p.unidad ? (p.mercado / p.unidad) + ' ' + p.t.toLowerCase() : p.t}</th>
      <td class="tc-f">${p.deDiseno || p.de}</td><td>${eur(p.soloDiseno ?? p.mercado)} €</td>
    </tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row" colspan="2">Agencia tradicional</th><td>≈ ${importe}</td></tr>
    <tr class="tc-vuelo"${R(D.nivelesRelleno)}><th scope="row" colspan="2"><span class="tc-marca">Plan ${nivel.nombre}</span></th><td>${nivel.precio} €</td></tr></tfoot>
  </table>
  <p class="t-fuentes">Estimación a partir del precio de una web a medida en una agencia pequeña${piezas.length > 1 ? ' y tarifas publicadas por pieza' : ''}. Solo sumamos los trabajos de la tabla, sin impresión ni soportes físicos. ${D.fuentesFecha} <a href="legal/fuentes.html#pieza-a-pieza">Ver las fuentes, con su fecha</a></p>`;
}
selectorPlan.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) compararPlan(b.dataset.plan);
});
$('#lista-niveles').addEventListener('click', e => {
  const enlace = e.target.closest('.niv-ref');
  if (!enlace || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  compararPlan(enlace.dataset.plan);
  desglose.open = true;
});
compararPlan(D.niveles.find(n => n.destaca)?.id || D.niveles[0].id);
if (location.hash === '#contraste-det') desglose.open = true;
/* Explicación que acompaña a las tarifas al abrir el desglose. */
$('#porque').outerHTML = `<p class="porque">Combinamos dirección de agencia con agentes de inteligencia artificial que ejecutan en horas lo que normalmente lleva semanas, sin reuniones ni visitas.</p>`;

$('#niv-sub').innerHTML = `<span${H(D.pagoHueco)}>Un solo pago.</span> Precios sin IVA.`;
$('#aviso-sel').innerHTML = `<a class="solo-i" href="${esc(volver)}" data-volver>Volver a mi web <span aria-hidden="true">→</span></a>`;
const waTxt = (n, esSusc) => esSusc ? `Hola, quiero información sobre ${n}.` : `Hola, estoy interesado en el plan ${n}.`;
const boton = (n, cls, txt, esSusc = false) => D.contacto.whatsapp
  ? `<a class="${cls}" href="https://wa.me/${D.contacto.whatsapp}?text=${encodeURIComponent(waTxt(n, esSusc))}" target="_blank" rel="noopener">${txt}</a>`
  : `<a class="${cls}" href="mailto:${D.contacto.correo}?subject=${encodeURIComponent((esSusc ? 'Información · ' : 'Plan ') + n)}&body=${encodeURIComponent(waTxt(n, esSusc))}">${txt}</a>`;
const fmtPrecio = (v, u) => { const [e, d] = String(v).split(','); return d ? `${e}<span>,${d} ${u}</span>` : `${e}<span> ${u}</span>`; };
$('#lista-niveles').innerHTML = referencias.map(({ nivel: n, importe }) => {
  const dest = !!n.destaca;
  const pedir = boton(n.nombre, dest ? 'btn niv-cta' : 'btn btn-borde niv-cta', `Elegir ${n.nombre}`);
  const cuerpo = `${n.previo ? `<p class="niv-previo">${n.previo}</p>` : ''}
    <ul class="niv-lista">${n.incluye.map((x, k) => `<li${n.huecoInc && k === n.incluye.length - 1 ? H(n.huecoInc) : ''}><span>${x}</span></li>`).join('')}</ul>`;
  return `<article class="nivel niv-${n.id}${dest ? ' niv-dest' : ''}"${R(D.nivelesRelleno)}>
    <div class="niv-top">
      <div class="niv-tit"><h3>${n.nombre}</h3>${dest ? `<span class="niv-badge">${n.destaca}</span>` : ''}</div>
      <p class="niv-para">${n.para}</p>
      <a class="niv-ref" data-plan="${n.id}" href="#contraste-det" aria-label="Agencia tradicional, unos ${importe}. Ver cómo se calcula la referencia de ${n.nombre}.">
        Agencia tradicional <strong>≈ ${importe}</strong>
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9v5m0-8v1.5"/></svg>
      </a>
      <div class="niv-pr"><p class="niv-precio">${fmtPrecio(n.precio, '€')}</p><p class="niv-iva">pago único</p></div>
      ${pedir}
    </div>
    <button class="niv-ver" type="button" aria-expanded="false" aria-controls="cuerpo-${n.id}">Ver qué incluye</button>
    <div class="niv-cuerpo" id="cuerpo-${n.id}">${cuerpo}</div>
  </article>`;
}).join('');
/* Crecemos contigo: la suscripción, en una banda bajo los niveles */
const SU = D.suscripcion;
$('#susc').innerHTML = `<div class="susc-in"${R(SU.relleno)}>
  <div class="susc-cab"><p class="susc-et"><span class="crece-mas" aria-hidden="true">+</span>Suscripción</p><h3>${SU.nombre}</h3><p class="susc-para">${SU.para}</p></div>
  <ul class="susc-l">${SU.incluye.map(x => `<li>${x}</li>`).join('')}</ul>
  <div class="susc-pr"><p class="niv-precio">${fmtPrecio(SU.precio, SU.unidad)}</p><p class="susc-nota">${SU.nota}</p>${boton(SU.nombre, 'btn btn-borde', `Quiero ${SU.nombre}`, true)}</div>
</div>`;
$('#lista-niveles').addEventListener('click', e => {
  const b = e.target.closest('.niv-ver'); if (!b) return;
  const ab = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', ab); b.closest('.nivel').classList.toggle('abierto', ab);
});
const ok = '<svg viewBox="0 0 20 20" aria-label="Incluido" role="img"><path d="M5 10.5l3.2 3L15 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('#tabla-env').innerHTML = `<table><caption class="sr">Qué incluye cada nivel</caption><thead><tr><th scope="col">Qué incluye cada nivel</th>${D.niveles.map(n => `<th scope="col">${n.nombre}</th>`).join('')}</tr></thead>
${D.tablaFrentes.map(g => `<tbody><tr class="t-grupo"><th scope="rowgroup" colspan="4">${g.frente}</th></tr>${g.filas.map(f => `<tr><th scope="row">${f[0]}</th>${f.slice(1).map(v => `<td>${v ? ok : '<span class="sr">No incluido</span><span aria-hidden="true">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}
<tfoot><tr><th scope="row">Precio (sin IVA)</th>${D.niveles.map(n => `<td><b>${n.precio}&nbsp;€</b></td>`).join('')}</tr></tfoot></table>`;
const K = D.contacto;
const tel = () => K.telefono ? `<a href="tel:${K.telefono}">${esc(K.telefono)}</a>` : `<span${H(K.telHueco)}>${K.telVisible}</span>`;

/* Junto a los botones de los niveles: quién contesta y cuándo (Antonio y Carmen no llegan al final) */
const wa = '<svg class="wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.2-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.6c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.4.9 1.3 1.8 2.3 2.3l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.4c0 .4-.2.8-.6 1-1.5.7-4.4-.6-6-2.9-.9-1.3-1.1-2.7-.6-3.8z" fill="currentColor"/></svg>';

if ($('#nav-tel')) $('#nav-tel').innerHTML = '';

/* 7 · Quién hay detrás y la cita */
const E = D.equipo, Ct = D.cita;
const c300 = E.cifras[0];
$('#detras-in').innerHTML = `<div class="detras-txt"><p class="antetitulo">Quién hay detrás</p><h2 id="h-detras">Un equipo de agencia, para negocios de barrio.</h2>
  <p class="detras-p">${E.texto}</p></div>
  <figure class="detras-arte" aria-hidden="true"><picture>
    <source srcset="img/detras/detras-quieto.svg" media="(prefers-reduced-motion: reduce)">
    <img src="img/detras/detras.svg" width="600" height="470" alt="" loading="lazy" decoding="async">
  </picture></figure>`;
/* La banda de la cita solo sale con una cita real, con negocio, barrio y permiso */
if (Ct.real) $('#detras').insertAdjacentHTML('afterend', `<section class="sec sec-noche cita-banda" id="cita" aria-label="Lo que dice un cliente"><div class="env"><figure class="cita"><blockquote><p>«${Ct.t}»</p></blockquote><figcaption>${Ct.a}</figcaption></figure></div></section>`);

/* 8 · Preguntas: todas las concisas a la vista (sin cajón oculto si caben en 6) */
const preg = (p, i) => `<details${p.soloV === true ? ' class="solo-v"' : p.soloI ? ' class="solo-i"' : ''}${p.abierta ? ' open' : ''}${H(p.hueco)}${R(p.relleno)}><summary><span>${p.q}</span></summary><div class="resp"><p>${p.a}${typeof p.soloV === 'string' ? `<span class="solo-v">${p.soloV}</span>` : ''}</p>${p.extra ? `<p class="resp-hueco"${H(p.extra)}>[Por qué tu web tiene un precio especial]</p>` : ''}</div></details>`;
const VIS = 6, resto = Math.max(0, D.preguntas.length - VIS);
$('#lista-preg').innerHTML = D.preguntas.slice(0, VIS).map(preg).join('') +
  (resto ? `<div class="preg-mas" id="preg-mas" hidden>${D.preguntas.slice(VIS).map(preg).join('')}</div>` : '');
if (resto) {
  $('#lista-preg').insertAdjacentHTML('afterend', `<button class="preg-ver" id="preg-ver" type="button" aria-expanded="false" aria-controls="preg-mas">Ver ${resto} preguntas más</button>`);
  $('#preg-ver').addEventListener('click', e => { const m = $('#preg-mas'); m.hidden = false; e.currentTarget.remove(); m.querySelector('summary').focus(); if (document.body.classList.contains('maqueta')) numera(); });
}

/* 9 · Contacto (WhatsApp o correo; nunca llamadas) y pie */
const bWa = K.whatsapp ? `<a class="btn" href="https://wa.me/${K.whatsapp}?text=${encodeURIComponent('Hola, tengo una duda sobre Plan Despegue.')}" target="_blank" rel="noopener">${wa}Escribir por WhatsApp</a>` : `<a class="btn" href="mailto:${K.correo}">Escribirnos</a>`;
const bMail = `<a class="btn btn-borde" href="mailto:${K.correo}">Escribir por correo</a>`;
$('#contacto-in').innerHTML = `<h2 id="h-cont">¿Alguna duda?</h2><p class="quien"${H(K.quienHueco)}>${K.quien}</p>
  <div class="acciones">${bWa}${bMail}</div><ul class="promesas">${K.promesas.map(p => `<li>${p}</li>`).join('')}</ul>`;
const L = D.legal;
$('#pie-in').innerHTML = `<div class="pie-a"><span class="logo pie-logo" data-logo="nombre">Plan Despegue</span>
  <p class="pie-frase">${D.marca.frase}</p><p class="copy">© 2026 Plan Despegue</p></div>
  <nav class="pie-nav" aria-label="Pie"><p class="pie-t">La página</p><ul><li><a href="negocio-local/">Despegue Negocio Local</a></li><li><a href="#plan">Qué incluye</a></li><li><a href="#precios">Precios</a></li><li><a href="#preguntas">Preguntas</a></li><li><a href="apuntes/">Apuntes del Plan</a></li><li><a href="aplicar/">Despegue 50 %</a></li><li><a href="#contacto">Hablar con nosotros</a></li></ul></nav>
  <div class="pie-nav"><p class="pie-t">Datos y condiciones</p><ul>${L.enlaces.map(e => e.href ? `<li><a href="${e.href}">${e.t}</a></li>` : `<li><span class="enlace-hueco"${H(e.hueco)}>${e.t}</span></li>`).join('')}</ul></div>`;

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
if (!$('#negocios')?.hidden) ponNeg(0, 0, false);

/* Cabecera: línea al bajar y menú en móvil */
const cab = $('#cab');
addEventListener('scroll', () => cab.classList.toggle('con-linea', scrollY > 8), { passive: true });
const mb = $('#menu-btn'), nav = $('#nav');
const cierra = () => { mb.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-abierto'); };
mb.addEventListener('click', () => { const ab = mb.getAttribute('aria-expanded') !== 'true'; mb.setAttribute('aria-expanded', ab); document.body.classList.toggle('menu-abierto', ab); });
nav.addEventListener('click', e => { if (e.target.closest('a')) cierra(); });
/* sección activa en la barra al hacer scroll */
const navSecs = ['plan', 'precios', 'preguntas'].map(id => [id, $('#' + id), nav.querySelector(`a[href="#${id}"]`)]).filter(x => x[1] && x[2]);
if (navSecs.length) {
  const act = () => {
    const y = scrollY + 140;
    let cur = null;
    for (const [id, sec] of navSecs) if (sec.offsetTop <= y && y < sec.offsetTop + sec.offsetHeight) cur = id;
    navSecs.forEach(([id, , a]) => a.classList.toggle('es', id === cur));
  };
  addEventListener('scroll', act, { passive: true }); act();
}
addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); });

/* Movimiento: todo se para con reduced-motion o con el botón de pausa */
const vista = (el, fn, opt = { threshold: .3 }) => {
  if (!el) return;
  if (quieto || !('IntersectionObserver' in window)) return fn(el);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opt);
  io.observe(el);
};
const dentro = el => el.classList.add('dentro');
vista($('#f-estudio'), dentro, { threshold: .35 });
vista($('.revisa'), dentro, { threshold: .8 });
$$('.crece').forEach(el => vista(el, dentro, { threshold: .6 }));



/* «Ya tengo mi propuesta»: para quien la tiene pero no llega desde ella */
const ya = $('#ya-tengo'), yaTxt = $('#ya-txt');
if (ya) { const ponYa = ab => { ya.setAttribute('aria-expanded', ab); yaTxt.hidden = !ab; };
  ya.addEventListener('click', () => ponYa(ya.getAttribute('aria-expanded') !== 'true'));
  $$('[data-ya]').forEach(a => a.addEventListener('click', () => ponYa(true))); }


/* Botón fijo en móvil: aparece al pasar la portada; se esconde en Precios y en Contacto,
   y también cuando un título de sección o el final de un bloque pasa por su franja (abajo) */
const fijos = [$('#fijo'), $('#fijo-i')].filter(Boolean);
const zonas = { portada: true, despegue: false, precios: false, contacto: false };
const enBanda = new Set();
const ponFijo = () => fijos.forEach(f => f.classList.toggle('ver', !zonas.portada && !zonas.despegue && !zonas.precios && !zonas.contacto && !enBanda.size));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { es.forEach(e => zonas[e.target.id] = e.isIntersecting); ponFijo(); });
  ['portada', 'despegue', 'precios', 'contacto'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  $$('main>section').forEach(sec => { const f = document.createElement('i'); f.className = 'fin'; f.setAttribute('aria-hidden', 'true'); sec.appendChild(f); });
  const vigila = $$('main h2, main .antetitulo, .cita figcaption, .fin, main .btn, main .btn-texto, main .ya-btn, #lista-niveles, #contraste-det, #tabla-niv');
  let bio = null;
  const banda = () => {
    if (bio) bio.disconnect(); enBanda.clear();
    bio = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? enBanda.add(e.target) : enBanda.delete(e.target));
      ponFijo();
      // El botón flotante no debe ocultar un precio ni el acceso al desglose.
      document.body.classList.toggle('leyendo-precios', ['lista-niveles','contraste-det','tabla-niv'].some(id => enBanda.has(document.getElementById(id))));
    },
      { rootMargin: `-${Math.max(0, innerHeight - 90)}px 0px 0px 0px` });
    vigila.forEach(el => bio.observe(el));
  };
  banda();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(banda, 200); }, { passive: true });
}
})();
