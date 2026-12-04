export const careerMeta = {
  badge: "Grado",
  title: "Arquitectura",
  tagline: "Imagina, proyecta y construye tu mundo",
  taglineCampaign: "Lo vivo, lo demuestro · Arquitectura UTE",
  heroHeadline: "Diseña espacios que transforman ciudades.",
  heroLead:
    "En la UTE no solo estudias Arquitectura: la vives en taller desde el primer semestre y la demuestras con un portafolio real.",
};

export const careerFacts = [
  { label: "Título", value: "Arquitecto/a", icon: "graduation" as const },
  { label: "Duración", value: "9 periodos académicos", icon: "calendar" as const },
  { label: "Modalidad", value: "Presencial", icon: "contact" as const },
  { label: "Sedes y Campus", value: "Quito, Manabí", icon: "university" as const },
];

export const careerTabIds = [
  "perfil",
  "resultados",
  "diferentes",
  "por-que",
  "campo",
  "plan",
] as const;

export type CareerTabId = (typeof careerTabIds)[number];

export const careerTabs: { id: CareerTabId; label: string }[] = [
  { id: "perfil", label: "Perfil de egreso" },
  { id: "resultados", label: "Resultados de aprendizaje" },
  { id: "diferentes", label: "¿Qué nos hace diferentes?" },
  { id: "por-que", label: "¿Por qué estudiar Arquitectura en la UTE?" },
  { id: "campo", label: "Campo laboral" },
  { id: "plan", label: "Plan de estudios" },
];

export const careerTabContent: Record<
  CareerTabId,
  { title: string; body: string[]; bullets?: string[] }
> = {
  perfil: {
    title: "Perfil de egreso",
    body: [
      "La carrera de Arquitectura de la Universidad UTE forma profesionales capaces de diseñar y planificar espacios arquitectónicos que integren sostenibilidad, funcionalidad y creatividad.",
      "El arquitecto UTE lidera proyectos que mejoran la calidad de vida en comunidades locales e internacionales, combinando innovación, historia y compromiso social.",
    ],
  },
  resultados: {
    title: "Resultados de aprendizaje",
    body: [
      "Al finalizar la carrera serás capaz de proponer soluciones arquitectónicas coherentes con el contexto urbano, ambiental y cultural, usando herramientas analógicas y digitales de representación.",
    ],
    bullets: [
      "Diseña proyectos habitacionales, institucionales y urbanos con criterio técnico y humano.",
      "Gestiona equipos multidisciplinarios y comunica ideas a clientes y comunidades.",
      "Aplica normativa, sostenibilidad y accesibilidad en cada etapa del proyecto.",
    ],
  },
  diferentes: {
    title: "¿Qué nos hace diferentes?",
    body: [
      "La promesa UTE en Arquitectura une taller intensivo desde el primer ciclo, mentoría docente y proyectos reales con empresas aliadas.",
      "Cada semestre construyes evidencia en portafolio: maquetas, renders y propuestas que puedes presentar en admisiones o ferias profesionales.",
    ],
    bullets: [
      "Lo vivo: talleres equipados, visitas de obra y laboratorios de fabricación.",
      "Lo demuestro: portafolio curado por ciclo y retroalimentación de jurados externos.",
    ],
  },
  "por-que": {
    title: "¿Por qué estudiar Arquitectura en la UTE?",
    body: [
      "Combinamos formación práctica, internacionalización y vinculación con el sector constructivo ecuatoriano.",
      "Nuestros docentes son arquitectos en ejercicio que conectan teoría, normativa y experiencia de proyecto.",
    ],
    bullets: [
      "Convenios académicos y movilidad estudiantil.",
      "Acompañamiento de carrera y bolsa de prácticas.",
      "Campus con espacios de experimentación material.",
    ],
  },
  campo: {
    title: "Campo laboral",
    body: [
      "Puedes desempeñarte en estudios de arquitectura, desarrollo inmobiliario, gestión de proyectos, consultoría urbanística, docencia y emprendimiento en diseño interior o paisaje.",
    ],
    bullets: [
      "Arquitecto/a proyectista en estudios privados o públicos.",
      "Coordinador de diseño y BIM en constructoras.",
      "Consultor/a en sostenibilidad y accesibilidad universal.",
    ],
  },
  plan: {
    title: "Plan de estudios",
    body: [
      "La malla articula fundamentos, proyectos integradores y taller profesional. Cada ciclo cierra con un proyecto que alimenta tu portafolio.",
    ],
    bullets: [
      "Ciclos 1–3: dibujo, materiales, historia y proyecto habitacional.",
      "Ciclos 4–6: estructuras, urbanismo y complejidad institucional.",
      "Ciclos 7–9: especialización, tesis y prácticas preprofesionales.",
    ],
  },
};

export const careerSemesters = [
  {
    id: "s1",
    label: "Semestre 1",
    project: "Boceto habitacional",
    courses: ["Introducción a la arquitectura", "Dibujo arquitectónico", "Geometría descriptiva"],
  },
  {
    id: "s2",
    label: "Semestre 2",
    project: "Vivienda unifamiliar",
    courses: ["Teoría de la arquitectura", "Materiales y construcción", "Taller I"],
  },
  {
    id: "s3",
    label: "Semestre 3",
    project: "Conjunto residencial",
    courses: ["Estructuras para arquitectura", "Urbanismo básico", "Taller II"],
  },
];