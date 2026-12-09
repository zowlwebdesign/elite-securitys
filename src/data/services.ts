export type ServiceSlug =
  | "puertas-de-seguridad"
  | "electricidad-residencial"
  | "paneles-solares";

export interface ServiceWhy {
  t: string;
  d: string;
}

export interface ServiceGalleryMedia {
  title: string;
  category: string;
  image?: string;
  width?: number;
  height?: number;
  alt?: string;
  video?: string;
  poster?: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  n: string;
  short: string;
  t: string;
  d: string;
  s: string;
  w: string;
  image?: string;
  imageAlt?: string;
  inc: string[];
  why: ServiceWhy[];
  rec: string[];
  gallery: ServiceGalleryMedia[];
}

export interface ShowcaseSlide {
  id: ServiceSlug;
  title: string;
  short: string;
  description: string;
  image?: string;
  width?: number;
  height?: number;
  imageAlt?: string;
  to: string;
}

export const SERVICE_SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "puertas-de-seguridad",
    title: "Puertas de seguridad",
    short: "Puertas",
    description:
      "Fabricación a medida con estructura metálica reforzada, cerraduras multipunto y acabados en cedro, miel, roble claro o wengue.",
    image: "/images/img/puerta-seguridad-instalada-cedro.webp",
    width: 1080,
    height: 1920,
    imageAlt: "Puerta de seguridad instalada con acabado en madera cedro y cerradura multipunto",
    to: "/puertas-de-seguridad",
  },
  {
    id: "electricidad-residencial",
    title: "Electricidad residencial",
    short: "Electricidad",
    description:
      "Servicios eléctricos para viviendas en Bogotá y municipios cercanos, con alcance definido y validación técnica.",
    to: "/electricidad-residencial",
  },
  {
    id: "paneles-solares",
    title: "Paneles solares",
    short: "Paneles solares",
    description:
      "Asesoría y soluciones solares para su inmueble, desde la revisión técnica hasta una cotización clara.",
    to: "/paneles-solares",
  },
];

export const FEATURED_PROJECTS: ServiceGalleryMedia[] = [
  {
    title: "Puerta en acabado Cedro",
    category: "Puerta instalada",
    image: "/images/img/puerta-seguridad-instalada-cedro.webp",
    width: 1080,
    height: 1920,
    alt: "Puerta de seguridad instalada en acabado madera cedro",
  },
  {
    title: "Puerta en acabado Wengue",
    category: "Puerta instalada",
    image: "/images/img/puerta-seguridad-instalada-wengue.webp",
    width: 1080,
    height: 1435,
    alt: "Puerta de seguridad instalada en acabado madera wengue oscura",
  },
  {
    title: "Cerradura multipunto",
    category: "Sistema de cierre",
    image: "/images/img/cerradura-multipunto-c.webp",
    width: 900,
    height: 1378,
    alt: "Cerradura multipunto de alta seguridad con pasadores de acero",
  },
  {
    title: "Fabricación de estructura",
    category: "Video de taller",
    video: "/images/video/fabricacion-estructura-puerta-a.mp4",
    poster: "/images/video/fabricacion-estructura-puerta-a.webp",
  },
  {
    title: "Instalación de marco",
    category: "Video en obra",
    video: "/images/video/instalacion-marco-b.mp4",
    poster: "/images/video/instalacion-marco-b.webp",
  },
  {
    title: "Acabado de hoja",
    category: "Video de detalle",
    video: "/images/video/puerta-hoja-acabado.mp4",
    poster: "/images/video/puerta-hoja-acabado.webp",
  },
];

