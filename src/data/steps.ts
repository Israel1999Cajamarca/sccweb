export type Step = {
  icon: "message" | "file" | "palette" | "code" | "rocket";
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    icon: "message",
    title: "Conversamos",
    description:
      "Me cuentas de tu negocio y qué necesitas. La primera charla por WhatsApp no tiene costo.",
  },
  {
    icon: "file",
    title: "Propuesta",
    description:
      "Te envío el alcance, el precio y la fecha de entrega, todo claro y por escrito.",
  },
  {
    icon: "palette",
    title: "Diseño",
    description:
      "Preparo cómo se verá tu página o sistema. Tú me das tus comentarios antes de avanzar.",
  },
  {
    icon: "code",
    title: "Desarrollo",
    description:
      "Construyo todo y te muestro avances para que veas cómo va quedando.",
  },
  {
    icon: "rocket",
    title: "Entrega y soporte",
    description:
      "Publico tu proyecto, te enseño a usarlo y quedo atento si necesitas ajustes.",
  },
];
