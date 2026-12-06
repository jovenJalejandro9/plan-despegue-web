/* Propuesta de 50 €: lo que ve un negocio al abrir el enlace de su web.
   Para cambiar de negocio, toca solo NEGOCIO.
   Pruebas: ?vence=AAAA-MM-DD · ?estado=caducada · ?reiniciar (borra la cancelación guardada) · ?ver=imagen (fuerza el respaldo) */
const NEGOCIO = {
  id: 'floristeriaverde',
  nombre: 'Floristería Verde',
  web: 'https://jovenjalejandro9.github.io/floristeriaverde-trescantos/',
  imagen: '../img/trabajos/movil-flor.webp', // respaldo si la web no carga en el marco
  vence: null // 'AAAA-MM-DD'; si falta, 7 días desde hoy (relleno)
};
const FIN_ACCION = new Date(2027, 0, 31, 23, 59, 59); // Despegue 2026 acaba el 31-ene-2027

(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const q = new URLSearchParams(location.search);
  const CLAVE = 'pd-propuesta-' + NEGOCIO.id;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (q.has('reiniciar')) localStorage.removeItem(CLAVE);

  /* ---------- datos del negocio ---------- */
  $$('[data-negocio]').forEach(el => el.textContent = NEGOCIO.nombre);
  document.title = `Web de ${NEGOCIO.nombre} · Plan Despegue`;

  /* ---------- fecha de vencimiento ---------- */
  const leeFecha = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], 23, 59, 59) : null; };
  let vence = leeFecha(q.get('vence')) || leeFecha(NEGOCIO.vence);
  const deRelleno = !vence;
  if (!vence) { vence = new Date(); vence.setDate(vence.getDate() + 7); vence.setHours(23, 59, 59, 0); }
  if (vence > FIN_ACCION) vence = FIN_ACCION;
  const fechaTxt = vence.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
  $('#vence-txt').textContent = fechaTxt;
  $$('[data-vence]').forEach(el => el.textContent = fechaTxt);
  if (deRelleno) $('#vence-txt').dataset.relleno = 'Fecha de vencimiento: 7 días desde hoy. En real sale del negocio (NEGOCIO.vence) o de ?vence=AAAA-MM-DD; nunca después del 31-ene-2027';

  /* ---------- estado: activa o acabada ---------- */
  const guardado = (() => { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch { return null; } })();
  const acabada = () => q.get('estado') === 'caducada' || (guardado && guardado.estado === 'cancelada') || Date.now() > vence;

  const fin = $('#fin');
  const muestraFin = (foco = true) => {
    document.body.classList.add('pr-acabada');
    $('#marco').removeAttribute('src');
    fin.hidden = false;
    if (foco) $('#t-fin').focus({ preventScroll: true });
  };
  if (acabada()) { muestraFin(); return; }

  /* ---------- 1 · la web ---------- */
  const marco = $('#marco'), respaldo = $('#respaldo');
  marco.title = `Web de ${NEGOCIO.nombre}`;
  const usaImagen = () => {
    marco.hidden = true; respaldo.hidden = false;
    $('#respaldo-img').src = NEGOCIO.imagen; $('#respaldo-img').alt = `Web de ${NEGOCIO.nombre} en el móvil`;
  };
  if (q.get('ver') === 'imagen') usaImagen();
  else {
    let cargo = false;
    marco.addEventListener('load', () => { cargo = true; });
    marco.src = NEGOCIO.web;
    setTimeout(() => { if (!cargo) usaImagen(); }, 9000);
  }

  /* ---------- contador ---------- */
  const dos = n => String(n).padStart(2, '0');
  const partes = () => {
    let t = Math.max(0, Math.floor((vence - Date.now()) / 1000));
    const d = Math.floor(t / 86400); t -= d * 86400;
    const h = Math.floor(t / 3600); t -= h * 3600;
    const m = Math.floor(t / 60);
    return { d, h, m, s: t - m * 60 };
  };
  const corta = p => p.d ? `${p.d} d ${p.h} h` : p.h ? `${p.h} h ${dos(p.m)} min` : `${p.m} min ${dos(p.s)} s`;
  const larga = p => [p.d && `${p.d} ${p.d === 1 ? 'día' : 'días'}`, `${p.h} ${p.h === 1 ? 'hora' : 'horas'}`, `${p.m} minutos`].filter(Boolean).join(', ');
  const reloj = $('#reloj'), corto = $('[data-cuenta=corta]');
  const late = () => {
    if (Date.now() > vence) { if ($('#panel').open) $('#panel').close(); muestraFin(); clearInterval(tic); return; }
    const p = partes();
    corto.textContent = corta(p);
    reloj.querySelector('[data-u=d]').textContent = p.d;
    reloj.querySelector('[data-u=h]').textContent = dos(p.h);
    reloj.querySelector('[data-u=m]').textContent = dos(p.m);
    reloj.querySelector('[data-u=s]').textContent = dos(p.s);
    reloj.setAttribute('aria-label', `Quedan ${larga(p)}`);
  };
  const tic = setInterval(late, 1000); late();

  /* ---------- 3 · el panel ---------- */
  const panel = $('#panel'), barra = $('#barra');
  const titulos = { info: 't-info', no: 't-no', motivo: 't-motivo', pago: 't-pago' };
  let vista = 'info';
  const ir = (v, foco = true) => {
    vista = v;
    $$('.pr-vista').forEach(s => s.hidden = s.dataset.vista !== v);
    panel.setAttribute('aria-labelledby', titulos[v]);
    $('.pr-cerrar').hidden = v === 'motivo';
    $('.pr-panel-in').scrollTop = 0;
    if (foco) {
      const s = $(`.pr-vista[data-vista=${v}]`);
      const f = s.querySelector('[data-foco]') || s.querySelector('h2');
      if (f.tagName === 'H2') f.tabIndex = -1;
      f.focus({ preventScroll: true });
    }
  };
  const abre = () => { ir('info', false); panel.showModal(); $('#t-info').tabIndex = -1; $('#t-info').focus({ preventScroll: true }); };
  const cierra = () => { if (vista === 'motivo') return acaba(''); panel.close(); };
  barra.addEventListener('click', abre);
  panel.addEventListener('close', () => { if (!document.body.classList.contains('pr-acabada')) barra.focus({ preventScroll: true }); });
  // Esc: en «por qué no» equivale a saltar; en el resto, cierra
  panel.addEventListener('cancel', e => { e.preventDefault(); cierra(); });
  // tocar fuera del panel lo cierra
  panel.addEventListener('click', e => { if (e.target === panel) cierra(); });
  $$('[data-cerrar]').forEach(b => b.addEventListener('click', cierra));
  $$('[data-ir]').forEach(b => b.addEventListener('click', () => ir(b.dataset.ir)));

  // foco atrapado dentro del panel
  panel.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const fs = [...panel.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null && !el.closest('[hidden]'));
    if (!fs.length) return;
    const a = fs[0], z = fs[fs.length - 1];
    const ac = document.activeElement, fuera = !fs.includes(ac);
    if (e.shiftKey && (ac === a || fuera)) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && (ac === z || fuera && !panel.contains(ac))) { e.preventDefault(); a.focus(); }
  });

  /* ---------- 4 · No la quiero → segunda oportunidad → por qué → fin ---------- */
  $('#quitar').addEventListener('click', () => {
    localStorage.setItem(CLAVE, JSON.stringify({ estado: 'cancelada', fecha: new Date().toISOString() }));
    clearInterval(tic);
    muestraFin(false);
    ir('motivo');
  });
  const acaba = motivo => {
    const g = JSON.parse(localStorage.getItem(CLAVE) || '{}');
    localStorage.setItem(CLAVE, JSON.stringify({ ...g, motivo }));
    panel.close();
    $('#t-fin').focus({ preventScroll: true });
  };
  $$('[data-motivo]').forEach(b => b.addEventListener('click', () => acaba(b.dataset.motivo)));

  /* ---------- Enséñasela a alguien ---------- */
  const enlace = (() => { const u = new URL(location.href); ['estado', 'reiniciar', 'ver'].forEach(k => u.searchParams.delete(k)); return u.toString(); })();
  const texto = `Te enseño la web que le han hecho a ${NEGOCIO.nombre}: ${enlace}`;
  const alt = $('#compartir-alt'), ok = $('#c-ok');
  $('#c-wa').href = 'https://wa.me/?text=' + encodeURIComponent(texto);
  const muestraAlt = () => { $('#compartir').hidden = true; alt.hidden = false; $('#c-wa').focus(); };
  $('#compartir').addEventListener('click', async () => {
    if (navigator.share && q.get('compartir') !== 'alt') {
      try { await navigator.share({ title: `Web de ${NEGOCIO.nombre}`, text: `Te enseño la web que le han hecho a ${NEGOCIO.nombre}:`, url: enlace }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    muestraAlt();
  });
  $('#c-copiar').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(enlace); ok.textContent = 'Enlace copiado. Pégalo donde quieras.'; }
    catch { ok.textContent = enlace; }
  });

  if (reduce) document.documentElement.style.scrollBehavior = 'auto';
  if (q.get('abrir') === '1') abre(); // atajo para revisar
})();

/* sub.js pinta el logo al cargar la fuente; aquí no hace falta nada más */
