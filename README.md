# UTE — Prototipo web

Prototipo navegable del sitio **Universidad UTE**, alineado al diseño Figma [UTE v2](https://www.figma.com/design/lukyCnT1I7JD1ZsWmMM0FS/UTE). Sin CMS: el contenido vive en el repositorio como datos estáticos.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4**
- **shadcn/ui** como base de componentes (Button, Input, Select, Badge, Tabs, …)
- Tokens de color y tipografía mapeados desde variables Figma

## Requisitos

- Node.js 20+

## Desarrollo local

```bash
npm install
npm run dev
```

La app corre en [http://localhost:3847](http://localhost:3847).

- `/` — Home responsive (Oleada A)
- `/design-system` — primitivos shadcn + tokens UTE (Oleada 0)

## Estructura (inicial)

```
src/
  app/           # Rutas
  components/ui/ # Primitivos shadcn + variantes UTE
  lib/utils.ts   # cn()
```

## Roadmap

1. **Oleada 0** — tokens + primitivos (esta rama)
2. **Oleada A** — layout (Topbar, Header, Footer, menú) + Home desktop/mobile
3. Siguientes secciones del prototipo Figma

## Fuentes

En Figma: **Poppins** (títulos) y **Opinion Pro Extended** (cuerpo). En el prototipo usamos **Poppins** + **Roboto** desde Google Fonts hasta incorporar los archivos oficiales de Opinion Pro.