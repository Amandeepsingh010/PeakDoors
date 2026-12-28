import mongoose from 'mongoose';
import Quote from '../models/Quote.js';
import { sendNewQuoteSMSNotification } from '../services/smsService.js';
import { sendTelegramNotification } from '../services/telegramService.js';

// Fallback in-memory store if MongoDB instance is not locally running
const memoryQuotes = [];

export const getMemoryQuotes = () => memoryQuotes;

export const removeMemoryQuote = (id) => {
  const index = memoryQuotes.findIndex((q) => q._id === id);
  if (index === -1) return null;
  const [removed] = memoryQuotes.splice(index, 1);
  return removed;
};

export const createQuote = async (req, res) => {
  try {
    const { name, phone, city, message } = req.body;

    if (!name || !phone || !city || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: Name, Phone, City, and Message.',
      });
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters long.',
      });
    }

    if (trimmedPhone.length < 7) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid phone number.',
      });
    }

    const isDbConnected = mongoose.connection.readyState === 1;

    const leadPayload = {
      name: trimmedName,
      phone: trimmedPhone,
      city: trimmedCity,
      message: trimmedMessage,
    };

    if (isDbConnected) {
      const quote = await Quote.create({
        name: trimmedName,
        phone: trimmedPhone,
        city: trimmedCity,
        message: trimmedMessage,
        ipAddress: req.ip || req.headers['x-forwarded-for'] || null,
      });

      // Send SMS asynchronously (non-blocking), and await Telegram so delivery completes before response ends
      sendNewQuoteSMSNotification(leadPayload).catch((err) => console.error('SMS notification error:', err));
      const telegramResult = await sendTelegramNotification(leadPayload).catch((err) => {
        console.error('Telegram notification error:', err);
        return { success: false, error: err.message };
      });

      return res.status(201).json({
        success: true,
        message: 'Thank you! Your quote request has been received. Our team will contact you shortly.',
        data: quote,
        notifications: {
          telegram: telegramResult,
        },
        storage: 'mongodb',
      });
    } else {
      // Graceful in-memory handling
      const fallbackQuote = {
        _id: 'mem_' + Date.now() + Math.random().toString(36).substring(2, 7),
        name: trimmedName,
        phone: trimmedPhone,
        city: trimmedCity,
        message: trimmedMessage,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      memoryQuotes.unshift(fallbackQuote);

      // Send SMS asynchronously (non-blocking), and await Telegram so delivery completes before response ends
      sendNewQuoteSMSNotification(leadPayload).catch((err) => console.error('SMS notification error:', err));
      const telegramResult = await sendTelegramNotification(leadPayload).catch((err) => {
        console.error('Telegram notification error:', err);
        return { success: false, error: err.message };
      });

      return res.status(201).json({
        success: true,
        message: 'Thank you! Your quote request has been recorded. Our team will contact you shortly.',
        data: fallbackQuote,
        notifications: {
          telegram: telegramResult,
        },
        storage: 'in-memory-fallback (MongoDB offline)',
      });
    }
  } catch (error) {
    console.error('Error creating quote:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while processing your quote request.',
      error: error.message,
    });
  }
};

export const getQuotes = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      const quotes = await Quote.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: quotes.length,
        data: quotes,
        storage: 'mongodb',
      });
    } else {
      return res.status(200).json({
        success: true,
        count: memoryQuotes.length,
        data: memoryQuotes,
        storage: 'in-memory-fallback',
      });
    }
  } catch (error) {
    console.error('Error fetching quotes:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching quotes.',
      error: error.message,
    });
  }
};

export const getQuoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected && mongoose.isValidObjectId(id)) {
      const quote = await Quote.findById(id);
      if (!quote) {
        return res.status(404).json({ success: false, message: 'Quote not found.' });
      }
      return res.status(200).json({ success: true, data: quote });
    }

    const found = memoryQuotes.find((q) => q._id === id);
    if (!found) {
      return res.status(404).json({ success: false, message: 'Quote not found.' });
    }
    return res.status(200).json({ success: true, data: found });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteQuote = async (req, res) => {
  try {
    const { id } = req.params;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected && mongoose.isValidObjectId(id)) {
      const deleted = await Quote.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Quote not found.',
        });
      }

      const io = req.app.get('io');
      if (io) {
        io.emit('quoteDeleted', { quoteId: id, adminAction: true });
      }

      return res.status(200).json({
        success: true,
        message: 'Quote has been permanently deleted from the database.',
        quoteId: id,
      });
    }

    const removed = removeMemoryQuote(id);
    if (!removed) {
      if (isDbConnected) {
        return res.status(400).json({
          success: false,
          message: 'Invalid quote ID.',
        });
      }
      return res.status(404).json({
        success: false,
        message: 'Quote not found.',
      });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('quoteDeleted', { quoteId: id, adminAction: true });
    }

    return res.status(200).json({
      success: true,
      message: 'Quote has been permanently deleted.',
      quoteId: id,
    });
  } catch (error) {
    console.error('Error deleting quote:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete quote.',
    });
  }
};
