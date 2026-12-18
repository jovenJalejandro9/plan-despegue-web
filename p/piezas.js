/* Las 5 piezas «ya lo teníamos». Cada una pinta su componente con los datos de web/datos.js.
   PIEZAS[clave] = {nombre, formato, color, icono, fuente(d), pinta(el, d, negocio)} */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const coma = (x, d = 1) => x.toFixed(d).replace('.', ',');
const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const metros = m => m >= 1000 ? `${(m / 1000).toFixed(1).replace('.0', '').replace('.', ',')} km` : `${Math.round(m)} m`;
const g1 = m => Math.floor(m * 10 + 0.5 + 1e-9) / 10;  // así redondea Google (41 de 41 fichas)
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DIAS_L = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const ico = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

const PIEZAS = {};

/* ---------------------------------------------------------------- 1. Escudo de estrellas */
PIEZAS.escudo = {
  nombre: 'Escudo de estrellas', formato: 'Simulador', color: 'amar',
  icono: ico('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M12 8l1.2 2.5 2.8.4-2 1.9.5 2.7L12 14.2 9.5 15.5l.5-2.7-2-1.9 2.8-.4z"/>'),
  fuente: d => `Reparto de estrellas de tu ficha de Google · ${d.fecha.split('-').reverse().join('/')}`,
  leer: 'Toca + y − para ver cómo cambiaría la nota que enseña Google. Google redondea la media a un decimal.',
  pinta(el, d) {
    const st = { cinco: 0, uno: 0 };
    el.innerHTML = `
      <div class="esc-top"><div class="esc-nota num" data-k="nota"></div>
        <div><div class="esc-est" data-k="est"></div><div class="esc-n num" data-k="n"></div></div>
        <span class="esc-cambio" data-k="cambio"></span></div>
      <div class="esc-barras" data-k="barras"></div>
      <div class="esc-ctl">
        <div class="esc-fila"><strong>Reseñas nuevas de 5★</strong><button class="btn" data-a="cinco" data-s="-1" aria-label="Quitar una reseña de 5 estrellas">−</button><span class="cuenta num" data-k="cinco">0</span><button class="btn" data-a="cinco" data-s="1" aria-label="Añadir una reseña de 5 estrellas">+</button></div>
        <div class="esc-fila"><strong>Reseñas nuevas de 1★</strong><button class="btn" data-a="uno" data-s="-1" aria-label="Quitar una reseña de 1 estrella">−</button><span class="cuenta num" data-k="uno">0</span><button class="btn" data-a="uno" data-s="1" aria-label="Añadir una reseña de 1 estrella">+</button></div>
      </div>
      <p class="esc-exacta num" data-k="exacta"></p>
      <div class="esc-datos">${d.nota < 5
        ? `<div><b class="num">${d.faltan}</b>reseñas de 5★ para que Google enseñe un ${coma(d.siguiente)}</div>
           <div class="r"><b class="num">${d.aguanta}</b>reseñas de 1★ aguanta hoy tu ${coma(d.nota)} sin bajar</div>`
        : `<div class="r"><b class="num">${d.aguanta + 1}</b>reseña${d.aguanta ? 's' : ''} de 1★ ${d.aguanta ? 'bastan' : 'basta'} para que tu ${coma(d.nota)} baje a ${coma(d.baja)}</div>
           <div><b class="num">${d.recuperar}</b>reseñas de 5★ harían falta después para volver al ${coma(d.nota)}</div>`}</div>`;
    const $ = k => el.querySelector(`[data-k="${k}"]`);
    const draw = () => {
      const rd = { ...d.reparto }; rd[5] += st.cinco; rd[1] += st.uno;
      const n = d.n + st.cinco + st.uno, s = d.suma + 5 * st.cinco + st.uno, m = s / n, v = g1(m);
      $('nota').textContent = coma(v);
      $('est').innerHTML = [1, 2, 3, 4, 5].map(i => v >= i - .25 ? '★' : '<i>★</i>').join('');
      $('n').textContent = `${mil(n)} reseñas`;
      const c = $('cambio'); c.className = 'esc-cambio' + (v > d.nota ? ' sube' : v < d.nota ? ' baja' : '');
      c.textContent = v > d.nota ? `Sube de ${coma(d.nota)}` : v < d.nota ? `Baja de ${coma(d.nota)}` : '';
      const mx = Math.max(...Object.values(rd));
      $('barras').innerHTML = [5, 4, 3, 2, 1].map(i => `<div class="esc-b${i === 1 ? ' uno' : ''}"><span style="all:unset">${i}★</span><span><b style="width:${Math.max(rd[i] ? 1.5 : 0, 100 * rd[i] / mx)}%"></b></span><span class="num" style="all:unset;text-align:right">${mil(rd[i])}</span></div>`).join('');
      $('cinco').textContent = st.cinco; $('uno').textContent = st.uno;
      $('exacta').textContent = `Media exacta: ${m.toFixed(3).replace('.', ',')} → Google enseña ${coma(v)}`;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      st[b.dataset.a] = Math.max(0, Math.min(500, st[b.dataset.a] + +b.dataset.s)); draw();
    });
    draw();
  }
};

