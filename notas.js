/* Maqueta: notas de Alex sobre la web. «Señalar» un elemento o hacer un «Recuadro»,
   y escribir o dictar un comentario. Cada nota queda numerada en la página. Usa almacen.js.
   No aparece con ?limpio. */
(() => {
  if (new URLSearchParams(location.search).has('limpio')) return;
  const A = window.PDAlmacen, COL = 'notas';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  let notas = {}, modo = null, ver = true;

  const css = el('style');
  css.textContent = `
.pd-herr{position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:9998;display:flex;flex-direction:column;gap:6px;background:#1f1f1f;padding:6px;border-radius:18px;box-shadow:0 8px 28px rgba(0,0,0,.25);font:500 12px/1.1 system-ui,sans-serif}
.pd-herr button{all:unset;cursor:pointer;color:#fff;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border-radius:12px;min-width:54px;text-align:center}
.pd-herr button:hover{background:#333}.pd-herr button[aria-pressed=true]{background:#3A5BFF}
.pd-herr svg{width:20px;height:20px}
.pd-herr .pd-n{background:#FF2E88;border-radius:999px;padding:1px 6px;font-size:11px}
.pd-capa{position:absolute;left:0;top:0;width:0;height:0;z-index:9990}
.pd-pin{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#3A5BFF;color:#fff;border:2px solid #fff;font:600 12px/22px system-ui,sans-serif;text-align:center;cursor:pointer;box-shadow:0 4px 12px rgba(58,91,255,.5);z-index:2}
.pd-caja{position:absolute;border:2px solid #3A5BFF;background:rgba(58,91,255,.06);border-radius:6px;pointer-events:none}
.pd-caja.tenue{border-style:dashed;background:none;opacity:.55}
.pd-oculto .pd-pin,.pd-oculto .pd-caja:not(.pd-sel){display:none}
.pd-sel{border:3px solid #FF2E88;background:rgba(255,46,136,.08);box-shadow:0 0 0 4000px rgba(16,34,58,.18)}
.pd-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;z-index:10000;background:#0f9d58;color:#fff;padding:12px 20px;border-radius:999px;font:500 15px system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:.25s;pointer-events:none}
.pd-toast.ve{opacity:1;transform:translate(-50%,0)}.pd-toast.mal{background:#D3115F}
.pd-herr button[aria-pressed=true]{box-shadow:0 0 0 2px #fff inset}
.pd-velo{position:fixed;inset:0;z-index:9995;cursor:crosshair;background:rgba(16,34,58,.06)}
.pd-aviso{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;background:#3A5BFF;font-size:15px!important;padding:12px 20px!important;color:#fff;padding:9px 16px;border-radius:999px;font:500 13px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.pd-foco{outline:3px solid #3A5BFF!important;outline-offset:2px!important;cursor:pointer!important}
.pd-pop{position:fixed;z-index:9999;width:min(340px,calc(100vw - 24px));background:#fff;border-radius:16px;box-shadow:0 18px 50px -12px rgba(16,34,58,.45);padding:14px;font:400 14px/1.35 system-ui,sans-serif;color:#10223a}
.pd-pop .pd-que{font-size:12px;color:#5f6b7a;margin:0 0 8px;max-height:3.9em;overflow:hidden}
.pd-pop .pd-fila{display:flex;gap:8px;align-items:flex-start}
.pd-pop textarea{flex:1;min-height:80px;resize:vertical;font:inherit;padding:10px 12px;border:1px solid #cfd6df;border-radius:12px;background:#fafbfc;color:#10223a}
.pd-pop textarea:focus{outline:2px solid #3A5BFF;outline-offset:1px;background:#fff}
.pd-pop .pd-bot{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
.pd-pop .pd-bot button{all:unset;cursor:pointer;padding:8px 14px;border-radius:999px;font-weight:500}
.pd-pop .pd-ok{background:#3A5BFF;color:#fff}.pd-pop .pd-no{color:#5f6b7a}.pd-pop .pd-del{color:#D3115F;margin-right:auto}
.pd-lista{position:fixed;right:84px;top:50%;transform:translateY(-50%);z-index:9998;width:min(360px,calc(100vw - 100px));max-height:70vh;overflow:auto;background:#fff;border-radius:16px;box-shadow:0 18px 50px -12px rgba(16,34,58,.45);padding:12px;font:400 14px/1.35 system-ui,sans-serif;color:#10223a}
.pd-lista h3{font:600 14px system-ui,sans-serif;margin:2px 4px 8px}
.pd-lista button.pd-it{all:unset;cursor:pointer;display:flex;gap:10px;padding:8px;border-radius:10px;width:calc(100% - 16px)}
.pd-lista button.pd-it:hover{background:#f1f3f4}
.pd-lista .pd-it b{flex:0 0 22px;height:22px;border-radius:50%;background:#3A5BFF;color:#fff;font:600 11px/22px system-ui;text-align:center}
.pd-lista .pd-it small{display:block;color:#8a94a3;font-size:12px;margin-top:2px}
.pd-lista .pd-vacia{color:#5f6b7a;padding:4px 6px 8px}
@media (max-width:600px){.pd-herr{top:auto;bottom:140px;transform:none;right:8px}.pd-herr button{min-width:44px;padding:7px 4px;font-size:11px}.pd-lista{right:8px;left:8px;width:auto;top:auto;bottom:140px;transform:none;max-height:55vh}}`;
  document.head.append(css);

  const ICO = {
    senalar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l7 17 2.5-7L21 10.5z"/></svg>',
    recuadro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2.5"><rect x="3.5" y="5" width="17" height="14" rx="2"/></svg>',
    notas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    ojo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  /* --- descripción y localización de un elemento --- */
  const esHerr = n => n && n.closest && n.closest('.pd-herr,.pd-pop,.pd-lista,.pd-capa,.pd-velo,.pd-toast,.pd-aviso,.rev,.huecos');
  const selector = n => {
    if (!n || n === document.body) return 'body';
    const partes = [];
    for (let e = n; e && e !== document.body && partes.length < 12; e = e.parentElement) {
      if (e.id && !/^pd-/.test(e.id)) { partes.unshift('#' + CSS.escape(e.id)); break; }
      let i = 1; for (let h = e.previousElementSibling; h; h = h.previousElementSibling) if (h.tagName === e.tagName) i++;
      partes.unshift(e.tagName.toLowerCase() + ':nth-of-type(' + i + ')');
    }
    return partes.join(' > ');
  };
  const busca = s => { try { return s ? document.querySelector(s) : null; } catch (e) { return null; } };
  const describe = n => {
    const sec = n.closest('section[id],header,footer,main,[id]');
    const tit = sec && sec.querySelector('h1,h2,h3');
    const txt = (n.innerText || n.alt || n.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    const tipo = n.matches('a,button,[role=button]') ? 'botón/enlace' : n.matches('img,svg,picture,video,canvas') ? 'imagen' : n.matches('h1,h2,h3,h4') ? 'título' : n.matches('p,li,span,small,b,strong,em') ? 'texto' : 'bloque';
    return { tipo, etiqueta: n.tagName.toLowerCase(), texto: txt, seccion: sec ? (sec.id ? '#' + sec.id : sec.tagName.toLowerCase()) + (tit ? ' · ' + tit.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : '') : '' };
  };
  const dentro = r => {
    const vistos = new Set(), out = [];
    document.querySelectorAll('h1,h2,h3,h4,p,a,button,li,img,figcaption,label,b,strong,small,span').forEach(n => {
      if (out.length >= 10 || esHerr(n)) return;
      const q = n.getBoundingClientRect(); if (!q.width || !q.height) return;
      const cx = q.left + scrollX + q.width / 2, cy = q.top + scrollY + q.height / 2;
      if (cx < r.x || cx > r.x + r.w || cy < r.y || cy > r.y + r.h) return;
      const t = (n.tagName === 'IMG' ? 'imagen: ' + (n.alt || n.src.split('/').pop()) : n.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      if (!t || [...vistos].some(v => v.includes(t))) return;
      vistos.add(t); out.push(t);
    });
    return out;
  };
  const rectDoc = n => { const r = n.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };

  /* --- capa con chinchetas --- */
  const capa = el('div', 'pd-capa'); document.documentElement.append(capa);
  const posicion = nt => {
    const a = busca(nt.selector);
    if (a && (a.offsetParent !== null || a.getClientRects().length)) {
      const r = rectDoc(a);
      if (nt.tipo === 'recuadro' && nt.rel) return { x: r.x + nt.rel.x * r.w, y: r.y + nt.rel.y * r.h, w: nt.rel.w * r.w, h: nt.rel.h * r.h };
      if (r.w || r.h) return r;
    }
    return nt.rect;
  };
  const ordenadas = () => Object.entries(notas).filter(([, n]) => n.pagina === A.pagina).sort((a, b) => (a[1].fecha > b[1].fecha ? 1 : -1));
  const pinta = () => {
    capa.textContent = ''; if (sel) capa.append(sel);
    capa.classList.toggle('pd-oculto', !ver);
    ordenadas().forEach(([k, nt], i) => {
      const r = posicion(nt); if (!r) return;
      const caja = el('div', 'pd-caja' + (nt.tipo === 'elemento' ? ' tenue' : ''));
      Object.assign(caja.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
      const pin = el('button', 'pd-pin', String(i + 1)); pin.type = 'button';
      Object.assign(pin.style, { left: r.x + 'px', top: r.y + 'px' });
      pin.title = nt.comentario;
      pin.addEventListener('click', e => { e.stopPropagation(); abre({ k, nota: nt, r, en: { x: e.clientX, y: e.clientY } }); });
      capa.append(caja, pin);
    });
    const n = ordenadas().length; cuenta.textContent = n; cuenta.hidden = !n;
  };
  let tPinta; const repinta = () => { clearTimeout(tPinta); tPinta = setTimeout(pinta, 120); };
  addEventListener('resize', repinta); addEventListener('load', repinta);

  /* --- ventana del comentario --- */
  let pop = null;
  let sel = null;
  const marcaSel = r => { quitaSel(); sel = el('div', 'pd-caja pd-sel'); Object.assign(sel.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); capa.append(sel); };
  const quitaSel = () => { if (sel) { sel.remove(); sel = null; } };
  const cierra = () => { quitaSel(); if (pop) { A.para(); pop.remove(); pop = null; } };
  const abre = ({ k, nota, r, en }) => {
    cierra(); salir();
    if (!en) { const vx = r.x - scrollX, vy = r.y - scrollY; en = { x: Math.min(Math.max(vx, 8), innerWidth - 40), y: Math.min(Math.max(vy + Math.min(r.h, 60), 8), innerHeight - 40) }; }
    marcaSel(r);
    pop = el('div', 'pd-pop');
    const d = nota.desc || {};
    const que = el('p', 'pd-que', nota.tipo === 'recuadro' ? 'Recuadro' + (d.seccion ? ' en ' + d.seccion : '') : `${d.tipo || 'elemento'}${d.texto ? ': «' + d.texto + '»' : ''}${d.seccion ? ' · ' + d.seccion : ''}`);
    const fila = el('div', 'pd-fila');
    const ta = el('textarea'); ta.placeholder = '¿Qué cambiarías aquí?'; ta.value = nota.comentario || '';
    fila.append(ta); if (A.hayMic()) fila.append(A.botonMic(ta));
    const bot = el('div', 'pd-bot');
    const ok = el('button', 'pd-ok', 'Guardar'), no = el('button', 'pd-no', 'Cancelar');
    if (k) { const del = el('button', 'pd-del', 'Borrar'); bot.append(del);
      del.addEventListener('click', async () => { delete notas[k]; cierra(); pinta(); try { await A.borra(COL, k); toast('Nota borrada'); } catch (e) { toast('No se ha podido borrar', true); } }); }
    bot.append(no, ok);
    pop.append(que, fila, bot);
    document.documentElement.append(pop);
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    const x = Math.min(Math.max(8, en.x - 20), innerWidth - pw - 8);
    const y = en.y + 16 + ph < innerHeight - 8 ? en.y + 16 : Math.max(8, en.y - ph - 16);
    Object.assign(pop.style, { left: x + 'px', top: y + 'px' });
    no.addEventListener('click', cierra);
    ok.addEventListener('click', async () => {
      const c = ta.value.trim(); if (!c) { ta.focus(); return; }
      const id = k || 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const v = { ...nota, comentario: c, fecha: nota.fecha || new Date().toISOString(), editada: k ? new Date().toISOString() : undefined };
      if (v.editada === undefined) delete v.editada;
      notas[id] = v; cierra(); pinta();
      const num = ordenadas().findIndex(([kk]) => kk === id) + 1;
      try { await A.guarda(COL, id, v); toast(k ? `Nota ${num} actualizada` : `Nota ${num} guardada ✓`); } catch (e) { toast('No se ha podido guardar la nota', true); }
    });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) ok.click(); if (e.key === 'Escape') cierra(); });
    setTimeout(() => ta.focus(), 30);
  };
  const base = () => ({ pagina: A.pagina, url: location.pathname.replace(/^.*?\/(?=(despegue-2026|propuesta|estudio|aplicar|apuntes)\/|$)/, '/') + location.search, vista: { w: innerWidth, h: innerHeight }, estado: 'abierta' });

  /* --- avisos --- */
  let tT = null, tEl = null;
  const toast = (t, mal) => { if (!tEl) { tEl = el('div', 'pd-toast'); tEl.setAttribute('role', 'status'); document.body.append(tEl); }
    tEl.textContent = t; tEl.classList.toggle('mal', !!mal); tEl.classList.add('ve'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('ve'), 2600); };
  let aviso = null;
  const avisa = t => { if (!aviso) { aviso = el('div', 'pd-aviso'); document.body.append(aviso); } aviso.textContent = t; aviso.hidden = !t; };

  /* --- modo Señalar --- */
  let foco = null;
  const sobre = e => { const n = e.target; if (esHerr(n) || n === document.body || n === document.documentElement) return; if (foco !== n) { foco && foco.classList.remove('pd-foco'); foco = n; n.classList.add('pd-foco'); } };
  const pulsa = e => {
    if (esHerr(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    const n = foco || e.target; n.classList.remove('pd-foco');
    const r = rectDoc(n);
    abre({ nota: { ...base(), tipo: 'elemento', selector: selector(n), desc: describe(n), rect: r }, r, en: { x: e.clientX, y: e.clientY } });
  };
  const bloquea = e => { if (!esHerr(e.target)) { e.preventDefault(); e.stopPropagation(); } };

  /* --- modo Recuadro --- */
  let velo = null;
  const empiezaRecuadro = () => {
    velo = el('div', 'pd-velo'); document.body.append(velo);
    let ini = null, caja = null;
    velo.addEventListener('pointerdown', e => {
      ini = { x: e.pageX, y: e.pageY }; velo.setPointerCapture(e.pointerId);
      caja = el('div', 'pd-caja'); capa.append(caja);
    });
    velo.addEventListener('pointermove', e => {
      if (!ini) return;
      const x = Math.min(ini.x, e.pageX), y = Math.min(ini.y, e.pageY);
      Object.assign(caja.style, { left: x + 'px', top: y + 'px', width: Math.abs(e.pageX - ini.x) + 'px', height: Math.abs(e.pageY - ini.y) + 'px' });
    });
    velo.addEventListener('pointerup', e => {
      if (!ini) return;
      const r = { x: Math.min(ini.x, e.pageX), y: Math.min(ini.y, e.pageY), w: Math.abs(e.pageX - ini.x), h: Math.abs(e.pageY - ini.y) };
      ini = null;
      if (r.w < 8 || r.h < 8) { caja.remove(); return; }
      velo.style.pointerEvents = 'none';
      let ancla = document.elementFromPoint(r.x + r.w / 2 - scrollX, r.y + r.h / 2 - scrollY);
      velo.style.pointerEvents = '';
      // ancla: el primer antepasado que contiene todo el recuadro
      while (ancla && ancla !== document.body) { const a = rectDoc(ancla); if (a.x <= r.x + 2 && a.y <= r.y + 2 && a.x + a.w >= r.x + r.w - 2 && a.y + a.h >= r.y + r.h - 2) break; ancla = ancla.parentElement; }
      if (!ancla || esHerr(ancla)) ancla = document.body;
      const a = rectDoc(ancla);
      const rel = a.w && a.h ? { x: (r.x - a.x) / a.w, y: (r.y - a.y) / a.h, w: r.w / a.w, h: r.h / a.h } : null;
      abre({ nota: { ...base(), tipo: 'recuadro', selector: selector(ancla), rel, rect: r, desc: { seccion: describe(ancla).seccion, texto: '', contiene: dentro(r) } }, r, en: { x: e.clientX, y: e.clientY } });
      caja.remove();
    });
  };

  /* --- barra --- */
  const herr = el('div', 'pd-herr'); herr.setAttribute('role', 'toolbar'); herr.setAttribute('aria-label', 'Notas de la maqueta');
  const boton = (id, ico, txt) => { const b = el('button'); b.type = 'button'; b.dataset.m = id; b.setAttribute('aria-pressed', 'false'); b.innerHTML = ico; b.append(el('span', null, txt)); herr.append(b); return b; };
  const bS = boton('senalar', ICO.senalar, 'Señalar'), bR = boton('recuadro', ICO.recuadro, 'Recuadro'), bN = boton('notas', ICO.notas, 'Notas'), bV = boton('ver', ICO.ojo, 'Ocultar');
  const cuenta = el('span', 'pd-n'); cuenta.hidden = true; bN.append(cuenta);

  const salir = () => {
    if (modo === 'senalar') { removeEventListener('mouseover', sobre, true); removeEventListener('click', pulsa, true); removeEventListener('pointerdown', bloquea, true); foco && foco.classList.remove('pd-foco'); foco = null; }
    if (modo === 'recuadro' && velo) { velo.remove(); velo = null; }
    modo = null; bS.setAttribute('aria-pressed', 'false'); bR.setAttribute('aria-pressed', 'false'); avisa('');
  };
  const entra = m => {
    const era = modo; salir(); cierra(); lista && (lista.remove(), lista = null, bN.setAttribute('aria-pressed', 'false'));
    if (era === m) return;
    modo = m;
    if (m === 'senalar') { addEventListener('mouseover', sobre, true); addEventListener('click', pulsa, true); addEventListener('pointerdown', bloquea, true); bS.setAttribute('aria-pressed', 'true'); avisa('Modo Señalar: toca una sección, un texto o un botón · Esc para salir'); }
    if (m === 'recuadro') { empiezaRecuadro(); bR.setAttribute('aria-pressed', 'true'); avisa('Modo Recuadro: arrastra sobre la zona · Esc para salir'); }
  };
  bS.addEventListener('click', () => entra('senalar'));
  bR.addEventListener('click', () => entra('recuadro'));
  bV.addEventListener('click', () => { ver = !ver; bV.lastChild.textContent = ver ? 'Ocultar' : 'Mostrar'; bV.setAttribute('aria-pressed', String(!ver)); pinta(); toast(ver ? 'Notas visibles en la página' : 'Notas ocultas'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { salir(); cierra(); } });

  let lista = null;
  bN.addEventListener('click', () => {
    salir(); cierra();
    if (lista) { lista.remove(); lista = null; bN.setAttribute('aria-pressed', 'false'); return; }
    bN.setAttribute('aria-pressed', 'true');
    lista = el('div', 'pd-lista'); lista.append(el('h3', null, 'Notas de esta página'));
    const ns = ordenadas();
    if (!ns.length) lista.append(el('p', 'pd-vacia', 'Aún no hay notas. Usa «Señalar» o «Recuadro».'));
    ns.forEach(([k, nt], i) => {
      const it = el('button', 'pd-it'); it.type = 'button';
      const t = el('span'); t.append(el('span', null, nt.comentario), el('small', null, nt.tipo === 'recuadro' ? 'Recuadro' : (nt.desc && nt.desc.texto ? '«' + nt.desc.texto.slice(0, 50) + '»' : nt.desc && nt.desc.tipo)));
      it.append(el('b', null, String(i + 1)), t);
      it.addEventListener('click', () => { const r = posicion(nt); if (r) scrollTo({ top: Math.max(0, r.y - innerHeight / 3), behavior: 'smooth' }); lista.remove(); lista = null; bN.setAttribute('aria-pressed', 'false'); setTimeout(() => abre({ k, nota: nt, r: posicion(nt) }), 450); });
      lista.append(it);
    });
    document.body.append(lista);
  });

  const monta = () => { document.body.append(herr); A.lee(COL).then(o => { notas = o || {}; pinta(); }).catch(() => pinta()); new MutationObserver(m => { if (m.some(x => ![...x.addedNodes, ...x.removedNodes].every(n => n.nodeType !== 1 || esHerr(n) || n.classList.contains('pd-aviso')))) repinta(); }).observe(document.body, { childList: true, subtree: true }); };
  document.body ? monta() : addEventListener('DOMContentLoaded', monta);
})();
