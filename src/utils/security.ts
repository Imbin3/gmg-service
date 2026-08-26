/**
 * Security utilities for GMG Service forms
 */

const RATE_LIMIT_MS = 30_000; // 30 soniya cooldown

let lastSubmitTime = 0;

export function checkRateLimit(): boolean {
  const now = Date.now();
  if (now - lastSubmitTime < RATE_LIMIT_MS) {
    return false;
  }
  lastSubmitTime = now;
  return true;
}

export function getTimeUntilNextSubmit(): number {
  const elapsed = Date.now() - lastSubmitTime;
  const remaining = RATE_LIMIT_MS - elapsed;
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
}

/**
 * Telegram HTML parse_mode uchun maxsus belgilarni escape qiladi.
 * Foydalanuvchi kiritgan matnda HTML taglar xavfsiz bo'lishi uchun.
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Telefon raqamini tekshiradi — faqat raqamlar, +, пробел, tire, qavslar
 */
export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  return /^\d{9,15}$/.test(cleaned);
}

/**
 * Honeypot field — agar to'ldirilgan bo'lsa, bot degan ma'noni anglatadi.
 */
export function isHoneypotFilled(value: string): boolean {
  return value.length > 0;
}
