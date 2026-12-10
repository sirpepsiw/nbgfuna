export const site = {
  name: "Funa NBG Digital",
  shortName: "Funa NBG",
  url: "https://funanbg.digital",
  email: "hola@funanbg.digital",
  dmcaEmail: "dmca@funanbg.com",
  location: "Latinoamérica · Remoto",
  tagline: "Crecimiento real en redes.",
  description:
    "Estudio digital de servicios tecnológicos, contenido y paid media. Convertimos presencia en redes en crecimiento medible para marcas que no quieren pasar desapercibidas.",
  nav: [
    { label: "Servicios", href: "/#servicios" },
    { label: "Método", href: "/#metodo" },
    { label: "Casos", href: "/#casos" },
    { label: "Blog", href: "/blog" },
    { label: "Contacto", href: "/#contacto" },
    { label: "DMCA", href: "/dmca" },
  ],
} as const;

export const services = [
  {
    id: "contenido",
    index: "01",
    title: "Estrategia de contenido",
    description:
      "Un sistema editorial con idea madre, formatos y calendario. Menos publicar por publicar, más piezas que sostienen tu posicionamiento.",
    tags: ["Editorial", "Guiones", "Calendario"],
    icon: "pencil" as const,
  },
  {
    id: "paid-media",
    index: "02",
    title: "Paid media",
    description:
      "Campañas en Meta y TikTok con estructura de testeo, lectura de datos y presupuesto que no se quema en aprendizajes eternos.",
    tags: ["Meta Ads", "TikTok Ads", "Testeo"],
    icon: "megaphone" as const,
  },
  {
    id: "branding",
    index: "03",
    title: "Branding e identidad",
    description:
      "Sistemas visuales y verbales reconocibles en tres segundos. Una marca que se explica sola, incluso sin logo.",
    tags: ["Identidad", "Tono", "Sistema"],
    icon: "palette" as const,
  },
  {
    id: "analitica",
    index: "04",
    title: "Analítica y crecimiento",
    description:
      "Tableros claros, métricas de negocio y decisiones semanales. Sabés qué funcionó, qué cortar y dónde invertir después.",
    tags: ["Dashboard", "Atribución", "Reportes"],
    icon: "chart" as const,
  },
] as const;
