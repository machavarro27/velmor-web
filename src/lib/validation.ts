/**
 * Centralized input validation & sanitization helpers for Velmor.
 * Prevents WhatsApp markdown/newline spoofing, bounds payload lengths,
 * and enforces consistent validation across CartDrawer, Contact, Newsletter,
 * Products reviews, LoginModal, and Chatbot.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 7;
const PHONE_DIGITS_MAX = 15;
const MAX_WHATSAPP_URL_CHARS = 3800;

/**
 * Strips ASCII control characters (except spaces), collapses whitespace,
 * and truncates to `maxLength`.
 */
export function sanitizePlainText(value: string, maxLength = 200): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes a user-provided field before interpolation into a structured
 * WhatsApp message template: strips control characters, line breaks, and
 * WhatsApp formatting markers (*, _, ~, `) so user input cannot inject
 * forged product lines or totals.
 */
export function sanitizeWhatsAppField(value: string, maxLength = 140): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]/g, ' ')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const cleaned = email.trim();
  return cleaned.length <= 160 && EMAIL_REGEX.test(cleaned);
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  if (!cleaned || cleaned.length > 24) return false;
  if (!/^[+\d\s()-]+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= PHONE_DIGITS_MIN && digits.length <= PHONE_DIGITS_MAX;
}

export function clampStockQuantity(quantity: number, maxStock: number): number {
  const safeMax = Math.max(1, Math.floor(maxStock || 1));
  if (!Number.isFinite(quantity)) return 1;
  return Math.max(1, Math.min(safeMax, Math.floor(quantity)));
}

export function buildSafeWhatsAppUrl(phoneNumber: string, lines: string[]): string {
  const encodedText = lines.map((line) => encodeURIComponent(line)).join('%0A');
  const safeText =
    encodedText.length > MAX_WHATSAPP_URL_CHARS
      ? encodedText.slice(0, MAX_WHATSAPP_URL_CHARS)
      : encodedText;
  return `https://wa.me/${phoneNumber}?text=${safeText}`;
}
