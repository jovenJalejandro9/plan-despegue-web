/* Opción D · España encendida (de A).
   El mapa de puntos ocupa la portada entera; tres piezas grandes se relevan sobre él.
   Cada vez que llega una pieza o le pasa algo, sale su aviso y el mapa se enciende bajo ella con el color de su frente;
   además, ondas sueltas van tiñendo España con el degradado de la marca (sin señalar ningún sitio). */
(() => {
const { $, quieto, movil } = MP;
const escena = $('.d-escena'), cv = $('.d-lienzo'), can = $('.d-can');

MP.despues(() => MP.geo().then(G => {
  // Península + Baleares: x 54..750, y 6..552 · Canarias: x 16..351, y 587..706 (unidades del mapa)
  const PB = [54, 6, 750, 552], CB = [16, 587, 351, 706];
  let ultimoL = null;
  const coloca = (W, H) => {
    const m = W < 900;
    const s = m ? (W * .93) / (PB[2] - PB[0]) : Math.min((H * .97) / (PB[3] - PB[1]), (W * .7) / (PB[2] - PB[0]));
    const cx = m ? W * .5 : W * .63, cy = m ? 22 + (PB[3] - PB[1]) * s / 2 : H * .5;
    const ox = cx - (PB[0] + PB[2]) / 2 * s, oy = cy - (PB[1] + PB[3]) / 2 * s;
    // Canarias en su recuadro, abajo a la derecha, con aire respecto a la costa
    const kc = s * (m ? .46 : .56);
    const cw = (CB[2] - CB[0]) * kc, ch = (CB[3] - CB[1]) * kc;
    const cx0 = m ? W - cw - 12 : W - cw - 110, cy0 = m ? cy + (PB[3] - PB[1]) * s / 2 - ch + 6 : H - ch - 34;
    const L = { paso: +((m ? 5.4 : 7.2) / s).toFixed(2), radio: m ? 1.55 : 2.1,
      f: (x, y, c) => c ? [cx0 + (x - CB[0]) * kc, cy0 + (y - CB[1]) * kc, .92] : [ox + x * s, oy + y * s, 1] };
    ultimoL = { cx0, cy0, cw, ch };
    return L;
  };
  const P = PUNTOS.crea({ canvas: cv, geo: G, coloca, quieto, lleno: .55, base: '#C6CFDD', halo: .55, entrada: 1500, olvido: 90000,
    ambiente: { cada: 2100, R: 170, deja: .42 }, velocidad: .34,
    alCambiar: () => recuadro() });
  if (!P) { escena.classList.add('d-sin'); }
  const recuadro = () => { if (!ultimoL) return; can.style.left = ultimoL.cx0 + 'px'; can.style.top = ultimoL.cy0 + 'px'; };

  const D = ESC.director({ escena, evita: [$('.mp-txt')], compas: 3200,
    // en móvil el aviso sale encima de la pieza, en la franja entre España y la pieza
    posAviso: (p, aw, ah, W) => W < 900 ? [[(p.l + p.r) / 2 - aw / 2, p.t - ah + 12, '50%', '100%']] : null,
    pulso: (x, y, c) => P && P.onda(x, y, c, movil() ? 160 : 260, .6, 1),
    paralaje: (ax, ay) => { cv.style.translate = `${(-ax * 8).toFixed(2)}px ${(-ay * 6).toFixed(2)}px`; } });

  requestAnimationFrame(() => {
    P && P.monta(); recuadro();
    escena.classList.add('d-listo');
    D.monta();
    if (quieto) return;
    MP.vigila($('#mapa'), v => { P && P.corre(v); D.corre(v); });
  });
}));
})();
