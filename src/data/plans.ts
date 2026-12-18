export type Plan = {
  name: string;
  tagline: string;
  priceFrom: number;
  features: string[];
  idealFor: string;
  delivery: string;
  cta: string;
  highlighted: boolean;
  whatsappMessage: string;
};

export const plans: Plan[] = [
  {
    name: "Página básica",
    tagline: "Para que te encuentren en Google y te escriban.",
    priceFrom: 100,
    features: [
      "Una página con tu información, horarios y servicios",
      "Galería de fotos",
      "Ubicación en Google Maps",
      "Botón directo a tu WhatsApp",
      "Se ve bien en celular",
    ],
    idealFor: "consultorios, talleres, salones de belleza y servicios.",
    delivery: "1 a 2 semanas.",
    cta: "Lo quiero",
    highlighted: false,
    whatsappMessage: "Hola, me interesa el plan de Página básica.",
  },
  {
    name: "Tienda o menú",
    tagline: "Para mostrar tus productos o tu menú y recibir pedidos.",
    priceFrom: 250,
    features: [
      "Todo lo de la página básica",
      "Productos o menú con fotos y precios",
      "Tú mismo lo actualizas, sin saber programar",
      "Pedidos que te llegan por WhatsApp",
      "Te enseño a usarlo",
    ],
    idealFor: "restaurantes, cevicherías, tiendas y panaderías.",
    delivery: "2 a 3 semanas.",
    cta: "Lo quiero",
    highlighted: true,
    whatsappMessage: "Hola, me interesa el plan de Tienda o menú.",
  },
  {
    name: "Sistema a medida",
    tagline: "Para ordenar tu negocio por dentro.",
    priceFrom: 500,
    features: [
      "Inventario, ventas, reservas o turnos",
      "Control de gastos y reportes",
      "Usuarios con distintos permisos",
      "App para celular si la necesitas",
      "Funciona aunque se vaya el internet",
    ],
    idealFor: "negocios que llevan inventario, ventas o turnos en cuaderno o Excel.",
    delivery: "según el proyecto, con fecha en la propuesta.",
    cta: "Conversemos",
    highlighted: false,
    whatsappMessage: "Hola, quiero conversar sobre un sistema a medida.",
  },
];
