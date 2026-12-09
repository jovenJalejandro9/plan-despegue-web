/* Estudio de tu web · plantilla.
   Todo lo que cambia de un negocio a otro está en DATOS. Las capturas y las medidas
   salen de herramientas/capturar.py (img/<prefijo>-*.webp y img/<prefijo>-medidas.json).
   Coordenadas de las cotas: píxeles CSS de la captura (390 × 844 en móvil, 1280 × 800/900 en escritorio).
   Un dato sin verificar va con `relleno: 'qué falta y de dónde saldrá'` y se marca como hueco. */

const DATOS = {
  negocio: 'Floristería Verde',
  sector: 'floristería',
  zona: 'Tres Cantos',
  zonaLarga: 'Tres Cantos, Madrid',
  fecha: '6 de diciembre de 2026',
  fechaISO: '2026-12-06',
  local: 'tienda',
  web: 'https://jovenjalejandro9.github.io/floristeriaverde-trescantos/',
  lectura: '4 minutos',
  portada: {
    entrada: 'Antes de diseñar tu web estudiamos tu zona, tu tienda y lo que dicen tus clientes. Aquí tienes lo que vimos y lo que decidimos.',
    movil: 'img/flor-portada-movil.webp',
    escritorio: 'img/flor-portada-escritorio.webp'
  },

  mercado: {
    titulo: 'Quién te busca y qué encuentra.',
    busquedas: {
      relleno: 'Búsquedas al mes: saldrán del Planificador de palabras clave de Google (ubicación Tres Cantos, media de los últimos 12 meses). Cifras de ejemplo.',
      total: '≈ 1.300',
      frase: 'búsquedas al mes de una floristería o de flores, hechas desde Tres Cantos.',
      terminos: [
        ['floristería', 480],
        ['floristería tres cantos', 390],
        ['floristería cerca de mí', 210],
        ['flores a domicilio', 110],
        ['coronas de flores', 50],
        ['ramo de novia', 40]
      ],
      fuente: 'Planificador de palabras clave de Google · Tres Cantos · media mensual de 12 meses'
    },
    temporada: {
      relleno: 'Reparto por meses: saldrá del mismo Planificador (tendencia de 12 meses). Forma de ejemplo.',
      titulo: 'Cuándo buscan',
      meses: [80, 140, 95, 100, 150, 85, 70, 60, 80, 95, 120, 105],
      picos: { 1: 'San Valentín', 4: 'Día de la Madre', 10: 'Todos los Santos' }
    },
    cerca: {
      titulo: 'Floristerías cerca de ti',
      frase: 'En Tres Cantos, Google Maps muestra tres floristerías: tus dos tiendas y una tercera sin reseñas. La siguiente está a casi 7 km.',
      maxKm: 10,
      grupo: { de: 6.8, a: 8.4, texto: 'Alcobendas y Colmenar Viejo' },
      // [nombre, sitio, km desde el centro del municipio, nota, reseñas, ¿es el negocio?]
      lista: [
        ['Floristería Verde que te quiero Verde', 'Tres Cantos · Av. de Viñuelas', 0.9, 4.5, 211, true],
        ['Floristería Verde Tres Cantos', 'Tres Cantos · Descubridores', 0.9, 4.7, 54, true],
        ['Brotando', 'Tres Cantos · C. de Saturno', 0.7, null, 0, false],
        ['Deflorex Floristas', 'Alcobendas', 6.8, 4.6, 114, false],
        ['Flores Rosi', 'Colmenar Viejo', 8.0, 4.2, 39, false],
        ['Floristería Madrid Martínez', 'Colmenar Viejo', 8.1, 4.8, 167, false],
        ['Floristería Floralbir', 'Alcobendas', 8.1, 4.9, 132, false],
        ['ISEL Flores', 'Alcobendas', 8.4, 4.9, 203, false]
      ],
      fuente: 'Google Maps, búsqueda «floristería», consultado el 6-dic-2026. Distancia en línea recta desde el centro de Tres Cantos.'
    },
    lectura: 'En Tres Cantos, quien busca una floristería en Google ve tus dos tiendas. Lo que encuentre después, tu web, tiene que estar a la altura de tus 265 reseñas.'
  },

  decisiones: [
    {
      titulo: 'Lo primero: tu tienda, tu precio y cómo pedir.',
      texto: 'Quien entra desde el móvil ve, sin mover el dedo, qué haces, desde cuánto y el botón para encargar. El titular usa la palabra que más repiten tus clientes en Google: «preciosos».',
      porque: 'Lo que se ve sin bajar se lleva el 57 % de la mirada (Nielsen Norman Group). Si ahí ya está cómo pedir, más gente pide.',
      medidas: ['Margen 20 px', 'Titular 38 px', 'Texto 17 px', 'Botón 50 px de alto'],
      figura: {
        img: 'img/flor-portada-movil.webp', w: 390, h: 844, tipo: 'movil',
        pie: 'Tu portada en un móvil de 390 px. Todo lo que se ve cabe en la primera pantalla.',
        cotas: [
          { t: 'h', x1: 0, x2: 20, y: 262, l: '20' },
          { t: 'h', x1: 370, x2: 390, y: 262, l: '20' },
          { t: 'caja', x: 20, y: 84, w: 350, h: 75, l: 'Titular · Erode 38 px', pos: 'arriba' },
          { t: 'caja', x: 20, y: 171, w: 350, h: 49, l: 'Texto · Switzer 17 px', pos: 'abajo' },
          { t: 'caja', x: 20, y: 721, w: 350, h: 50, l: 'Botón · 50 px de alto', pos: 'abajo' },
          { t: 'num', x: 10, y: 121, n: 1 },
          { t: 'num', x: 10, y: 195, n: 2 },
          { t: 'num', x: 10, y: 450, n: 3 },
          { t: 'num', x: 10, y: 746, n: 4 }
        ],
        leyenda: [[1, 'Qué haces'], [2, 'Desde cuánto y dónde'], [3, 'Tu ramo, en tu tienda'], [4, 'Cómo pedirlo']]
      }
    },
    {
      titulo: 'Los colores salen de tu tienda.',
      texto: 'No es una paleta de catálogo. Son el roble de tu pared, el fondo de las fotos de tu catálogo, el verde de tus ramos y el blanco de tu rótulo, templados para que el texto se lea bien.',
      porque: 'Quien conoce tu tienda la reconoce al abrir la web. Web y tienda parecen lo mismo, y eso da confianza a quien no te conoce.',
      paleta: [
        { nombre: 'Salvia', hex: '#C8D1CA', de: 'El fondo de las fotos de tu catálogo', uso: 'Fondos', muestra: 'img/flor-muestra-salvia.webp', parte: 40 },
        { nombre: 'Papel', hex: '#FBFBF8', de: 'El círculo de tu rótulo', uso: 'Tarjetas y botones claros', muestra: 'img/flor-muestra-rotulo.webp', parte: 22 },
        { nombre: 'Verde hoja', hex: '#23402E', de: 'Las hojas de tus ramos', uso: 'Títulos, botones y pie', muestra: 'img/flor-muestra-hoja.webp', parte: 20 },
        { nombre: 'Roble', hex: '#9A6A43', de: 'Tu pared de listones', uso: 'La portada y los detalles', muestra: 'img/flor-muestra-pared.webp', parte: 6 }
      ],
      fotos: 12,
      reparto: 'Cuánto ocupa cada color en tu web, medido en la página entera en el móvil.'
    },
    {
      titulo: 'Tus fotos, a la altura de tu web.',
      texto: 'Parten de lo que ya tenías en internet: tu web, tu ficha de Google y tus redes. A cada foto se le trabaja solo lo que le hacía falta. Debajo, un ejemplo real de cada mejora que lleva tu web.',
      porque: 'Una buena foto vende el ramo antes de que se lea el precio. Y como son tus ramos y tu tienda, quien entra encuentra lo mismo que vio.',
      medidas: 'antesDespues',   // las etiquetas salen de los ejemplos que hay: nunca una mejora sin su ejemplo
      antesDespues: [
        { n: 'tienda', w: 1100, h: 825, t: 'Luz · Tu tienda de Descubridores', cambio: 'Luz y color equilibrados y más contraste. La tienda, tal cual es.' },
        { n: 'corona', w: 880, h: 1100, t: 'Fondo desenfocado · Corona', cambio: 'La tienda queda desenfocada detrás, con el mismo tono a los dos lados, y la corona se lleva toda la atención. La corona, como es.' },
        { n: 'cinta', w: 495, h: 880, t: 'Datos personales fuera · La cinta de la corona', cambio: 'La cinta llevaba la dedicatoria de un cliente. En tu web va lisa: ningún encargo enseña lo que es de otro.' },
        { n: 'portada', w: 880, h: 1100, aw: 1, ah: 1, lado: true, t: 'Sin fondo · Ramo Alegría', cambio: 'La foto de tu catálogo y tu portada nueva: el mismo ramo, sin fondo, de pie sobre tu mostrador.' },
        { n: 'tono', w: 1320, h: 550, t: 'Tono de tu web · Tu catálogo', cambio: 'Cada foto llegaba con un fondo de un color. Ahora todas comparten el salvia de tu web, así el catálogo se ve como una sola serie.' },
        { n: 'domicilio', w: 880, h: 1100, aw: 3, ah: 4, lado: true, t: 'Encuadre · Ramo a domicilio', cambio: 'Encuadre más cerrado y más luz: el ramo ocupa casi toda la foto y la calle pasa a segundo plano.' }
      ]
    },
    {
      titulo: 'Dos letras: una con oficio y otra que se lee sola.',
      texto: 'Erode, con remates, para los títulos: cálida, como la tarjeta que acompaña un ramo. Switzer para todo lo demás: limpia y cómoda en una pantalla pequeña. Ninguna otra web que hemos hecho en Tres Cantos las usa.',
      porque: 'La letra de los títulos le da tono de floristería cuidada. La del texto hace que precios y horarios se lean sin esfuerzo en una pantalla pequeña.',
      letras: [
        { familia: 'Erode', css: "'Erode',Georgia,serif", papel: 'Títulos', muestra: 'Ramos preciosos' },
        { familia: 'Switzer', css: "'Switzer',system-ui,sans-serif", papel: 'Texto y botones', muestra: 'Desde 40 €. Lo recoges o te lo llevamos.' }
      ],
      escala: [
        ['Titular de portada', 'Erode', 57, 38],
        ['Título de bloque', 'Erode', 52, 32],
        ['Entrada', 'Switzer', 18.6, 16.8],
        ['Texto', 'Switzer', 17, 17]
      ]
    },
    {
      titulo: 'Aire y orden.',
      texto: 'Mucho espacio alrededor de cada elemento y una sola idea por bloque. Seis bloques, en el orden en que alguien decide comprar flores.',
      porque: 'Con espacio, el ojo va directo a lo importante y nada compite con tus ramos. Y el orden sigue cómo se decide: qué hay, cuánto cuesta, cómo pedirlo.',
      medidas: ['Margen 64 px en escritorio', 'Columna de texto 573 px', 'Entre bloques: 72 px en el móvil, 136 en escritorio'],
      figura: {
        img: 'img/flor-portada-escritorio.webp', w: 1280, h: 800, tipo: 'escritorio',
        pie: 'Tu portada en una pantalla de 1280 px. El texto a la izquierda, el ramo en su tercio derecho.',
        cotas: [
          { t: 'h', x1: 0, x2: 64, y: 240, l: '64' },
          { t: 'h', x1: 1216, x2: 1280, y: 240, l: '64', ancho: true },
          { t: 'h', x1: 64, x2: 637, y: 150, l: 'Columna de texto · 573 px' },
          { t: 'caja', x: 64, y: 519, w: 215, h: 54, l: 'Botón · 54 px', pos: 'der', ancho: true },
          { t: 'caja', x: 64, y: 650, w: 290, h: 64, l: '+250 reseñas reales', pos: 'der', ancho: true },
          { t: 'eje', x: 920, l: 'Eje del ramo · 72 %' }
        ]
      },
      bloques: {
        pie: 'Los seis bloques de tu web en el móvil, en orden. Cada uno empieza con su título y deja 72 px de aire con el anterior.',
        lista: [
          ['img/flor-bloque-1.webp', 'Portada', 'Qué hay y desde cuánto'],
          ['img/flor-bloque-2.webp', 'Tu encargo', 'Elegir y pedir'],
          ['img/flor-bloque-3.webp', 'Lo que más piden', 'Bodas, coronas, a domicilio'],
          ['img/flor-bloque-4.webp', 'Plantas', 'También de interior'],
          ['img/flor-bloque-5.webp', 'Dónde estáis', 'Dos tiendas y cómo llegar'],
          ['img/flor-bloque-6.webp', 'Pie', 'Teléfonos y horario']
        ]
      }
    },
    {
      titulo: 'Encargar sin llamar.',
      texto: 'Tu web actual termina en «contacta con nosotros por teléfono». En la nueva, el cliente elige ocasión, ramo, día y tarjeta, y te llega por WhatsApp un mensaje ya escrito. El teléfono sigue ahí para quien prefiera llamar.',
      porque: 'Mucha gente no llama: en el trabajo, a deshoras o por no molestar. WhatsApp lo usa el 94,6 % de quienes navegan en España (CNMC), y el encargo te llega aunque la tienda esté cerrada.',
      medidas: ['5 pasos', 'Precios de tu catálogo', 'Mensaje listo para enviar'],
      figura: {
        img: 'img/flor-encargo.webp', w: 1280, h: 900, tipo: 'escritorio',
        pie: 'El bloque «Prepara tu encargo». A la izquierda se elige; a la derecha se ve el mensaje que vas a recibir.',
        cotas: [
          { t: 'h', x1: 64, x2: 784, y: 200, l: 'Lo que se elige · 720 px' },
          { t: 'h', x1: 816, x2: 1216, y: 200, l: 'Lo que te llega · 400 px', ancho: true },
          { t: 'caja', x: 64, y: 219, w: 720, h: 203, l: 'Paso 1 de 5 · la ocasión', pos: 'dentro' },
          { t: 'caja', x: 64, y: 434, w: 720, h: 466, l: 'Paso 2 · el ramo, con su precio', pos: 'dentro', ancho: true },
          { t: 'caja', x: 816, y: 219, w: 400, h: 363, l: 'El mensaje se escribe solo', pos: 'abajo' }
        ]
      }
    }
  ],

  ficha: [
    ['Bloques', '6, una idea por bloque'],
    ['Letras', 'Erode (títulos) y Switzer (texto)'],
    ['Colores', '4, sacados de tu tienda y tu catálogo'],
    ['Márgenes', '20 px en el móvil · 64 px en escritorio'],
    ['Texto', '17 px, nunca menos de 15'],
    ['Botones', '50 px de alto o más, cómodos para el dedo'],
    ['Fotos', 'De tu catálogo, tus tiendas y tus fichas de Google, retocadas para que vayan juntas'],
    ['Reseñas', 'Citas reales de tus clientes en Google'],
    ['Pedidos', 'Por WhatsApp con el mensaje hecho, o por teléfono']
  ],
  cierre: 'Cada decisión parte de tu tienda, tu catálogo y lo que dicen tus clientes.'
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
      <p class="est-meta">${esc(D.zonaLarga)} · ${esc(D.fecha)}</p>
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
  const marcasKm = Array.from({ length: C.maxKm / 2 + 1 }, (_, i) => `<span style="left:${pct(i * 2, C.maxKm)}">${i * 2}${i === C.maxKm / 2 ? ' km' : ''}</span>`).join('');
  const filas = [...C.lista].sort((a, b) => b[5] - a[5] || a[2] - b[2]).map(x => `
        <li class="${x[5] ? 'tuyo' : ''}">
          <span class="c-nom">${esc(x[0])}${x[5] ? ' <em>Tú</em>' : ''}<small>${esc(x[1])}</small></span>
          <span class="c-km">${num(x[2])} km</span>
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

      out.push({ q: `Cada mes, ${num(totalB)} búsquedas de lo que vendes en ${D.zona}. ¿Cuántas acaban en tu ${D.local || 'tienda'}?`,
        t: `Es mucha gente que ya quiere comprar. Cada visita a tu web que convence es un cliente más; cada una que no, se va a otro. Tu web tiene que convertir el máximo posible.`,
        d: `Búsquedas al mes en ${D.zona}`, rel: B.relleno });
    }
    // B / B′ · reseñas frente a la zona
    const yo = propios.reduce((m, x) => x[4] > m[4] ? x : m, propios[0]);
    const rival = otros.reduce((m, x) => !m || x[4] > m[4] ? x : m, null);
    if (yo && rival && yo[4] >= rival[4] && (yo[4] - rival[4]) / yo[4] < .25) {
      out.push({ q: `Imagina que tu tienda de ${sitio(yo)} tuviera 100 reseñas más.`,
        t: `Hoy es la que más reseñas tiene a ${num(R)} km a la redonda, con ${num(yo[4])}, pero la siguiente tiene ${num(rival[4])}. Con ${num(yo[4] + 100)}, nadie se le acercaría. Google tiene en cuenta cuántas reseñas tienes al ordenar quién sale primero.`,
        d: `Reseñas en Google Maps · tu tienda: ${num(yo[4])} · la siguiente: ${num(rival[4])}` });
    } else if (yo && rival && rival[4] > yo[4] && rival[4] <= yo[4] * 2) {
      out.push({ q: `Te faltan ${num(rival[4] - yo[4] + 1)} reseñas para ser la que más tiene de la zona.`,
        t: `La que más tiene a ${num(R)} km suma ${num(rival[4])}; tú, ${num(yo[4])}. ¿Cuántos clientes contentos pasan por tu mostrador en un mes?`,
        d: `Reseñas en Google Maps · tu tienda: ${num(yo[4])} · la que más tiene: ${num(rival[4])}` });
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
  /* Lo que dice la temporada: los meses fuertes (con su fecha) y el mes flojo, para planificar (REFLEXIONES.md, regla T) */
  const temporadaLectura = (() => {
    if (!T || !T.meses) return '';
    const media = T.meses.reduce((a, b) => a + b, 0) / 12;
    const altos = T.meses.map((v, i) => ({ i, v })).filter(x => x.v / media > 1.15).sort((a, b) => b.v - a.v).slice(0, 3).sort((a, b) => a.i - b.i);
    const bajo = T.meses.map((v, i) => ({ i, v })).sort((a, b) => a.v - b.v)[0];
    if (!altos.length) return '';
    const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const nom = x => `<b>${MES[x.i]}</b>${T.picos && T.picos[x.i] ? ` (${esc(T.picos[x.i])})` : ''}`;
    const lista = altos.map(nom), y = lista.length > 1 ? lista.slice(0, -1).join(', ') + ' y ' + lista.at(-1) : lista[0];
    const max = Math.round((altos.reduce((m, x) => x.v > m ? x.v : m, 0) / media - 1) * 100);
    const menos = Math.round((1 - bajo.v / media) * 100);
    return `Tus meses fuertes son ${y}: hasta un ${max} % más de búsquedas que un mes normal. Ten la web, la ficha y el escaparate listos unas semanas antes.${menos >= 20 ? ` En ${MES[bajo.i]} se busca un ${menos} % menos: buen momento para preparar el siguiente pico.` : ''}`;
  })();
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
        ${temporadaLectura ? `<p class="temp-lee">${temporadaLectura}</p>` : ''}
        <p class="fuente">Mismo origen · cada barra, un mes</p>
      </article>
    </div>

    <article class="tarjeta cerca">
      <div class="cerca-cab">
        <p class="t-et">${esc(C.titulo)}</p>
        <p class="cerca-f">${esc(C.frase)}</p>
      </div>
      <div class="escala" role="img" aria-label="Distancia de cada floristería al centro de ${esc(D.zona)}">
        <div class="esc-linea">${puntos}${grupo}
          <span class="esc-tu" style="left:${pct(0.9, C.maxKm)}"><b>Tus dos tiendas</b></span>
        </div>
        <div class="esc-km">${marcasKm}</div>
      </div>
      <ol class="cerca-lista">
        <li class="c-cab" aria-hidden="true"><span>Floristería</span><span>Distancia</span><span>Nota</span><span>Reseñas</span></li>
        ${filas}
      </ol>
      <p class="fuente">${esc(C.fuente)}</p>
    </article>

    <p class="lectura"><span>Lo que significa</span>${esc(M.lectura.replace(/\d+ reseñas/, tusResenas + ' reseñas'))}</p>
    ${pensar}
  </div></section>`;

  /* ——— 02 decisiones ——— */
  let nf = 0;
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
          <span class="et-v"><i style="font-family:${e[1] === 'Erode' ? "'Erode',Georgia,serif" : "'Switzer',system-ui,sans-serif"};font-size:${Math.min(e[2], 44)}px">Aa</i><b>${num(e[2])} px</b></span>
          <span class="et-v"><i style="font-family:${e[1] === 'Erode' ? "'Erode',Georgia,serif" : "'Switzer',system-ui,sans-serif"};font-size:${e[3]}px">Aa</i><b>${num(e[3])} px</b></span>
        </div>`).join('')}
        <figcaption><span>Fig. ${++nf}</span>Tamaños medidos en tu web. En el móvil todo baja, salvo el texto, que se queda en 17 px.</figcaption>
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
