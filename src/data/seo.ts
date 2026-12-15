import { SITE } from "./site";
import { SERVICES, type ServiceSlug } from "./services";

const rawSiteUrl =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_SITE_URL) ||
  "https://elitesecuritys.co";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const OG_IMAGE_PATH = "/images/og-elite-securitys.jpg";

export interface BreadcrumbItem {
  label: string;
  to: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  serviceSlug?: ServiceSlug;
  faqs?: FaqItem[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "¿En qué municipios prestan servicio?",
    answer:
      "Atendemos en Bogotá, Chía, Zipaquirá y Cota. Si su proyecto está en otro municipio cercano de Cundinamarca, puede indicarlo en el formulario de cotización para confirmar cobertura.",
  },
  {
    question: "¿Cómo solicito una cotización de puerta de seguridad?",
    answer:
      "Puede enviar sus datos en la página de Contacto o llamarnos al 315 583 2727 indicando medidas aproximadas, tipo de inmueble (vivienda o negocio) y fotografías del espacio si las tiene.",
  },
  {
    question: "¿Qué acabados manejan en puertas de seguridad?",
    answer:
      "Trabajamos estructura metálica reforzada a medida con acabados en madera en tonos cedro, miel, roble claro y wengue, además de instalación de cerraduras multipunto.",
  },
  {
    question: "¿Qué otros servicios ofrece Elite Securitys?",
    answer:
      "Además de la fabricación e instalación de puertas de seguridad, ofrecemos servicios eléctricos residenciales (tableros, protecciones y acometidas) y soluciones en energía solar con paneles fotovoltaicos.",
  },
];

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    path: "/",
    title: "Elite Securitys | Puertas, Electricidad y Energía Solar",
    description:
      "Fabricación de puertas de seguridad, servicios eléctricos residenciales y energía solar en Bogotá, Chía, Zipaquirá y Cota. ¡Solicite su cotización hoy!",
    breadcrumbs: [{ label: "Inicio", to: "/" }],
    faqs: HOME_FAQS,
  },
  "/servicios": {
    path: "/servicios",
    title: "Servicios de Seguridad, Eléctrico y Solar | Elite Securitys",
    description:
      "Conozca nuestras tres líneas: puertas de seguridad a medida, servicios eléctricos residenciales y energía solar en Bogotá, Chía, Zipaquirá y Cota.",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Servicios", to: "/servicios" },
    ],
  },
  "/quienes-somos": {
    path: "/quienes-somos",
    title: "Quiénes Somos | Fabricantes e Instaladores | Elite Securitys",
    description:
      "Conozca a Elite Securitys: puertas de seguridad, servicios eléctricos residenciales y energía solar en Bogotá, Chía, Zipaquirá y Cota hoy mismo.",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Quiénes somos", to: "/quienes-somos" },
    ],
  },
  "/contacto": {
    path: "/contacto",
    title: "Cotización Puertas, Electricidad y Solar | Elite Securitys",
    description:
      "Solicite cotización en línea de puertas de seguridad, servicios eléctricos residenciales o energía solar en Bogotá, Chía, Zipaquirá y Cota ahora.",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Contacto", to: "/contacto" },
    ],
  },
  "/puertas-de-seguridad": {
    path: "/puertas-de-seguridad",
    title: "Puertas de Seguridad en Bogotá a Medida | Elite Securitys",
    description:
      "Fabricamos e instalamos puertas de seguridad en cedro, miel, roble y wengue con cerradura multipunto en Bogotá, Chía, Zipaquirá y Cota. ¡Cotice ahora!",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Servicios", to: "/servicios" },
      { label: "Puertas de seguridad", to: "/puertas-de-seguridad" },
    ],
    serviceSlug: "puertas-de-seguridad",
    faqs: [
      {
        question: "¿Las puertas se fabrican a la medida del vano existente?",
        answer:
          "Sí. Tomamos las medidas de ubicación y fabricamos la estructura metálica y el marco a medida para viviendas o negocios.",
      },
      {
        question: "¿Incluyen cerradura multipunto e instalación?",
        answer:
          "Sí, realizamos el mecanizado de perforaciones, montaje del marco, instalación de cerradura multipunto y entrega en Bogotá, Chía, Zipaquirá y Cota.",
      },
    ],
  },
  "/servicios-electricos-residenciales": {
    path: "/servicios-electricos-residenciales",
    title: "Servicios Eléctricos Residenciales Bogotá | Elite Securitys",
    description:
      "Servicios eléctricos residenciales en Bogotá, Chía, Zipaquirá y Cota: tableros de circuitos, totalizadores e instalaciones seguras. ¡Cotice hoy!",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Servicios", to: "/servicios" },
      {
        label: "Servicios eléctricos residenciales",
        to: "/servicios-electricos-residenciales",
      },
    ],
    serviceSlug: "servicios-electricos-residenciales",
    faqs: [
      {
        question: "¿Qué información necesito para cotizar un servicio eléctrico?",
        answer:
          "Indíquenos el tipo de trabajo que necesita, el municipio, el tipo de vivienda y, si es posible, fotografías del tablero o instalación actual.",
      },
      {
        question: "¿Realizan adecuación de tableros de circuitos y totalizadores?",
        answer:
          "Sí, trabajamos adecuación de tableros residenciales, breakers termomagnéticos y totalizadores en Bogotá, Chía, Zipaquirá y Cota.",
      },
    ],
  },
  "/energia-solar": {
    path: "/energia-solar",
    title: "Energía Solar y Paneles en Bogotá | Elite Securitys",
    description:
      "Asesoría e instalación de energía solar y paneles fotovoltaicos en Bogotá, Chía, Zipaquirá y Cota. Solicite su propuesta por escrito con nosotros.",
    breadcrumbs: [
      { label: "Inicio", to: "/" },
      { label: "Servicios", to: "/servicios" },
      { label: "Energía solar", to: "/energia-solar" },
    ],
    serviceSlug: "energia-solar",
    faqs: [
      {
        question: "¿Cómo inicia el proceso de asesoría en energía solar?",
        answer:
          "Revisamos el tipo de inmueble, municipio, consumo aproximado y condiciones de cubierta antes de entregar una propuesta clara por escrito.",
      },
      {
        question: "¿Incluyen inversor y tablero de protecciones solares?",
        answer:
          "Sí, diseñamos e instalamos el arreglo de paneles junto con su inversor y tablero de protecciones acorde a las condiciones reales de su proyecto.",
      },
    ],
  },
};

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return ROUTE_SEO[normalized] ?? ROUTE_SEO["/"];
}

