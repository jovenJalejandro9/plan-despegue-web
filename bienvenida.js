/* Bienvenida de la brújula (Alex, 17-dic): unos segundos al abrir /b/<código>, encima de la brújula.
   Logo «Plan Despegue» (P y D de colores, letras.js) con el municipio al lado, el nombre del negocio, «¡Esperamos que
   te sirva!» y la recomendación de verla en un ordenador. Se cierra sola o con un toque. Una vez por sesión y enlace.
   El nombre lo manda la propia brújula (la Torre le añade un postMessage solo hacia plandespegue.com, 17-dic): se
   espera hasta 2,5 s; si no llega, sale sin nombre. */
(function () {
  var cod = window.__brujula; if (!cod) return;
  var ORIGEN_B = 'https://m-d52a2f48a6.agentsites.dev', hecho = false;
  var empezar = function (nombre) { if (hecho) return; hecho = true; mostrar(nombre); };
  window.addEventListener('message', function (e) {
    var f = document.querySelector('iframe.b');
    /* la Torre sirve la brújula con CSP «sandbox» (origen opaco: «null»): vale solo si viene de su propio iframe */
    if ((e.origin !== ORIGEN_B && e.origin !== 'null') || !f || e.source !== f.contentWindow) return;
    if (e.data && e.data.pd === 'brujula' && typeof e.data.nombre === 'string') empezar(e.data.nombre.slice(0, 80));
  });
  if (window.__nombrePrueba) setTimeout(function () { empezar(window.__nombrePrueba); }, 300);
  setTimeout(function () { empezar(''); }, 2500);
  function mostrar(nombre) {
  var MUNI = { tc: 'Tres Cantos' };
  var muni = MUNI[cod.split('-')[0]] || '';
  var clave = 'pd-bienvenida-' + cod;
  try { if (sessionStorage.getItem(clave)) return; sessionStorage.setItem(clave, '1'); } catch (e) {}
  var DUR = 5500;
  var css = document.createElement('style');
  css.textContent = [
    '.pdb{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:24px;box-sizing:border-box;font-family:"Google Sans Flex",system-ui,-apple-system,"Segoe UI",sans-serif;color:#10223A;background:rgba(246,247,249,.78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .35s ease;cursor:pointer}',
    '.pdb.on{opacity:1}',
    '.pdb .c{width:min(600px,100%);box-sizing:border-box;background:#fff;border-radius:24px;padding:26px 28px 22px;box-shadow:0 1px 0 #E3E8EF inset,0 24px 60px rgba(16,34,58,.16);transform:translateY(8px) scale(.98);transition:transform .35s ease}',
    '.pdb.on .c{transform:none}',
    '.pdb .tira{display:flex;height:4px;border-radius:4px;overflow:hidden;margin:0 0 22px}.pdb .tira i{flex:1}',
    '.pdb .cab{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;margin:0 0 20px;padding-bottom:16px;border-bottom:1px solid #EEF1F5}',
    '.pdb .logo{font-weight:500;font-size:18px;letter-spacing:-.3px;line-height:1}',
    '.pdb .muni{font-size:14px;color:#556579;padding-left:9px;border-left:1px solid #D5DCE5;line-height:1}',
    '.pdb h2{font-weight:400;font-size:21px;line-height:28px;letter-spacing:-.3px;margin:0 0 20px;color:#3C4858;text-wrap:balance}@media (max-width:480px){.pdb{padding:16px}.pdb .c{padding:22px 20px 18px;border-radius:20px}.pdb h2{font-size:19px;line-height:26px}.pdb .orden{font-size:14px}.pdb .orden .o-l{display:none}.pdb .orden .o-c{display:inline}}.pdb h2 b{font-weight:600;color:#10223A}',
    '.pdb p{font-size:16px;line-height:1.5;color:#3C4858;margin:0 0 16px}',
    '.pdb .orden{display:flex;align-items:center;gap:8px;margin:0 0 18px;padding:10px 12px;background:#F2F5FF;border-radius:12px;color:#2440C9;font-size:14px;line-height:1.35}',
    '.pdb .orden svg{flex:none}.pdb .o-c{display:none}',
    '.pdb .pie{display:flex;align-items:center;gap:12px;font-size:13px;color:#8090A3}',
    '.pdb .barra{flex:1;height:3px;background:#E3E8EF;border-radius:3px;overflow:hidden}.pdb .barra i{display:block;height:100%;background:#3A5BFF;transform-origin:left;animation:pdbBarra ' + DUR + 'ms linear forwards}',
    '@keyframes pdbBarra{from{transform:scaleX(1)}to{transform:scaleX(0)}}',
    '@media (prefers-reduced-motion:reduce){.pdb,.pdb .c{transition:none}.pdb .barra i{animation:none}}'
  ].join('');
  document.head.appendChild(css);
  var portatil = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>';
  var d = document.createElement('div');
  d.className = 'pdb'; d.setAttribute('role', 'status');
  d.innerHTML = '<div class="c"><div class="tira"><i style="background:#31D2BE"></i><i style="background:#3A5BFF"></i><i style="background:#FF2E88"></i><i style="background:#FFC21A"></i></div>' +
    '<div class="cab"><span class="logo">Plan Despegue</span>' + (muni ? '<span class="muni">' + muni + '</span>' : '') + '</div>' +
    '<h2><b></b>¡esperamos que te sirva para impulsar tu negocio!</h2>' +
    '<div class="orden">' + portatil + '<span class="o-l">Te recomendamos verla en un ordenador</span><span class="o-c">Mejor verla en un ordenador</span></div>' +
    '<div class="pie"><div class="barra"><i></i></div><span>Toca para empezar</span></div></div>';
  if (nombre) d.querySelector('h2 b').textContent = nombre + ', ';
  else d.querySelector('h2').textContent = '¡Esperamos que te sirva para impulsar tu negocio!';
  document.body.appendChild(d);
  /* el logo, como en la web: la P y la D de colores (letras.js; si no está, queda el texto) */
  var pinta = function () {
    if (!window.LETRAS) return;
    var C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], F = 'Google Sans Flex', W = 500;
    try {
      d.querySelector('.logo').innerHTML = LETRAS.paint('P', F, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 }) +
        'lan ' + LETRAS.Dp(F, W, { c: C, top: 'no', ang: 70, chip: 'palo' }) + 'espegue';
    } catch (e) {}
  };
  pinta(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinta);
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
  var t, fuera = function () { clearTimeout(t); d.classList.remove('on'); setTimeout(function () { d.remove(); }, 400); };
  t = setTimeout(fuera, DUR);
  d.addEventListener('click', fuera);
  }
})();
