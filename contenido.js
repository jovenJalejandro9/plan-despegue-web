/* Plan Despegue · web v3 (DIRECCION.md v3.2). Todo lo que dice la web sale de aquí.
   La portada y la tira van además escritas en index.html (para que salgan al instante): si cambias
   su texto aquí, cámbialo también allí.
   hueco: dato que solo tiene Alex · relleno: plausible, pero aún no real.
   Los dos se pintan en rosa, numerados, y bloquean ?limpio. */
window.PD = {
  /* El nombre de la acción vive en una sola constante (DIRECCION §2: se valida en el panel) */
  accion: { corto: 'Despegue 2026', largo: 'Despegue 2026', cierreISO: '2027-01-31T23:59:59+01:00' },

  /* El Plan crece: lo que entra con la suscripción (precio sin cerrar, Alex 6-dic) */
  crece: { t: 'Y el Plan crece.', d: 'Cada temporada añadimos piezas nuevas. Con la suscripción del Plan te llegan sin que hagas nada.',
    chips: ['Estudio de tu mercado, cada mes', 'Lo que tienes que saber, en un correo', 'Cambia tú tus datos y tus fotos', 'Las piezas nuevas que vayan saliendo'],
    relleno: 'Suscripción del Plan: qué incluye y su precio (propuesta de Alex: 30 €/mes, o 20 €/mes pagando el año). Sin cerrar' },

  marca: {
    frase: 'Plan para que cualquier negocio tenga lo que una gran agencia hace por una gran marca.',
    mecanica: 'Analizamos tu negocio, te preparamos lo que necesita y tú decides si te lo quedas.',
  },

  /* Los cuatro frentes: cada uno es un trazo de la D y lleva su color en toda la página */
  frentes: [
    { id: 'web', donde: 'En tu web', color: 'var(--azul)' },
    { id: 'google', donde: 'En Google', color: 'var(--agua)' },
    { id: 'local', donde: 'En tu local', color: 'var(--rosa)' },
    { id: 'mano', donde: 'En la mano', color: 'var(--amar)' },
  ],

  /* 2 · Selección */
  seleccion: {
    n: '150', barrios: '12',
    relleno: 'Número real de negocios seleccionados (PENDIENTES 9)',
    rellenoBarrios: 'Número real de barrios y municipios; tiene que cuadrar con los ejemplos del bloque 5',
    criterios: ['Atienden al público en su barrio o en casa de sus clientes.', 'Sus clientes hablan bien de ellos en Google.', 'Aún no tienen web, o la suya no se ve bien en el móvil.'],
    criteriosRelleno: 'Criterios reales de la Selección, con la nota y el número mínimo de reseñas (Alex; estudio de Aplicar al 50 %)',
    cierre: '31 de enero de 2027',
    cierreHueco: 'Fecha de cierre de la Selección (propuesta: 31-ene-2027; ninguna propuesta vence después) (PENDIENTES 18)',
    condicionesHueco: 'Página «Cómo funciona la Selección 2027»: quién, cómo se elige, plazo, qué se recibe y por qué el precio especial',
    /* Quien ya tiene su propuesta pero no llega desde ella (sin ?desde=propuesta) */
    yaTengo: 'Ábrela desde el enlace o el código QR que venía con ella. Si no lo encuentras, llámanos o escríbenos y te la volvemos a enviar.',
    /* Qué es «tu propuesta» y cómo se eligió: dos líneas cada uno, en una lista (ronda 3) */
    propuesta: 'Tu web, ya hecha, con su precio y su fecha por escrito. Te llega por WhatsApp y la abres en tu móvil.',
    propuestaHueco: 'Qué lleva exactamente la propuesta (si solo la web o más piezas, nombradas una a una) y cómo se ve: enlace privado, QR en la carta o en persona (PENDIENTES 19 y 24)',
    elegidos: 'Los hemos elegido nosotros: atienden al público en su barrio o a domicilio, sus clientes hablan bien de ellos en Google y aún no tienen web, o la suya no se ve bien en el móvil.',
    /* Bajo «Si te ha llegado tu propuesta…»: que la página no parezca un anzuelo para venderle un nivel */
    distinta: 'El precio de tu propuesta es el que tienes por escrito y no cambia por lo que veas en esta página.',
    yaTengoHueco: 'Cómo vuelve a su propuesta quien no llega desde ella: página con el código de la propuesta, o el enlace/QR de la carta (PENDIENTES 24)',
  },

  /* 3 · Qué incluye el Plan */
  plan: {
    web: { titulo: 'Tu web, hecha y publicada', texto: 'Con todo lo que busca un cliente y un botón de WhatsApp que abre el chat.', chips: ['Quiénes sois', 'Servicios y precios', 'Horario y cómo llegar', 'Reseñas', 'Botón de WhatsApp'] },
    google: { titulo: 'Tu ficha de Google, completa', texto: 'Fotos, horario, servicios y el enlace a tu web.',
      acceso: 'Tu ficha sigue siendo tuya. Nunca te pedimos la contraseña: nos das permiso para prepararla y nos lo quitas al terminar.', accesoHueco: 'Confirmar que se trabaja con permiso de gestor, sin pedir la contraseña (§5, punto 16)',
    },
    local: { titulo: 'En el escaparate y el mostrador', texto: 'Carteles y un atril con QR para pedir reseñas.' },
    mano: { titulo: 'Tarjetas y logo', texto: '250 tarjetas y tu logo, nítido en todo.' },
  },

  /* 4 · Cómo funciona */
  pasos: [
    { n: 'Analizamos tu negocio', t: 'Solo lo que cualquiera ve en Google: reseñas, fotos, horario y web.' },
    { n: 'Te preparamos lo que necesita', t: 'Empezando por tu web, en [N] días y sin reuniones.', hueco: 'Plazo real de entrega de la web, en días (PENDIENTES 20)' },
    { n: 'Tú decides si te lo quedas', t: 'Te lo presentamos terminado, en tu móvil. Si te lo quedas, es tuyo.', hueco: 'Cómo se ve la propuesta (PENDIENTES 24) y «es tuyo», que depende de qué se paga a partir del segundo año (PENDIENTES 1, 2 y 4)' },
  ],

  /* 5 · Así queda en cada negocio. Demos sin permiso: se cambian por clientes con permiso (PENDIENTES 10).
     pieza: la pieza impresa que se enseña (prueba de imprenta). */
  /* Hostelería abre el bloque: Floristería Verde ya sale en «Qué incluye el Plan» */
  sectores: [
    { id: 'hosteleria', t: 'Hostelería', negocios: ['cuba'] },
    { id: 'comercio', t: 'Comercio', negocios: ['argania', 'flor'] },
    { id: 'servicios', t: 'Servicios', negocios: ['agua', 'sabuesos', 'auto'] },
  ],
  negocios: {
    flor: { n: 'Floristería Verde', s: 'Floristería', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/floristeriaverde-trescantos/', pieza: 'cartel' },
    argania: { n: 'Horno Argania', s: 'Panadería', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/hornoargania/', pieza: 'tarjeta' },
    cuba: { n: 'La Cuba 3C', s: 'Vinoteca', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/lacuba3c/', pieza: 'tarjeta' },
    sabuesos: { n: 'Socias y Sabuesos', s: 'Peluquería canina', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/sociasysabuesos/', pieza: 'tarjeta' },
    agua: { n: 'Agua y Gas', s: 'Fontanería, gas y calefacción', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/aguaygas-tres-cantos/', pieza: 'tarjeta' },
    auto: { n: 'Autoescuela Tres Cantos', s: 'Autoescuela', l: 'Tres Cantos', web: 'https://jovenjalejandro9.github.io/autoescuela-trescantos/', pieza: 'tarjeta' },
  },
  negociosRelleno: 'Demo sin permiso del dueño: se cambia por un cliente con permiso, y el barrio tiene que variar (PENDIENTES 10)',
  ambito: 'Trabajamos con negocios de [ámbito real].',
  ambitoHueco: 'Ámbito real: en qué ciudades, provincias o en toda España. Los ejemplos son todos de Tres Cantos porque son las demos que hay; no se les cambia el barrio a negocios reales (PENDIENTES 21)',

  /* 6 · Precios. Una sola tabla: pieza, nivel en el que entra, precio de mercado SIN IVA y fuente.
     Todo lo que se enseña se calcula de aquí con el 21 % sumado y redondeando a favor del mercado. */
  IVA: 1.21,
  /* t: nombre en la tabla de comparación · de: quién lo publica (la fecha y el enlace van en la página de fuentes) */
  piezas: [
    { id: 'web', t: 'Web de una página', d: 'Diseño a medida, textos escritos para tu negocio y tus fotos, mejoradas', de: 'Wexpertos', nivel: 'pista', mercado: 1200, hasta: 1600, frente: 'web', fuente: 1 },
    { id: 'ficha', t: 'Ficha de Google, completa', de: 'Estudio Create y Seohub', nivel: 'vuelo', mercado: 150, frente: 'google', fuente: 2 },
    { id: 'tarjetas', t: '250 tarjetas', grupo: 'mano', de: 'Estilos Multimedia y Vistaprint', nivel: 'vuelo', mercado: 45, frente: 'mano', fuente: 2 },
    { id: 'logo', t: 'Logo redibujado', grupo: 'mano', de: 'Printum y Xeito Studio', nivel: 'vuelo', mercado: 30, frente: 'mano', fuente: 2 },
    { id: 'atril', t: 'Atril con QR', grupo: 'mano', de: 'Rankzilla', nivel: 'vuelo', mercado: 30, frente: 'local', fuente: 2 },
    { id: 'carteles', t: 'Carteles', nivel: 'altura', mercado: 240, unidad: 80, frente: 'local', fuente: 3 },
    { id: 'carta', t: 'Carta', nivel: 'altura', mercado: 0, frente: 'mano' },
  ],
  grupo: { t: 'Tarjetas, logo y atril con QR', de: 'Vistaprint, Printum y Rankzilla, entre otros' },
  niveles: [
    { id: 'pista', nombre: 'Pista', precio: 149, para: 'Para empezar por tu web.', resumen: 'Solo tu web, hecha y publicada, con tu dirección web.',
      incluye: ['Tu web de una página, con tus textos, tu horario y tus fotos, mejoradas', 'Botón de WhatsApp con el mensaje ya escrito, llamar y cómo llegar', 'Tu dirección web, a tu nombre'],
      huecoInc: 'Qué incluye la dirección web y durante cuánto tiempo (PENDIENTES 1, 2 y 4)' },
    { id: 'vuelo', nombre: 'Vuelo', precio: 249, destaca: 'El que recomendamos', para: 'Tu web, tu ficha de Google y tu logo en todo.', previo: 'Todo lo de Pista, y además:',
      incluye: ['Tu ficha de Google, completa', 'Atril con QR para pedir reseñas a tus clientes', '250 tarjetas con tu logo y tus datos', 'Tu logo redibujado y nítido'] },
    { id: 'altura', nombre: 'Altura', precio: 490, resumen: 'Todo lo de Vuelo, más 3 carteles para el escaparate y tu carta o tu tarifa.', para: 'Todo, también en el escaparate.', previo: 'Todo lo de Vuelo, y además:',
      incluye: ['3 carteles para el escaparate, diseñados e impresos', 'Tu carta o tu tarifa, con tu logo y tus colores'] },
  ],
  nivelesRelleno: 'Precios y contenido de Pista, Vuelo y Altura; impresión y envío de tarjetas, atril y carteles (§5, punto 8)',
  pagoHueco: '«Pago único»: solo es verdad si no hay nada que pagar después (PENDIENTES 1 y 2)',
  tablaFrentes: [
    { frente: 'En tu web', filas: [['Web de una página con tus fotos, tus textos y tu horario', 1, 1, 1], ['Botón de WhatsApp, llamar y cómo llegar', 1, 1, 1], ['Tu dirección web, a tu nombre', 1, 1, 1]] },
    { frente: 'En Google', filas: [['Tu ficha de Google, completa', 0, 1, 1]] },
    { frente: 'En tu local', filas: [['Atril con QR para reseñas', 0, 1, 1], ['3 carteles para el escaparate', 0, 0, 1]] },
    { frente: 'En la mano', filas: [['250 tarjetas', 0, 1, 1], ['Tu logo redibujado', 0, 1, 1], ['Tu carta o tu tarifa', 0, 0, 1]] },
  ],
  fuentes: {
    1: 'Wexpertos, precio de una landing page en España, noviembre de 2026.',
    2: 'Ficha: Estudio Create y Seohub (150 €). Tarjetas: Estilos Multimedia y Vistaprint (unos 45 €). Logo: Printum y Xeito Studio (25–30 €). Atril: Rankzilla (20–40 €). Tarifas publicadas en 2026.',
    3: 'Nerade y Davod, tarifas de 2026.',
  },
  fuentesHueco: 'Página «Fuentes de los precios» con cada tarifa, su fecha y su enlace',
  fuentesFecha: 'Tarifas publicadas, consultadas entre noviembre y diciembre de 2026.',
  plazo: 'Te lo preparamos en [N] días.',
  plazoHueco: 'Plazo real de entrega, en días (PENDIENTES 20)',
  despues: 'Lo estudiamos y en [N] días te presentamos tu propuesta. Pedirla no te compromete a nada.',
  despuesNivel: 'Te lo enseñamos hecho en [N] días y decides. Pedirlo no te compromete a nada.',
  despuesHueco: 'Plazo para enseñar la propuesta a quien la pide (PENDIENTES 20)',
  especial: 'Los negocios de la Selección tienen un precio especial a cambio de [causa].',
  especialHueco: 'La causa real del precio especial de la propuesta, por ejemplo «a cambio de poder enseñarla en tu barrio» (PENDIENTES 13)',
  ritmoHueco: 'Ritmo real: cuántos negocios preparamos por semana o por mes (§5, punto 14)',
  pistaHueco: 'Comprobar que la web de Pista lleva diseño a medida, textos escritos para el negocio y fotos retocadas (§5, punto 15)',

  letraPequena: [
    { t: 'El pago incluye tu dirección web y tenerla publicada durante [N] años. A partir de ahí, [qué se paga, cuánto y a quién].', hueco: 'Qué cubre el pago, durante cuánto tiempo y qué pasa después, con su cifra; tiene que contestar la duda del año siguiente sin abrir otra (PENDIENTES 1 y 2)' },
    { t: 'Un solo pago, que haces tú.', hueco: '«Un solo pago»: si hay algo que pagar después, pasa a «El pago lo haces tú.» (PENDIENTES 1 y 2)' },
    { t: 'Nunca domiciliamos.' },
    { t: 'Factura con todos los datos.', hueco: 'Modelo de factura (PENDIENTES 6)' },
    { t: 'Tu web y tu dirección web, a tu nombre.', hueco: 'Confirmar que van a su nombre (PENDIENTES 4)' },
  ],

  /* La otra puerta, dentro del bloque de la Selección y solo para el visitante: usa los mismos tres criterios */
  pedir: {
    t: 'Puedes pedirla si tu negocio cumple tres requisitos: es de aquí (no una cadena ni una franquicia), tu web no está a tu altura y quieres más clientes este año.',
    /* Un solo relato (añadido A de Alex): pedirla es la otra puerta, a mitad de precio; no entra en la Selección */
    igual: 'Si cumple, te preparamos tu web y te la presentamos. Si te la quedas, la pagas a mitad de precio.',
    igualHueco: 'Mitad de precio (añadido A de Alex, «aplicar al 50 %»): confirmar sobre qué precio (Pista o el nivel que pida) y hasta cuándo (PENDIENTES 27)',
    boton: 'Comprobar si mi negocio cumple',
    hueco: 'Página de Aplicar al 50 % con su formulario: hasta que exista, lleva a «Hablar con nosotros»',
  },

  /* 7 · Quién hay detrás */
  equipo: {
    texto: 'Décadas haciendo este trabajo para grandes marcas. Ahora, para negocios de barrio.',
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
      { n: '[ciudad]', t: 'desde donde trabajamos', hueco: 'Ciudad desde la que se trabaja (PENDIENTES 8)' },
    ],
    legal: 'Plan Despegue es una marca de [razón social] · NIF [—] · [ciudad].',
    legalHueco: 'Razón social, NIF y ciudad (PENDIENTES 8)',
    comprueba: [
      { t: 'Registro Mercantil', hueco: 'Enlace a la inscripción en el Registro Mercantil (PENDIENTES 8)' },
      { t: 'Nuestra ficha de Google y sus reseñas', hueco: 'Ficha de Google de Plan Despegue con reseñas reales (PENDIENTES 12)' },
    ],
  },
  /* Cita de EJEMPLO, inventada: enseña el tono (voz de comerciante de barrio). No se atribuye a nadie.
     Se cambia por una cita real con negocio, barrio, foto y permiso; sin eso, la banda no sale (PENDIENTES 11 y 25). */
  cita: { real: false, t: 'Ahora, cuando alguien busca mi negocio en el móvil, sale algo que da gusto ver.', a: '[Nombre]', hueco: 'Cita de ejemplo, inventada para enseñar el tono: se cambia por una cita real de un comerciante, con negocio, barrio, foto del local y permiso (PENDIENTES 11 y 25)' },

  /* 8 · Preguntas (el dinero, primero). soloV / soloI: solo visitante / solo invitado */
  preguntas: [
    { q: '¿Por qué me habéis hecho una web sin pedirla?', soloI: true, a: 'Porque es más fácil decidir viéndola hecha. Tu negocio está en Despegue 2026: si no la quieres, desaparece y ahí acaba todo.', abierta: true, extra: 'La causa real del precio especial (PENDIENTES 13).' },
    { q: '¿Quién hay detrás?', a: 'Un equipo con décadas de experiencia en agencias. Plan Despegue es una iniciativa privada de [razón social], NIF [—].', abierta: true, hueco: 'Razón social y NIF (PENDIENTES 8)' },
    { q: '¿Cuánto cuesta?', a: 'Pista 149 €, Vuelo 249 € y Altura 490 €, IVA incluido y en un solo pago. Si estás en Despegue 2026, tu web tiene su propio precio.', relleno: 'Precios de los niveles; «en un solo pago» depende de PENDIENTES 1 y 2' },
    { q: '¿Qué pasa si no me lo quedo?', a: 'Nada. Sin cobros ni nada que firmar: lo retiramos y ahí acaba todo.', hueco: 'Plazo para retirar lo preparado (PENDIENTES 3)' },
    { q: '¿Qué es Despegue 2026?', a: 'Un impulso para negocios de barrio que elegimos nosotros: una web a precio de coste. No se puede pedir. Cierra el 31 de enero de 2027.' },
    { q: '¿Puedo tener mi web a mitad de precio?', soloV: true, a: 'Sí, si tu negocio cumple los requisitos del Programa 50 %. Son 7 preguntas y te contestamos en menos de 48 horas.', hueco: 'Mitad de precio: sobre qué precio y hasta cuándo (PENDIENTES 27)' },
    { q: '¿Por qué cuesta menos que por separado?', a: 'Preparamos muchos negocios a la vez, con el mismo equipo y el mismo método. Lo tuyo se hace para ti: no es una plantilla.' },
    { q: '¿Cómo se paga?', a: 'En un solo pago que haces tú, con factura y el IVA incluido. Nunca domiciliamos.', hueco: 'Medio de pago (PENDIENTES 6); «un solo pago» (PENDIENTES 1 y 2)' },
  ],

  /* 9 · Contacto. Cuando haya número, se escribe aquí y los botones pasan a ser enlaces de verdad. */
  contacto: {
    whatsapp: '', telefono: '', telVisible: '[teléfono]',
    quien: 'Te contesta [nombre], de lunes a viernes de [hora] a [hora].',
    quienHueco: 'Nombre de quien contesta y horario; confirmar que contesta una persona (PENDIENTES 7)',
    waHueco: 'Número de WhatsApp (PENDIENTES 7)',
    telHueco: 'Teléfono (PENDIENTES 7)',
    promesas: ['No te llamaremos si no nos lo pides.'],
    /* La única vez que sale en la página, junto a los datos de la empresa */
    claves: 'Nunca te pediremos claves ni datos bancarios por mensaje.',
  },
  legal: {
    texto: 'Plan Despegue es una iniciativa privada de [razón social], NIF [—], [domicilio].',
    hueco: 'Razón social, NIF, domicilio con calle y registro (PENDIENTES 8)',
    enlaces: [
      { t: 'Aviso legal', hueco: 'Página de aviso legal' },
      { t: 'Privacidad', hueco: 'Página de privacidad' },
      
      { t: 'Fuentes de los precios', hueco: 'Página «Fuentes de los precios»' },
    ],
  },
};
