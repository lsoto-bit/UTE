import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Building2,
  GraduationCap,
  Globe2,
  Landmark,
  Microscope,
} from "lucide-react";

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
      "Conoce la oferta académica de pregrado, posgrado y programas técnicos de la UTE.",
    href: "/carreras-y-programas",
    icon: Landmark,
  },
  {
    title: "Admisión a la UTE",
    description:
      "Requisitos, fechas y pasos para iniciar tu proceso de admisión.",
    href: "/admision",
    icon: GraduationCap,
  },
  {
    title: "Campus y Sedes",
    description: "Ubica cada sede y descubre los servicios en cada campus.",
    href: "/campus-y-sedes",
    icon: Building2,
  },
  {
    title: "Investigación UTE",
    description:
      "Proyectos, grupos de investigación y oportunidades para docentes y estudiantes.",
    href: "/investigacion",
    icon: Microscope,
  },
  {
    title: "Internacionalización",
    description: "Movilidad, convenios y experiencias internacionales.",
    href: "/internacionalizacion",
    icon: Globe2,
  },
  {
    title: "Editorial Universitaria",
    description: "Publicaciones, catálogo y servicios editoriales de la UTE.",
    href: "/editorial",
    icon: BookOpen,
  },
];

export type NewsItem = {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  image: string;
};

export const newsItems: NewsItem[] = [
  {
    title: "UTE fortalece investigación aplicada en salud",
    excerpt:
      "Nuevos convenios permiten ampliar laboratorios y prácticas en hospitales aliados.",
    date: "12 nov 2026",
    href: "/noticias/fortalece-investigacion",
    image: "/images/news-1.jpg",
  },
  {
    title: "Inicio de clases período 2026-1",
    excerpt:
      "Calendario académico, inducción y servicios de bienestar para estudiantes nuevos.",
    date: "3 nov 2026",
    href: "/noticias/inicio-clases-2026",
    image: "/images/news-2.jpg",
  },
  {
    title: "Convocatoria becas de excelencia",
    excerpt:
      "Estudiantes destacados pueden postular hasta el 30 de noviembre.",
    date: "28 oct 2026",
    href: "/noticias/becas-excelencia",
    image: "/images/news-3.jpg",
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
    href: "/vida-universitaria/posdoctorado",
    image: "/images/spotlight-posdoc.jpg",
  },
  {
    title: "Curso de Inteligencia Artificial",
    description: "¡Comprender para aprender!",
    cta: "Más información",
    href: "/vida-universitaria/curso-ia",
    image: "/images/spotlight-ia.jpg",
  },
];

export const vidaUniversitariaMobile: SpotlightCard[] = [
  vidaUniversitariaDesktop[0]!,
  {
    title: "Conoce los tipos de beca",
    description: "¡Últimos días!",
    cta: "Postular",
    href: "/vida-universitaria/becas",
    image: "/images/spotlight-becas.jpg",
  },
];