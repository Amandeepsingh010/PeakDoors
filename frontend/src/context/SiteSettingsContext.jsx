import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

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

export const toTelHref = (phone) => {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : 'tel:+16048157754';
};

const SiteSettingsContext = createContext(null);

export const SiteSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

  useEffect(() => {
    let active = true;

    const loadSettings = async () => {
      try {
        const res = await fetch(`${apiUrl}/settings`);
        if (!res.ok) return;
        const data = await res.json();
        if (active && data.success && data.settings) {
          setSettings({ ...DEFAULT_SITE_SETTINGS, ...data.settings });
        }
      } catch (err) {
        console.warn('Could not load live site settings:', err.message);
      }
    };

    loadSettings();

    const socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    socket.on('settingsUpdated', (updated) => {
      if (updated) {
        setSettings({ ...DEFAULT_SITE_SETTINGS, ...updated });
      }
    });

    return () => {
      active = false;
      socket.disconnect();
    };
  }, [apiUrl, socketUrl]);

  return (
    <SiteSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
};

export const useSiteSettings = () => {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    return { settings: DEFAULT_SITE_SETTINGS, setSettings: () => {} };
  }
  return context;
};