export const SERVICES: Record<ServiceSlug, ServiceItem> = {
  "puertas-de-seguridad": {
    slug: "puertas-de-seguridad",
    n: "Puertas de seguridad",
    short: "Puertas",
    t: "Puertas de Seguridad en Bogotá a Medida",
    d: "Fabricamos e instalamos puertas de seguridad en cedro, miel, roble y wengue con cerradura multipunto en Bogotá, Chía, Zipaquirá y Cota. ¡Cotice ahora!",
    s: "Fabricación de puertas de seguridad, cerraduras multipunto e instalación a medida.",
    w: "Fabricamos puertas de seguridad para viviendas y negocios en Bogotá, Chía, Zipaquirá y Cota. Trabajamos desde la estructura metálica interna y las perforaciones de precisión hasta los acabados en madera (cedro, miel, roble claro y wengue) y la instalación completa en obra.",
    image: "/images/img/puerta-seguridad-instalada-cedro.webp",
    imageAlt: "Puerta de seguridad Elite Securitys instalada en cedro",
    inc: [
      "Fabricación de estructura metálica reforzada y marco a medida",
      "Acabados en tonos cedro, miel, roble claro y wengue",
      "Cerraduras multipunto de alta seguridad e instalación en obra",
      "Acompañamiento desde la toma de medidas hasta la entrega final",
    ],
    why: [
      {
        t: "Fabricación directa",
        d: "Elite Securitys fabrica las puertas de seguridad que ofrece.",
      },
      {
        t: "Proceso claro",
        d: "De la consulta a la instalación, con etapas definidas.",
      },
      {
        t: "Datos verificados",
        d: "Publicamos únicamente información documentada y aprobada.",
      },
    ],
    rec: [
      "Medidas y ubicación de la puerta",
      "Tipo de inmueble: vivienda o negocio",
      "Fotografías del espacio, si las tiene",
    ],
    gallery: [
      {
        title: "Acabado Cedro",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-cedro.webp",
        width: 1080,
        height: 1920,
        alt: "Puerta de seguridad instalada en tono cedro",
      },
      {
        title: "Acabado Miel",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-miel.webp",
        width: 1080,
        height: 1756,
        alt: "Puerta de seguridad instalada en tono miel",
      },
      {
        title: "Acabado Roble claro",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-roble-claro-a.webp",
        width: 1080,
        height: 1440,
        alt: "Puerta de seguridad instalada en tono roble claro",
      },
      {
        title: "Acabado Wengue",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-wengue.webp",
        width: 1080,
        height: 1435,
        alt: "Puerta de seguridad instalada en tono wengue",
      },
      {
        title: "Cerradura multipunto",
        category: "Seguridad",
        image: "/images/img/cerradura-multipunto-b.webp",
        width: 900,
        height: 1198,
        alt: "Detalle de cerradura multipunto para puerta de seguridad",
      },
      {
        title: "Estructura en taller",
        category: "Video de fabricación",
        video: "/images/video/fabricacion-estructura-puerta-a.mp4",
        poster: "/images/video/fabricacion-estructura-puerta-a.webp",
      },
      {
        title: "Perforaciones de cerradura",
        category: "Video de fabricación",
        video: "/images/video/puerta-perforaciones-cerradura.mp4",
        poster: "/images/video/puerta-perforaciones-cerradura.webp",
      },
      {
        title: "Instalación de marco",
        category: "Video en obra",
        video: "/images/video/instalacion-marco-b.mp4",
        poster: "/images/video/instalacion-marco-b.webp",
      },
    ],
  },
  "electricidad-residencial": {
    slug: "electricidad-residencial",
    n: "Electricidad residencial",
    short: "Electricidad",
    t: "Electricidad Residencial en Bogotá",
    d: "Servicios de electricidad residencial en Bogotá, Chía, Zipaquirá y Cota. Alcance definido, atención en vivienda y cotización directa con Elite Securitys.",
    s: "Servicios eléctricos para viviendas en Bogotá y municipios cercanos.",
    w: "Describimos los servicios eléctricos residenciales que ofrece Elite Securitys, su alcance, los tipos de intervención y las zonas de atención. La lista final de servicios, condiciones y certificaciones o matrículas la valida la empresa antes de publicarse.",
    inc: [
      "Servicios eléctricos para vivienda",
      "Alcance y tipos de intervención",
      "Zonas de atención: Bogotá, Chía, Zipaquirá y Cota",
      "Certificaciones o matrículas: se publican una vez validadas",
    ],
    why: [
      { t: "Alcance definido", d: "Cada servicio se explica con su alcance real." },
      { t: "Cobertura local", d: "Atención en Bogotá y municipios de Cundinamarca." },
      { t: "Validación previa", d: "Nada se publica sin aprobación de la empresa." },
    ],
    rec: [
      "Tipo de trabajo que necesita",
      "Municipio y tipo de vivienda",
      "Fotografías de la instalación actual, si las tiene",
    ],
    gallery: [],
  },
  "paneles-solares": {
    slug: "paneles-solares",
    n: "Paneles solares",
    short: "Paneles solares",
    t: "Soluciones de Paneles Solares en Bogotá",
    d: "Asesoría y soluciones de paneles solares para hogares y negocios en Bogotá, Chía, Zipaquirá y Cota. Solicite su propuesta por escrito con nosotros.",
    s: "Asesoría y soluciones solares, desde la consulta hasta la cotización.",
    w: "Explicamos las soluciones solares que Elite Securitys comercializa o instala, sus aplicaciones y el proceso de asesoría y cotización. Marcas, capacidades, garantías y estimaciones de ahorro se incorporan solo con información confirmada; no se prometen ahorros específicos.",
    inc: [
      "Soluciones solares y sus aplicaciones",
      "Proceso de asesoría y cotización",
      "Marcas, capacidades y garantías: solo con información confirmada",
    ],
    why: [
      { t: "Asesoría primero", d: "Revisamos su necesidad antes de proponer." },
      { t: "Información confirmada", d: "Sin cifras ni ahorros sin respaldo." },
      { t: "Propuesta por escrito", d: "Recibe una cotización clara." },
    ],
    rec: [
      "Tipo de inmueble y municipio",
      "Consumo aproximado, si lo conoce",
      "Fotografías de la cubierta, si las tiene",
    ],
    gallery: [],
  },
};

export const SERVICE_ORDER: ServiceSlug[] = [
  "puertas-de-seguridad",
  "electricidad-residencial",
  "paneles-solares",
];

export function isServiceSlug(value: string): value is ServiceSlug {
  return value in SERVICES;
}
