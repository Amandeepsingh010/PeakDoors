import dotenv from 'dotenv';
dotenv.config();

import { sendTelegramNotification } from './services/telegramService.js';

console.log('--- Testing Telegram Lead Alert Setup ---');
console.log('TELEGRAM_BOT_TOKEN:', process.env.TELEGRAM_BOT_TOKEN ? 'Loaded (starts with ' + process.env.TELEGRAM_BOT_TOKEN.slice(0, 8) + '...)' : 'MISSING');
console.log('TELEGRAM_CHAT_ID  :', process.env.TELEGRAM_CHAT_ID ? process.env.TELEGRAM_CHAT_ID : 'MISSING');
console.log('-----------------------------------------');

if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
  console.log('⚠️ Please add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in backend/.env first.');
  process.exit(0);
}

const testLead = {
  name: 'Amandeep singh',
  phone: '9779465234',
  city: 'Whistler',
  message: 'My garage door opener is broken, please give me a quote ASAP! (Test message)',
};

console.log('Sending test alert to your phone via Telegram...');
const result = await sendTelegramNotification(testLead);

if (result.success) {
  console.log('🎉 SUCCESS! Check your Telegram app on your phone right now!');
} else {
  console.log('❌ Failed to send:', result.error || result.reason);
}
