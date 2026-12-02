export type HeroSlide = {
  id: string;
  desktopImage: string;
  mobileImage: string;
  title: string | { line1: string; line2?: string };
  subtitle?: { primary?: string; secondary?: string };
  showAdmisionCta?: boolean;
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
    showAdmisionCta: true,
  },
];

export const HERO_SLIDE_COUNT = 6;