/* ---------------------------------------------------------------- 2. Reloj del oficio */
PIEZAS.reloj = {
  nombre: 'Reloj del oficio', formato: 'Rejilla semanal', color: 'azul',
  icono: ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  fuente: d => `Horarios publicados en Google · ${d.fecha}`,
  leer: 'Toca un día. Cada barra dice cuántos negocios de tu oficio en Tres Cantos con horario en Google tienen abierto a esa hora; el borde rosa, las horas que abres tú.',
  pinta(el, d, neg) {
    const dest = d.destacar;
    let dia = dest ? dest.dia : 5;
    el.innerHTML = `<div class="rel-dias" role="group" aria-label="Día de la semana">${DIAS.map((x, i) => `<button type="button" data-d="${i}" aria-label="${DIAS_L[i]}" class="${dest && dest.dia === i ? 'marca' : ''}">${x}</button>`).join('')}</div>
      <p class="rel-ley"><span><i style="background:var(--azul)"></i>De tu oficio, abiertos</span><span><i style="box-shadow:inset 0 0 0 2px var(--rosa);background:var(--gris)"></i>Abres tú</span></p>
      <div data-k="horas"></div><div class="rel-res" data-k="res"></div>`;
    const draw = () => {
      el.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === dia));
      const filas = [];
      for (let i = 0; i < d.h1 - d.h0; i++) {
        const h = d.h0 + i, c = d.cuenta[dia][i], yo = d.mia[dia][i];
        const enDest = dest && dest.dia === dia && h >= dest.desde && h < dest.hasta;
        filas.push(`<div class="rel-h${yo ? ' yo' : ''}${enDest ? ' dest' : ''}"><span class="h">${h}:00</span><span class="t"><b style="width:${100 * c / d.rivales}%"></b></span><span class="c">${c}/${d.rivales}</span></div>`);
      }
      el.querySelector('[data-k="horas"]').innerHTML = filas.join('');
      const abiertas = d.mia[dia].reduce((a, b) => a + b, 0);
      const solo = d.mia[dia].filter((y, i) => y && d.cuenta[dia][i] <= Math.floor(d.rivales / 4)).length;
      el.querySelector('[data-k="res"]').innerHTML = !abiertas
        ? `El ${DIAS_L[dia]} cierras. Abren en algún momento <b>${d.abre_dia[dia].reduce((a, b) => a + b, 0)} de ${d.rivales}</b> ${esc(neg.oficio_plural)}.`
        : solo ? `El ${DIAS_L[dia]} hay <b>${solo} hora${solo > 1 ? 's' : ''}</b> en las que atiendes tú y ${Math.floor(d.rivales / 4) ? `como mucho ${Math.floor(d.rivales / 4)} de ${d.rivales} ${esc(neg.oficio_plural)} con horario en Google` : 'ningún otro negocio de tu oficio que publique horario en Google'}.`
        : `El ${DIAS_L[dia]} abres ${abiertas} horas, a la vez que buena parte de tu oficio.`;
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { dia = +b.dataset.d; draw(); } });
    draw();
  }
};

