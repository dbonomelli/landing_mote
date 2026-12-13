export function buildWhatsAppUrl(
  phone: string,
  message: string,
): string | null {
  const trimmedPhone = phone.trim();
  if (!/^\+?[1-9][\d\s()-]{6,24}$/.test(trimmedPhone)) return null;
  const digits = trimmedPhone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMapUrls(query: string) {
  const encodedQuery = encodeURIComponent(query);
  return {
    embed: `https://maps.google.com/maps?q=${encodedQuery}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`,
  };
}
