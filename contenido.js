/* Plan Despegue · web v3 (DIRECCION.md v3.2). Todo lo que dice la web sale de aquí.
   La portada y la tira van además escritas en index.html (para que salgan al instante): si cambias
   su texto aquí, cámbialo también allí.
   hueco: dato que solo tiene Alex · relleno: plausible, pero aún no real.
   Los dos se pintan en rosa, numerados, y bloquean ?limpio. */
window.PD = {
  /* El nombre de la acción vive en una sola constante (DIRECCION §2: se valida en el panel) */
  accion: { corto: 'Despegue Negocio Local', largo: 'Despegue Negocio Local', cierreISO: '2027-01-15T23:59:59+01:00' },

  /* La suscripción, junto a los niveles (nota 13 de Alex: el plan de soporte para que nunca te quedes atrás) */
  suscripcion: { nombre: 'Crecemos contigo', precio: '19,90', unidad: '€/mes', para: 'Tu presencia digital siempre al día.',
    incluye: ['Tu web y tu ficha actualizadas: horario, precios y fotos', 'Cada mes, lo más útil de tu mercado en un informe fácil de entender', 'Las piezas nuevas del Plan, según salen'],
    nota: 'Sin permanencia.',
    relleno: '' },

  marca: {
    frase: 'Cualquier negocio merece una presencia digital de gran agencia.',
    mecanica: 'Nunca antes había costado tan poco dinero, tiempo y esfuerzo.',
  },

  /* Los cuatro frentes: cada uno es un trazo de la D y lleva su color en toda la página */
  frentes: [
    { id: 'web', donde: 'En tu web', color: 'var(--azul)' },
    { id: 'google', donde: 'En Google', color: 'var(--agua)' },
    { id: 'redes', donde: 'En redes', color: 'var(--amar)' },
    { id: 'local', donde: 'En tu local', color: 'var(--rosa)' },
    /* La marca no es un quinto color: es el degradado, lo que une los cuatro frentes */
    { id: 'mano', donde: 'Tu marca, en todo', color: 'var(--marca)' },
  ],

  /* 2 · Selección */
  seleccion: {
    n: '150', barrios: '12',
    relleno: 'Número real de negocios seleccionados (PENDIENTES 9)',
    rellenoBarrios: 'Número real de barrios y municipios; tiene que cuadrar con los ejemplos del bloque 5',
    criterios: ['Es un negocio de aquí, no una cadena ni una franquicia.', 'Su web no está a su altura, o aún no tiene.', 'Trabajan menos de 10 personas.'],
    criteriosRelleno: 'Criterios reales de la Selección, con la nota y el número mínimo de reseñas (Alex; estudio de Aplicar al 50 %)',
    cierre: '15 de enero de 2027',  /* Alex, 21-dic: Tres Cantos se alarga del 31 de diciembre al 15 de enero */
    cierreHueco: 'Fecha de cierre de la Selección (15-ene-2027; ninguna propuesta vence después) (PENDIENTES 18)',
    condicionesHueco: '',
    /* Quien ya tiene su propuesta pero no llega desde ella (sin ?desde=propuesta) */
    yaTengo: 'Ábrela desde el enlace o el código QR que venía con ella. Si no lo encuentras, escríbenos por WhatsApp o correo y te la volvemos a enviar.',
    /* Qué es «tu propuesta» y cómo se eligió: dos líneas cada uno, en una lista (ronda 3) */
    propuesta: 'Tu web de primer nivel, ya hecha. Con su precio y su fecha por escrito.',   /* Negocio Local es solo su web (Alex, 21-dic) */
    propuestaHueco: '',
    elegidos: 'Los hemos elegido nosotros, según unos requisitos: son negocios de aquí, su web no está a su altura y trabajan menos de 10 personas.',
    /* Bajo «Si te ha llegado tu propuesta…»: que la página no parezca un anzuelo para venderle un nivel */
    distinta: 'El precio de tu propuesta es el que tienes por escrito y no cambia por lo que veas en esta página.',
    yaTengoHueco: 'Cómo vuelve a su propuesta quien no llega desde ella: página con el código de la propuesta, o el enlace/QR de la carta (PENDIENTES 24)',
  },

  /* Imágenes de las piezas: se rellenan con lo que entregan las piezas nuevas (portada-viva, atril, marca, estudio-mini, detras) */
  piezasImg: {
    estudio: '<picture><source media="(max-width:639px)" srcset="img/estudio-mini/estudio-mini-movil.webp" width="600" height="620"><img class="pz-img pz-compo" src="img/estudio-mini/estudio-mini.webp" alt="Tres páginas de un estudio de muestra: la portada, el mercado con 2.800 búsquedas al mes y la competencia cercana, y una decisión de diseño con sus medidas" width="1120" height="880" loading="lazy" decoding="async"></picture>',
    /* La web de ejemplo de Peine de Olivo en portátil + móvil con vídeos orgánicos en bucle */
    web: '<div class="wc" data-wc><div class="wc-pc"><div class="wc-pc-marco"><i class="wc-cam" aria-hidden="true"></i><div class="wc-pant"><video muted loop playsinline preload="none" poster="img/olivo/web-pc-poster.webp" aria-label="La web de ejemplo de Peine de Olivo en ordenador"><source src="img/olivo/web-pc.mp4" type="video/mp4"></video><img class="wc-quieta" src="img/olivo/web-pc-poster.webp" alt="La web de ejemplo de Peine de Olivo en ordenador" width="768" height="480" loading="lazy" decoding="async"></div></div><div class="wc-pc-base" aria-hidden="true"><i></i></div></div><div class="wc-movil"><i class="wc-isla" aria-hidden="true"></i><div class="wc-pant"><video muted loop playsinline preload="none" poster="img/olivo/web-movil-poster.webp" aria-label="La misma web en móvil"><source src="img/olivo/web-movil.mp4" type="video/mp4"></video><img class="wc-quieta" src="img/olivo/web-movil-poster.webp" alt="La web de ejemplo de Peine de Olivo en móvil" width="336" height="690" loading="lazy" decoding="async"></div></div></div>',
    local: '',
    mano: '<picture><source media="(max-width:639px)" srcset="img/marca/marca-flor-corta.webp" width="640" height="420"><img class="pz-img pz-marca" src="img/marca/marca-flor-ancha.webp" alt="Lámina de marca de Floristería Brisa: logotipo, sello, versión en negativo, símbolo, colores con sus códigos y letras" width="1120" height="808" loading="lazy" decoding="async"></picture><p class="pie-pz">La marca de Floristería Brisa, lista para cualquier pieza</p>',
    detras: '' },

  /* 3 · Piezas vivas de la rejilla del Plan (no son copy de la sección: son lo que se ve dentro de las piezas).
     Avisos: los elegidos por Alex en mapa-pruebas/catalogo/seleccion.json. */
  /* El negocio de ejemplo de #plan: inventado (sus datos salen de estudio-muestra/datos.json) */
  ejemplo: { n: 'Peine de Olivo', s: 'Peluquería', l: 'Centro de Linares · Jaén', nota: '4,8', resenas: 127, ig: 'peinedeolivo', web: 'estudio-muestra/web-muestra/' },
  avisosPlan: {
    google: [['Te han encontrado', 'Buscaban «peluquería cerca de mí»', 'lupa'], ['Han visitado tu web', 'Desde tu ficha de Google', 'web']],
    redes: ['Te han escrito por Instagram', '«¿Tenéis hueco el sábado?»', 'mensaje'],
    post: 'Cobrizo de Rocío. Tinte completo, desde 36 €. Si es tu primer tinte con nosotros, pásate 48 horas antes para la prueba de alergia.'
  },
  /* Datos reales del estudio de muestra (Peine de Olivo) para la tarjeta interactiva de #plan */
  estudioMuestra: {
    etiqueta: 'Muestra',
    titulo: 'Quién te busca y qué encuentra.', total: '≈ 2.300',
    terminos: [['peluquería linares', 880], ['peluquería cerca de mí', 720], ['barbería linares', 390], ['corte de pelo hombre', 170], ['mechas balayage', 90]],
    meses: [78, 70, 88, 96, 128, 120, 104, 66, 102, 92, 94, 150], picos: { 4: 'Comuniones', 11: 'Navidad' },
    competencia: {
      total: '7 rivales a < 2\u00a0km',
      brecha: 'Sin web en tu ficha · solo llamada para pedir cita',
      lista: [
        ['Peine de Olivo', '4,8', 127, true],
        ['Estilistas Linarejos', '4,8', 176, false],
        ['Peluquería San Marcos', '4,9', 37, false],
        ['Estudio Burell', '4,5', 212, false]
      ]
    },
    /* Lo mismo que dice el estudio de muestra (estudio-muestra/estudio.js, «decisiones»): cada color sale de algo de su local y cada letra tiene su porqué */
    diseno: {
      paleta: [
        ['Crema', '#F5F0E6', 'Paredes', 'pared'],
        ['Papel', '#FBF8F2', 'Baldosas', 'baldosa'],
        ['Oliva', '#2E3820', 'Toallas', 'toalla'],
        ['Tabaco', '#8B5A36', 'Sillones', 'sillon']
      ],
      letras: [
        ['Zodiak', 'em-zod', 'Corte, color y peinado', 'Títulos, como tu rótulo'],
        ['General Sans', 'em-gen', 'Lavar, cortar y peinar · 29,50 €', 'Precios y horarios, nítidos en el móvil']
      ]
    }
  },

  /* 3 · Qué incluye (solo títulos orientados al resultado; el arte muestra el resto) */
  plan: {
    estudio: { titulo: 'Datos reales para ganar a tu competencia.' },
    web: { titulo: 'Una web a la altura de tu negocio.' },
    google: { titulo: 'Que en Google Maps den contigo y se fíen.' },
    local: { titulo: 'Reseñas, carta y citas desde tu mostrador.' },
    redes: { titulo: 'Un Instagram que da ganas de entrar.', relleno: '' },
    mano: { titulo: 'Que te reconozcan de un vistazo.' },
  },

  /* 4 · Cómo funciona (al grano y explicativo) */
  pasos: [
    { n: 'Analizamos tu negocio', t: 'Estudiamos tu zona, tus búsquedas y tu competencia para saber qué destacar.' },
    { n: 'Lo preparamos todo', t: 'Diseñamos tu web, tu ficha y tu marca en 5 días laborables, sin reuniones ni deberes.' },
    { n: 'Lo ves y decides', t: 'Te lo enseñamos terminado. Si te encaja, te lo quedas; si no, lo borramos.' },
  ],

  /* 5 · Así queda en cada negocio (marcas ficticias de muestra). */
  sectores: [
    { id: 'hosteleria', t: 'Hostelería', negocios: ['cuba'] },
    { id: 'comercio', t: 'Comercio', negocios: ['argania', 'flor'] },
    { id: 'servicios', t: 'Servicios', negocios: ['agua', 'sabuesos', 'auto'] },
  ],
  negocios: {
    flor: { n: 'Floristería Brisa', s: 'Floristería', l: 'Segovia', web: 'estudio-muestra/web-muestra/', pieza: 'cartel' },
    argania: { n: 'Obrador Candela', s: 'Panadería', l: 'Aranda de Duero', web: 'estudio-muestra/web-muestra/', pieza: 'tarjeta' },
    cuba: { n: 'Bodega Barrica', s: 'Vinoteca', l: 'Haro', web: 'estudio-muestra/web-muestra/', pieza: 'tarjeta' },
    sabuesos: { n: 'Peluquería Bigotes', s: 'Peluquería canina', l: 'Gandía', web: 'estudio-muestra/web-muestra/', pieza: 'tarjeta' },
    agua: { n: 'Clima & Agua', s: 'Fontanería, gas y calefacción', l: 'Salamanca', web: 'estudio-muestra/web-muestra/', pieza: 'tarjeta' },
    auto: { n: 'Autoescuela Ruta Sur', s: 'Autoescuela', l: 'Alcoy', web: 'estudio-muestra/web-muestra/', pieza: 'tarjeta' },
  },
  negociosRelleno: '',
  ambito: 'Trabajamos con negocios de toda España, municipio a municipio.',
  ambitoHueco: '',

  /* 6 · Precios. Una sola tabla: pieza, nivel en el que entra, precio de mercado SIN IVA y fuente.
     Todo lo que se enseña se calcula de aquí con el 21 % sumado y redondeando a favor del mercado. */
  IVA: 1.21,
  /* t: nombre en la tabla de comparación · de: quién lo publica (la fecha y el enlace van en la página de fuentes) */
  piezas: [
    { id: 'web', t: 'Web de una página', d: 'Diseño a medida, textos escritos para tu negocio y tus fotos, mejoradas', de: 'Wexpertos', nivel: 'pista', mercado: 1200, hasta: 1600, frente: 'web', fuente: 1 },
    { id: 'ficha', t: 'Ficha de Google, completa', de: 'Estudio Create y Seohub', nivel: 'vuelo', mercado: 150, frente: 'google', fuente: 2 },
    { id: 'tarjetas', t: 'Diseño de tus tarjetas', grupo: 'mano', de: 'Estilos Multimedia y Vistaprint', nivel: 'vuelo', mercado: 45, soloDiseno: 30, deDiseno: 'Estilos Multimedia', frente: 'mano', fuente: 2 },
    { id: 'logo', t: 'Logo redibujado', grupo: 'mano', de: 'Printum y Xeito Studio', nivel: 'vuelo', mercado: 30, frente: 'mano', fuente: 2 },
    { id: 'atril', t: 'Atril con QR', grupo: 'mano', de: 'Rankzilla', nivel: 'vuelo', mercado: 30, soloDiseno: 0, frente: 'local', fuente: 2 },
    { id: 'carteles', t: 'Carteles', de: 'Nerade y Davod', nivel: 'altura', mercado: 240, unidad: 80, frente: 'local', fuente: 3 },
    { id: 'carta', t: 'Carta', nivel: 'altura', mercado: 0, frente: 'mano' },
  ],
  grupo: { t: 'Tarjetas, logo y atril con QR', de: 'Vistaprint, Printum y Rankzilla, entre otros' },
  niveles: [
    { id: 'pista', nombre: 'Pista', precio: '149,90', para: 'Tu web y tu estudio, hechos.',
      incluye: ['Estudio de mercado y competencia', 'Imagen y colores puestos a punto', 'Web a medida (móvil y ordenador)', 'WhatsApp y llamada a un toque'] },
    { id: 'vuelo', nombre: 'Vuelo', precio: '249,90', destaca: 'Recomendado', para: 'Presencia completa, online y en tu local.', previo: 'Todo lo de Pista, más:',
      incluye: ['Tu propio dominio .com', 'Ficha de Google Maps completa', 'Logo redibujado para imprenta', 'Atril con QR listo para imprenta', 'Tarjetas de visita listas para imprenta'] },
    { id: 'altura', nombre: 'Altura', precio: '489,90', para: 'Todo lo de Vuelo, más redes y escaparate.', previo: 'Todo lo de Vuelo, más:',
      incluye: ['Instagram listo para publicar', '3 carteles de escaparate listos para imprenta', 'Carta o tarifa rediseñada', 'Web adaptada a cada temporada'] },
  ],
  nivelesRelleno: '',
  pagoHueco: '',
  tablaFrentes: [
    { frente: "Para que te encuentren", filas: [["<b>Sabrás cómo ganar a tu competencia.</b> Estudiamos qué busca la gente de tu zona y qué te falta para que te elijan a ti", 1, 1, 1], ["<b>Tu imagen, puesta a punto.</b> Ajustamos tu logo y tus colores para que luzcan igual en el móvil que en la puerta", 1, 1, 1], ["<b>Una web que da ganas de entrar.</b> La hacemos nosotros, con tus fotos retocadas, tu horario y tus precios, y la publicamos en tu dirección de Plan Despegue. Impecable en el móvil y en el ordenador", 1, 1, 1], ["<b>Te escriben o te llaman con un toque.</b> Y llegan a tu puerta sin perderse", 1, 1, 1]] },
    { frente: "Para que te elijan", filas: [["<b>Tu propio .com, si lo prefieres.</b> Tu web ya funciona en tu dirección de Plan Despegue, y a muchos negocios les basta. Si quieres la tuya propia, te la conectamos", 0, 1, 1], ["<b>Impecable en Google Maps.</b> Quien busca lo que haces ve tus fotos, tu horario y cómo llegar. Y tus datos, bien en todos los buscadores", 0, 1, 1], ["<b>Un logo de marca grande.</b> Lo redibujamos con tus colores y tus letras para que se reconozca de un vistazo", 0, 1, 1], ["<b>Tu marca, a cualquier tamaño.</b> Te damos tu logo, tus colores y tus letras listos para la imprenta: de una pegatina a un rótulo, siempre nítido", 0, 1, 1], ["<b>Tu mostrador también vende.</b> Un atril con QR, listo para imprenta: escanean y te escriben, ven tu carta o te encargan", 0, 1, 1], ["<b>Tarjetas que dan ganas de guardar.</b> Diseñadas con tu nueva imagen, listas para imprenta", 0, 1, 1]] },
    { frente: "Para que te vean desde la calle", filas: [["<b>Tu Instagram, listo para publicar.</b> Perfil hecho y plantillas para publicar en minutos", 0, 0, 1], ["<b>Un escaparate que para a la gente.</b> 3 carteles diseñados y listos para imprenta que cuentan lo que haces antes de que entren", 0, 0, 1], ["<b>Tu carta, a la altura de tu marca.</b> Tu menú o tu lista de precios, rediseñados", 0, 0, 1], ["<b>A tiempo para cada fecha.</b> Tu web se viste sola para Navidad, las rebajas, San Valentín, el Día de la Madre o el Black Friday", 0, 0, 1]] },
  ],
  fuentes: {
    1: 'Wexpertos, precio de una landing page en España, noviembre de 2026.',
    2: 'Ficha: Estudio Create y Seohub (150 €). Tarjetas: Estilos Multimedia y Vistaprint (unos 45 €). Logo: Printum y Xeito Studio (25–30 €). Atril: Rankzilla (20–40 €). Tarifas publicadas en 2026.',
    3: 'Nerade y Davod, tarifas de 2026.',
  },
  fuentesHueco: '',
  fuentesFecha: 'Tarifas publicadas, consultadas entre noviembre y diciembre de 2026.',
  plazo: 'Te lo preparamos en 5 días laborables.',
  plazoHueco: '',
  despues: 'Lo estudiamos y en 5 días laborables te presentamos tu propuesta. Pedirla no te compromete a nada.',
  despuesNivel: 'Te lo enseñamos hecho en 5 días laborables y decides. Pedirlo no te compromete a nada.',
  despuesHueco: '',
  especial: 'Los negocios de la Selección tienen un precio especial a cambio de [causa].',
  especialHueco: '',
  ritmoHueco: 'Ritmo real: cuántos negocios preparamos por semana o por mes (§5, punto 14)',
  pistaHueco: '',

  letraPequena: [
    { t: 'Un solo pago, que haces tú.' },
    { t: 'Nunca domiciliamos.' },
    { t: 'Factura con todos los datos.' },
    { t: 'Lo que es tuyo, a tu nombre.' },
  ],

  /* La otra puerta, dentro del bloque de la Selección y solo para el visitante: usa los mismos tres criterios */
  pedir: {
    t: 'Puedes pedirla si tu negocio cumple tres requisitos: es de aquí (no una cadena ni una franquicia), tu web no está a tu altura y quieres más clientes este año.',
    /* Un solo relato (añadido A de Alex): pedirla es la otra puerta, a mitad de precio; no entra en la Selección */
    igual: 'Si cumple, te preparamos tu web y te la presentamos. Si te la quedas, la pagas a mitad de precio.',
    igualHueco: '',
    boton: 'Comprobar si mi negocio cumple',
    hueco: '',
  },

  /* 7 · Quién hay detrás */
  /* «Qué recibes» en Negocio Local (Alex, 21-dic): todo es para su web; estos son los trabajos que hay detrás de ella */
  /* «Qué recibes» en Negocio Local (Alex, 21-dic): todo es para su web; los trabajos que hay detrás, con el ejemplo de Peine de Olivo. Mínimo texto: solo títulos */
  recibes: {
    titulo: 'Qué recibes',
    texto: 'Una web de primer nivel. Para hacerla, antes trabajamos tu negocio como lo haría una gran agencia.',
    items: [
      { id: 'estudio', c: 'agua', t: 'Estudio de clientes y competencia', vivo: true },   /* la ficha viva de la portada (estudio-vivo.js) */
      { id: 'manual', c: 'amar', t: 'Manual de diseño', img: [['img/olivo/marca-olivo.webp', 'Lámina de marca de Peine de Olivo: logotipo, colores, letras y el rótulo de la fachada']] },
      { id: 'material', c: 'rosa', t: 'Tu material, mejorado', img: [['estudio-muestra/img/ad/fachada-antes.webp', 'La foto de la fachada de Peine de Olivo, antes'], ['estudio-muestra/img/ad/fachada-despues.webp', 'La misma foto, mejorada: sin los objetos que sobraban']] },
      { id: 'web', c: 'azul', t: 'Tu web', web: true },   /* la web de ejemplo con sus vídeos: la misma pieza que la portada (piezasImg.web) */
    ] },
  equipo: {
    texto: '',  /* 21-dic, Alex: fuera «Mucha experiencia en grandes proyectos…». Pendiente de elegir el texto nuevo */
    oficio: 'Hemos hecho webs, fichas, carteles y campañas para [tipo de marcas o sectores, con ejemplos que se puedan comprobar].',
    oficioHueco: 'Para quién se ha trabajado: tipo de marcas o sectores, sin caras pero comprobable (Alex; va con la firma, PENDIENTES 22)',
    firma: '— [Nombre de pila], [papel en Plan Despegue]',
    mision: 'Cada web se hace una a una para su negocio, con sus fotos, sus textos y sus colores. Antes de enseñarla, la revisa una persona del equipo.',
    misionHueco: 'Confirmar el método: que una persona del equipo revisa cada web antes de enseñarla (si no es así, se quita la segunda frase)',
    firmaHueco: 'Quién firma: nombre de pila y papel en Plan Despegue (sin foto)',
    /* Plan Despegue en números: solo el +300 es dato real */
    cifras: [
      { n: '+300', t: 'negocios con su web hecha por nosotros', hueco: 'Confirmar que se puede decir «negocios» y no solo «webs» (§5, punto 11)' },
      { n: '[año]', t: 'el año en que empezamos', hueco: 'Año de inicio de Plan Despegue (PENDIENTES 22)' },
      { n: '[N]', t: 'negocios preparados cada mes', hueco: 'Ritmo real: cuántos negocios preparamos al mes (PENDIENTES 22)' },
      { n: 'Tres Cantos', t: 'desde donde trabajamos' },
    ],
    /* Las caras del equipo (21-dic, elegidas por Alex en negocio/marca/carmen/elegir). Son retratos generados: la nota lo dice. Marta es la cara del WhatsApp */
    personas: ['Marta', 'Pablo', 'Silvia', 'Paco', 'Natalia', 'Pilar', 'Alex', 'Sara'],  /* orden mezclado: chicos y chicas, y una persona mayor en cada fila de 4 (Alex, 21-dic) */  /* Alex: la foto que era «Raúl» (Alex, 21-dic: uno de los chicos se llama Alex) */
    personasNota: '',  /* 21-dic, Alex: fuera la nota de debajo */
    legal: 'Plan Despegue · Tres Cantos (Madrid).',
    legalHueco: '',
  },
  /* Cita de EJEMPLO, inventada: enseña el tono (voz de comerciante de barrio). No se atribuye a nadie.
     Se cambia por una cita real con negocio, barrio, foto y permiso; sin eso, la banda no sale (PENDIENTES 11 y 25). */
  cita: { real: false, t: 'Ahora, cuando alguien busca mi negocio en el móvil, sale algo que da gusto ver.', a: '[Nombre]', hueco: 'Cita de ejemplo, inventada para enseñar el tono: se cambia por una cita real de un comerciante, con negocio, barrio, foto del local y permiso (PENDIENTES 11 y 25)' },

  /* 8 · Preguntas (concisas, sin repetir secciones de la página). soloV / soloI: visitante / invitado */
  preguntas: [
    { q: '¿Por qué me habéis hecho una web sin pedirla?', soloI: true, a: 'Porque es más fácil decidir viéndola hecha. Tu negocio está en Despegue Negocio Local: si no la quieres, la retiramos y ahí acaba todo.', abierta: true },
    { q: '¿Cuánto cuesta y cómo se paga?', a: 'Un solo pago con tarjeta vía Stripe (precios sin IVA): Pista 149,90 €, Vuelo 249,90 € o Altura 489,90 €. Si tu negocio entra en Despegue 50 %, a mitad de precio.' },
    { q: '¿Qué pasa si no me lo quedo?', a: 'Nada. Sin cobros ni compromisos: nos lo dices y lo retiramos al momento (o desaparece solo a los 7 días).' },
    { q: '¿Por qué cuesta tanto menos que una agencia?', a: 'Porque combinamos dirección de agencia con agentes de inteligencia artificial que ejecutan en horas lo que normalmente lleva semanas. Ese ahorro es tu precio, y cada pieza se hace a medida para tu negocio.' },
    { q: '¿Y si todavía no tengo ficha de Google?', a: 'Te preparamos fotos, textos, horarios y categorías, y te guiamos paso a paso para darla de alta a tu nombre.' },
    { q: '¿Cómo pido el 50 % de descuento?', soloV: true, a: 'Desde <a href="aplicar/">Despegue 50 %</a>: respondes unas preguntas rápidas sobre tu negocio y te confirmamos en menos de 48 horas.' },
  ],

  /* 9 · Contacto (WhatsApp o correo; nunca llamadas telefónicas) */
  contacto: {
    whatsapp: '34747004805', telefono: '', telVisible: '',
    quien: 'Escríbenos por WhatsApp o por correo.',   /* sin prometer respuesta al momento: no es cierto (Alex, 21-dic) */
    quienHueco: '',
    waHueco: '', correo: 'equipo@plandespegue.com',
    telHueco: '',
    promesas: ['Nunca te pediremos claves ni datos bancarios por mensaje.'],
    claves: '',
  },
  legal: {
    texto: 'Plan Despegue es una iniciativa de Alejandro Octavio Moreno Jiménez. Los datos del titular están en el <a href="legal/aviso-legal.html">aviso legal</a>.',
    hueco: '',
    enlaces: [
      { t: 'Aviso legal', href: 'legal/aviso-legal.html' },
      { t: 'Privacidad', href: 'legal/privacidad.html' },
      { t: 'Cookies', href: 'legal/cookies.html' },
      { t: 'Condiciones de contratación', href: 'legal/condiciones.html' },
      { t: 'Fuentes de los precios', href: 'legal/fuentes.html' },
    ],
  },
};