/* ---------------------------------------------------------------- 3. Tasador de búsquedas */
PIEZAS.tasador = {
  nombre: 'Tasador de búsquedas', formato: 'Calculadora', color: 'agua',
  icono: ico('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15v2"/>'),
  fuente: d => `Búsquedas al mes en Tres Cantos y precio por clic de Google Ads · dic. 2026`,
  leer: 'Vienen marcadas las búsquedas con «Tres Cantos» o «cerca de mí»; las generales las escribe también quien busca en otro sitio. Marca o desmarca las que quieras. El precio por clic es la estimación de Google Ads para Tres Cantos.',
  pinta(el, d) {
    const on = d.filas.map(f => f.local);
    el.innerHTML = `<div class="tas-total"><b class="num" data-k="eu"></b><span data-k="txt"></span></div>
      <div class="tas-l">${d.filas.map((f, i) => `<label class="tas-f"><input type="checkbox" ${f.local ? "checked" : ""} data-i="${i}" id="tas-${i}"><span class="kw">«${esc(f.kw)}»<small class="num">${mil(f.vol)} búsquedas al mes · ${coma(f.cpc, 2)} € el clic</small></span><span class="eu num">${mil(f.vol * f.cpc)} €</span></label>`).join('')}</div>
      <div class="tas-pres"><label for="tas-pres"><span>Tu presupuesto en anuncios</span><span class="num" data-k="pv"></span></label>
      <input type="range" id="tas-pres" min="10" max="300" step="10" value="50"><p data-k="clics"></p></div>`;
    const pres = el.querySelector('#tas-pres');
    const draw = () => {
      const sel = d.filas.filter((f, i) => on[i]);
      const vol = sel.reduce((a, f) => a + f.vol, 0), eu = sel.reduce((a, f) => a + f.vol * f.cpc, 0);
      el.querySelector('[data-k="eu"]').textContent = `${mil(eu)} €`;
      el.querySelector('[data-k="txt"]').textContent = `al mes, pagando en Google Ads un clic de cada una de estas ${mil(vol)} búsquedas`;
      const medio = vol ? eu / vol : 0, p = +pres.value;
      el.querySelector('[data-k="pv"]').textContent = `${p} €/mes`;
      el.querySelector('[data-k="clics"]').innerHTML = vol
        ? `A <b>${coma(medio, 2)} €</b> el clic de media, te llegarían unas <b class="num">${mil(p / medio)} visitas</b> al mes de gente que busca tu oficio.`
        : 'Marca alguna búsqueda.';
    };
    el.addEventListener('change', e => { if (e.target.dataset.i != null) { on[+e.target.dataset.i] = e.target.checked; draw(); } });
    pres.addEventListener('input', draw);
    draw();
  }
};

/* ---------------------------------------------------------------- 4. Cara a cara */
PIEZAS.cara = {
  nombre: 'Cara a cara', formato: 'Comparador', color: 'rosa',
  icono: ico('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"/>'),
  fuente: d => `Fichas de Google · ${d.fecha} · Top 3 buscando desde el centro de Tres Cantos · ${d.fecha_top3}`,
  leer: 'Elige con quién te comparas. En rosa, lo que tiene mejor cada uno.',
  pinta(el, d, neg) {
    let r = 0;
    const fmt = (k, v) => v == null ? '—' : k === 'nota' ? coma(v) : (k === 'p5' || k === 'p12') ? v + ' %' : k === 'top3' ? `${v} de ${d.consultas.length}` : mil(v);
    el.innerHTML = `<div class="chips" role="group" aria-label="Elige un negocio">${d.rivales.map((x, i) => `<button type="button" class="chip" data-r="${i}">${esc(x.corto)}<small>${x.m < 25 ? 'al lado' : metros(x.m)}</small></button>`).join('')}</div>
      <div data-k="tab"></div><div class="cc-res" data-k="res"></div>`;
    const draw = () => {
      const x = d.rivales[r];
      el.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === r));
      let gana = 0, pierde = 0; const tuyas = [];
      const filas = d.filas.map(([k, t, s, corto]) => {
        const a = d.yo[k], b = x[k];
        const ga = a != null && b != null && (a - b) * s > 0, gb = a != null && b != null && (b - a) * s > 0;
        if (ga) { gana++; tuyas.push(corto); } if (gb) pierde++;
        return `<div class="l">${esc(t)}</div><div class="v${ga ? ' gana' : ''}">${fmt(k, a)}</div><div class="v${gb ? ' gana' : ''}">${fmt(k, b)}</div>`;
      }).join('');
      el.querySelector('[data-k="tab"]').innerHTML = `<div class="cc-tab"><div class="cab-c"></div><div class="cab-c" style="justify-content:flex-end">Tú</div><div class="cab-c" style="justify-content:flex-end;text-align:right">${esc(x.corto)}</div>${filas}</div>
        <p class="cc-dist">${x.m < 25 ? 'Justo al lado de tu puerta' : `A ${metros(x.m)} de tu puerta, en línea recta`}.</p>`;
      el.querySelector('[data-k="res"]').innerHTML = gana + pierde === 0 ? 'Empatáis en todo lo que Google enseña.'
        : `Le ganas en <b>${gana} de ${gana + pierde}</b>${gana ? `: ${esc(tuyas.slice(0, 3).join(', '))}${tuyas.length > 3 ? '…' : ''}` : ''}.`;
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { r = +b.dataset.r; draw(); } });
    draw();
  }
};

