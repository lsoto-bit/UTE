export type HeroCta = {
  label: string;
  href: string;
};

export type HeroSlide = {
  id: string;
  desktopImage: string;
  mobileImage: string;
  title: string | { line1: string; line2?: string };
  subtitle?: { primary?: string; secondary?: string };
  cta?: HeroCta;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "compromiso",
    desktopImage: "/images/home/hero-desktop.jpg",
    mobileImage: "/images/home/hero-mobile.jpg",
    title: {
      line1: "Universidad con compromiso social",
      line2: "y de futuro",
    },
  },
  {
    id: "formacion-practica",
    desktopImage: "/images/home/hero-desktop-2.jpg",
    mobileImage: "/images/home/hero-mobile-2.jpg",
    title: "Formación práctica desde el primer día",
    subtitle: {
      primary: "Matrículas abiertas",
      secondary: "Inicio de clases 26 de octubre",
    },
    cta: { label: "Admisión", href: "/admision" },
  },
  {
    id: "acreditacion",
    desktopImage: "/images/home/hero-desktop-3.jpg",
    mobileImage: "/images/home/hero-mobile-3.jpg",
    title: "Carreras con acreditación internacional",
    cta: { label: "Admisión", href: "/admision" },
  },
  {
    id: "seminario-corrupcion",
    desktopImage: "/images/home/hero-desktop-4.jpg",
    mobileImage: "/images/home/hero-mobile-4.jpg",
    title: {
      line1: "Seminario internacional",
      line2: "contra la corrupción",
    },
    subtitle: {
      primary: "22 - 23 octubre 2026",
      secondary: "Mercure Hotel Alameda. Quito, Ecuador",
    },
    cta: { label: "Regístrate aquí", href: "/eventos/seminario-corrupcion" },
  },
  {
    id: "congreso-redu",
    desktopImage: "/images/home/hero-desktop-5.jpg",
    mobileImage: "/images/home/hero-mobile-5.jpg",
    title: {
      line1: "XIII Congreso",
      line2: "Internacional REDU 2026",
    },
    subtitle: {
      primary: "22 - 23 octubre 2026",
    },
    cta: { label: "Regístrate aquí", href: "/eventos/congreso-redu" },
  },
  {
    id: "seminario-corrupcion-2",
    desktopImage: "/images/home/hero-desktop-6.jpg",
    mobileImage: "/images/home/hero-mobile-6.jpg",
    title: "Seminario internacional contra la corrupción",
    subtitle: {
      primary: "22 - 23 octubre 2026",
      secondary: "Mercure Hotel Alameda. Quito, Ecuador",
    },
    cta: { label: "Regístrate aquí", href: "/eventos/seminario-corrupcion" },
  },
];