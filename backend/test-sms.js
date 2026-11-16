import dotenv from 'dotenv';
dotenv.config();

import { sendNewQuoteSMSNotification } from './services/smsService.js';

console.log('--- Testing Twilio SMS Setup ---');
console.log('TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID ? 'Loaded (starts with ' + process.env.TWILIO_ACCOUNT_SID.slice(0, 4) + '...)' : 'MISSING');
console.log('TWILIO_AUTH_TOKEN :', process.env.TWILIO_AUTH_TOKEN ? 'Loaded (hidden)' : 'MISSING');
console.log('TWILIO_PHONE_NUMBER:', process.env.TWILIO_PHONE_NUMBER || 'MISSING');
console.log('OWNER_PHONE_NUMBER :', process.env.OWNER_PHONE_NUMBER || 'MISSING');
console.log('--------------------------------');

if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_PHONE_NUMBER || !process.env.OWNER_PHONE_NUMBER) {
  console.log('⚠️ Please fill in all 4 TWILIO keys in backend/.env before running this test.');
  process.exit(0);
}

const testQuote = {
  name: 'Amandeep singh',
  phone: '9779465234',
  city: 'Whistler',
  message: 'My door is broken please fix - SMS TEST',
};

console.log('Attempting to send test SMS...');
const result = await sendNewQuoteSMSNotification(testQuote);

if (result.success) {
  console.log('🎉 Test SMS sent successfully! Message SID:', result.sid);
} else {
  console.log('❌ Test SMS failed:', result.error || result.reason);
}