/* ---------------------------------------------------------------- 5. Mapa de aliados */
const COL = ['#3A5BFF', '#FF2E88', '#03A08E', '#E0A200', '#7A4DFF', '#FF7A1A'];
const anchoTexto = (() => { let c; return t => { c = c || document.createElement('canvas').getContext('2d'); c.font = '600 10.5px "Google Sans Flex", system-ui, sans-serif'; return c.measureText(t).width; }; })();
const COL_O = { '#3A5BFF': '#2440C9', '#FF2E88': '#C4106A', '#03A08E': '#03685C', '#E0A200': '#855800', '#7A4DFF': '#5B2FD6', '#FF7A1A': '#B04500' };  // mismo tono, oscuro: texto blanco legible
/* Etiqueta corta de un oficio: se quita la palabra genérica y queda la que lo distingue
   («escuelas de artes marciales» → «artes marciales», «tiendas de ropa de hombre» → «ropa de hombre») */
const corta = p => {
  if (p.length <= 16) return p;
  const q = p.replace(/^(tiendas?|escuelas?|centros?|estudios?|clínicas?|academias?|salones?) de /i, '');
  return q.length <= 18 ? q : q.split(' ')[0];
};

/* Icono reconocible de cada tipo de negocio (iconos.js, Lucide) */
const icoOf = (of, t = 16) => `<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONOS || {})[of] || (window.ICONOS || {})._ || ''}</svg>`;

