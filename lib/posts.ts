export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "stat"; value: string; label: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  displayDate: string;
  readingTime: string;
  author: string;
  role: string;
  featured?: boolean;
  cover: 1 | 2 | 3 | 4;
  tags: string[];
  content: Block[];
};

export const categories = ["Todos", "Contenido", "Paid media", "Branding", "Analítica"] as const;

export const posts: Post[] = [
  {
    slug: "deja-de-publicar-por-publicar",
    title: "Deja de publicar por publicar: el sistema de contenido que sí mueve la aguja",
    excerpt:
      "Publicar todos los días no es una estrategia. Te mostramos cómo pasar de la improvisación a un sistema editorial con intención, reciclaje inteligente y métricas que importan.",
    category: "Contenido",
    date: "2026-11-18",
    displayDate: "18 nov 2026",
    readingTime: "6 min",
    author: "Micaela Ríos",
    role: "Estratega de contenido",
    featured: true,
    cover: 1,
    tags: ["Sistema editorial", "Calendario", "Reciclaje"],
    content: [
      {
        type: "p",
        text: "Hay una trampa cómoda en el mundo de las redes: confundir presencia con estrategia. Si tu equipo abre la semana preguntando «¿qué publicamos hoy?», no tenés un problema de creatividad. Tenés un problema de sistema.",
      },
      {
        type: "p",
        text: "Un sistema de contenido no es una planilla con 90 ideas sueltas. Es una forma de decidir qué decir, para quién, con qué formato y cómo vas a saber si funcionó. Cuando eso existe, la frecuencia deja de ser una meta y pasa a ser una consecuencia.",
      },
      { type: "h2", text: "El problema no es la frecuencia" },
      {
        type: "p",
        text: "Durante años se repitió que había que publicar todos los días. El resultado fue una generación de cuentas agotadas, con piezas correctas y cero recordación. La audiencia no premia el volumen: premia la consistencia de una idea.",
      },
      {
        type: "p",
        text: "Antes de sumar publicaciones, definí una idea madre. Esa frase que tu marca puede defender durante seis meses sin repetirse. Por ejemplo: «el crecimiento en redes es un sistema, no un golpe de suerte». Todo lo que publiques debería poder rastrearse hasta esa idea.",
      },
      {
        type: "stat",
        value: "1 idea",
        label: "por semana alcanza para sostener una línea editorial clara",
      },
      { type: "h2", text: "Cuatro piezas, un mismo núcleo" },
      {
        type: "p",
        text: "La producción sostenible aparece cuando una idea se convierte en varios formatos. No se trata de copiar y pegar, sino de adaptar el ángulo según el momento del embudo y el comportamiento de cada plataforma.",
      },
      {
        type: "ul",
        items: [
          "Una pieza ancla: video largo, carrusel profundo o artículo de blog que desarrolla la idea completa.",
          "Tres derivados cortos: un clip de 20 segundos, un carrusel de cinco placas y una historia con encuesta.",
          "Un activo de conversión: guía descargable, checklist o plantilla que capture contacto.",
          "Un espacio de conversación: pregunta abierta o encuesta para leer objeciones reales.",
        ],
      },
      {
        type: "p",
        text: "Ese esquema permite publicar cinco veces con una sola sesión de producción. Además, cada formato cumple una función distinta: descubrir, explicar, recordar y convertir.",
      },
      { type: "h2", text: "El calendario con intención" },
      {
        type: "p",
        text: "Un calendario útil no llena casillas: asigna intención. Cada semana debería tener un objetivo de negocio, un tema central y una métrica de control. Si la semana termina y no podés decir qué aprendiste, el calendario falló.",
      },
      {
        type: "quote",
        text: "La consistencia no es publicar más. Es que tu audiencia pueda anticipar de qué hablás y por qué le conviene quedarse.",
      },
      {
        type: "p",
        text: "Probá este ritmo: lunes pieza ancla, martes derivado educativo, miércoles conversación, jueves prueba social y viernes llamado a la acción. No es una fórmula sagrada; es una estructura para dejar de empezar de cero.",
      },
      { type: "h2", text: "Métricas de contenido, no de vanidad" },
      {
        type: "p",
        text: "Los likes son una señal débil. Para saber si el sistema funciona, mirá tres capas: retención (¿ven el final?), guardados y compartidos (¿les sirve?) y conversaciones iniciadas (¿genera negocio?).",
      },
      {
        type: "ul",
        items: [
          "Retención promedio mayor al 45% en videos de menos de 30 segundos.",
          "Guardados por cada mil alcances: si sube, el contenido tiene valor de referencia.",
          "Mensajes calificados por semana: la métrica que conecta contenido con ventas.",
          "Costo por conversación iniciada, no solo costo por clic.",
        ],
      },
      {
        type: "p",
        text: "Cada mes, elegí una hipótesis y una métrica. Si el sistema no mueve esa métrica, cambiá una variable por vez. Ese es el trabajo real: iterar con evidencia, no con ansiedad.",
      },
      { type: "h2", text: "Checklist para arrancar esta semana" },
      {
        type: "ul",
        items: [
          "Escribí tu idea madre en una sola frase.",
          "Definí los tres temas que la sostienen este trimestre.",
          "Elegí un formato ancla y tres derivados.",
          "Asigná una métrica de negocio por semana.",
          "Reservá dos horas fijas de producción y una de revisión de datos.",
        ],
      },
      {
        type: "p",
        text: "Si querés ordenar todo esto de una vez, en Funa NBG armamos el sistema completo: idea, formatos, calendario y tablero. El objetivo no es que publiques más. Es que cada publicación tenga una razón.",
      },
    ],
  },
  {
    slug: "paid-media-sin-quemar-presupuesto",
    title: "Paid media sin quemar presupuesto: la estructura de testeo que usamos",
    excerpt:
      "El problema casi nunca es el anuncio. Es la estructura. Cómo ordenar campañas, presupuesto y señales para aprender rápido sin regalar dinero al algoritmo.",
    category: "Paid media",
    date: "2026-10-29",
    displayDate: "29 oct 2026",
    readingTime: "7 min",
    author: "Tomás Ferrer",
    role: "Especialista en paid media",
    cover: 2,
    tags: ["Meta Ads", "Presupuesto", "Testeo"],
    content: [
      {
        type: "p",
        text: "Cuando una campaña no rinde, la reacción habitual es cambiar el creativo. A veces funciona. Pero si la estructura está mal, ningún anuncio puede salvarla: el algoritmo recibe señales confusas y el presupuesto se reparte entre aprendizajes que nunca terminan.",
      },
      {
        type: "p",
        text: "Una estructura de testeo sana tiene tres propiedades: pocas variables por prueba, presupuesto suficiente para salir de aprendizaje y una decisión definida antes de empezar. Sin eso, estás comprando ruido.",
      },
      { type: "h2", text: "Primero, separá las preguntas" },
      {
        type: "p",
        text: "No mezcles en la misma campaña una audiencia nueva, un formato nuevo y una oferta nueva. Si el resultado es bueno, no vas a saber por qué. Si es malo, tampoco. Cada prueba debería responder una sola pregunta.",
      },
      {
        type: "ul",
        items: [
          "Test de mensaje: misma audiencia, mismo formato, tres ángulos distintos.",
          "Test de formato: mismo mensaje, mismo público, video corto contra carrusel.",
          "Test de audiencia: mismo creativo, público amplio contra interés específico.",
          "Test de oferta: mismo anuncio, dos llamados a la acción diferentes.",
        ],
      },
      { type: "h2", text: "El presupuesto mínimo no es un número mágico" },
      {
        type: "p",
        text: "El mito dice que necesitás «al menos» cierta cantidad diaria. La verdad es que el presupuesto debe alcanzar para lograr entre 40 y 50 eventos de optimización por semana. Si tu objetivo es conversación iniciada y tu costo es de dos dólares, el cálculo cambia por completo.",
      },
      {
        type: "stat",
        value: "40–50",
        label: "eventos semanales para que el algoritmo tenga señal suficiente",
      },
      {
        type: "p",
        text: "Si no podés llegar a ese volumen, no fractures la campaña en diez conjuntos. Concentrá el presupuesto y aceptá que la lectura será más lenta. Es mejor aprender despacio que aprender mal.",
      },
      { type: "h2", text: "La creatividad también es estructura" },
      {
        type: "p",
        text: "Un buen anuncio no empieza con una idea brillante: empieza con una objeción real. Los primeros tres segundos deben nombrar el problema mejor de lo que la persona podría hacerlo. Después viene la prueba, la oferta y el siguiente paso.",
      },
      {
        type: "quote",
        text: "El creativo no compite contra otros anuncios. Compite contra la razón por la que la persona sigue scrolleando.",
      },
      {
        type: "p",
        text: "Producí variantes del mismo concepto, no conceptos distintos cada semana. Un hook, tres cuerpos y dos cierres te dan seis combinaciones con una sola filmación. Eso permite testear mensaje sin multiplicar el costo de producción.",
      },
      { type: "h2", text: "Qué mirar antes de apagar" },
      {
        type: "p",
        text: "La mayoría de las decisiones apresuradas nacen de mirar un solo día. Definí una ventana mínima de 72 horas y un umbral de gasto antes de evaluar. Si el costo por resultado está dentro del rango esperado, no toques nada: dejá que la señal se estabilice.",
      },
      {
        type: "ul",
        items: [
          "Frecuencia mayor a 2,5 en públicos pequeños: posible fatiga.",
          "CTR alto con tasa de conversión baja: el mensaje atrae a quien no compra.",
          "Costo por resultado estable con alcance cayendo: revisá presupuesto y formato.",
          "Cero conversaciones después de 1,5 veces el CPA objetivo: apagá y documentá.",
        ],
      },
      { type: "h2", text: "Documentar es parte del rendimiento" },
      {
        type: "p",
        text: "Cada test debería dejar un registro de tres líneas: hipótesis, resultado y decisión. Ese archivo se convierte en el activo más valioso de tu cuenta. Con el tiempo, deja de ser una campaña y pasa a ser conocimiento propio.",
      },
      {
        type: "p",
        text: "Si tu cuenta lleva meses probando sin aprender, el problema no es el presupuesto. Es que nadie está escribiendo las conclusiones. Empezá por ahí.",
      },
    ],
  },
  {
    slug: "branding-que-se-reconoce-en-3-segundos",
    title: "Branding que se reconoce en 3 segundos: el test que casi nadie hace",
    excerpt:
      "Tu marca no se juega en el manual de identidad. Se juega en el feed, sin contexto y a velocidad de scroll. Un ejercicio simple para saber si te reconocen.",
    category: "Branding",
    date: "2026-10-06",
    displayDate: "6 oct 2026",
    readingTime: "5 min",
    author: "Lucía Paz",
    role: "Directora de marca",
    cover: 3,
    tags: ["Identidad", "Reconocimiento", "Sistema"],
    content: [
      {
        type: "p",
        text: "La mayoría de las marcas se diseñan para ser vistas con calma: en una presentación, en un manual, en una reunión. Pero viven en un feed. Ahí no hay calma, hay velocidad. El reconocimiento se decide en tres segundos y sin el logo como muleta.",
      },
      {
        type: "p",
        text: "El test es simple. Tomá diez piezas de tu cuenta, quitá el logo y el nombre, mezclalas con piezas de cinco competidores y mostralas a alguien que no trabaje con vos. Si no puede agrupar las tuyas, tu marca no está funcionando como sistema.",
      },
      { type: "h2", text: "Reconocer no es gustar" },
      {
        type: "p",
        text: "Una marca reconocible no necesita ser la más linda del feed. Necesita ser consistente en aquello que la hace distinta. El color, la tipografía, el tipo de plano, el tono, la forma de editar: todo suma o resta a la misma señal.",
      },
      {
        type: "ul",
        items: [
          "Una paleta con una función clara, no una lista de colores permitidos.",
          "Una tipografía display que aparezca siempre en el mismo rol.",
          "Un recurso gráfico propio: textura, encuadre, línea o movimiento.",
          "Un tono verbal que se reconozca incluso sin imagen.",
        ],
      },
      { type: "h2", text: "El sistema antes que el logo" },
      {
        type: "p",
        text: "El logo es una firma, no una estrategia. Si tu contenido depende del logo para ser identificado, el sistema visual está haciendo muy poco. Las marcas fuertes se reconocen por cómo se ven antes de que aparezca la firma.",
      },
      {
        type: "quote",
        text: "Una marca no es lo que dice en su bio. Es lo que queda cuando el logo no está.",
      },
      {
        type: "p",
        text: "Construir eso requiere decisiones incómodas. Elegir tres colores y abandonar dos. Definir un solo tratamiento fotográfico. Aceptar que no todas las piezas tienen que verse distintas. La variedad está en el contenido; la consistencia, en el código visual.",
      },
      { type: "h2", text: "Cómo probar sin gastar en research" },
      {
        type: "p",
        text: "No necesitás un estudio de mercado para empezar. Hacé el test de las diez piezas una vez por trimestre. Sumá una prueba de scroll: mostrá una captura durante dos segundos y preguntá de qué marca se trata. Si la respuesta tarda más que eso, hay trabajo por hacer.",
      },
      {
        type: "stat",
        value: "3 s",
        label: "es todo lo que tenés para que alguien identifique tu marca en el feed",
      },
      {
        type: "p",
        text: "Después revisá dónde se rompe. ¿El color cambia según el diseñador? ¿La tipografía aparece en cinco pesos distintos? ¿El tono pasa de formal a meme sin transición? Ese diagnóstico vale más que cualquier rebranding.",
      },
      { type: "h2", text: "Un sistema pequeño que se sostiene" },
      {
        type: "p",
        text: "No necesitás un manual de 80 páginas. Necesitás una guía de una página que cualquiera pueda aplicar: paleta con proporciones, tipografía con jerarquía, un recurso gráfico y tres reglas de tono. Si el equipo no puede usarla sin preguntarte, no es un sistema.",
      },
      {
        type: "p",
        text: "La marca se construye en la repetición. Y la repetición solo es posible cuando las reglas son simples de recordar. Empezá por ahí.",
      },
    ],
  },
  {
    slug: "metricas-que-si-importan-en-redes",
    title: "Métricas que sí importan: del like al ingreso, sin perder el norte",
    excerpt:
      "Vanidad contra negocio. Un tablero de tres capas para entender qué aportan las redes y cómo defender la inversión con datos que un CFO respeta.",
    category: "Analítica",
    date: "2026-09-12",
    displayDate: "12 sep 2026",
    readingTime: "8 min",
    author: "Tomás Ferrer",
    role: "Especialista en paid media",
    cover: 4,
    tags: ["Dashboard", "Atribución", "Negocio"],
    content: [
      {
        type: "p",
        text: "El problema con las métricas de redes no es que sobren. Es que mezclamos capas distintas en la misma conversación. Un like, una conversación y un ingreso no pertenecen al mismo tablero. Cuando se mezclan, la decisión se vuelve política en lugar de analítica.",
      },
      {
        type: "p",
        text: "La solución es simple: ordenar las métricas en tres capas conectadas. Cada capa responde una pregunta distinta y se revisa en un ritmo distinto.",
      },
      { type: "h2", text: "Capa 1: distribución" },
      {
        type: "p",
        text: "Responde si el contenido llega. Alcance, impresiones, frecuencia y retención. Son métricas de entrada, no de resultado. Sirven para detectar si el formato funciona y si la plataforma está entregando.",
      },
      {
        type: "ul",
        items: [
          "Alcance único por pieza y por semana.",
          "Retención a 3 y 15 segundos en video.",
          "Guardados y compartidos por mil alcances.",
          "Frecuencia por persona en públicos de retargeting.",
        ],
      },
      { type: "h2", text: "Capa 2: interacción con intención" },
      {
        type: "p",
        text: "Responde si el contenido genera interés real. Acá entran los comentarios con preguntas, los mensajes directos, los clics al perfil y las visitas al blog. No todo comentario es señal: un emoji no es una conversación.",
      },
      {
        type: "quote",
        text: "La métrica más subestimada es el mensaje que empieza con una pregunta específica sobre tu servicio.",
      },
      {
        type: "p",
        text: "Clasificá las conversaciones en tres grupos: curiosidad, consideración y compra. Con esa taxonomía, el equipo comercial deja de recibir «consultas» y empieza a recibir oportunidades priorizadas.",
      },
      { type: "h2", text: "Capa 3: negocio" },
      {
        type: "p",
        text: "Responde si el sistema genera ingresos. La atribución perfecta no existe, y perseguirla suele costar más de lo que aclara. Lo que sí funciona es combinar tres fuentes: UTM, preguntas de origen en el formulario y tasa de cierre por canal.",
      },
      {
        type: "stat",
        value: "3 fuentes",
        label: "UTM + origen declarado + cierre comercial: suficiente para decidir",
      },
      {
        type: "ul",
        items: [
          "Costo por conversación calificada, no por formulario enviado.",
          "Tasa de cierre por canal durante los últimos 90 días.",
          "Valor de vida del cliente por segmento de adquisición.",
          "Ingreso influido por contenido orgánico y pagado, por separado.",
        ],
      },
      { type: "h2", text: "Un tablero, tres ritmos" },
      {
        type: "p",
        text: "La capa de distribución se revisa dos veces por semana. La de intención, semanalmente. La de negocio, una vez al mes. Si mirás todo todos los días, vas a reaccionar al ruido. Si mirás todo una vez al mes, vas a llegar tarde.",
      },
      {
        type: "p",
        text: "El tablero ideal tiene una pantalla por capa y una sola pregunta arriba: «¿qué decisión habilita esta vista?». Si una métrica no cambia ninguna decisión, no necesita estar en el tablero.",
      },
      { type: "h2", text: "Cómo defender la inversión" },
      {
        type: "p",
        text: "Cuando alguien pregunte si las redes funcionan, no respondas con alcance. Respondé con el costo por oportunidad calificada, la tasa de cierre y el ingreso influido. Ese es el idioma que sostiene una conversación de presupuesto.",
      },
      {
        type: "p",
        text: "Y si los números no acompañan, decilo. Un tablero honesto que muestra dónde cortar vale más que uno que celebra likes mientras el negocio se estanca.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3) {
  const current = getPostBySlug(slug);
  if (!current) return posts.slice(0, limit);
  return posts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, limit);
}

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
