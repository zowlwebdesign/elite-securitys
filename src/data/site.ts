export const SITE = {
  name: "Elite Securitys",
  mail: "elitesecurty@gmail.com",
  phone: "315 583 2727",
  phoneHref: "tel:+573155832727",
  address: "Carrera 107B # 68C - 86",
  fullAddress: "Carrera 107B # 68C - 86, Bogotá",
  whatsappNumber: "573155832727",
  whatsappMessage:
    "Hola Elite Securitys, me gustaría solicitar información y una cotización.",
  coverage: ["Bogotá", "Chía", "Zipaquirá", "Cota"] as const,
  coverageText: "Bogotá · Chía · Zipaquirá · Cota",
  defaultTitle: "Elite Securitys | Puertas, Electricidad y Energía Solar",
  defaultDescription:
    "Fabricación de puertas de seguridad, servicios eléctricos residenciales y energía solar en Bogotá, Chía, Zipaquirá y Cota. ¡Solicite su cotización hoy!",
} as const;

export function getWhatsAppUrl(message: string = SITE.whatsappMessage): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ROUTE_TITLES: Record<string, string> = {
  "/": SITE.defaultTitle,
  "/servicios": "Servicios de Seguridad, Eléctrico y Solar | Elite Securitys",
  "/quienes-somos": "Quiénes Somos | Fabricantes e Instaladores | Elite Securitys",
  "/contacto": "Cotización Puertas, Electricidad y Solar | Elite Securitys",
};

export interface NavItem {
  to: string;
  label: string;
  subtitle: string;
}

export const NAV_LINKS: NavItem[] = [
  { to: "/", label: "Inicio", subtitle: "Seguridad, energía y confianza" },
  { to: "/quienes-somos", label: "Quiénes somos", subtitle: "La empresa y su enfoque" },
  { to: "/servicios", label: "Servicios", subtitle: "Tres líneas de trabajo" },
  { to: "/contacto", label: "Contacto", subtitle: "Cotización en línea" },
];

export const FOOTER_NAV = [
  { to: "/", label: "Inicio" },
  { to: "/servicios", label: "Servicios" },
  { to: "/quienes-somos", label: "Quiénes somos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const PILLARS = [
  {
    title: "Protección",
    description: "Soluciones pensadas para el cuidado de su hogar.",
  },
  {
    title: "Confianza",
    description: "Comunicación clara, proyectos reales y datos verificables.",
  },
  {
    title: "Tecnología",
    description: "Trabajo con enfoque moderno, de la fabricación a la energía solar.",
  },
  {
    title: "Cobertura local",
    description: "Bogotá, Chía, Zipaquirá y Cota.",
  },
] as const;

export const WORK_STEPS = [
  { title: "Consulta", description: "Conocemos su necesidad y el espacio." },
  { title: "Cotización", description: "Le enviamos una propuesta clara." },
  { title: "Ejecución", description: "Fabricamos, instalamos o asesoramos." },
  { title: "Entrega", description: "Revisamos el resultado con usted." },
] as const;

export const COMPANY_VALUES = [
  {
    title: "Protección",
    description: "Pensamos primero en el cuidado de las personas y su hogar.",
  },
  {
    title: "Confianza",
    description: "Decimos solo lo que podemos respaldar.",
  },
  {
    title: "Tecnología",
    description: "Soluciones modernas y bien ejecutadas.",
  },
  {
    title: "Claridad",
    description: "Procesos explicados paso a paso.",
  },
] as const;

export const MUNICIPALITIES = ["Bogotá", "Chía", "Zipaquirá", "Cota", "Otro"] as const;
