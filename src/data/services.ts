export type ServiceSlug = "puertas-de-seguridad" | "paneles-solares";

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
    width: 960,
    height: 1707,
    imageAlt:
      "Puerta de seguridad instalada con acabado en madera cedro y cerradura multipunto",
    to: "/puertas-de-seguridad",
  },
  {
    id: "paneles-solares",
    title: "Paneles solares",
    short: "Paneles solares",
    description:
      "Asesoría e instalación de sistemas solares fotovoltaicos con inversores y tableros de protección para hogares y negocios.",
    image: "/images/Solar/solar-1.webp",
    width: 960,
    height: 1707,
    imageAlt:
      "Sistema de paneles solares con inversor instalado sobre cubierta en Cundinamarca",
    to: "/paneles-solares",
  },
];

export const FEATURED_PROJECTS: ServiceGalleryMedia[] = [
  {
    title: "Puerta en acabado Cedro",
    category: "Puerta instalada",
    image: "/images/img/puerta-seguridad-instalada-cedro.webp",
    width: 960,
    height: 1707,
    alt: "Puerta de seguridad instalada en acabado madera cedro",
  },
  {
    title: "Sistema solar en terraza",
    category: "Paneles solares",
    image: "/images/Solar/solar-1.webp",
    width: 960,
    height: 1707,
    alt: "Paneles solares e inversor instalados en cubierta residencial",
  },
  {
    title: "Puerta en acabado Wengue",
    category: "Puerta instalada",
    image: "/images/img/puerta-seguridad-instalada-wengue.webp",
    width: 960,
    height: 1276,
    alt: "Puerta de seguridad instalada en acabado madera wengue oscura",
  },
  {
    title: "Inversor y protecciones",
    category: "Paneles solares",
    image: "/images/Solar/solar-5.webp",
    width: 960,
    height: 1707,
    alt: "Instalación de inversor solar y tablero de protecciones eléctricas",
  },
  {
    title: "Fabricación de estructura",
    category: "Video de taller",
    video: "/images/video/fabricacion-estructura-puerta-a.mp4",
    poster: "/images/video/fabricacion-estructura-puerta-a.webp",
    width: 720,
    height: 1280,
    alt: "Video de fabricación de estructura metálica para puerta de seguridad",
  },
  {
    title: "Instalación de marco",
    category: "Video en obra",
    video: "/images/video/instalacion-marco-b.mp4",
    poster: "/images/video/instalacion-marco-b.webp",
    width: 720,
    height: 1280,
    alt: "Video de instalación del marco metálico de puerta de seguridad",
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
        width: 960,
        height: 1707,
        alt: "Puerta de seguridad instalada en tono cedro",
      },
      {
        title: "Acabado Miel",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-miel.webp",
        width: 960,
        height: 1561,
        alt: "Puerta de seguridad instalada en tono miel",
      },
      {
        title: "Acabado Roble claro",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-roble-claro-a.webp",
        width: 960,
        height: 1280,
        alt: "Puerta de seguridad instalada en tono roble claro",
      },
      {
        title: "Acabado Wengue",
        category: "Puerta instalada",
        image: "/images/img/puerta-seguridad-instalada-wengue.webp",
        width: 960,
        height: 1276,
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
        width: 720,
        height: 1280,
        alt: "Video de estructura metálica en taller",
      },
      {
        title: "Perforaciones de cerradura",
        category: "Video de fabricación",
        video: "/images/video/puerta-perforaciones-cerradura.mp4",
        poster: "/images/video/puerta-perforaciones-cerradura.webp",
        width: 720,
        height: 1280,
        alt: "Video de perforaciones para cerradura multipunto",
      },
      {
        title: "Instalación de marco",
        category: "Video en obra",
        video: "/images/video/instalacion-marco-b.mp4",
        poster: "/images/video/instalacion-marco-b.webp",
        width: 720,
        height: 1280,
        alt: "Video de instalación de marco de seguridad",
      },
    ],
  },
  "paneles-solares": {
    slug: "paneles-solares",
    n: "Paneles solares",
    short: "Paneles solares",
    t: "Soluciones de Paneles Solares en Bogotá",
    d: "Asesoría y soluciones de paneles solares para hogares y negocios en Bogotá, Chía, Zipaquirá y Cota. Solicite su propuesta por escrito con nosotros.",
    s: "Asesoría e instalación de sistemas solares, desde la revisión técnica hasta la entrega.",
    w: "Diseñamos y ejecutamos soluciones de paneles solares para viviendas y negocios en Bogotá, Chía, Zipaquirá y Cota, integrando paneles fotovoltaicos, inversores y tableros de protección. Cada proyecto se cotiza por escrito según las condiciones reales de la cubierta y la información técnica confirmada.",
    image: "/images/Solar/solar-1.webp",
    imageAlt: "Sistema de paneles solares con inversor instalado en cubierta",
    inc: [
      "Asesoría técnica y evaluación del espacio disponible",
      "Montaje de paneles solares sobre cubierta plana o inclinada",
      "Instalación de inversores y tableros de protección solar",
      "Cotización por escrito con alcance e información confirmada",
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
    gallery: [
      {
        title: "Sistema solar en terraza",
        category: "Instalación completa",
        image: "/images/Solar/solar-1.webp",
        width: 960,
        height: 1707,
        alt: "Arreglo de paneles solares e inversor montado sobre terraza",
      },
      {
        title: "Arreglo fotovoltaico",
        category: "Paneles solares",
        image: "/images/Solar/solar-3.webp",
        width: 960,
        height: 1707,
        alt: "Vista superior de paneles solares instalados en cubierta",
      },
      {
        title: "Inversor y tablero",
        category: "Conexión y protección",
        image: "/images/Solar/solar-5.webp",
        width: 960,
        height: 1707,
        alt: "Instalación de inversor solar y tablero de protecciones",
      },
      {
        title: "Proyecto residencial",
        category: "Cobertura Sabana Norte",
        image: "/images/Solar/solar-6.webp",
        width: 960,
        height: 1707,
        alt: "Paneles solares en terraza residencial con vista a los cerros",
      },
    ],
  },
};

export const SERVICE_ORDER: ServiceSlug[] = [
  "puertas-de-seguridad",
  "paneles-solares",
];

export function isServiceSlug(value: string): value is ServiceSlug {
  return value in SERVICES;
}
