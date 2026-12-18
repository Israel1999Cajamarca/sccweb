export type Project = {
  title: string;
  category: "Página web" | "Tienda o menú" | "Sistema";
  business: string;
  description: string;
  tags: string[];
  whatsappMessage: string;
};

export const projects: Project[] = [
  {
    title: "Cevichería Marea",
    category: "Tienda o menú",
    business: "Restaurante",
    description:
      "Menú digital con fotos y precios, y pedidos que llegan directo a WhatsApp.",
    tags: ["Menú digital", "Pedidos por WhatsApp", "Responsive"],
    whatsappMessage:
      "Hola, vi el proyecto de la cevichería y quiero algo parecido para mi negocio.",
  },
  {
    title: "Consultorio Vida",
    category: "Página web",
    business: "Salud",
    description:
      "Página informativa con servicios, horarios, ubicación en Google Maps y botón de citas.",
    tags: ["Google Maps", "Galería", "Citas por WhatsApp"],
    whatsappMessage:
      "Hola, vi el proyecto del consultorio y quiero una página parecida.",
  },
  {
    title: "Control Stock",
    category: "Sistema",
    business: "Tienda",
    description:
      "Sistema de inventario y ventas con reportes y usuarios con distintos permisos.",
    tags: ["Inventario", "Reportes", "Roles de usuario"],
    whatsappMessage:
      "Hola, vi el proyecto del sistema de inventario y quiero conversar sobre uno.",
  },
];
