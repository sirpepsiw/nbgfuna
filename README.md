# Funa NBG Digital

Sitio de Funa NBG Digital: estudio de contenido, paid media, branding y analítica para crecer en redes. Estética dark neon tech con paleta negra, verde lima eléctrico y blanco.

## Stack

- Next.js 16 (App Router, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4 (vía Turbopack)
- `next/font` con Anton, Montserrat e Inter
- Iconos Phosphor

## Comandos

```bash
npm run dev      # desarrollo en http://localhost:3000
npm run build    # build de producción
npm run start    # servir el build
npm run lint     # ESLint
npx tsc --noEmit # chequeo de tipos
```

## Estructura

```
app/
  page.tsx                  Home
  blog/page.tsx             Listado de artículos
  blog/[slug]/page.tsx      Artículo dinámico
  equipo/[slug]/page.tsx    Perfil de equipo (ruta directa)
  @modal/                   Slot paralelo: modal de equipo con ruta interceptada
  globals.css               Tokens de diseño y utilidades
  opengraph-image.tsx       Imagen OG generada
components/
  home/                     Secciones del home
  team/                     Cards, modal y perfil de equipo
  blog/                     Cards, filtros y compartir
  layout/                   Header, footer y logo
  ui/                       Botones, headings y reveal
lib/
  site.ts                   Marca, navegación, servicios y contacto
  posts.ts                  Contenido del blog
  team.ts                   Equipo: nombres, cargos, bios y fotos
```

## Editar contenido

- Marca, email, dominio, navegación y servicios: `lib/site.ts`.
- Artículos, categorías, autores y fechas: `lib/posts.ts`.
- Equipo, cargos, bios, fotos y punto focal de cada retrato: `lib/team.ts`.
- Tokens de color, tipografía, radios y motion: `app/globals.css`.

## Sistema visual

- Fondo `#050607`, superficie `#171B1B`, lima `#D7FF00`, eléctrico `#A6E900`, blanco `#FFFFFF`.
- Proporción objetivo: 70% negro, 20% blanco, 10% verde.
- Titulares Anton, encabezados Montserrat 800, cuerpo Inter.
- Radios 4/6/10/14 px, bordes lima translúcidos y glow contenido.

## SEO

Metadata, Open Graph, Twitter Card, JSON-LD, `sitemap.xml` y `robots.txt` incluidos. El dominio base se configura en `site.url` (`lib/site.ts`).
# nbgfuna
