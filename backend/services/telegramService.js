import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure .env is loaded even if telegramService is imported independently
dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Telegram Notification Service for Peakdoors
 * Sends real-time lead alerts directly to the owner's phone via Telegram Bot API.
 * 100% Free, no carrier limitations, instant push notifications.
 */
export const sendTelegramNotification = async (quoteData) => {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    console.warn(
      '⚠️  [Telegram] Notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured in backend/.env'
    );
    return {
      success: false,
      reason: 'Telegram credentials (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID) not configured in .env',
    };
  }

  const telHref = sanitizeTelHref(quoteData.phone);
  const displayPhone = escapeHtml(quoteData.phone);
  const formattedPhone = telHref
    ? `<a href="tel:${telHref}">${displayPhone}</a>`
    : displayPhone;

  const htmlMessage = `🚨 <b>NEW PEAKDOORS LEAD!</b>

👤 <b>Name:</b> ${escapeHtml(quoteData.name)}
📞 <b>Phone:</b> ${formattedPhone}
📍 <b>City:</b> ${escapeHtml(quoteData.city)}
💬 <b>Message:</b>
<i>"${escapeHtml(quoteData.message)}"</i>

⏰ <b>Time:</b> ${new Date().toLocaleString()}`;

  const plainMessage = `🚨 NEW PEAKDOORS LEAD!

👤 Name: ${quoteData.name || ''}
📞 Phone: ${quoteData.phone || ''}
📍 City: ${quoteData.city || ''}
💬 Message:
"${quoteData.message || ''}"

⏰ Time: ${new Date().toLocaleString()}`;

  return sendTelegramMessage({
    botToken,
    chatId,
    htmlMessage,
    plainMessage,
    label: 'Lead',
  });
};

export const sendReviewTelegramNotification = async (reviewData) => {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    console.warn(
      '⚠️  [Telegram] Review notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured in backend/.env'
    );
    return {
      success: false,
      reason: 'Telegram credentials (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID) not configured in .env',
    };
  }

  const stars = '⭐'.repeat(Math.min(5, Math.max(1, Number(reviewData.rating) || 5)));
  const htmlMessage = `🌟 <b>NEW PEAKDOORS REVIEW!</b>

👤 <b>Customer:</b> ${escapeHtml(reviewData.name)}
${stars}
📝 <b>Title:</b> ${escapeHtml(reviewData.title)}
🔧 <b>Service:</b> ${escapeHtml(reviewData.serviceType)}
📍 <b>Location:</b> ${escapeHtml(reviewData.location)}
💬 <b>Review:</b>
<i>"${escapeHtml(reviewData.comment)}"</i>

⏰ <b>Time:</b> ${new Date().toLocaleString()}`;

  const plainMessage = `🌟 NEW PEAKDOORS REVIEW!

👤 Customer: ${reviewData.name || ''}
${stars}
📝 Title: ${reviewData.title || ''}
🔧 Service: ${reviewData.serviceType || ''}
📍 Location: ${reviewData.location || ''}
💬 Review:
"${reviewData.comment || ''}"

⏰ Time: ${new Date().toLocaleString()}`;

  return sendTelegramMessage({
    botToken,
    chatId,
    htmlMessage,
    plainMessage,
    label: 'Review',
  });
};

async function sendTelegramMessage({ botToken, chatId, htmlMessage, plainMessage, label }) {
  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlMessage,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(10000),
      });

      const data = await response.json();

      if (data.ok) {
        console.log(`✅ [Telegram] ${label} alert sent to owner's phone! Message ID: ${data.result.message_id}`);
        return { success: true, messageId: data.result.message_id };
      }

      // If Telegram rejects HTML formatting, retry immediately as plain text
      if (
        typeof data.description === 'string' &&
        data.description.toLowerCase().includes("can't parse entities")
      ) {
        console.warn(`⚠️  [Telegram] ${label} HTML parse failed (${data.description}). Retrying as plain text...`);
        const fallbackResponse = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: plainMessage,
            disable_web_page_preview: true,
          }),
          signal: AbortSignal.timeout(10000),
        });
        const fallbackData = await fallbackResponse.json();
        if (fallbackData.ok) {
          console.log(`✅ [Telegram] ${label} plain-text alert sent! Message ID: ${fallbackData.result.message_id}`);
          return { success: true, messageId: fallbackData.result.message_id, fallbackPlainText: true };
        }
        console.error(`❌ [Telegram] ${label} Plain-text Fallback Error:`, fallbackData.description);
        return { success: false, error: fallbackData.description };
      }

      // Retry once on transient 5xx responses
      if (response.status >= 500 && attempt < maxAttempts) {
        console.warn(`⚠️  [Telegram] ${label} transient API error (${response.status}), retrying...`);
        continue;
      }

      console.error(`❌ [Telegram] ${label} API Error:`, data.description);
      return { success: false, error: data.description };
    } catch (error) {
      if (attempt < maxAttempts) {
        console.warn(`⚠️  [Telegram] ${label} network error on attempt ${attempt} (${error.message}), retrying...`);
        continue;
      }
      console.error(`❌ [Telegram] ${label} Network Error:`, error.message);
      return { success: false, error: error.message };
    }
  }
}

function sanitizeTelHref(phone) {
  if (!phone) return '';
  const cleaned = String(phone).trim().replace(/[^\d+]/g, '');
  // Keep a leading '+' only if present
  return cleaned.startsWith('+')
    ? `+${cleaned.slice(1).replace(/\+/g, '')}`
    : cleaned.replace(/\+/g, '');
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