PIEZAS.aliados = {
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
      el.querySelector('[data-k="chips"]').innerHTML = `<button type="button" class="chip al-tipo" data-t="" aria-pressed="${!filtro}"><i style="background:#10223A"></i>Todos<small>${cerca.length}</small></button>` +
        tipos.map(([k, p]) => { const n = cerca.filter(a => a.of === k).length; return `<button type="button" class="chip al-tipo" data-t="${esc(k)}" aria-pressed="${filtro === k}"${n ? '' : ' disabled'}><span class="al-ic" style="color:${col[k]}">${icoOf(k, 15)}</span>${esc(corta(p))}<small>${n}</small></button>`; }).join('');
      const vis = cerca.filter(a => !filtro || a.of === filtro); ultVis = vis;
      if ((sel === null || !vis.includes(d.aliados[sel])) && vis.length) sel = d.aliados.indexOf(vis.reduce((x, y) => y.m < x.m ? y : x));
      const k = 100 / dist, anillos = [dist / 4, dist / 2, dist].map(m => Math.round(m / 50) * 50 || 50);
      if (document.body.classList.contains('og')) el.querySelector('svg').setAttribute('viewBox', '-110 -110 220 220');
      el.querySelector('[data-k="svg"]').innerHTML =
        anillos.map(m => `<g pointer-events="none"><circle r="${m * k}" fill="none" stroke="#C9D3DE" stroke-dasharray="2 3" stroke-width=".6"/><text x="${m * k * .71 + 2}" y="${-m * k * .71 - 2}" font-size="11" fill="#556579">${metros(m)}</text></g>`).join('') +
        vis.map(a => { const i = d.aliados.indexOf(a); return `<circle data-i="${i}" cx="${a.x * k}" cy="${-a.y * k}" r="${sel === i ? 8 : 6}" fill="${col[a.of]}" stroke="${sel === i ? '#10223A' : '#fff'}" stroke-width="1.4" style="cursor:pointer"><title>${esc(a.nombre)}</title></circle>`; }).join('') +
etiqueta();
      const clave = vis.map(a => d.aliados.indexOf(a)).join(','), L = el.querySelector('[data-k="lista"]');
      if (L.dataset.clave === clave) {  // mismos negocios: solo cambia el marcado, con transición suave
        L.querySelectorAll('.al-f').forEach(f => f.classList.toggle('on', +f.dataset.i === sel));
      } else {
        L.dataset.clave = clave;
        L.innerHTML = vis.length ? vis.map(a => { const i = d.aliados.indexOf(a); return `<button type="button" class="al-f${sel === i ? ' on' : ''}" data-i="${i}"><span class="al-ic al-ic-f" style="color:${col[a.of]};background:${col[a.of]}1A">${icoOf(a.of, 16)}</span><span class="t"><b>${esc(a.nombre)}</b><small>${esc(a.oficio)}</small></span><span class="n">${coma(a.nota)}★<em>${metros(a.m)}</em></span></button>`; }).join('') : '<p class="vacio">Ninguno tan cerca. Amplía la distancia.</p>';
      }
      hoja();
    };
    function hoja() {  // ficha del negocio tocado: sube desde abajo
      const H = el.querySelector('[data-k="hoja"]');
      if (!fijo || sel === null) { H.classList.remove('on'); return; }
      const a = d.aliados[sel], andando = Math.max(1, Math.round(a.m * 1.3 / 80));
      H.innerHTML = `<button type="button" class="al-cerrar" data-cerrar aria-label="Cerrar">×</button>
        <div class="al-h-cab"><span class="al-ic al-ic-f" style="color:${col[a.of]};background:${col[a.of]}1A">${icoOf(a.of, 20)}</span>
        <div><b>${esc(a.nombre)}</b><small>${esc(a.oficio)}</small></div></div>
        <div class="al-h-datos"><span><b>${coma(a.nota)}★</b> ${mil(a.resenas)} reseñas</span><span><b>${metros(a.m)}</b> · unos ${andando} min andando</span></div>
        ${a.dir ? `<p class="al-h-dir">${esc(a.dir)}</p>` : ''}
        ${a.tel || a.mail ? `<p class="al-h-con">${a.tel ? `<a href="tel:${esc(a.tel.replace(/\s/g, ''))}">${esc(a.tel.replace(/^\+34\s?/, '').replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4'))}</a>` : ''}${a.mail ? `<a href="mailto:${esc(a.mail)}">${esc(a.mail)}</a>` : ''}</p>` : ''}
        <div class="al-h-bot">${a.web ? `<a href="${esc(a.web)}" target="_blank" rel="noopener">Su web</a>` : ''}<a href="${esc(a.maps)}" target="_blank" rel="noopener">Ficha en Google</a></div>`;
      H.hidden = false; requestAnimationFrame(() => H.classList.add('on'));
    }
    function etiqueta() {
      if (sel === null || document.body.classList.contains('og')) return '';
      const a = d.aliados[sel], k = 100 / dist, x = a.x * k, y = -a.y * k;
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

/* Logo de Plan Despegue con la P y la D de colores (mismo código que la brújula) */
function logo() {
  if (!window.LETRAS) return;
  const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], F = 'Google Sans Flex', W = 500;
  const pinta = () => document.querySelectorAll('[data-logo]').forEach(el => {
    el.innerHTML = `${LETRAS.paint('P', F, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 })}lan ${LETRAS.Dp(F, W, { c: C, top: 'no', ang: 70, chip: 'palo' })}espegue`;
  });
  document.fonts.load(`${W} 100px '${F}'`).then(pinta).catch(() => {});
}

window.PIEZAS = PIEZAS; window.PIEZAS_UTIL = { esc, logo };
})();
