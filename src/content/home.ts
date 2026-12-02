import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Building2,
  GraduationCap,
  Globe2,
  Landmark,
  Microscope,
} from "lucide-react";

import { hrefOrPlaceholder } from "@/config/prototype";
import type { NewsCardData } from "@/components/cards/news-card";

export type ExploraCard = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export const exploraCards: ExploraCard[] = [
  {
    title: "Carreras y Programas",
    description:
      "Explora pregrado, posgrado y programas técnicos con modalidades presenciales y en línea.",
    href: hrefOrPlaceholder("/carreras-y-programas"),
    icon: Landmark,
  },
  {
    title: "Admisión a la UTE",
    description:
      "Conoce requisitos, fechas y pasos para postular a la Universidad UTE.",
    href: hrefOrPlaceholder("/admision"),
    icon: GraduationCap,
  },
  {
    title: "Campus y Sedes",
    description:
      "Encuentra sedes, campus y servicios disponibles en cada ciudad.",
    href: hrefOrPlaceholder("/campus-y-sedes"),
    icon: Building2,
  },
  {
    title: "Investigación UTE",
    description:
      "Grupos de investigación, proyectos y oportunidades para la comunidad universitaria.",
    href: hrefOrPlaceholder("/investigacion"),
    icon: Microscope,
  },
  {
    title: "Internacionalización",
    description:
      "Convenios, movilidad académica y experiencias internacionales.",
    href: hrefOrPlaceholder("/internacionalizacion"),
    icon: Globe2,
  },
  {
    title: "Editorial Universitaria",
    description:
      "Catálogo, publicaciones y servicios editoriales de la UTE.",
    href: hrefOrPlaceholder("/editorial"),
    icon: BookOpen,
  },
];

export const newsItems: NewsCardData[] = [
  {
    title:
      "Asamblea Nacional condecora al Dr. Ricardo Hidalgo Ottolenghi, Canciller de la Universidad UTE",
    date: "11/10/2026",
    category: "Internacionalización",
    href: hrefOrPlaceholder("/noticias/condecoracion-canciller"),
    image: "/images/home/news-1.jpg",
  },
  {
    title:
      "Tres maestrías de la Universidad UTE obtienen acreditación internacional por seis años",
    date: "29/09/2026",
    category: "Internacionalización",
    href: hrefOrPlaceholder("/noticias/acreditacion-maestrias"),
    image: "/images/home/news-2.jpg",
  },
  {
    title:
      "Convenio entre UTE y Corte Constitucional amplía oportunidades de formación para estudiantes de derecho",
    date: "22/09/2026",
    category: "Internacionalización",
    href: hrefOrPlaceholder("/noticias/convenio-corte"),
    image: "/images/home/news-3.jpg",
  },
];

export type SpotlightCard = {
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
};

export const vidaUniversitariaDesktop: SpotlightCard[] = [
  {
    title: "Programas de posdoctorado 2026-2027",
    description:
      "Convocatoria para investigadores con grado de doctor (Ph. D.).",
    cta: "Ver convocatoria",
    href: hrefOrPlaceholder("/vida-universitaria/posdoctorado"),
    image: "/images/home/news-1.jpg",
  },
  {
    title: "Curso de Inteligencia Artificial",
    description: "¡Comprender para aprender!",
    cta: "Más información",
    href: hrefOrPlaceholder("/vida-universitaria/curso-ia"),
    image: "/images/home/news-2.jpg",
  },
];

export const vidaUniversitariaMobile: SpotlightCard[] = [
  vidaUniversitariaDesktop[0]!,
  {
    title: "Conoce los tipos de beca",
    description: "¡Últimos días!",
    cta: "Postular",
    href: hrefOrPlaceholder("/vida-universitaria/becas"),
    image: "/images/home/news-3.jpg",
  },
];

export const heroHeadline = {
  line1: "Universidad con compromiso social",
  line2: "y de futuro",
};