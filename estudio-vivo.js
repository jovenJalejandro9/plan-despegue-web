/* Ficha viva del estudio de muestra (Peine de Olivo): pestañas Mercado · Competencia · Diseño que alternan solas.
   Una sola pieza para la portada (#f-estudio) y Negocio Local («Qué recibes»). Datos: contenido.js → estudioMuestra y ejemplo */
window.pintaEstudio = (D, R = '') => {
  const EM = D.estudioMuestra, n = D.ejemplo;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MES = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const maxT = EM.terminos[0][1], maxM = Math.max(...EM.meses);
  const miles = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `<div class="em-hoja" data-em>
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
              <ul class="em-col">${EM.diseno.paleta.map(([nom, hex, de, img]) => `<li><span class="em-col-f"><img src="${R}img/olivo/color-${img}.webp" alt="" width="88" height="88" loading="lazy" decoding="async"><i style="background:${hex}"></i></span><b>${nom}</b><small>${de}</small></li>`).join('')}</ul>
              <figure class="em-web"><img src="${R}img/olivo/web-pc-poster.webp" alt="La portada de la web de ${esc(n.n)} con esos colores y esas letras" width="768" height="480" loading="lazy" decoding="async"><figcaption>Así quedan en tu web</figcaption></figure></div>
            <div class="em-t"><p class="em-et">Letras con un porqué</p>
              <ul class="em-let">${EM.diseno.letras.map(([fam, cls, muestra, por]) => `<li><p class="${cls}">${muestra}</p><small><b>${fam}</b> · ${por}</small></li>`).join('')}</ul></div>
          </div>
        </div>
      </div>
    </div>`;
};
/* Alterna las pestañas cada 4,8 s mientras se ve; un clic la deja fija. Nada con reduced-motion */
window.animaEstudio = em => {
  if (!em) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
};
