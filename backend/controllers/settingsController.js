import SiteSettings, { DEFAULT_SITE_SETTINGS } from '../models/SiteSettings.js';

const formatSettings = (doc) => ({
  normalPhone: doc.normalPhone ?? DEFAULT_SITE_SETTINGS.normalPhone,
  emergencyPhone: doc.emergencyPhone ?? DEFAULT_SITE_SETTINGS.emergencyPhone,
  location: doc.location ?? DEFAULT_SITE_SETTINGS.location,
  serviceArea: doc.serviceArea ?? DEFAULT_SITE_SETTINGS.serviceArea,
  email: doc.email ?? DEFAULT_SITE_SETTINGS.email,
  openingHours: doc.openingHours ?? DEFAULT_SITE_SETTINGS.openingHours,
  emergencyHours: doc.emergencyHours ?? DEFAULT_SITE_SETTINGS.emergencyHours,
  holidays: doc.holidays ?? DEFAULT_SITE_SETTINGS.holidays,
  updatedAt: doc.updatedAt || null,
});

/**
 * @desc Get public site settings (contact info, hours, holidays)
 * @route GET /api/settings
 * @access Public
 */
export const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne({ singletonKey: 'SITE_SETTINGS' }).lean();
    if (!settings) {
      settings = await SiteSettings.create({
        singletonKey: 'SITE_SETTINGS',
        ...DEFAULT_SITE_SETTINGS,
      });
    }

    return res.status(200).json({
      success: true,
      settings: formatSettings(settings),
    });
  } catch (error) {
    console.error('Get site settings error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve site settings.',
    });
  }
};

/**
 * @desc Owner: Update site settings and broadcast live via Socket.IO
 * @route PUT /api/admin/settings
 * @access Private (Owner only)
 */
export const updateSiteSettings = async (req, res) => {
  try {
    const update = {};

    const stringFields = [
      'normalPhone',
      'emergencyPhone',
      'location',
      'serviceArea',
      'email',
      'openingHours',
      'emergencyHours',
      'holidays',
    ];

    for (const field of stringFields) {
      if (req.body[field] !== undefined) {
        update[field] = String(req.body[field]).trim();
      }
    }

    if (update.email !== undefined && update.email !== '') {
      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
      if (!emailRegex.test(update.email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address.',
        });
      }
    }

    const updatedDoc = await SiteSettings.findOneAndUpdate(
      { singletonKey: 'SITE_SETTINGS' },
      { $set: update, $setOnInsert: { singletonKey: 'SITE_SETTINGS' } },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    const formatted = formatSettings(updatedDoc);

    const io = req.app.get('io');
    if (io) {
      io.emit('settingsUpdated', formatted);
      console.log('[Owner Action] Site settings updated and broadcasted live.');
    }

    return res.status(200).json({
      success: true,
      message: 'Site info updated in database and live website.',
      settings: formatted,
    });
  } catch (error) {
    console.error('Update site settings error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update site settings.',
    });
  }
};
