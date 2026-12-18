export const site = {
  name: "SCCWEB",
  tagline: "Páginas web y sistemas para negocios que quieren crecer",
  whatsapp: "593982684537",
  whatsappMessage: "Hola, vi tu página SCCWEB y quiero información.",
  email: "tucorreo@ejemplo.com",
};

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(message ?? site.whatsappMessage);
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}