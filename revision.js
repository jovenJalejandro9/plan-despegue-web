/* Solo maqueta: atajos a las piezas que no se enlazan desde la web pública.
   No aparece con ?limpio. Borrar este script al publicar. */
(() => {
  if (new URLSearchParams(location.search).has('limpio')) return;
  const base = new URL('.', document.currentScript.src).href;
  const aqui = location.href.split(/[?#]/)[0];
  const piezas = [
    ['', 'Web del Plan'],
    ['despegue-2026/', 'Despegue 2026'],
    ['propuesta/', 'Lo que recibe el negocio · 50 €'],
    ['propuesta/?estado=caducada', 'Caducada'],
    ['estudio/', 'Estudio de su web'],
    ['aplicar/', 'Formulario 50 %'],
    ['apuntes/', 'Apuntes'],
  ];
  const css = document.createElement('style');
  css.textContent = `.rev{position:fixed;right:12px;top:72px;z-index:9999;font:500 13px/1.2 system-ui,sans-serif}
.rev summary{list-style:none;cursor:pointer;background:#1f1f1f;color:#fff;padding:9px 14px;border-radius:999px;box-shadow:0 4px 16px rgba(0,0,0,.2)}
.rev summary::-webkit-details-marker{display:none}
.rev nav{position:absolute;right:0;top:44px;background:#fff;border:1px solid #ddd;border-radius:14px;padding:6px;box-shadow:0 8px 28px rgba(0,0,0,.18);min-width:250px}
.rev a{display:block;padding:9px 12px;border-radius:9px;color:#1f1f1f;text-decoration:none}
.rev a:hover{background:#f1f3f4}.rev a[aria-current]{background:#e8f0fe;color:#1a56db}`;
  const d = document.createElement('details');
  d.className = 'rev';
  d.innerHTML = `<summary>Piezas de la maqueta</summary><nav>${piezas.map(([r, t]) => {
    const h = base + r; const cur = h.split(/[?#]/)[0] === aqui && (r.includes('?') ? location.search === '?' + r.split('?')[1] : !location.search);
    return `<a href="${h}"${cur ? ' aria-current="page"' : ''}>${t}</a>`; }).join('')}</nav>`;
  const pon = () => { document.head.append(css); document.body.append(d); };
  document.body ? pon() : addEventListener('DOMContentLoaded', pon);
})();
