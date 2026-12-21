/* Peine de Olivo · web de ejemplo (negocio inventado). Los datos están en datos.js (sale de ../datos.json). */
(() => {
  const D = window.OLIVO, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ——— cabecera con filete al bajar ——— */
  const cab = $('#cab');
  const filete = () => cab.classList.toggle('bajo', scrollY > 8);
  addEventListener('scroll', filete, { passive: true }); filete();

  /* ——— abierto / cerrado (hora local de España) ——— */
  const ahoraLocal = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute, iso: `${p.year}-${p.month}-${p.day}` };
  };
  const hm = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const estado = () => {
    const { dia, min, iso } = ahoraLocal(), festivo = D.cerrados.includes(iso), hoy = festivo ? null : D.horario[dia];
    if (hoy && min >= hm(hoy[0]) && min < hm(hoy[1])) return { abierto: true, t: `Abierto · hasta las ${hoy[1]}` };
    const base = new Date(iso + 'T12:00:00');
    for (let k = 0; k < 9; k++) {
      const d = (dia + k) % 7, h = D.horario[d], f = new Date(base); f.setDate(f.getDate() + k);
      const fi = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
      if (!h || D.cerrados.includes(fi)) continue;
      if (k === 0 && min < hm(h[0])) return { abierto: false, t: `Cerrado · abre hoy a las ${h[0]}` };
      if (k === 1 && festivo) return { abierto: false, t: `Hoy, festivo · abrimos mañana a las ${h[0]}` };
      if (k === 1) return { abierto: false, t: `Cerrado · abre mañana a las ${h[0]}` };
      if (k > 1) return { abierto: false, t: `Cerrado · abre el ${NOMBRES[d]} a las ${h[0]}` };
    }
    return { abierto: false, t: 'Cerrado' };
  };
  const pinta = () => { const e = estado(); $$('[data-estado]').forEach(el => { el.classList.toggle('cerrado', !e.abierto); el.querySelector('span').textContent = e.t; }); };
  $('#estado').setAttribute('data-estado', ''); pinta(); setInterval(pinta, 60000);
  { const { dia } = ahoraLocal(); $$(`[data-dia~="${dia}"]`).forEach(el => el.classList.add('hoy')); }
  $$('[data-placeholder-link]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

  /* ——— carrusel de trabajos: movimiento lento, bucle infinito, arrastre y teclado ——— */
  const pista = $('#pista'), avance = $('#avance'), fl = $$('.flecha');
  if (pista) {
    const originales = [...pista.querySelectorAll('.look')];
    const copias = originales.map(card => {
      const copia = card.cloneNode(true);
      copia.classList.add('look-clone');
      copia.setAttribute('aria-hidden', 'true');
      return copia;
    });
    pista.append(...copias);
    const paso = () => { const c = originales[0]; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(pista).gap || 16) : 300; };
    const ciclo = () => copias[0] ? copias[0].offsetLeft - originales[0].offsetLeft : 0;
    const normaliza = () => {
      const ancho = ciclo(); if (!ancho) return;
      while (pista.scrollLeft <= 0) pista.scrollLeft += ancho;
      while (pista.scrollLeft >= ancho * 2) pista.scrollLeft -= ancho;
    };
    let raf = 0, ultimo = 0, pos = null, encima = false, enfocado = false, tocando = false, temporizador = null, encaja = 0;
    /* Al pararse, primero se desliza hasta la foto más cercana y solo entonces vuelve el encaje (scroll-snap):
       si el encaje vuelve con el carrusel a medias, el navegador recoloca las fotos de golpe, en un fotograma (21-dic) */
    const cercana = () => { const L = pista.getBoundingClientRect().left; let d = 0, m = 1e9;
      pista.querySelectorAll('.look').forEach(c => { const x = c.getBoundingClientRect().left - L; if (Math.abs(x) < m) { m = Math.abs(x); d = x; } }); return d; };
    const para = (alinea = true) => {
      if (raf) cancelAnimationFrame(raf); raf = 0; ultimo = 0; pos = null; clearTimeout(encaja);
      const d = alinea ? cercana() : 0;
      if (Math.abs(d) < 1 || quieto) { pista.classList.remove('auto'); return; }
      pista.scrollBy({ left: d, behavior: 'smooth' });
      encaja = setTimeout(() => { if (!raf) pista.classList.remove('auto'); }, 520);
    };
    /* La posición se lleva en decimales: sumar 0,3 px por fotograma a scrollLeft lo redondeaba a cero y no avanzaba nunca */
    const anima = ahora => {
      if (!raf) return;
      const delta = Math.min(40, ahora - (ultimo || ahora)); ultimo = ahora;
      if (pos === null) pos = pista.scrollLeft;
      const ancho = ciclo();
      pos -= delta * .008;
      if (ancho) { if (pos <= 0) pos += ancho; if (pos >= ancho * 2) pos -= ancho; }
      pista.scrollLeft = pos;
      raf = requestAnimationFrame(anima);
    };
    const arranca = () => { if (quieto || encima || enfocado || tocando || raf) return; clearTimeout(encaja); pista.classList.add('auto'); raf = requestAnimationFrame(anima); };
    const refresca = () => { if (quieto || encima || enfocado || tocando) para(); else arranca(); };
    const pausaTemporal = () => { tocando = true; para(false); clearTimeout(temporizador); temporizador = setTimeout(() => { tocando = false; refresca(); }, 1800); };
    const mueve = dir => { pausaTemporal(); if (dir < 0 && pista.scrollLeft < 2) pista.scrollLeft = Math.max(0, ciclo() - 2); pista.scrollBy({ left: dir * paso() * (innerWidth >= 1024 ? 2 : 1), behavior: quieto ? 'auto' : 'smooth' }); };
    fl.forEach(b => b.addEventListener('click', () => mueve(+b.dataset.dir)));
    pista.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); mueve(e.key === 'ArrowRight' ? 1 : -1); }
      if (e.key === 'Home') { e.preventDefault(); pista.scrollTo({ left: 0, behavior: 'smooth' }); }
      if (e.key === 'End') { e.preventDefault(); pista.scrollTo({ left: Math.max(0, ciclo() - pista.clientWidth), behavior: 'smooth' }); }
    });
    const marca = () => {
      normaliza();
      const ancho = ciclo(), r = ancho > 0 ? Math.min(1, pista.clientWidth / ancho) : 1;
      const x = ancho > 0 ? (pista.scrollLeft % ancho) / ancho : 0;
      avance.style.setProperty('--w', (r * 100).toFixed(2) + '%');
      avance.style.setProperty('--x', (x * (1 / r - 1) * 100).toFixed(2) + '%');
      fl.forEach(b => { b.disabled = false; });
    };
    pista.addEventListener('scroll', marca, { passive: true }); addEventListener('resize', marca); marca();
    pista.addEventListener('mouseenter', () => { encima = true; refresca(); });
    pista.addEventListener('mouseleave', () => { encima = false; refresca(); });
    pista.addEventListener('focusin', () => { enfocado = true; refresca(); });
    pista.addEventListener('focusout', e => { if (!pista.contains(e.relatedTarget)) { enfocado = false; refresca(); } });
    pista.addEventListener('pointerdown', () => { tocando = true; para(false); });
    pista.addEventListener('pointerup', () => { tocando = false; refresca(); });
    pista.addEventListener('pointercancel', () => { tocando = false; refresca(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) para(); else refresca(); });
    requestAnimationFrame(() => { const ancho = ciclo(); if (ancho) pista.scrollLeft = ancho; marca(); refresca(); });
    /* arrastre con ratón (en táctil manda el desplazamiento nativo) */
    let x0 = 0, s0 = 0, movido = false, id = null, ult = 0, vel = 0, t0 = 0;
    pista.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      id = e.pointerId; x0 = e.clientX; s0 = pista.scrollLeft; movido = false; ult = e.clientX; t0 = performance.now(); vel = 0;
    });
    pista.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (!movido && Math.abs(dx) > 5) { movido = true; pista.setPointerCapture(id); pista.classList.add('arrastra'); }
      if (movido) { pista.scrollLeft = s0 - dx; const t = performance.now(); vel = (e.clientX - ult) / Math.max(1, t - t0); ult = e.clientX; t0 = t; }
    });
    const suelta = e => {
      if (e.pointerId !== id) return; id = null;
      if (!movido) return;
      pista.classList.remove('arrastra');
      const destino = pista.scrollLeft - vel * 260, p = paso();
      pista.scrollTo({ left: Math.round(destino / p) * p, behavior: quieto ? 'auto' : 'smooth' });
    };
    pista.addEventListener('pointerup', suelta); pista.addEventListener('pointercancel', suelta);
    pista.addEventListener('click', e => { if (movido) { e.preventDefault(); e.stopPropagation(); movido = false; } }, true);
  }

  /* ——— cita: servicios, persona, día, franja, nombre → mensaje → WhatsApp ——— */
  const S = Object.fromEntries(D.grupos.flatMap(g => g.servicios.map(s => [s.id, s])));
  const st = { serv: [], quien: '', dia: '', franja: '', look: null, editado: false };
  const elegidos = $('#elegidos'), anadir = $('#anadir'), msj = $('#msj'), enviar = $('#enviar'), rehacer = $('#rehacer'), nombre = $('#nombre');
  const X = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const pintaServ = () => {
    elegidos.innerHTML = st.serv.map(id => `<span class="elegido">${S[id].corto || S[id].n}<button type="button" data-quita="${id}" aria-label="Quitar ${S[id].n}">${X}</button></span>`).join('');
    anadir.innerHTML = `<option value="">${st.serv.length ? 'Añadir otro servicio' : 'Elige un servicio'}</option>` + D.grupos.map(g => `<optgroup label="${g.t}">${g.servicios.map(s => `<option value="${s.id}"${st.serv.includes(s.id) ? ' disabled' : ''}>${s.n} · ${s.precio}</option>`).join('')}</optgroup>`).join('');
    $$('[data-serv]').forEach(b => b.setAttribute('aria-pressed', st.serv.includes(b.dataset.serv)));
  };
  const pon = (id, si = !st.serv.includes(id)) => {
    st.serv = si ? [...new Set([...st.serv, id])] : st.serv.filter(x => x !== id);
    if (!si && st.look && st.look.serv === id) st.look = null;
    pintaServ(); escribe();
  };
  elegidos.addEventListener('click', e => { const b = e.target.closest('[data-quita]'); if (b) pon(b.dataset.quita, false); });
  anadir.addEventListener('change', () => { if (anadir.value) pon(anadir.value, true); anadir.value = ''; });
  $$('[data-serv]').forEach(b => b.addEventListener('click', () => pon(b.dataset.serv)));

  /* con quién */
  const quien = $('#quien');
  quien.innerHTML = [{ id: '', n: 'Me da igual' }, ...D.equipo].map(p => `<label class="opcion persona"><input type="radio" name="quien" value="${p.id}"${p.id === '' ? ' checked' : ''}><span>${p.id ? `<img src="img/cara-${p.id}.webp" alt="" width="64" height="64">` : '<i class="igual"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="3.2"/><circle cx="16.5" cy="10" r="2.6"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6M14.5 14.8c2.6-.5 5 .8 5.9 3.7"/></svg></i>'}${p.n}</span></label>`).join('');
  quien.addEventListener('change', e => { st.quien = e.target.value; escribe(); });

  /* días: desde mañana, solo los que abrimos, 10 días */
  const dias = $('#dias'), DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const lista = []; { const h = new Date(); for (let k = 1; lista.length < 10 && k < 40; k++) { const f = new Date(h.getFullYear(), h.getMonth(), h.getDate() + k); const iso = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`; if (D.horario[f.getDay()] && !D.cerrados.includes(iso)) lista.push({ f, k, iso }); } }
  dias.innerHTML = lista.map((d, i) => `<label class="opcion"><input type="radio" name="dia" value="${i}"><span>${d.k === 1 ? 'Mañana' : DS[d.f.getDay()][0].toUpperCase() + DS[d.f.getDay()].slice(1)}<small>${d.f.getDate()} ${MS[d.f.getMonth()].slice(0, 3)}</small></span></label>`).join('');
  const franjas = $('#franjas');
  const pintaFranjas = () => {
    const d = lista[st.dia], h = d ? D.horario[d.f.getDay()] : null, tarde = !h || hm(h[1]) > 15 * 60;
    franjas.innerHTML = D.franjas.map(fr => `<label class="opcion"><input type="radio" name="franja" value="${fr.id}"${st.franja === fr.id ? ' checked' : ''}${fr.id === 'tarde' && !tarde ? ' disabled' : ''}><span>${fr.n}<small>${fr.id === 'manana' && h ? `${h[0]}–${Math.min(hm(h[1]), 14 * 60) === hm(h[1]) ? h[1] : '14:00'}` : fr.id === 'tarde' ? (tarde && h ? `16:00–${h[1]}` : 'sábado no') : fr.d}</small></span></label>`).join('');
    if (st.franja === 'tarde' && !tarde) st.franja = '';
  };
  dias.addEventListener('change', e => { st.dia = e.target.value; pintaFranjas(); escribe(); });
  franjas.addEventListener('change', e => { st.franja = e.target.value; escribe(); });
  nombre.addEventListener('input', () => escribe());

  /* el mensaje */
  const yJunta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const texto = () => {
    const n = nombre.value.trim(), p = D.equipo.find(x => x.id === st.quien), d = lista[st.dia], fr = D.franjas.find(x => x.id === st.franja);
    let s = `Hola${n ? `, soy ${n}` : ''}. Quería pedir cita`;
    if (st.serv.length) s += ` para ${yJunta(st.serv.map(id => S[id].msj || S[id].n.toLowerCase()))}`;
    if (st.look) s += ` como en la foto «${st.look.t}» de vuestra web`;
    if (p) s += `${st.look ? ',' : ''} con ${p.n}`;
    if (d) s += `${d.k === 1 ? ' mañana' : ` el ${['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][d.f.getDay()]} ${d.f.getDate()}`}`;
    if (fr && fr.id !== 'igual') s += ` por la ${fr.id === 'manana' ? 'mañana' : 'tarde'}`;
    s += '. ¿Tenéis hueco?';
    if (fr && fr.id === 'igual' && d) s = s.replace('. ¿Tenéis hueco?', ', a la hora que os venga mejor. ¿Tenéis hueco?');
    return s;
  };
  const waBarra = $('#wa-barra'), waBTxt = $('#wa-b-txt'), waBN = $('#wa-b-n'), waBEnv = $('#wa-b-env'), waBVer = $('#wa-b-ver');
  let msjVisible = false, barraPulsoT = 0;
  const hayAlgo = () => st.serv.length > 0 || !!st.quien || st.dia !== '' || !!st.franja || !!nombre.value.trim() || st.editado;
  const actualizaBarra = (pulso = false) => {
    if (!waBarra) return;
    const msg = msj.value.trim() || texto();
    const url = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
    enviar.href = url;
    if (waBEnv) waBEnv.href = url;
    if (waBTxt) waBTxt.textContent = msg;
    if (waBN) waBN.textContent = st.serv.length ? `${st.serv.length} ${st.serv.length === 1 ? 'servicio' : 'servicios'}` : 'en curso';
    const mostrar = hayAlgo() && !msjVisible;
    waBarra.classList.toggle('ver', mostrar);
    waBarra.setAttribute('aria-hidden', String(!mostrar));
    if (pulso && mostrar) {
      waBarra.classList.remove('pulso');
      void waBarra.offsetWidth;
      waBarra.classList.add('pulso');
      clearTimeout(barraPulsoT);
      barraPulsoT = setTimeout(() => waBarra.classList.remove('pulso'), 500);
    }
  };
  const enlace = () => actualizaBarra(false);
  const escribe = () => { if (!st.editado) msj.value = texto(); actualizaBarra(true); };
  msj.addEventListener('input', () => { st.editado = true; rehacer.hidden = false; enlace(); });
  rehacer.addEventListener('click', () => { st.editado = false; rehacer.hidden = true; escribe(); msj.focus(); });
  if (waBVer) waBVer.addEventListener('click', () => {
    const destino = document.getElementById('cita') || msj;
    destino.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => { msj.classList.add('destaca'); setTimeout(() => msj.classList.remove('destaca'), 900); }, 450);
  });
  if (waBarra && 'IntersectionObserver' in window) {
    const enVista = new Set();
    const ioBarra = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? enVista.add(e.target) : enVista.delete(e.target));
      msjVisible = enVista.size > 0;
      actualizaBarra(false);
    }, { threshold: 0.15 });
    ioBarra.observe(msj);
    ioBarra.observe(enviar);
  }

  pintaServ(); pintaFranjas(); escribe();
  if (waBarra) waBarra.classList.remove('pulso');
})();

/* La tarjeta de cita va pegada mientras se recorre la carta. Si no cabe en la pantalla,
   se pega por abajo (top negativo) para que el botón de enviar siempre se pueda alcanzar. */
(() => {
  const c = document.getElementById('cita'); if (!c || !('ResizeObserver' in window)) return;
  const ajusta = () => {
    if (getComputedStyle(c).position !== 'sticky') { c.style.top = ''; return; }
    const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cab')) || 76;
    c.style.top = Math.min(cab + 20, innerHeight - c.offsetHeight - 20) + 'px';
  };
  new ResizeObserver(ajusta).observe(c); addEventListener('resize', ajusta); ajusta();
})();

/* Web de muestra: los botones de WhatsApp y teléfono no salen a ningún número; explican qué harían en la web real */
(() => {
  let aviso, t = 0;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="https://wa.me"], a[href^="tel:"]');
    if (!a) return;
    e.preventDefault();
    const wa = a.href.startsWith('https://wa.me');
    if (!aviso) {
      aviso = document.createElement('div'); aviso.setAttribute('role', 'status');
      Object.assign(aviso.style, { position: 'fixed', left: '50%', bottom: '24px', transform: 'translateX(-50%)', zIndex: 9999, maxWidth: 'min(92vw,440px)', padding: '14px 18px', borderRadius: '14px', background: '#10223A', color: '#fff', font: '500 15px/1.45 system-ui,sans-serif', boxShadow: '0 10px 30px rgba(0,0,0,.25)', textAlign: 'center', transition: 'opacity .25s', opacity: 0 });
      document.body.appendChild(aviso);
    }
    aviso.textContent = wa ? 'Esta es una web de muestra. En la web real, este botón abre el WhatsApp de la peluquería con el mensaje ya escrito.' : 'Esta es una web de muestra. En la web real, este botón llama a la peluquería.';
    requestAnimationFrame(() => { aviso.style.opacity = 1; });
    clearTimeout(t); t = setTimeout(() => { aviso.style.opacity = 0; }, 4200);
  }, true);
})();
