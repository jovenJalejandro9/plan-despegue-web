/* Estudio de tu web · COPIA DE MUESTRA (negocio inventado: Peine de Olivo). La plantilla buena está en ../estudio/.
   Todo lo que cambia de un negocio a otro está en DATOS. Las capturas y las medidas
   salen de herramientas/capturar.py (img/<prefijo>-*.webp y img/<prefijo>-medidas.json).
   Coordenadas de las cotas: píxeles CSS de la captura (390 × 844 en móvil, 1280 × 800/900 en escritorio).
   Un dato sin verificar va con `relleno: 'qué falta y de dónde saldrá'` y se marca como hueco. */

const DATOS = {
  /* MUESTRA: negocio, competencia y cifras inventados (verosímiles) para enseñar cómo es un estudio.
     Peine de Olivo no existe; los nombres de la competencia tampoco. */
  muestra: 'Estudio de muestra · negocio y datos inventados',
  negocio: 'Peine de Olivo',
  sector: 'peluquería',
  zona: 'Linares',
  zonaLarga: 'Centro de Linares, Jaén',
  fecha: '8 de diciembre de 2026',
  fechaISO: '2026-12-08',
  local: 'peluquería',
  web: 'web-muestra/',
  lectura: '2 minutos',
  portada: {
    entrada: 'Tu mercado y las decisiones clave de tu nueva web.',
    movil: 'img/olivo-portada-movil.webp',
    escritorio: 'img/olivo-portada-escritorio.webp'
  },

  mercado: {
    titulo: 'Quién te busca y qué encuentra.',
    busquedas: {
      total: '≈ 2.300',
      frase: 'búsquedas al mes en Linares.',
      terminos: [
        ['peluquería linares', 880],
        ['peluquería cerca de mí', 720],
        ['barbería linares', 390],
        ['corte de pelo hombre', 170],
        ['mechas balayage', 90],
        ['peluquería sin cita', 50]
      ],
      fuente: 'Google · media mensual (12 meses · muestra)'
    },
    temporada: {
      titulo: 'Cuándo buscan',
      meses: [78, 70, 88, 96, 128, 120, 104, 66, 102, 92, 94, 150],
      picos: { 4: 'Comuniones', 11: 'Navidad' }
    },
    cerca: {
      titulo: 'Peluquerías cerca de ti',
      columna: 'Peluquería',
      aria: 'Distancia de cada peluquería a la tuya',
      frase: 'Siete peluquerías a menos de 2 km. Tu nota (4,8) está arriba; ahora falta convertirla en citas.',
      maxKm: 2, pasoKm: 0.5, tuKm: 0, tuEt: 'Tu peluquería',
      // [nombre, sitio, km desde tu peluquería, nota, reseñas, ¿es el negocio?]
      lista: [
        ['Peine de Olivo', 'Calle de la Corredera, 39, local 2', 0, 4.8, 127, true],
        ['Peluquería San Marcos', 'Calle San Marcos', 0.6, 4.9, 37, false],
        ['Estilistas Linarejos', 'Paseo de Linarejos', 0.75, 4.8, 176, false],
        ['Peluquería La Zarzuela', 'Calle La Zarzuela', 1.0, 4.7, 88, false],
        ['Tijeras de la Alameda', 'Paseo de la Alameda', 1.1, 4.8, 61, false],
        ['Peluquería Tijera Fina', 'Calle Viriato', 1.3, 4.4, 94, false],
        ['Estilistas Andalucía', 'Av. de Andalucía', 1.4, 4.6, 143, false],
        ['Estudio Burell', 'Calle Julio Burell', 1.6, 4.5, 212, false]
      ],
      fuente: 'Google Maps · datos de muestra'
    },
    ficha: {
      titulo: 'Así te ve hoy quien te busca',
      img: 'img/olivo-ficha.webp', w: 816, h: 1174,
      alt: 'Ficha de Google Maps de Peine de Olivo (simulada): fotos de la fachada, del salón y de un balayage, 4,8 estrellas con 127 reseñas, abierto hasta las 20:00 y, en sitio web, «Añadir sitio web»',
      puntos: [['Bien', '4,8 estrellas con 127 reseñas y buenas fotos.'], ['Falta', 'Tu web no sale en tu ficha: Google muestra «Añadir sitio web».'], ['Falta', 'Solo cita por teléfono en horario comercial.']],
      pie: 'Ficha simulada en móvil.'
    },
    lectura: 'Tienes una de las mejores notas de Linares (4,8). Tu web convierte esa reputación en citas.'
  },

  decisiones: [
    {
      titulo: 'Lo primero: qué haces y botón de cita.',
      texto: 'El 57 % de la mirada se queda arriba: servicios, horario en vivo y botón para pedir cita sin bajar.',
      medidas: ['Margen 20 px', 'Titular 41 px', 'Texto 17 px', 'Botón 52 px'],
      figura: {
        img: 'img/olivo-portada-movil.webp', w: 390, h: 844, tipo: 'movil',
        pie: 'Portada en móvil (390 px).',
        cotas: [
          { t: 'h', x1: 0, x2: 20, y: 468, l: '20' },
          { t: 'h', x1: 370, x2: 390, y: 468, l: '20' },
          { t: 'caja', x: 20, y: 85, w: 350, h: 126, l: 'Titular · Zodiak 41 px', pos: 'arriba' },
          { t: 'caja', x: 20, y: 328, w: 239, h: 52, l: 'Botón · 52 px de alto', pos: 'der' },
          { t: 'num', x: 10, y: 148, n: 1 },
          { t: 'num', x: 10, y: 265, n: 2 },
          { t: 'num', x: 10, y: 354, n: 3 },
          { t: 'num', x: 10, y: 428, n: 4 },
          { t: 'num', x: 10, y: 620, n: 5 }
        ],
        leyenda: [[1, 'Qué haces y dónde'], [2, 'Cómo trabajas'], [3, 'Pedir cita'], [4, 'Horario y nota'], [5, 'Tu salón']]
      }
    },
    {
      titulo: 'Colores sacados de tu peluquería.',
      texto: 'Crema de tus paredes, papel de tus baldosas, oliva de las toallas y cuero de los sillones.',
      paleta: [
        { nombre: 'Crema', hex: '#F5F0E6', de: 'Tus paredes', uso: 'Fondos', muestra: 'img/olivo-muestra-pared.webp', parte: 58 },
        { nombre: 'Papel', hex: '#FBF8F2', de: 'Tus baldosas', uso: 'Tarjetas', muestra: 'img/olivo-muestra-baldosa.webp', parte: 12 },
        { nombre: 'Oliva', hex: '#2E3820', de: 'Tus toallas', uso: 'Botones y rótulo', muestra: 'img/olivo-muestra-toalla.webp', parte: 1 },
        { nombre: 'Tabaco', hex: '#8B5A36', de: 'Tus sillones', uso: 'Detalles', muestra: 'img/olivo-muestra-sillon.webp', parte: 1 }
      ],
      fotos: 28,
      reparto: 'Peso de cada color en tu web.'
    },
    {
      titulo: 'Tus fotos, a la altura de tus trabajos.',
      texto: 'Partimos de tus fotos de móvil: limpiamos la escena, unificamos el fondo con tu marca y ajustamos la luz. Arrastra para comparar.',
      medidas: 'antesDespues',
      antesDespues: [
        { n: 'fachada', w: 1024, h: 768, t: 'Limpieza de escena · Fachada', cambio: '' },
        { n: 'balayage', w: 680, h: 850, t: 'Fondo y marca · Balayage miel', cambio: '' },
        { n: 'rizos', w: 680, h: 850, t: 'Luz y color · Corte para rizo', cambio: '' }
      ]
    },
    {
      titulo: 'Dos letras: oficio y lectura clara.',
      texto: 'Zodiak en títulos (como tu rótulo); General Sans para precios y horarios nítidos en móvil.',
      letras: [
        { familia: 'Zodiak', css: "'Zodiak',Georgia,serif", papel: 'Títulos', muestra: 'Corte, color y peinado' },
        { familia: 'General Sans', css: "'General Sans',system-ui,sans-serif", papel: 'Texto y botones', muestra: 'Lavar, cortar y peinar: 29,50 €. Pide tu cita en un minuto.' }
      ],
      escala: [
        ['Titular de portada', 'Zodiak', 60, 41],
        ['Título de bloque', 'Zodiak', 56, 34],
        ['Entrada', 'General Sans', 19, 17],
        ['Texto', 'General Sans', 17, 17]
      ],
      escalaPie: 'Escala tipográfica en escritorio y móvil.'
    },
    {
      titulo: 'Aire y orden de decisión.',
      texto: 'Seis bloques, una idea por bloque: portada, trabajos, precios, equipo, opiniones y mapa.',
      medidas: ['Margen 56 px', 'Texto 5 · foto 7', '6 bloques'],
      figura: {
        img: 'img/olivo-portada-escritorio.webp', w: 1280, h: 800, tipo: 'escritorio',
        pie: 'Portada en escritorio (1280 px).',
        cotas: [
          { t: 'h', x1: 0, x2: 56, y: 120, l: '56' },
          { t: 'h', x1: 1224, x2: 1280, y: 120, l: '56', ancho: true },
          { t: 'h', x1: 56, x2: 516, y: 178, l: 'Texto · 460 px' },
          { t: 'h', x1: 580, x2: 1224, y: 790, l: 'Foto · 644 px', ancho: true },
          { t: 'caja', x: 56, y: 523, w: 242, h: 52, l: 'Botón · 52 px', pos: 'der', ancho: true },
          { t: 'caja', x: 56, y: 603, w: 300, h: 53, l: '4,8 con 127 reseñas', pos: 'der', ancho: true }
        ]
      },
      bloques: {
        pie: 'Los 6 bloques en móvil.',
        lista: [
          ['img/olivo-bloque-1.webp', 'Portada', 'Qué haces y dónde'],
          ['img/olivo-bloque-2.webp', 'Trabajos', 'Diez ejemplos'],
          ['img/olivo-bloque-3.webp', 'Servicios y cita', 'Carta y WhatsApp'],
          ['img/olivo-bloque-4.webp', 'Equipo', 'Rocío, Nerea y Dani'],
          ['img/olivo-bloque-5.webp', 'Opiniones', 'Reseñas reales'],
          ['img/olivo-bloque-6.webp', 'Cómo llegar', 'Mapa y horario']
        ]
      }
    },
    {
      titulo: 'Pedir cita sin llamar.',
      texto: 'La clienta elige servicio, profesional y franja, y te llega el mensaje listo por WhatsApp (94,6 % lo usa).',
      medidas: ['4 pasos', 'Precios de tu carta', 'Solo días abiertos', 'Mensaje listo'],
      figura: {
        img: 'img/olivo-cita.webp', w: 1280, h: 900, tipo: 'escritorio',
        pie: 'Bloque «Servicios y cita».',
        cotas: [
          { t: 'h', x1: 56, x2: 693, y: 892, l: 'Tu carta · 637 px', ancho: true },
          { t: 'caja', x: 799, y: 159, w: 395, h: 74, l: 'Con quién', pos: 'dentro' },
          { t: 'caja', x: 799, y: 279, w: 395, h: 99, l: 'Qué día · solo los que abrís', pos: 'dentro', ancho: true },
          { t: 'caja', x: 799, y: 424, w: 395, h: 51, l: 'A qué hora', pos: 'dentro', ancho: true },
          { t: 'caja', x: 797, y: 589, w: 399, h: 168, l: 'El mensaje se escribe solo', pos: 'dentro' }
        ]
      }
    }
  ],

  ficha: [
    ['Bloques', '6, una idea por bloque'],
    ['Letras', 'Zodiak y General Sans'],
    ['Colores', '4, de tu peluquería'],
    ['Márgenes', '20 px móvil · 56 px escritorio'],
    ['Texto', '17 px (mín. 13 px)'],
    ['Botones', '52 px de alto'],
    ['Fotos', 'Tus fotos retocadas y unificadas'],
    ['Reseñas', 'De tus clientas en Google'],
    ['Citas', 'WhatsApp con mensaje listo o teléfono'],
    ['Horario', 'En directo con festivos y vacaciones']
  ],
  cierre: ''
};

