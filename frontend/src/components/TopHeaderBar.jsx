import React from 'react';
import { Phone, Clock, MapPin } from 'lucide-react';
import { useSiteSettings, toTelHref } from '../context/SiteSettingsContext';

const TopHeaderBar = () => {
  const { settings } = useSiteSettings();

  return (
    <header className="bg-slate-900 text-slate-200 text-xs md:text-sm border-b border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left Side: Working Info & Location */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-300">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
            <span>{settings.location}</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-brand-400 shrink-0" />
            <span className="font-medium text-emerald-400">{settings.emergencyHours}</span>
          </div>
        </div>

        {/* Right Side: Phone numbers & Social links */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {/* Clickable Phone links */}
          <div className="flex items-center gap-3">
            <a
              href={toTelHref(settings.emergencyPhone)}
              className="flex items-center gap-1.5 font-medium hover:text-brand-400 transition-colors text-white"
              title="Emergency Phone Line"
            >
              <Phone className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span>{settings.emergencyPhone}</span>
            </a>
            <span className="text-slate-600">/</span>
            <a
              href={toTelHref(settings.normalPhone)}
              className="flex items-center gap-1.5 font-medium hover:text-brand-400 transition-colors text-white"
              title="Normal Phone Line"
            >
              <Phone className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span>{settings.normalPhone}</span>
            </a>
          </div>

          <span className="hidden sm:inline text-slate-600">|</span>

          {/* Clickable Social icons: Facebook and Instagram */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Peakdoors on Facebook"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-brand-600 transition-all shadow-sm"
            >
              <svg
                className="w-3.5 h-3.5 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Peakdoors on Instagram"
              className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-pink-600 transition-all shadow-sm"
            >
              <svg
                className="w-3.5 h-3.5 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeaderBar;
