import { buildMapUrls, buildWhatsAppUrl } from "../lib/contact.ts";

export function getBusinessConfig() {
  // Exact coordinates from Diego's supplied Google Maps business pin.
  const mapQuery = process.env.MAP_QUERY?.trim() || "-33.5014011,-70.7642668";
  return {
    name: "Mote Donde La Tia Nena",
    hours: "Lunes a domingo · 11:00 a 19:00",
    location: "Plaza Arica, cerca de Maipú, Santiago",
    mapQuery,
    map: buildMapUrls(mapQuery),
    whatsappUrl: buildWhatsAppUrl(
      process.env.WHATSAPP_PHONE || "",
      "¡Hola, Tía Nena! Me gustaría saber más sobre el mote con huesillo.",
    ),
  };
}

export const cupSizes = [
  {
    name: "Pequeño",
    price: 1800,
    caption: "Un gustito para seguir el día.",
    size: "small",
  },
  {
    name: "Mediano",
    price: 2000,
    caption: "Una pausa del tamaño perfecto.",
    size: "medium",
  },
  {
    name: "Grande",
    price: 2500,
    caption: "Más de ese sabor que te gusta.",
    size: "large",
  },
] as const;

export function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(price);
}
