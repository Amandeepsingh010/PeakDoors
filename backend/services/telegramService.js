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
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn(
      '⚠️  [Telegram] Notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured in backend/.env'
    );
    return {
      success: false,
      reason: 'Telegram credentials (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID) not configured in .env',
    };
  }

  const messageText = `🚨 <b>NEW PEAKDOORS LEAD!</b>

👤 <b>Name:</b> ${escapeHtml(quoteData.name)}
📞 <b>Phone:</b> <a href="tel:${escapeHtml(quoteData.phone)}">${escapeHtml(quoteData.phone)}</a>
📍 <b>City:</b> ${escapeHtml(quoteData.city)}
💬 <b>Message:</b>
<i>"${escapeHtml(quoteData.message)}"</i>

⏰ <b>Time:</b> ${new Date().toLocaleString()}`;

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const data = await response.json();

    if (data.ok) {
      console.log(`✅ [Telegram] Alert sent to owner's phone! Message ID: ${data.result.message_id}`);
      return { success: true, messageId: data.result.message_id };
    } else {
      console.error('❌ [Telegram] API Error:', data.description);
      return { success: false, error: data.description };
    }
  } catch (error) {
    console.error('❌ [Telegram] Network Error:', error.message);
    return { success: false, error: error.message };
  }
};

export const sendReviewTelegramNotification = async (reviewData) => {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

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
  const messageText = `🌟 <b>NEW PEAKDOORS REVIEW!</b>

👤 <b>Customer:</b> ${escapeHtml(reviewData.name)}
${stars}
📝 <b>Title:</b> ${escapeHtml(reviewData.title)}
🔧 <b>Service:</b> ${escapeHtml(reviewData.serviceType)}
📍 <b>Location:</b> ${escapeHtml(reviewData.location)}
💬 <b>Review:</b>
<i>"${escapeHtml(reviewData.comment)}"</i>

⏰ <b>Time:</b> ${new Date().toLocaleString()}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const data = await response.json();

    if (data.ok) {
      console.log(`✅ [Telegram] Review alert sent! Message ID: ${data.result.message_id}`);
      return { success: true, messageId: data.result.message_id };
    }

    console.error('❌ [Telegram] Review API Error:', data.description);
    return { success: false, error: data.description };
  } catch (error) {
    console.error('❌ [Telegram] Review network error:', error.message);
    return { success: false, error: error.message };
  }
};

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
