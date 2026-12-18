export type Service = {
  icon: "globe" | "store" | "database" | "smartphone";
  title: string;
  description: string;
  features: string[];
  whatsappMessage: string;
};

export const services: Service[] = [
  {
    icon: "globe",
    title: "Página web informativa",
    description:
      "Para que tu negocio se encuentre en Google y tus clientes te escriban.",
    features: [
      "Información, horarios y servicios",
      "Galería de fotos",
      "Ubicación en Google Maps",
      "Botón directo a tu WhatsApp",
    ],
    whatsappMessage:
      "Hola, me interesa una página web informativa para mi negocio.",
  },
  {
    icon: "store",
    title: "Tienda o menú digital",
    description: "Para mostrar tus productos o tu menú y recibir pedidos.",
    features: [
      "Productos con fotos y precios",
      "Tú mismo lo actualizas",
      "Pedidos que llegan por WhatsApp",
      "Te enseño a usarlo",
    ],
    whatsappMessage:
      "Hola, me interesa una tienda o menú digital para mi negocio.",
  },
  {
    icon: "database",
    title: "Sistema a medida",
    description:
      "Para ordenar tu negocio por dentro: inventario, ventas y reportes.",
    features: [
      "Inventario, ventas, reservas o turnos",
      "Control de gastos y reportes",
      "Usuarios con distintos permisos",
      "Funciona aunque se vaya el internet",
    ],
    whatsappMessage:
      "Hola, quiero conversar sobre un sistema a medida para mi negocio.",
  },
  {
    icon: "smartphone",
    title: "App para celular",
    description: "Tu negocio en el bolsillo de tus clientes y de tu equipo.",
    features: [
      "Se instala como una app",
      "Notificaciones a tus clientes",
      "Diseño pensado para celular",
      "Conectada con tu sistema",
    ],
    whatsappMessage: "Hola, me interesa una app para celular para mi negocio.",
  },
];
