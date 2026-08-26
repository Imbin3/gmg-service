import { escapeHtml } from './security';

/**
 * Telegramga xabar yuboradi.
 * Foydalanuvchi matni HTML xavfsizligi bilan escape qilinadi.
 */
export const sendTelegramMessage = async (rawText: string): Promise<boolean> => {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId || token.includes('YOUR_BOT_TOKEN') || chatId.includes('YOUR_CHAT_ID')) {
    throw new Error('Telegram bot token yoki chat ID topilmadi.');
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: rawText,
      parse_mode: 'HTML'
    })
  });

  const data = await response.json();

  if (!data.ok) {
    throw new Error(data.description || 'Telegram API xatosi');
  }

  return true;
};

/**
 * Xabar matnini yasash — barcha foydalanuvchi kiritgan qiymatlar escape qilinadi.
 * Shablonning o'zi (emoji, <b>, <code> belgilari) saqlanadi.
 */
export function buildMessage(parts: (string | { label: string; value: string; type?: 'bold' | 'code' })[]): string {
  return parts.map(part => {
    if (typeof part === 'string') return part;
    const escaped = escapeHtml(part.value);
    if (part.type === 'code') return `${part.label} <code>${escaped}</code>`;
    return `${part.label} ${escaped}`;
  }).join('\n');
}
