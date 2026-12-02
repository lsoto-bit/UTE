import { hrefOrPlaceholder } from "@/config/prototype";

export type MegaMenuLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type MegaMenuColumn = {
  title: string;
  links: MegaMenuLink[];
};

export type MegaMenuConfig = {
  mainPage: { label: string; href: string };
  sidebarLinks: MegaMenuLink[];
  columns: MegaMenuColumn[];
};

export const carrerasMegaMenu: MegaMenuConfig = {
  mainPage: {
    label: "Ir a Carreras y Programas",
    href: hrefOrPlaceholder("/carreras-y-programas"),
  },
  sidebarLinks: [
    { label: "Pregrado", href: hrefOrPlaceholder("/carreras-y-programas/pregrado") },
    { label: "Posgrado", href: hrefOrPlaceholder("/carreras-y-programas/posgrado") },
    {
      label: "Educación continua",
      href: hrefOrPlaceholder("/carreras-y-programas/continua"),
    },
    { label: "Admisión", href: hrefOrPlaceholder("/admision") },
  ],
  columns: [
    {
      title: "Pregrado",
      links: [
        {
          label: "Ingenierías y tecnología",
          description:
            "Carreras con práctica profesional desde el primer ciclo y enfoque en innovación.",
          href: hrefOrPlaceholder("/carreras-y-programas/pregrado/ingenierias"),
        },
        {
          label: "Ciencias de la salud",
          description:
            "Formación clínica y comunitaria con estándares nacionales e internacionales.",
          href: hrefOrPlaceholder("/carreras-y-programas/pregrado/salud"),
        },
        {
          label: "Administración y negocios",
          description:
            "Programas orientados a emprendimiento, finanzas y gestión organizacional.",
          href: hrefOrPlaceholder("/carreras-y-programas/pregrado/negocios"),
        },
        {
          label: "Comunicación y artes",
          description:
            "Disciplinas creativas con producción audiovisual y proyectos de vinculación.",
          href: hrefOrPlaceholder("/carreras-y-programas/pregrado/comunicacion"),
        },
      ],
    },
    {
      title: "Posgrado y educación continua",
      links: [
        {
          label: "Maestrías",
          description:
            "Especializaciones con investigación aplicada y docentes de trayectoria.",
          href: hrefOrPlaceholder("/carreras-y-programas/posgrado/maestrias"),
        },
        {
          label: "Doctorados",
          description:
            "Líneas de investigación vinculadas a los centros y unidades académicas UTE.",
          href: hrefOrPlaceholder("/carreras-y-programas/posgrado/doctorados"),
        },
        {
          label: "Diplomados y cursos",
          description:
            "Oferta flexible para actualización profesional y certificación continua.",
          href: hrefOrPlaceholder("/carreras-y-programas/continua"),
        },
        {
          label: "Convenios internacionales",
          description:
            "Programas en doble titulación y movilidad con universidades aliadas.",
          href: hrefOrPlaceholder("/internacionalizacion"),
          external: true,
        },
      ],
    },
  ],
};

export const megaMenuByNavLabel: Record<string, MegaMenuConfig> = {
  "Carreras y Programas": carrerasMegaMenu,
};