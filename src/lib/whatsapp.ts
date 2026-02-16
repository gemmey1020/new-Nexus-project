function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  messageTemplate: string,
): string {
  const normalizedNumber = normalizeWhatsAppNumber(whatsappNumber);
  const trimmedMessage = messageTemplate.trim();

  if (!trimmedMessage) {
    return `https://wa.me/${normalizedNumber}`;
  }

  const encodedMessage = encodeURIComponent(trimmedMessage);
  return `https://wa.me/${normalizedNumber}?text=${encodedMessage}`;
}
