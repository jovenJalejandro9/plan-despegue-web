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
  lectura: '4 minutos',
  portada: {
    entrada: 'Este estudio resume lo que hemos visto en tu zona, en tu peluquería y en las reseñas de Google, y las decisiones que ya hemos tomado para que Peine de Olivo se vea y se entienda mejor.',
    movil: 'img/olivo-portada-movil.webp',
    escritorio: 'img/olivo-portada-escritorio.webp'
  },

  mercado: {
    titulo: 'Quién te busca y qué encuentra.',
    busquedas: {
      total: '≈ 2.300',
      frase: 'búsquedas al mes de una peluquería, hechas desde Linares.',
      terminos: [
        ['peluquería linares', 880],
        ['peluquería cerca de mí', 720],
        ['barbería linares', 390],
        ['corte de pelo hombre', 170],
        ['mechas balayage', 90],
        ['peluquería sin cita', 50]
      ],
      fuente: 'Planificador de palabras clave de Google · Linares · media mensual de 12 meses · cifras de muestra'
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
      frase: 'A menos de 2 km hay siete peluquerías más, y en todo Linares, más de cuarenta. Solo Peluquería San Marcos tiene mejor nota, con muchas menos reseñas; Estudio Linarejos tiene más reseñas.',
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
      fuente: 'Google Maps, búsqueda «peluquería». Distancia en línea recta desde tu peluquería. Datos de muestra.'
    },
    ficha: {
      titulo: 'Así te ve hoy quien te busca',
      img: 'img/olivo-ficha.webp', w: 816, h: 1174,
      alt: 'Ficha de Google Maps de Peine de Olivo (simulada): fotos de la fachada, del salón y de un balayage, 4,8 estrellas con 127 reseñas, abierto hasta las 20:00 y, en sitio web, «Añadir sitio web»',
      puntos: [['Bien', 'Tu nota, 4,8 con 127 reseñas, y fotos de tu fachada y tu salón.'], ['Falta', 'No tienes web: donde debería ir, Google pone «Añadir sitio web». Quien quiere ver precios o tu trabajo, no tiene dónde.'], ['Falta', 'Para pedir cita solo queda llamar, y en horario de peluquería.']],
      pie: 'Tu ficha de Google Maps hoy, tal como sale en el móvil. Simulada con los datos de muestra.'
    },
    lectura: 'Tus clientas te dan una de las mejores notas de Linares. Pero quien te busca por primera vez ve antes a quien tiene más reseñas. Tu web tiene que convertir esa nota en citas.'
  },

  decisiones: [
    {
      titulo: 'Lo primero: qué haces, cómo trabajas y cómo pedir cita.',
      texto: 'Quien entra desde el móvil ve, sin mover el dedo, qué haces y dónde, el botón para pedir cita y si estáis abiertos. El texto usa lo que más repiten tus clientas en Google: que antes de empezar les dices cuánto va a costar y que salen con el pelo que pidieron.',
      porque: 'Lo que se ve sin bajar se lleva el 57 % de la mirada (Nielsen Norman Group). Si ahí ya está cómo pedir cita, más gente la pide.',
      medidas: ['Margen 20 px', 'Titular 41 px', 'Texto 17 px', 'Botón 52 px de alto'],
      figura: {
        img: 'img/olivo-portada-movil.webp', w: 390, h: 844, tipo: 'movil',
        pie: 'Tu portada en un móvil de 390 px. Lo importante cabe en la primera pantalla; debajo empieza la foto.',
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
        leyenda: [[1, 'Qué haces y dónde'], [2, 'Cómo trabajas'], [3, 'Cómo pedir cita'], [4, 'Si estáis abiertos y tu nota'], [5, 'Tu trabajo, en tu salón']]
      }
    },
    {
      titulo: 'Los colores salen de tu peluquería.',
      texto: 'No es una paleta de catálogo. Son el crema de tus paredes, el verde de tus toallas, el cuero de tus sillones y el fondo claro de tus baldosas, templados para que el texto se lea bien.',
      porque: 'Quien conoce tu peluquería la reconoce al abrir la web. Web y local parecen lo mismo, y eso da confianza a quien no te conoce.',
      paleta: [
        { nombre: 'Crema', hex: '#F5F0E6', de: 'Tus paredes', uso: 'Fondos', muestra: 'img/olivo-muestra-pared.webp', parte: 58 },
        { nombre: 'Papel', hex: '#FBF8F2', de: 'El fondo claro de tus baldosas', uso: 'Tarjetas de cita y reseñas', muestra: 'img/olivo-muestra-baldosa.webp', parte: 12 },
        { nombre: 'Oliva', hex: '#2E3820', de: 'Tus toallas', uso: 'Botones, rótulo y pie', muestra: 'img/olivo-muestra-toalla.webp', parte: 1 },
        { nombre: 'Tabaco', hex: '#8B5A36', de: 'El cuero de tus sillones', uso: 'Estrellas y detalles', muestra: 'img/olivo-muestra-sillon.webp', parte: 1 }
      ],
      fotos: 28,
      reparto: 'Cuánto ocupa cada color en tu web, medido píxel a píxel en la página entera en el móvil. El oliva ocupa poco y por eso se ve: solo está donde hay que tocar.'
    },
    {
      titulo: 'Tus fotos, a la altura de tu web.',
      texto: 'Parten de las fotos que ya tenías: las de tu ficha de Google y las que utilizabas para enseñar tus trabajos. Hemos seleccionado las que mejor explican tu peluquería, corregido luz y color, limpiado distracciones y unificado encuadre y formato. Debajo se ve qué ha cambiado en cada caso.',
      porque: 'Una buena foto deja ver el corte antes de leer el nombre. Y como son tus trabajos y tu salón, quien entra reconoce lo que ha visto en Google y lo que encontrará al pedir cita.',
      medidas: 'antesDespues',
      antesDespues: [
        { n: 'fachada', w: 1024, h: 768, t: 'Luz y color · Fachada', cambio: 'Luz y color equilibrados para que el rótulo y el interior se entiendan a la primera. La peluquería, tal cual es.' },
        { n: 'balayage', w: 680, h: 850, t: 'Encuadre · Balayage miel', cambio: 'Encuadre vertical y fondo limpio para que el color y la caída del pelo ocupen la foto, sin inventar el resultado.' },
        { n: 'degradado', w: 680, h: 850, t: 'Luz · Degradado con textura', cambio: 'Más luz y contraste en el corte, manteniendo el fondo, el rostro y la textura que ya tenía la foto.' },
        { n: 'rizos', w: 680, h: 850, t: 'Color · Corte para rizo', cambio: 'Color y contraste corregidos para que el rizo se vea definido y la serie mantenga el mismo tono.' },
        { n: 'pixie', w: 680, h: 850, t: 'Formato · Pixie con canas', cambio: 'El mismo formato vertical que el resto de trabajos, con el corte como punto de atención.' },
        { n: 'recogido', w: 680, h: 850, t: 'Serie · Recogido de invitada', cambio: 'Luz y tono alineados con las demás fotos para que todos los trabajos parezcan parte de la misma peluquería.' }
      ]
    },
    {
      titulo: 'Dos letras: una con oficio y otra que se lee sola.',
      texto: 'Zodiak, fina y con remates, para los títulos y tu nombre: la misma del rótulo de tu fachada. General Sans para todo lo demás: limpia y cómoda en una pantalla pequeña, también en precios y horarios.',
      porque: 'La letra de los títulos le da tono de peluquería cuidada. La del texto hace que precios y horarios se lean sin esfuerzo.',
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
      escalaPie: 'En el móvil todo baja, salvo el texto, que se queda en 17 px.'
    },
    {
      titulo: 'Aire y orden.',
      texto: 'Mucho espacio alrededor de cada elemento y una sola idea por bloque. Seis bloques, en el orden en que alguien decide pedir cita: qué haces, cómo queda, cuánto cuesta, quién te atiende, qué opinan y dónde estás.',
      porque: 'Con espacio, el ojo va directo a lo importante. Y el orden sigue cómo se decide: qué haces, cuánto cuesta, qué opinan y dónde estás.',
      medidas: ['Margen 56 px en escritorio', 'Texto 5 partes, foto 7', 'Entre bloques: 150 px en escritorio'],
      figura: {
        img: 'img/olivo-portada-escritorio.webp', w: 1280, h: 800, tipo: 'escritorio',
        pie: 'Tu portada en una pantalla de 1280 px. El texto a la izquierda, tu trabajo a la derecha, y todo dentro de la pantalla.',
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
        pie: 'Los bloques de tu web en el móvil, en orden. Cada uno empieza con su título.',
        lista: [
          ['img/olivo-bloque-1.webp', 'Portada', 'Qué haces y dónde'],
          ['img/olivo-bloque-2.webp', 'Trabajos', 'Diez, para pedir uno igual'],
          ['img/olivo-bloque-3.webp', 'Servicios y cita', 'Precios y cita por WhatsApp'],
          ['img/olivo-bloque-4.webp', 'Equipo', 'Rocío, Nerea y Dani'],
          ['img/olivo-bloque-5.webp', 'Opiniones', 'Lo que dicen tus clientas'],
          ['img/olivo-bloque-6.webp', 'Cómo llegar', 'Mapa, bus y horario']
        ]
      }
    },
    {
      titulo: 'Pedir cita sin llamar.',
      texto: 'Hoy, para pedir cita hay que llamar en horario de peluquería. En la web que hemos preparado, la clienta toca un servicio de la carta o un trabajo que le gusta, elige con quién, qué día y por la mañana o por la tarde, y te llega por WhatsApp un mensaje ya escrito. El teléfono sigue ahí para quien prefiera llamar.',
      porque: 'Mucha gente no llama: en el trabajo, a deshoras o por no molestar. WhatsApp lo usa el 94,6 % de quienes navegan en España (CNMC), y la cita te llega aunque estés con las tijeras en la mano.',
      medidas: ['4 pasos', 'Precios de tu carta', 'Solo los días que abrís', 'Mensaje listo para enviar'],
      figura: {
        img: 'img/olivo-cita.webp', w: 1280, h: 900, tipo: 'escritorio',
        pie: 'El bloque de servicios. A la izquierda, tu carta; a la derecha, la cita, que acompaña mientras se baja y escribe sola el mensaje.',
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
    ['Letras', 'Zodiak (títulos) y General Sans (texto)'],
    ['Colores', '4, sacados de tu peluquería'],
    ['Márgenes', '20 px en el móvil · 56 px en escritorio'],
    ['Texto', '17 px, nunca menos de 13'],
    ['Botones', '52 px de alto, cómodos para el dedo'],
    ['Fotos', 'Tus fotos existentes, mejoradas y unificadas: luz, color y formato coherentes'],
    ['Reseñas', 'Citas de tus clientas en Google'],
    ['Citas', 'Por WhatsApp con el mensaje hecho, o por teléfono'],
    ['Horario', 'Abierto o cerrado en directo, con festivos y vacaciones']
  ],
  cierre: 'Cada decisión parte de tu peluquería, tu barrio, tus fotos y lo que dicen tus clientas.'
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

  /* ——— «Para pensar»: puntos de reflexión generados por reglas (estudio/REFLEXIONES.md) ——— */
  const reflexiones = () => {
    const sitio = x => x[1].split('·').pop().trim().replace(/^(Av\.|Avda\.|Avenida|C\.|Calle|Pl\.|Plaza)\s+(de\s+(la\s+|los\s+)?)?/i, '');
    const out = [], R = C.radioKm || C.maxKm, propios = C.lista.filter(x => x[5]), otros = C.lista.filter(x => !x[5] && x[2] <= R);
    const totalB = parseInt(String(B.total).replace(/\D/g, ''), 10);
    // A · lo que se pierde por el camino
    if (totalB) {
      const v = Math.round(totalB / 10 / 10) * 10;
      out.push({ q: `De las ${num(totalB)} búsquedas al mes, ¿cuántas acaban en tu web o en tu ${D.local || 'tienda'}?`,
        t: `Si solo 1 de cada 10 entra en tu web, son unas ${num(v)} visitas al mes. Cada una es alguien que ya quiere lo que vendes. Lo que vea ahí decide si te llama o sigue buscando.`,
        d: 'Supuesto prudente: 1 de cada 10 búsquedas', rel: B.relleno });
    }
    // B / B′ · reseñas frente a la zona
    const yo = propios.reduce((m, x) => x[4] > m[4] ? x : m, propios[0]);
    const rival = otros.reduce((m, x) => !m || x[4] > m[4] ? x : m, null);
    if (yo && rival && yo[4] >= rival[4] && (yo[4] - rival[4]) / yo[4] < .25) {
      out.push({ q: `Imagina que tu tienda de ${sitio(yo)} tuviera 100 reseñas más.`,
        t: `Hoy es la que más reseñas tiene a ${num(R)} km a la redonda, con ${num(yo[4])}, pero la siguiente tiene ${num(rival[4])}. Con ${num(yo[4] + 100)}, nadie se le acercaría. Google tiene en cuenta cuántas reseñas tienes al ordenar quién sale primero.`,
        d: `Google Maps · ${num(yo[4])} frente a ${num(rival[4])} reseñas` });
    } else if (yo && rival && rival[4] > yo[4] && rival[4] <= yo[4] * 2) {
      out.push({ q: `Te faltan ${num(rival[4] - yo[4] + 1)} reseñas para ser la que más tiene de la zona.`,
        t: `La que más tiene a ${num(R)} km suma ${num(rival[4])}; tú, ${num(yo[4])}. ¿Cuántos clientes contentos pasan por tu mostrador en un mes?`,
        d: `Google Maps · ${num(yo[4])} frente a ${num(rival[4])} reseñas` });
    }
    // C · la distancia no protege
    const lejos = otros.filter(x => x[2] > 3);
    const remoto = ['domicilio', 'env[ií]o', 'online', 'a casa'].map(k => B.terminos.find(t => new RegExp(k, 'i').test(t[0]))).find(Boolean);
    if (lejos.length && remoto) {
      const zonas = [...new Set(lejos.map(x => x[1].split('·')[0].trim()))];
      const fuertes = lejos.filter(x => x[4] >= (yo ? yo[4] * .5 : 0)).length;
      out.push({ q: `En ${D.zona} eres la referencia. ¿Y cuando el encargo es a domicilio?`,
        t: `Quien busca «${remoto[0]}» no mira la distancia. Hay ${lejos.length} ${D.sector === 'floristería' ? 'floristerías' : 'negocios'} a menos de ${num(R)} km, en ${zonas.join(' y ')}${fuertes ? `, ${fuertes} con muchas reseñas` : ''}, que pueden llevar sus pedidos hasta aquí. Ahí gana quien mejor se ve en el móvil.`,
        d: `«${remoto[0]}»: ${num(remoto[1])} búsquedas al mes`, rel: B.relleno });
    }
    // D · el local que va por detrás
    if (propios.length > 1) {
      const peor = propios.reduce((m, x) => x[4] < m[4] ? x : m, propios[0]);
      if (peor !== yo && peor[4] < yo[4] / 2 && peor[3] >= yo[3]) {
        out.push({ q: `Tu tienda de ${sitio(peor)} tiene mejor nota, pero menos voz.`,
          t: `Tiene ${num(peor[3])} estrellas con ${num(peor[4])} reseñas; la de ${sitio(yo)}, ${num(yo[3])} con ${num(yo[4])}. Quien busca cerca de ${sitio(peor)} ve menos opiniones. ¿Qué pasaría si sus clientes contaran lo mismo?`,
          d: `Google Maps · tus dos fichas` });
      }
    }
    // E · llega su mes fuerte
    if (T && T.picos && D.fechaISO) {
      const hoy = new Date(D.fechaISO), media = T.meses.reduce((a, b) => a + b, 0) / 12;
      const prox = Object.keys(T.picos).map(Number).map(m => { const f = new Date(hoy.getFullYear() + (m < hoy.getMonth() ? 1 : 0), m, 1); return { m, dias: (f - hoy) / 864e5 }; })
        .filter(x => x.dias >= -15 && x.dias <= 100).sort((a, b) => a.dias - b.dias)[0];
      if (prox) {
        const sube = Math.round((T.meses[prox.m] / media - 1) * 100);
        if (sube > 15) out.push({ q: `Llega ${T.picos[prox.m]}. ¿Está tu web lista?`,
          t: `Ese mes se busca un ${sube} % más que en un mes normal. Quien compre entonces decidirá con lo que encuentre en ese momento.`,
          d: 'Tendencia de búsquedas de 12 meses', rel: T.relleno });
      }
    }
    return out.slice(0, 4);
  };
  const pensar = (() => {
    const r = reflexiones(); if (!r.length) return '';
    return `
    <div class="pensar" aria-labelledby="t-pensar">
      <p class="pensar-et" id="t-pensar">Para pensar</p>
      <ol class="pensar-l">${r.map((x, i) => `
        <li${rel(x.rel)}><span class="pensar-n" aria-hidden="true">${i + 1}</span><div><h3>${esc(x.q)}</h3><p>${esc(x.t)}</p><p class="pensar-d">${esc(x.d)}</p></div></li>`).join('')}
      </ol>
    </div>`;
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
        <p class="fuente">Mismo origen · cada barra, un mes</p>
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
    ${pensar}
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
        <figcaption><span>Fig. ${++nf}</span>Tamaños medidos en tu web. ${esc(d.escalaPie || 'En el móvil todo baja, salvo el texto, que se queda en 17 px.')}</figcaption>
      </figure>`;
    return '';
  };
  /* antes / después con barra que se arrastra */
  const lado = a => `
    <figure class="ad-fig">
      <div class="ad-lado">
        <div style="aspect-ratio:${a.aw || a.w}/${a.ah || a.h}"><img src="img/ad/${a.n}-antes.webp" alt="${esc(a.t)}, antes: tu foto" loading="lazy" decoding="async"><span class="ad-et ad-et-a">Antes</span></div>
        <div style="aspect-ratio:${a.w}/${a.h}"><img src="img/ad/${a.n}-despues.webp" alt="${esc(a.t)}, en tu web" loading="lazy" decoding="async"><span class="ad-et ad-et-d">En tu web</span></div>
      </div>
      <figcaption><span>Fig. ${++nf}</span><i class="ad-cap"><b>${esc(a.t)}.</b> ${esc(a.cambio)}</i></figcaption>
    </figure>`;
  const comparador = a => a.lado ? lado(a) : `
    <figure class="ad-fig">
      <div class="ad" role="slider" tabindex="0" aria-label="${esc(a.t)}: antes y después" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Mitad y mitad"
        style="aspect-ratio:${a.w}/${a.h};max-width:${Math.round(560 * a.w / a.h)}px">
        <img class="ad-a" src="img/ad/${a.n}-antes.webp" alt="${esc(a.t)}, antes: tu foto tal cual" width="${a.w}" height="${a.h}" loading="lazy" decoding="async" draggable="false">
        <img class="ad-d" src="img/ad/${a.n}-despues.webp" alt="${esc(a.t)}, en tu web" width="${a.w}" height="${a.h}" loading="lazy" decoding="async" draggable="false">
        <span class="ad-et ad-et-a">Antes</span><span class="ad-et ad-et-d">En tu web</span>
        <span class="ad-linea" aria-hidden="true"><span class="ad-mango"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></span>
        <span class="ad-pista" aria-hidden="true">Arrastra</span>
      </div>
      <figcaption><span>Fig. ${++nf}</span><i class="ad-cap"><b>${esc(a.t)}.</b> ${esc(a.cambio)}</i></figcaption>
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
    <h2>${D.decisiones.length} decisiones, y por qué.</h2>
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
        ${d.porque ? `<p class="dec-porque"><b>Por qué</b>${esc(d.porque)}</p>` : ''}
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
    <p class="est-cierre">${esc(D.cierre)}</p>
    <p class="acciones"><a class="btn" href="${esc(D.web)}" target="_blank" rel="noopener">Ver tu web</a></p>
  </div></section>`;

  document.getElementById('estudio').innerHTML = portada + mercado + decisiones + ficha;
  document.title = `Estudio de tu web · ${D.negocio} · Plan Despegue`;
  document.getElementById('pie-nota').textContent = `Estudio preparado para ${D.negocio} (${D.zonaLarga}) el ${D.fecha}.`;
  document.getElementById('imprimir').addEventListener('click', () => window.print());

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
