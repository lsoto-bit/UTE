export type NavItem = {
  label: string;
  labelLines?: [string, string];
  href: string;
};

export const mainNavItems: NavItem[] = [
  {
    label: "Carreras y Programas",
    labelLines: ["Carreras y", "Programas"],
    href: "/carreras-y-programas",
  },
  {
    label: "Campus y Sedes",
    labelLines: ["Campus", "y Sedes"],
    href: "/campus-y-sedes",
  },
  { label: "Facultades", href: "/facultades" },
  { label: "Investigación", href: "/investigacion" },
  { label: "Vinculación", href: "/vinculacion" },
  { label: "Internacionalización", href: "/internacionalizacion" },
  {
    label: "Vida Universitaria",
    labelLines: ["Vida", "Universitaria"],
    href: "/vida-universitaria",
  },
  { label: "La Universidad", href: "/la-universidad" },
];

export const footerColumns = [
  {
    title: "Oferta académica",
    links: [
      { label: "Carreras y programas", href: "/carreras-y-programas" },
      { label: "Admisión", href: "/admision" },
      { label: "Facultades", href: "/facultades" },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "Campus y sedes", href: "/campus-y-sedes" },
      { label: "Vida universitaria", href: "/vida-universitaria" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Noticias", href: "/noticias" },
      { label: "La universidad", href: "/la-universidad" },
      { label: "Transparencia", href: "/transparencia" },
    ],
  },
];