export function buildJsonLdGraph(meta: RouteSeoMeta, baseUrl = SITE_URL) {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const pageUrl = `${cleanBase}${meta.path === "/" ? "/" : meta.path}`;
  const ogImageUrl = `${cleanBase}${OG_IMAGE_PATH}`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "WebSite",
      "@id": `${cleanBase}/#website`,
      url: `${cleanBase}/`,
      name: SITE.name,
      inLanguage: "es-CO",
    },
    {
      "@type": "LocalBusiness",
      "@id": `${cleanBase}/#organization`,
      name: "Elite Securitys",
      url: cleanBase,
      logo: `${cleanBase}/logo.png`,
      sameAs: [
        "https://www.instagram.com/elitesecuritys",
        "https://www.facebook.com/elitesecuritys",
      ],
      image: ogImageUrl,
      telephone: "+57 315 583 2727",
      email: SITE.mail,
      areaServed: [...SITE.coverage],
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address,
        addressLocality: "Bogotá",
        addressRegion: "Cundinamarca",
        addressCountry: "CO",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: "es-CO",
      isPartOf: { "@id": `${cleanBase}/#website` },
      about: { "@id": `${cleanBase}/#organization` },
    },
  ];

  if (meta.breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.label,
        item: `${cleanBase}${item.to === "/" ? "/" : item.to}`,
      })),
    });
  }

  if (meta.serviceSlug) {
    const svc = SERVICES[meta.serviceSlug];
    graph.push({
      "@type": "Service",
      name: svc.n,
      description: meta.description,
      url: pageUrl,
      provider: { "@id": `${cleanBase}/#organization` },
      areaServed: [...SITE.coverage],
      serviceType: svc.n,
    });
  }

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: meta.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