/* ———————————————————————————————— render ———————————————————————————————— */
(() => {
  const D = DATOS;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = n => n.toLocaleString('es-ES', { maximumFractionDigits: 1, useGrouping: 'always' });
  const rel = t => t ? ` data-relleno="${esc(t)}"` : '';
  const pct = (v, t) => +(v / t * 100).toFixed(3) + '%';
  const MESES = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

  /* cotas en HTML encima de la captura: líneas finas con topes y etiquetas de tamaño fijo */
  const cotas = f => f.cotas.map(c => {
    const a = c.ancho ? ' solo-ancho' : '';
    if (c.t === 'h') return `<span class="ct ct-h${a}" style="left:${pct(c.x1, f.w)};width:${pct(c.x2 - c.x1, f.w)};top:${pct(c.y, f.h)}"><b>${esc(c.l)}</b></span>`;
    if (c.t === 'v') return `<span class="ct ct-v${a}" style="left:${pct(c.x, f.w)};top:${pct(c.y1, f.h)};height:${pct(c.y2 - c.y1, f.h)}"><b>${esc(c.l)}</b></span>`;
    if (c.t === 'caja') return `<span class="ct ct-caja ct-${c.pos || 'arriba'}${a}" style="left:${pct(c.x, f.w)};top:${pct(c.y, f.h)};width:${pct(c.w, f.w)};height:${pct(c.h, f.h)}"><b>${esc(c.l)}</b></span>`;
    if (c.t === 'num') return `<span class="ct ct-num${a}" style="left:${pct(c.x, f.w)};top:${pct(c.y, f.h)}">${c.n}</span>`;
    if (c.t === 'eje') return `<span class="ct ct-eje${a}" style="left:${pct(c.x, f.w)}"><b>${esc(c.l)}</b></span>`;
    return '';
  }).join('');

  const figura = (f, n) => `
    <figure class="fig fig-${f.tipo}">
      <div class="fig-lienzo" style="aspect-ratio:${f.w}/${f.h}">
        <img src="${f.img}" alt="${esc(f.pie)}" width="${f.w}" height="${f.h}" loading="lazy" decoding="async">
        <div class="fig-cotas" aria-hidden="true">${cotas(f)}</div>
      </div>
      <figcaption><span>Fig. ${n}</span>${esc(f.pie)}</figcaption>
    </figure>`;

  const medidas = m => m ? `<ul class="medidas">${m.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';

  /* ——— portada ——— */
  const portada = `
  <section class="est-portada"><div class="est-env est-portada-in">
    <div class="est-portada-txt">
      <p class="antetitulo">Estudio de tu web</p>
      <h1>${esc(D.negocio)}</h1>
      <p class="est-meta">${esc(D.zonaLarga)} · ${esc(D.fecha)}</p>${D.muestra ? `<p class="est-muestra">${esc(D.muestra)}</p>` : ''}
      <p class="est-entrada">${esc(D.portada.entrada)}</p>
      <ol class="est-indice">
        <li><a href="#mercado"><i>01</i>Tu mercado</a></li>
        <li><a href="#decisiones"><i>02</i>Las decisiones</a></li>
        <li><a href="#ficha"><i>03</i>Ficha de tu web</a></li>
      </ol>
      <p class="est-leer">Se lee en ${esc(D.lectura)}<span class="est-ver"> · <a href="${esc(D.web)}" target="_blank" rel="noopener">Ver tu web</a></span></p>
    </div>
    <div class="est-portada-vis" aria-hidden="true">
      <img class="pv-esc" src="${D.portada.escritorio}" alt="" width="1280" height="800" fetchpriority="high">
      <img class="pv-mov" src="${D.portada.movil}" alt="" width="390" height="844" fetchpriority="high">
    </div>
  </div></section>`;

  /* ——— 01 mercado ——— */
  const M = D.mercado, B = M.busquedas, T = M.temporada, C = M.cerca;
  const maxT = Math.max(...B.terminos.map(t => t[1]));
  const maxM = Math.max(...T.meses);
  const tusResenas = C.lista.filter(x => x[5]).reduce((s, x) => s + x[4], 0);
  const puntos = C.lista.map(x => `<i class="${x[5] ? 'tuyo' : x[4] ? '' : 'sin'}" style="left:${pct(x[2], C.maxKm)}" title="${esc(x[0])}"></i>`).join('');
  const grupo = C.grupo ? `<span class="esc-grupo" style="left:${pct(C.grupo.de, C.maxKm)};width:${pct(C.grupo.a - C.grupo.de, C.maxKm)}"><b>${esc(C.grupo.texto)}</b></span>` : '';
  const pasoKm = C.pasoKm || 2, nKm = Math.round(C.maxKm / pasoKm);
  const marcasKm = Array.from({ length: nKm + 1 }, (_, i) => `<span style="left:${pct(i * pasoKm, C.maxKm)}">${num(i * pasoKm)}${i === nKm ? ' km' : ''}</span>`).join('');
  const filas = [...C.lista].sort((a, b) => b[5] - a[5] || a[2] - b[2]).map(x => `
        <li class="${x[5] ? 'tuyo' : ''}">
          <span class="c-nom">${esc(x[0])}${x[5] ? ' <em>Tú</em>' : ''}<small>${esc(x[1])}</small></span>
          <span class="c-km">${x[5] && !x[2] ? 'Aquí' : num(x[2]) + ' km'}</span>
          <span class="c-nota">${x[3] ? `<b>${num(x[3])}</b><span class="c-est" style="--n:${x[3]}" aria-hidden="true"></span>` : '<span class="c-sin">Sin reseñas</span>'}</span>
          <span class="c-res">${x[4] ? `<span class="c-nm">${num(x[3])} ★ · </span>${num(x[4])}<small> reseñas</small>` : '<span class="c-sin">Sin reseñas</span>'}</span>
        </li>`).join('');

  const temporadaLectura = (() => {
    if (!T || !T.meses) return '';
    const media = T.meses.reduce((a, b) => a + b, 0) / 12;
    const altos = T.meses.map((v, i) => ({ i, v })).filter(x => x.v / media > 1.15).sort((a, b) => b.v - a.v).slice(0, 3).sort((a, b) => a.i - b.i);
    const bajo = T.meses.map((v, i) => ({ i, v })).sort((a, b) => a.v - b.v)[0];
    if (!altos.length) return '';
    const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const nom = x => `<b>${MES[x.i]}</b>`;
    const lista = altos.map(nom), y = lista.length > 1 ? lista.slice(0, -1).join(', ') + ' y ' + lista.at(-1) : lista[0];
    const max = Math.round((altos.reduce((m, x) => x.v > m ? x.v : m, 0) / media - 1) * 100);
    const menos = Math.round((1 - bajo.v / media) * 100);
    return `Picos en ${y} (+${max} %).${menos >= 20 ? ` Valle en <b>${MES[bajo.i]}</b> (−${menos} %): momento para preparar campaña.` : ''}`;
  })();

  const mercado = `
  <section class="est-sec" id="mercado"><div class="est-env">
    <p class="est-kicker"><i>01</i>Tu mercado</p>
    <h2>${esc(M.titulo)}</h2>

    <div class="mer-grid">
      <article class="tarjeta busq"${rel(B.relleno)}>
        <p class="t-et">Búsquedas al mes</p>
        <p class="busq-n">${esc(B.total)}</p>
        <p class="busq-f">${esc(B.frase)}</p>
        <ul class="e-barras">${B.terminos.map(t => `
          <li><span class="b-t">«${esc(t[0])}»</span><span class="b-l"><i style="width:${pct(t[1], maxT)}"></i></span><span class="b-v">${num(t[1])}</span></li>`).join('')}
        </ul>
        <p class="fuente">${esc(B.fuente)}</p>
      </article>

      <article class="tarjeta temp"${rel(T.relleno)}>
        <p class="t-et">${esc(T.titulo)}</p>
        <div class="meses">${T.meses.map((v, i) => `
          <span class="${T.picos[i] ? 'pico' : ''}" style="--h:${pct(v, maxM)}"><i style="height:${pct(v, maxM)}"></i><small>${MESES[i]}</small>${T.picos[i] ? `<b>${esc(T.picos[i])}</b>` : ''}</span>`).join('')}
        </div>
        ${temporadaLectura ? `<p class="temp-lee">${temporadaLectura}</p>` : ''}
      </article>
    </div>

    <article class="tarjeta cerca">
      <div class="cerca-cab">
        <p class="t-et">${esc(C.titulo)}</p>
        <p class="cerca-f">${esc(C.frase)}</p>
      </div>
      <div class="escala" role="img" aria-label="${esc(C.aria || ('Distancia de cada negocio al centro de ' + D.zona))}">
        <div class="esc-linea">${puntos}${grupo}
          <span class="esc-tu" style="left:${pct(C.tuKm != null ? C.tuKm : 0.9, C.maxKm)}"><b>${esc(C.tuEt || 'Tus dos tiendas')}</b></span>
        </div>
        <div class="esc-km">${marcasKm}</div>
      </div>
      <ol class="cerca-lista">
        <li class="c-cab" aria-hidden="true"><span>${esc(C.columna || 'Floristería')}</span><span>Distancia</span><span>Nota</span><span>Reseñas</span></li>
        ${filas}
      </ol>
      <p class="fuente">${esc(C.fuente)}</p>
    </article>

    ${M.ficha ? `
    <figure class="tarjeta gficha">
      <img src="${M.ficha.img}" alt="${esc(M.ficha.alt)}" width="${M.ficha.w}" height="${M.ficha.h}" loading="lazy" decoding="async">
      <div><p class="t-et">${esc(M.ficha.titulo)}</p>
        <ul class="gf-l">${M.ficha.puntos.map(p => `<li class="gf-${p[0] === 'Bien' ? 'bien' : 'falta'}"><b>${esc(p[0])}</b>${esc(p[1])}</li>`).join('')}</ul>
        <figcaption class="fuente">${esc(M.ficha.pie)}</figcaption></div>
    </figure>` : ''}
    <p class="lectura"><span>Lo que significa</span>${esc(M.lectura.replace(/\d+ reseñas/, tusResenas + ' reseñas'))}</p>
  </div></section>`;

  /* ——— 02 decisiones ——— */
  let nf = 0;
  const ff = (d, fam) => (d.letras.find(l => l.familia === fam) || {}).css || 'inherit';
  const bloqueExtra = d => {
    if (d.paleta) {
      const fotos = d.fotos || 0;
      return `
      <div class="paleta">${d.paleta.map(c => `
        <div class="color">
          <img src="${c.muestra}" alt="${esc(c.de)}" width="240" height="240" loading="lazy">
          <span class="color-flecha" aria-hidden="true"></span>
          <span class="color-chip" style="background:${c.hex}"></span>
          <p><b>${esc(c.nombre)}</b> <code>${c.hex}</code></p>
          <p class="color-de">${esc(c.de)}</p>
          <p class="color-uso">${esc(c.uso)}</p>
        </div>`).join('')}
      </div>
      <figure class="reparto">
        <div class="reparto-barra">${d.paleta.map(c => `<span style="flex:${c.parte};background:${c.hex}" title="${esc(c.nombre)}"></span>`).join('')}<span class="r-fotos" style="flex:${fotos}"></span></div>
        <ul class="reparto-et">${d.paleta.map(c => `<li><i style="background:${c.hex}"></i><b>${c.parte} %</b> ${esc(c.nombre)}</li>`).join('')}<li><i class="r-fotos"></i><b>${fotos} %</b> Fotos</li></ul>
        <figcaption><span>Fig. ${++nf}</span>${esc(d.reparto)}</figcaption>
      </figure>`;
    }
    if (d.galeria) return `
      <figure class="galeria">
        <div class="gal-g">${d.galeria.fotos.map(f => `<img src="${f[0]}" alt="${esc(f[1])}" width="${f[2]}" height="${f[3]}" loading="lazy" decoding="async">`).join('')}</div>
        <figcaption><span>Fig. ${++nf}</span>${esc(d.galeria.pie)}</figcaption>
      </figure>`;
    if (d.letras) return `
      <div class="tipos">${d.letras.map(l => `
        <div class="tipo">
          <p class="tipo-aa" style="font-family:${l.css}">Aa</p>
          <p class="tipo-m" style="font-family:${l.css}">${esc(l.muestra)}</p>
          <p class="tipo-n"><b>${esc(l.familia)}</b> · ${esc(l.papel)}</p>
        </div>`).join('')}
      </div>
      <figure class="escala-t">
        <div class="et-cab" aria-hidden="true"><span></span><span>Escritorio</span><span>Móvil</span></div>
        ${d.escala.map(e => `
        <div class="et-fila">
          <span class="et-n">${esc(e[0])}<small>${esc(e[1])}</small></span>
          <span class="et-v"><i style="font-family:${ff(d, e[1])};font-size:${Math.min(e[2], 44)}px">Aa</i><b>${num(e[2])} px</b></span>
          <span class="et-v"><i style="font-family:${ff(d, e[1])};font-size:${e[3]}px">Aa</i><b>${num(e[3])} px</b></span>
        </div>`).join('')}
        <figcaption><span>Fig. ${++nf}</span>${esc(d.escalaPie || 'Escala tipográfica en escritorio y móvil.')}</figcaption>
      </figure>`;
    return '';
  };
  /* antes / después con barra que se arrastra */
  const lado = a => `
    <figure class="ad-fig">
      <div class="ad-lado">
        <div style="aspect-ratio:${a.aw || a.w}/${a.ah || a.h}"><img src="img/ad/${a.n}-antes.webp?v=ad4" alt="${esc(a.t)}, antes: tu foto" loading="lazy" decoding="async"><span class="ad-et ad-et-a">Antes</span></div>
        <div style="aspect-ratio:${a.w}/${a.h}"><img src="img/ad/${a.n}-despues.webp?v=ad4" alt="${esc(a.t)}, en tu web" loading="lazy" decoding="async"><span class="ad-et ad-et-d">En tu web</span></div>
      </div>
      <figcaption><span>Fig. ${++nf}</span><i class="ad-cap"><b>${esc(a.t)}</b>${a.cambio ? '. ' + esc(a.cambio) : ''}</i></figcaption>
    </figure>`;
  const comparador = a => a.lado ? lado(a) : `
    <figure class="ad-fig">
      <div class="ad" role="slider" tabindex="0" aria-label="${esc(a.t)}: antes y después" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Mitad y mitad"
        style="aspect-ratio:${a.w}/${a.h};max-width:${Math.round(560 * a.w / a.h)}px">
        <img class="ad-a" src="img/ad/${a.n}-antes.webp?v=ad4" alt="${esc(a.t)}, antes: tu foto tal cual" width="${a.w}" height="${a.h}" loading="lazy" decoding="async" draggable="false">
        <img class="ad-d" src="img/ad/${a.n}-despues.webp?v=ad4" alt="${esc(a.t)}, en tu web" width="${a.w}" height="${a.h}" loading="lazy" decoding="async" draggable="false">
        <span class="ad-et ad-et-a">Antes</span><span class="ad-et ad-et-d">En tu web</span>
        <span class="ad-linea" aria-hidden="true"><span class="ad-mango"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></span>
        <span class="ad-pista" aria-hidden="true">Arrastra</span>
      </div>
      <figcaption><span>Fig. ${++nf}</span><i class="ad-cap"><b>${esc(a.t)}</b>${a.cambio ? '. ' + esc(a.cambio) : ''}</i></figcaption>
    </figure>`;
  const bloques = m => `
    <figure class="bloques">
      <ol>${m.lista.map((b, i) => `
        <li><img src="${b[0]}" alt="" width="390" height="600" loading="lazy"><p><i>${i + 1}</i><span><b>${esc(b[1])}</b>${esc(b[2])}</span></p></li>`).join('')}
      </ol>
      <figcaption><span>Fig. ${++nf}</span>${esc(m.pie)}</figcaption>
    </figure>`;

  const decisiones = `
  <section class="est-sec" id="decisiones"><div class="est-env">
    <p class="est-kicker"><i>02</i>Las decisiones</p>
    <h2>${D.decisiones.length} decisiones.</h2>
    ${D.decisiones.map((d, i) => {
      const fig = d.figura ? figura(d.figura, ++nf) : '';
      const extra = bloqueExtra(d);
      const mp = (d.bloques ? bloques(d.bloques) : '') + (d.antesDespues ? d.antesDespues.map(comparador).join('') : '');
      return `
    <article class="dec${d.figura && d.figura.tipo === 'movil' ? ' dec-movil' : ''}${d.bloques ? ' dec-bloques' : ''}">
      <header class="dec-txt">
        <p class="dec-n">${String(i + 1).padStart(2, '0')}</p>
        <h3>${esc(d.titulo)}</h3>
        <p>${esc(d.texto)}</p>
        ${medidas(d.medidas === 'antesDespues' ? (d.antesDespues || []).map(a => a.t.split(' · ')[0]) : d.medidas)}
        ${d.figura && d.figura.leyenda ? `<ol class="e-leyenda">${d.figura.leyenda.map(l => `<li><i>${l[0]}</i>${esc(l[1])}</li>`).join('')}</ol>` : ''}
      </header>
      <div class="dec-vis">${fig}${extra}${mp}</div>
    </article>`;
    }).join('')}
  </div></section>`;

  /* ——— 03 ficha ——— */
  const ficha = `
  <section class="est-sec est-ficha" id="ficha"><div class="est-env">
    <p class="est-kicker"><i>03</i>Ficha de tu web</p>
    <h2>Todo, en una mirada.</h2>
    <dl class="fichat">${D.ficha.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
    ${D.cierre ? `<p class="est-cierre">${esc(D.cierre)}</p>` : ''}
    <p class="acciones"><a class="btn" href="${esc(D.web)}" target="_blank" rel="noopener">Ver tu web</a></p>
  </div></section>`;

  document.getElementById('estudio').innerHTML = portada + mercado + decisiones + ficha;
  document.title = `Estudio de tu web · ${D.negocio} · Plan Despegue`;
  document.getElementById('pie-nota').textContent = `Estudio preparado para ${D.negocio} (${D.zonaLarga}) el ${D.fecha}.`;
  const imp = document.getElementById('imprimir'); if (imp) imp.addEventListener('click', () => window.print());

  /* comparadores: arrastrar (ratón o dedo), tocar o flechas; un amago al verlos por primera vez */
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.ad').forEach(ad => {
    const pon = v => { v = Math.max(0, Math.min(100, v)); ad.style.setProperty('--p', v + '%'); ad.setAttribute('aria-valuenow', Math.round(v)); ad.setAttribute('aria-valuetext', v < 15 ? 'Casi todo después' : v > 85 ? 'Casi todo antes' : 'Antes a la izquierda, después a la derecha'); };
    const desde = e => { const r = ad.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
    let arrastra = false;
    ad.addEventListener('pointerdown', e => { arrastra = true; ad.classList.add('usado', 'activo'); ad.setPointerCapture(e.pointerId); pon(desde(e)); });
    ad.addEventListener('pointermove', e => { if (arrastra) pon(desde(e)); });
    const suelta = () => { arrastra = false; ad.classList.remove('activo'); };
    ad.addEventListener('pointerup', suelta); ad.addEventListener('pointercancel', suelta);
    ad.addEventListener('keydown', e => {
      const v = parseFloat(ad.getAttribute('aria-valuenow'));
      const k = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
      if (k != null) { e.preventDefault(); ad.classList.add('usado'); pon(v + k); }
    });
    pon(50);
    if (!quieto && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (!en.isIntersecting || ad.classList.contains('usado')) return;
        io.disconnect();
        const pasos = [[50, 0], [28, 500], [72, 1150], [50, 1700]]; const t0 = performance.now();
        const anima = t => { if (ad.classList.contains('usado')) return; const dt = t - t0;
          let i = pasos.findIndex(p => p[1] > dt); if (i < 0) { pon(50); return; }
          const [a, ta] = pasos[i - 1], [b, tb] = pasos[i]; const x = (dt - ta) / (tb - ta), e2 = x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
          pon(a + (b - a) * e2); requestAnimationFrame(anima); };
        setTimeout(() => requestAnimationFrame(anima), 350);
      }), { threshold: .6 });
      io.observe(ad);
    }
  });
})();
