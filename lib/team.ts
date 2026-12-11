export type TeamMember = {
  slug: string;
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  focus: string[];
  focal: { x: number; y: number; zoom: number };
};

// Cargo y bio son provisionales: editar aquí sin tocar componentes.
export const team: TeamMember[] = [
  {
    slug: "hilda-carrillo",
    name: "Hilda Berenice Carrillo Morales",
    firstName: "Hilda",
    lastName: "Carrillo",
    role: "Fundadora · Estrategia y contenido",
    bio: "Diseña el sistema: idea madre, pilares editoriales y calendario. Convierte objetivos de negocio en contenido con función, no en publicar por publicar.",
    photo: "/equipo/hilda-carrillo.webp",
    photoAlt: "Retrato de Hilda Berenice Carrillo Morales",
    focus: ["Estrategia", "Contenido", "Branding"],
    focal: { x: 48, y: 50, zoom: 1.35 },
  },
  {
    slug: "andres-montiel",
    name: "Andrés Montiel Alcántara",
    firstName: "Andrés",
    lastName: "Montiel",
    role: "Paid media · Meta y TikTok Ads",
    bio: "Estructura campañas con hipótesis claras y presupuesto controlado. Cada prueba busca señal: qué pieza, qué audiencia y qué oferta escala.",
    photo: "/equipo/andres-montiel.jpg",
    photoAlt: "Retrato de Andrés Montiel Alcántara",
    focus: ["Meta Ads", "TikTok Ads", "Testeo"],
    focal: { x: 50, y: 50, zoom: 1 },
  },
  {
    slug: "hector-rodriguez",
    name: "Héctor Francisco Rodríguez Torres",
    firstName: "Héctor",
    lastName: "Rodríguez",
    role: "Analítica y crecimiento",
    bio: "Arma tableros que se leen en tres minutos: distribución, intención y negocio. Traduce números en decisiones semanales de escala y corte.",
    photo: "/equipo/hector-rodriguez.webp",
    photoAlt: "Retrato de Héctor Francisco Rodríguez Torres",
    focus: ["Analítica", "Dashboards", "Atribución"],
    focal: { x: 68, y: 32, zoom: 1.6 },
  },
];

export function getTeamMember(slug: string): TeamMember | undefined {
  return team.find((member) => member.slug === slug);
}

export function getTeamNeighbors(slug: string): { prev: TeamMember; next: TeamMember } {
  const index = team.findIndex((member) => member.slug === slug);
  const safeIndex = index < 0 ? 0 : index;
  return {
    prev: team[(safeIndex - 1 + team.length) % team.length],
    next: team[(safeIndex + 1) % team.length],
  };
}

export function getTeamIndex(slug: string): number {
  const index = team.findIndex((member) => member.slug === slug);
  return index < 0 ? 0 : index;
}
