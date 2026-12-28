import mongoose from 'mongoose';

export const DEFAULT_SITE_SETTINGS = {
  normalPhone: '+1-604-815-8898',
  emergencyPhone: '+1-604-815-7754',
  location: 'Vernon, BC',
  serviceArea:
    'Serving Lumby, Armstrong, Enderby, Kelowna, Salmon Arm, Peachland, Summerland & other nearby cities',
  email: 'Peakdoors604@gmail.com',
  openingHours: 'Mon - Sat: 7:00 AM – 8:00 PM',
  emergencyHours: '24/7 Emergency Dispatch',
  holidays: 'Open for 24/7 emergency dispatch on holidays',
  satisfiedClients: 3850,
  yearsOfExperience: 18,
  completedProjects: 5200,
};

const siteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'SITE_SETTINGS',
      unique: true,
      immutable: true,
    },
    normalPhone: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.normalPhone,
      maxlength: [40, 'Normal phone number cannot exceed 40 characters'],
    },
    emergencyPhone: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.emergencyPhone,
      maxlength: [40, 'Emergency phone number cannot exceed 40 characters'],
    },
    location: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.location,
      maxlength: [160, 'Location cannot exceed 160 characters'],
    },
    serviceArea: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.serviceArea,
      maxlength: [300, 'Service area cannot exceed 300 characters'],
    },
    email: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.email,
      maxlength: [120, 'Email cannot exceed 120 characters'],
    },
    openingHours: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.openingHours,
      maxlength: [160, 'Opening hours cannot exceed 160 characters'],
    },
    emergencyHours: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.emergencyHours,
      maxlength: [120, 'Emergency hours label cannot exceed 120 characters'],
    },
    holidays: {
      type: String,
      trim: true,
      default: DEFAULT_SITE_SETTINGS.holidays,
      maxlength: [240, 'Holiday notice cannot exceed 240 characters'],
    },
    satisfiedClients: {
      type: Number,
      default: DEFAULT_SITE_SETTINGS.satisfiedClients,
      min: [0, 'Satisfied clients cannot be negative'],
    },
    yearsOfExperience: {
      type: Number,
      default: DEFAULT_SITE_SETTINGS.yearsOfExperience,
      min: [0, 'Years of experience cannot be negative'],
    },
    completedProjects: {
      type: Number,
      default: DEFAULT_SITE_SETTINGS.completedProjects,
      min: [0, 'Completed projects cannot be negative'],
    },
  },
  {
    timestamps: true,
    collection: 'sitesettings',
  }
);

const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);

export default SiteSettings;
