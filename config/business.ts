import { buildMapUrls, buildWhatsAppUrl } from "../lib/contact.ts";

export function getBusinessConfig() {
  // Exact coordinates from Diego's supplied Google Maps business pin.
  const mapQuery = process.env.MAP_QUERY?.trim() || "-33.5014011,-70.7642668";
  return {
    name: "Mote Donde La Tia Nena",
    hours: "Lunes a domingo · 11:00 a 19:00",
    location: "Plaza Arica, cerca de Maipú, Santiago",
    // Keep hidden until the owner chooses the public WhatsApp number.
    isContactEnabled: false,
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
    price: 2000,
    caption: "Un gustito para seguir el día.",
    size: "small",
  },
  {
    name: "Mediano",
    price: 2500,
    caption: "Una pausa del tamaño perfecto.",
    size: "medium",
  },
  {
    name: "Grande",
    price: 3500,
    caption: "Más de ese sabor que te gusta.",
    size: "large",
  },
] as const;

export const sharingPromotion = {
  juiceLiters: 5,
  peachCount: 15,
  wheatKilograms: 1,
  price: 18000,
  deposit: 5000,
  pickupLocation: "Plaza Arica",
  pickupStart: "12:00",
  pickupEnd: "15:00",
} as const;

export function formatPrice(price: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(price);
}
