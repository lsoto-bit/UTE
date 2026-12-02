import { hrefOrPlaceholder } from "@/config/prototype";

export type NavItem = {
  label: string;
  labelLines?: [string, string];
  href: string;
};

export const mainNavItems: NavItem[] = [
  {
    label: "Carreras y Programas",
    labelLines: ["Carreras y", "Programas"],
    href: hrefOrPlaceholder("/carreras-y-programas"),
  },
  {
    label: "Campus y Sedes",
    labelLines: ["Campus", "y Sedes"],
    href: hrefOrPlaceholder("/campus-y-sedes"),
  },
  { label: "Facultades", href: hrefOrPlaceholder("/facultades") },
  { label: "Investigación", href: hrefOrPlaceholder("/investigacion") },
  { label: "Vinculación", href: hrefOrPlaceholder("/vinculacion") },
  { label: "Internacionalización", href: hrefOrPlaceholder("/internacionalizacion") },
  {
    label: "Vida Universitaria",
    labelLines: ["Vida", "Universitaria"],
    href: hrefOrPlaceholder("/vida-universitaria"),
  },
  { label: "La Universidad", href: hrefOrPlaceholder("/la-universidad") },
];

export const footerColumns = [
  {
    title: "Oferta académica",
    links: [
      { label: "Carreras y programas", href: hrefOrPlaceholder("/carreras-y-programas") },
      { label: "Admisión", href: hrefOrPlaceholder("/admision") },
      { label: "Facultades", href: hrefOrPlaceholder("/facultades") },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "Campus y sedes", href: hrefOrPlaceholder("/campus-y-sedes") },
      { label: "Vida universitaria", href: hrefOrPlaceholder("/vida-universitaria") },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Noticias", href: hrefOrPlaceholder("/noticias") },
      { label: "La universidad", href: hrefOrPlaceholder("/la-universidad") },
      { label: "Transparencia", href: hrefOrPlaceholder("/transparencia") },
    ],
  },
];