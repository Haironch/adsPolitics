export const candidate = {
  // ─── Identidad ────────────────────────────────────────────────────────────
  name: "Hairon Yac",
  shortName: "Hairon",
  title: "Candidato a la Presidencia",
  party: "Movimiento Renovación Guatemala",
  partyAbbr: "MRG",
  slogan: "Guatemala merece más.",
  subSlogan: "Un liderazgo diferente, una nueva era.",
  year: "2027",

  // ─── Branding ─────────────────────────────────────────────────────────────
  colors: {
    primary: "#1a3a5c",      // Azul profundo — confianza, autoridad
    secondary: "#c8a951",    // Dorado — prosperidad, aspiración
    accent: "#e84c3d",       // Rojo acento — energía, urgencia
    dark: "#0d1f33",
    light: "#f5f0e8",
    white: "#ffffff",
  },

  // ─── Hero ─────────────────────────────────────────────────────────────────
  hero: {
    headline: "Guatemala merece más.",
    subheadline: "Un líder formado en las calles, comprometido con el futuro.",
    cta: {
      primary: { label: "Conoce mi propuesta", href: "#propuestas" },
      secondary: { label: "Mi historia", href: "#biografia" },
    },
    backgroundVideo: null,
    backgroundImage: null,
    candidateImage: "/images/candidate/hairon.jpg",
  },

  // ─── Biografía ────────────────────────────────────────────────────────────
  biography: {
    age: 42,
    hometown: "Totonicapán, Guatemala",
    education: [
      { degree: "Maestría en Políticas Públicas", institution: "USAC", year: "2010" },
      { degree: "Licenciatura en Ciencias Jurídicas", institution: "URL", year: "2006" },
    ],
    shortBio:
      "Nacido en una familia de artesanos en Totonicapán, Hairon Yac aprendió desde niño el valor del trabajo, la comunidad y la dignidad. Fue el primero de su familia en ir a la universidad. Hoy, después de 15 años sirviendo en gobiernos locales, llega con una visión clara: Guatemala no necesita más políticos, necesita líderes que hayan vivido la realidad del pueblo.",
    paragraphs: [
      "Crecer en Totonicapán no fue fácil. Las oportunidades eran pocas y las promesas políticas eran muchas. Pero eso me formó. Me enseñó a distinguir las palabras vacías de las acciones reales.",
      "Pasé más de una década trabajando en el campo del desarrollo comunitario, gestión municipal y políticas de inclusión. No desde un escritorio, sino en el territorio.",
      "Hoy me presento ante Guatemala no como un candidato más, sino como alguien que ha visto el problema desde adentro y tiene un plan concreto para cambiarlo.",
    ],
    stats: [
      { value: "15+", label: "Años en servicio público" },
      { value: "47", label: "Comunidades beneficiadas" },
      { value: "3", label: "Gestiones municipales exitosas" },
      { value: "120K+", label: "Familias impactadas" },
    ],
  },

  // ─── Propuestas ───────────────────────────────────────────────────────────
  proposals: [
    {
      id: "educacion",
      icon: "GraduationCap",
      title: "Educación sin barreras",
      headline: "Cada niño guatemalteco merece una educación de calidad, sin importar su código postal.",
      description:
        "Expansión del programa nacional de becas, digitalización de 2,000 escuelas rurales en los primeros 18 meses y aumento del 40% en salarios docentes.",
      metrics: ["2,000 escuelas digitalizadas", "40% aumento salarial docente", "500,000 becas nuevas"],
      color: "#1a3a5c",
    },
    {
      id: "economia",
      icon: "TrendingUp",
      title: "Economía que trabaja para todos",
      headline: "Guatemala tiene recursos. Lo que le falta es que los beneficios lleguen a quien los produce.",
      description:
        "Reforma tributaria progresiva, incentivos para PYMES rurales, corredor económico del occidente y programa nacional de empleo juvenil.",
      metrics: ["150,000 empleos en 2 años", "30% reducción carga fiscal PYMES", "Q2,000M inversión rural"],
      color: "#c8a951",
    },
    {
      id: "seguridad",
      icon: "Shield",
      title: "Seguridad con justicia",
      headline: "La seguridad no es un lujo. Es el piso mínimo para que todo lo demás funcione.",
      description:
        "Reforma integral a la PNC, creación de fiscalías especializadas en crimen organizado, programa de reinserción juvenil y blindaje de fronteras.",
      metrics: ["50% reducción homicidios en 3 años", "5,000 agentes capacitados", "Cobertura policial 24/7 en 22 departamentos"],
      color: "#e84c3d",
    },
    {
      id: "salud",
      icon: "Heart",
      title: "Salud pública digna",
      headline: "Que un niño en Alta Verapaz tenga el mismo acceso médico que uno en la capital.",
      description:
        "Construcción de 12 centros de salud regionales, telemedicina en áreas rurales, programa de nutrición infantil y modernización del IGSS.",
      metrics: ["12 centros de salud nuevos", "1M consultas gratuitas/año", "Desnutrición crónica reducida a 0% en 5 años"],
      color: "#1a3a5c",
    },
  ],

  // ─── Storytelling / Momentos clave ────────────────────────────────────────
  storytelling: [
    {
      year: "1982",
      title: "El origen",
      text: "Nací en Totonicapán. Mi madre vendía textiles en el mercado. Mi padre era carpintero. No teníamos mucho, pero teníamos todo lo que importa.",
      image: "/images/candidate/story-1.jpg",
    },
    {
      year: "2004",
      title: "La universidad",
      text: "Fui el primero de mi familia en graduarse. Ese día entendí que la educación no es un privilegio. Es un derecho que el sistema le debe a cada guatemalteco.",
      image: "/images/candidate/story-2.jpg",
    },
    {
      year: "2012",
      title: "El primer cargo",
      text: "Asumí la dirección municipal de desarrollo comunitario en Sololá. Lo que parecía un cargo burocrático se convirtió en mi escuela real de liderazgo.",
      image: "/images/candidate/story-3.jpg",
    },
    {
      year: "2026",
      title: "El momento de actuar",
      text: "Guatemala no puede esperar otro ciclo electoral más de promesas rotas. El momento de actuar es ahora, y ese es exactamente mi compromiso.",
      image: "/images/candidate/story-4.jpg",
    },
  ],

  // ─── Equipo ───────────────────────────────────────────────────────────────
  team: [
    {
      name: "Sofía Martínez",
      role: "Coordinadora de Campaña",
      bio: "15 años en gestión de campañas electorales en Latinoamérica.",
      image: "/images/candidate/team-sofia.jpg",
    },
    {
      name: "Diego Archila",
      role: "Director de Propuestas",
      bio: "Economista, exdirector del Ministerio de Economía.",
      image: "/images/candidate/team-diego.jpg",
    },
    {
      name: "María Toj",
      role: "Enlace Comunitario",
      bio: "Líder indígena y activista por los derechos de las comunidades del altiplano.",
      image: "/images/candidate/team-maria.jpg",
    },
    {
      name: "Roberto Salazar",
      role: "Asesor de Seguridad",
      bio: "Ex-comisionado de la PDH, especialista en derechos humanos y seguridad ciudadana.",
      image: "/images/candidate/team-roberto.jpg",
    },
  ],

  // ─── Contacto y redes ─────────────────────────────────────────────────────
  contact: {
    whatsapp: "+50299999999",
    email: "contacto@haironयac.gt",
    phone: "+50299999999",
    address: "Ciudad de Guatemala, Guatemala",
  },
  social: {
    facebook: "https://facebook.com/haironyac",
    instagram: "https://instagram.com/haironyac",
    twitter: "https://twitter.com/haironyac",
    youtube: "https://youtube.com/@haironyac",
    tiktok: "https://tiktok.com/@haironyac",
  },

  // ─── SEO & Meta ───────────────────────────────────────────────────────────
  meta: {
    title: "Hairon Yac — Guatemala merece más",
    description:
      "Conoce la propuesta de Hairon Yac para la presidencia de Guatemala 2027. Educación, economía, seguridad y salud para todos.",
    keywords: "Hairon Yac, presidente Guatemala, elecciones 2027, propuestas, campaña",
    ogImage: "/images/candidate/og-image.jpg",
    siteUrl: "https://haironyac.gt",
  },
} as const;

export type Candidate = typeof candidate;
export type Proposal = (typeof candidate.proposals)[number];
export type TeamMember = typeof candidate.team[number];
export type StoryMoment = typeof candidate.storytelling[number];
