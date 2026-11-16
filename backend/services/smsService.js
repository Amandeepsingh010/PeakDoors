import twilio from 'twilio';

/**
 * Sends an instant notification (SMS or WhatsApp) to the business owner whenever a new quote is submitted.
 *
 * @param {Object} quoteData - The submitted quote details.
 * @param {string} quoteData.name
 * @param {string} quoteData.phone
 * @param {string} quoteData.city
 * @param {string} quoteData.message
 * @returns {Promise<{success: boolean, sid?: string, reason?: string, error?: string}>}
 */
export const sendNewQuoteSMSNotification = async (quoteData) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromPhone = process.env.TWILIO_PHONE_NUMBER;
  const ownerPhone = process.env.OWNER_PHONE_NUMBER;
  const isWhatsApp = process.env.TWILIO_USE_WHATSAPP === 'true' || (fromPhone && fromPhone.startsWith('whatsapp:'));

  // Gracefully skip if credentials are not configured yet
  if (!accountSid || !authToken || !fromPhone || !ownerPhone) {
    console.warn(
      '⚠️  [Twilio Notification] Skipped: TWILIO credentials or OWNER_PHONE_NUMBER are not configured in backend/.env'
    );
    return {
      success: false,
      reason: 'missing_credentials',
    };
  }

  // Ensure ownerPhone has correct E.164 country code format (+...)
  let cleanOwnerPhone = ownerPhone.trim().replace(/^whatsapp:/, '').replace(/[\s\-()]/g, '');
  if (!cleanOwnerPhone.startsWith('+')) {
    if (/^[6-9]\d{9}$/.test(cleanOwnerPhone)) {
      cleanOwnerPhone = `+91${cleanOwnerPhone}`;
    } else if (/^\d{10}$/.test(cleanOwnerPhone)) {
      cleanOwnerPhone = `+1${cleanOwnerPhone}`;
    } else {
      cleanOwnerPhone = `+${cleanOwnerPhone}`;
    }
  }

  let cleanFromPhone = fromPhone.trim().replace(/^whatsapp:/, '');

  try {
    const client = twilio(accountSid, authToken);

    const messageBody = 
`🚨 NEW PEAKDOORS LEAD!

👤 Name: ${quoteData.name}
📞 Phone: ${quoteData.phone}
📍 City: ${quoteData.city}
💬 Message: "${quoteData.message}"

⏰ Time: ${new Date().toLocaleString()}`;

    const sender = isWhatsApp ? `whatsapp:${cleanFromPhone}` : cleanFromPhone;
    const recipient = isWhatsApp ? `whatsapp:${cleanOwnerPhone}` : cleanOwnerPhone;

    const message = await client.messages.create({
      body: messageBody,
      from: sender,
      to: recipient,
    });

    console.log(`✅ [Twilio ${isWhatsApp ? 'WhatsApp' : 'SMS'}] Notification sent to ${recipient}! SID: ${message.sid}`);
    return {
      success: true,
      sid: message.sid,
    };
  } catch (error) {
    console.error(`❌ [Twilio ${isWhatsApp ? 'WhatsApp' : 'SMS'}] Failed to send:`, error.message);
    if (error.message.includes('predefined SMS templates')) {
      console.error(
        'ℹ️  NOTE: Twilio free trial accounts cannot send custom SMS texts. You must either:\n' +
        '    1. Upgrade your Twilio account with $15-20 balance (to unlock unrestricted custom SMS),\n' +
        '    2. Or use Twilio WhatsApp Sandbox (free testing to your WhatsApp),\n' +
        '    3. Or use a free Telegram Bot / Email notification.'
      );
    }
    return {
      success: false,
      error: error.message,
    };
  }
};
